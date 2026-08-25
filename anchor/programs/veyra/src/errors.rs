use anchor_lang::prelude::*;

#[error_code]
pub enum VeyraError {
    #[msg("Market is no longer open for predictions.")]
    MarketNotOpen,
    #[msg("Market has not been resolved yet.")]
    MarketNotResolved,
    #[msg("Market was cancelled.")]
    MarketCancelled,
    #[msg("You predicted the wrong outcome.")]
    IncorrectPrediction,
    #[msg("You have already claimed your payout for this position.")]
    AlreadyClaimed,
    #[msg("Title is too long.")]
    TitleTooLong,
    #[msg("Username is too long.")]
    UsernameTooLong,
}
