#!/bin/sh
Q="s=1&mb=3&mbmax=6&sh=.7"
for p in "0 1 2" "3 4 5" "6 7 8" "9 10"; do for k in $p; do ./chunk3.sh apollo apollo $k 51.2 "$Q" & done; wait; done; echo ALLDONE
