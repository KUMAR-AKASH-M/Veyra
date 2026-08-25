#!/bin/bash
export PATH="/home/akash/.local/share/solana/install/active_release/bin:$PATH"
rustup default 1.98.0
cd /mnt/c/GitHub/Veyra/anchor
rm -f Cargo.lock
cargo generate-lockfile
sed -i 's/version = 4/version = 3/g' Cargo.lock
cargo-build-sbf
