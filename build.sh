#!/bin/bash

set -e
rm -rf dist
mkdir dist
cp index.html dist/index.html
cd journal && npm install && npm run build -- --base=/journal/ --outDir=../dist/journal/
cd ..
