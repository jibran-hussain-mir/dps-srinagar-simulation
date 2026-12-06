#!/bin/sh
# explorer.html is the page shell plus every script, concatenated in load order.
cd "$(dirname "$0")" && cat index.html w1-core.js w2-build.js w2b-poly.js w3-maps.js w3-dps-data.js w3-dps.js w3-stadium.js w3-pergola.js w3-pool.js w3-lrc.js w4-actors.js w5-app.js > explorer.html && echo "built explorer.html ($(wc -l < explorer.html) lines)"
