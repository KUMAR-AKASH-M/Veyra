#!/bin/bash
curl -sSfL https://release.anza.xyz/v2.0.1/install | sh
export PATH="/home/akash/.local/share/solana/install/active_release/bin:$PATH"
cd /mnt/c/GitHub/Veyra/anchor
rm -f Cargo.lock
cargo update
cargo-build-sbf
