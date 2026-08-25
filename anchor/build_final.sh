#!/bin/bash
export PATH="/home/akash/.local/share/solana/install/active_release/bin:$PATH"
rustup default 1.98.0
cd /mnt/c/GitHub/Veyra/anchor
cargo update
cargo update -p blake3 --precise 1.5.1
cargo update -p zeroize_derive --precise 1.4.2
cargo update -p proc-macro-crate@3.5.0 --precise 3.1.0
sed -i 's/version = 4/version = 3/g' Cargo.lock
cargo-build-sbf
