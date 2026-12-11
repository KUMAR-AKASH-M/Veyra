# Veyra

Decentralized betting platform on Solana.

## Structure

- `anchor/` - the on-chain program, written with Anchor in Rust
- `frontend/` - Next.js frontend

The Anchor workspace patches `anchor-syn` with a local copy in `anchor/anchor-syn-patched`, with custom syn parsing and codegen for program instructions and client accounts. The `build_*.sh` scripts in `anchor/` are the build routes used to get the program compiling across toolchain versions.

## Stack

- Rust + Anchor (Solana program)
- Next.js + TypeScript + Tailwind CSS (frontend)

## Status

Work in progress. The program and frontend are in the repo; a public deployment is not up yet.
