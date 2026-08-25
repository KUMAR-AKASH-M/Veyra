#!/bin/bash
export PATH="/home/akash/.local/share/solana/install/active_release/bin:$PATH"
cd /mnt/c/GitHub/Veyra/anchor
rm -f Cargo.lock
cargo generate-lockfile
cargo update -p blake3 --precise 1.5.1 || true
cargo update -p zeroize_derive --precise 1.4.2 || true
cargo update -p proc-macro-crate@3.5.0 --precise 3.1.0 || true
cargo update -p indexmap --precise 2.5.0 || true
cargo update -p borsh@1.8.0 --precise 1.3.1 || true
cargo update -p jobserver --precise 0.1.32 || true
cargo update -p unicode-segmentation --precise 1.12.0 || true
sed -i 's/version = 4/version = 3/g' Cargo.lock
cargo clean
anchor test
