use anchor_lang::prelude::*;
use anchor_lang::system_program;
use crate::state::*;
use crate::errors::VeyraError;

// Initialize User
#[derive(Accounts)]
pub struct InitializeUser<'info> {
    #[account(
        init,
        payer = authority,
        space = UserProfile::LEN,
        seeds = [b"user", authority.key().as_ref()],
        bump
    )]
    pub user_profile: Account<'info, UserProfile>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn initialize_user(ctx: Context<InitializeUser>, username: String) -> Result<()> {
    require!(username.len() <= UserProfile::MAX_USERNAME_LENGTH, VeyraError::UsernameTooLong);

    let user_profile = &mut ctx.accounts.user_profile;
    user_profile.authority = ctx.accounts.authority.key();
    user_profile.username = username;
    user_profile.total_predictions = 0;
    user_profile.correct_predictions = 0;
    user_profile.total_profit = 0;
    user_profile.bump = ctx.bumps.user_profile;

    Ok(())
}

// Create Market
#[derive(Accounts)]
#[instruction(title: String)]
pub struct CreateMarket<'info> {
    #[account(
        init,
        payer = creator,
        space = Market::LEN,
        seeds = [b"market", creator.key().as_ref(), title.as_bytes()],
        bump
    )]
    pub market: Account<'info, Market>,
    #[account(mut)]
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn create_market(ctx: Context<CreateMarket>, title: String) -> Result<()> {
    require!(title.len() <= Market::MAX_TITLE_LENGTH, VeyraError::TitleTooLong);

    let market = &mut ctx.accounts.market;
    market.creator = ctx.accounts.creator.key();
    market.title = title;
    market.yes_pool = 0;
    market.no_pool = 0;
    market.state = MarketState::Open;
    market.outcome = None;
    market.bump = ctx.bumps.market;

    Ok(())
}

// Place Prediction
#[derive(Accounts)]
pub struct PlacePrediction<'info> {
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(
        mut,
        seeds = [b"market", market.creator.as_ref(), market.title.as_bytes()],
        bump = market.bump
    )]
    pub market: Account<'info, Market>,
    #[account(
        init,
        payer = user,
        space = Position::LEN,
        seeds = [b"position", user.key().as_ref(), market.key().as_ref()],
        bump
    )]
    pub position: Account<'info, Position>,
    /// CHECK: The PDA escrow for the market
    #[account(
        mut,
        seeds = [b"escrow", market.key().as_ref()],
        bump
    )]
    pub market_escrow: AccountInfo<'info>,
    #[account(
        mut,
        seeds = [b"user", user.key().as_ref()],
        bump = user_profile.bump
    )]
    pub user_profile: Account<'info, UserProfile>,
    pub system_program: Program<'info, System>,
}

pub fn place_prediction(ctx: Context<PlacePrediction>, outcome: MarketOutcome, amount: u64) -> Result<()> {
    let market = &mut ctx.accounts.market;
    let position = &mut ctx.accounts.position;
    let user_profile = &mut ctx.accounts.user_profile;

    require!(market.state == MarketState::Open, VeyraError::MarketNotOpen);

    // Transfer SOL to market escrow PDA
    let cpi_context = CpiContext::new(
        ctx.accounts.system_program.to_account_info(),
        system_program::Transfer {
            from: ctx.accounts.user.to_account_info(),
            to: ctx.accounts.market_escrow.to_account_info(),
        },
    );
    system_program::transfer(cpi_context, amount)?;

    // Update Market Pools
    match outcome {
        MarketOutcome::Yes => market.yes_pool += amount,
        MarketOutcome::No => market.no_pool += amount,
    }

    // Initialize Position
    position.user = ctx.accounts.user.key();
    position.market = market.key();
    position.outcome = outcome;
    position.amount = amount;
    position.claimed = false;
    position.bump = ctx.bumps.position;

    // Update User Profile
    user_profile.total_predictions += 1;

    Ok(())
}

// Resolve Market
#[derive(Accounts)]
pub struct ResolveMarket<'info> {
    #[account(
        mut,
        has_one = creator,
        seeds = [b"market", creator.key().as_ref(), market.title.as_bytes()],
        bump = market.bump
    )]
    pub market: Account<'info, Market>,
    pub creator: Signer<'info>,
}

pub fn resolve_market(ctx: Context<ResolveMarket>, outcome: MarketOutcome) -> Result<()> {
    let market = &mut ctx.accounts.market;
    require!(market.state == MarketState::Open, VeyraError::MarketNotOpen);

    market.state = MarketState::Resolved;
    market.outcome = Some(outcome);

    Ok(())
}

// Claim Payout
#[derive(Accounts)]
pub struct ClaimPayout<'info> {
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(
        mut,
        seeds = [b"position", user.key().as_ref(), market.key().as_ref()],
        bump = position.bump,
        has_one = user,
        has_one = market
    )]
    pub position: Account<'info, Position>,
    #[account(
        seeds = [b"market", market.creator.as_ref(), market.title.as_bytes()],
        bump = market.bump
    )]
    pub market: Account<'info, Market>,
    /// CHECK: The PDA escrow for the market
    #[account(
        mut,
        seeds = [b"escrow", market.key().as_ref()],
        bump
    )]
    pub market_escrow: AccountInfo<'info>,
    #[account(
        mut,
        seeds = [b"user", user.key().as_ref()],
        bump = user_profile.bump
    )]
    pub user_profile: Account<'info, UserProfile>,
}

pub fn claim_payout(ctx: Context<ClaimPayout>) -> Result<()> {
    let market = &ctx.accounts.market;
    let position = &mut ctx.accounts.position;
    let user_profile = &mut ctx.accounts.user_profile;

    require!(market.state == MarketState::Resolved, VeyraError::MarketNotResolved);
    require!(!position.claimed, VeyraError::AlreadyClaimed);
    
    let winning_outcome = market.outcome.as_ref().unwrap();
    require!(&position.outcome == winning_outcome, VeyraError::IncorrectPrediction);

    let total_pool = market.yes_pool + market.no_pool;
    let winning_pool = match winning_outcome {
        MarketOutcome::Yes => market.yes_pool,
        MarketOutcome::No => market.no_pool,
    };

    // Calculate payout: (user_amount / winning_pool) * total_pool
    // Using u128 to prevent overflow during multiplication
    let payout = (position.amount as u128)
        .checked_mul(total_pool as u128)
        .unwrap()
        .checked_div(winning_pool as u128)
        .unwrap() as u64;

    // Transfer SOL from escrow to user
    **ctx.accounts.market_escrow.try_borrow_mut_lamports()? -= payout;
    **ctx.accounts.user.try_borrow_mut_lamports()? += payout;

    position.claimed = true;
    
    // Update user stats
    user_profile.correct_predictions += 1;
    let profit = (payout as i64) - (position.amount as i64);
    user_profile.total_profit += profit;

    Ok(())
}
