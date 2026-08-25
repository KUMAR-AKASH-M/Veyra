use anchor_lang::prelude::*;

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub enum MarketState {
    Open,
    Resolved,
    Cancelled,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub enum MarketOutcome {
    Yes,
    No,
}

#[account]
pub struct Market {
    pub creator: Pubkey,
    pub title: String,
    pub yes_pool: u64,
    pub no_pool: u64,
    pub state: MarketState,
    pub outcome: Option<MarketOutcome>,
    pub bump: u8,
}

impl Market {
    pub const MAX_TITLE_LENGTH: usize = 100;
    // Discriminator (8) + creator (32) + title length (4) + title string (100) + yes_pool (8) + no_pool (8) + state (1) + outcome (1+1) + bump (1)
    pub const LEN: usize = 8 + 32 + 4 + Self::MAX_TITLE_LENGTH + 8 + 8 + 1 + 2 + 1;
}

#[account]
pub struct Position {
    pub user: Pubkey,
    pub market: Pubkey,
    pub outcome: MarketOutcome,
    pub amount: u64,
    pub claimed: bool,
    pub bump: u8,
}

impl Position {
    // Discriminator (8) + user (32) + market (32) + outcome (1) + amount (8) + claimed (1) + bump (1)
    pub const LEN: usize = 8 + 32 + 32 + 1 + 8 + 1 + 1;
}

#[account]
pub struct UserProfile {
    pub authority: Pubkey,
    pub username: String,
    pub total_predictions: u64,
    pub correct_predictions: u64,
    pub total_profit: i64,
    pub bump: u8,
}

impl UserProfile {
    pub const MAX_USERNAME_LENGTH: usize = 30;
    // Discriminator (8) + authority (32) + string (4 + 30) + total (8) + correct (8) + profit (8) + bump (1)
    pub const LEN: usize = 8 + 32 + 4 + Self::MAX_USERNAME_LENGTH + 8 + 8 + 8 + 1;
}
