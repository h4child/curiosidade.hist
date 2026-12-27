#!/bin/sh
for p in "0 1" "2 3" "4 5" "6 7" "8 9" "10"; do for k in $p; do ./chunk2.sh arkh arkh $k 52.13 & done; wait; done; echo ALLDONE
