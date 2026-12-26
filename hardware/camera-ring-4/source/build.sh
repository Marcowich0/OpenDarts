#!/usr/bin/env bash
# Builds the model, the STL files and the overhang report into out/. Needs solidcraft-cli, Node.js and Python with NumPy.
set -e
cd "$(dirname "$0")"
mkdir -p out
node build.mjs park out/script.json
python3 finish.py
solidcraft-cli run out/script.json --save out/parts.sc --quiet
solidcraft-cli run out/finish.json --in out/parts.sc --save out/opendarts-camera-ring-4.sc --quiet
python3 export_stl.py out/parts.sc out/stl
python3 overhang.py out/stl/*.stl
