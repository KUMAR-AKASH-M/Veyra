use anchor_lang::prelude::*;

pub mod errors;
pub mod instructions;
pub mod state;

use instructions::*;
use state::*;

declare_id!("Veyra11111111111111111111111111111111111111");

#[program]
pub mod veyra {
    use super::*;

    pub fn initialize_user(ctx: Context<InitializeUser>, username: String) -> Result<()> {
        instructions::initialize_user(ctx, username)
    }

    pub fn create_market(ctx: Context<CreateMarket>, title: String) -> Result<()> {
        instructions::create_market(ctx, title)
    }

    pub fn place_prediction(ctx: Context<PlacePrediction>, outcome: MarketOutcome, amount: u64) -> Result<()> {
        instructions::place_prediction(ctx, outcome, amount)
    }

    pub fn resolve_market(ctx: Context<ResolveMarket>, outcome: MarketOutcome) -> Result<()> {
        instructions::resolve_market(ctx, outcome)
    }

    pub fn claim_payout(ctx: Context<ClaimPayout>) -> Result<()> {
        instructions::claim_payout(ctx)
    }
}
