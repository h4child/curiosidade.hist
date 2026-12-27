#!/bin/sh
# renders chunks 0..10 two at a time
for p in "0 1" "2 3" "4 5" "6 7" "8 9" "10"; do
  for k in $p; do ./chunk.sh $k & done; wait
done
echo ALLDONE
