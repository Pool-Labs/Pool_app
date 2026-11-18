#!/bin/bash
cd /home/claude/drippy
while pgrep -f batch.sh >/dev/null; do sleep 5; done
C='"t":0.45,"dec":0.25,"lap":16,"fill":14,"front":0,"key":1500,"kpos":[3,-4,6],"ksize":6,"rim":520,"world":0.05,"coat":0.25,"rough":0.45,"bump":1.0,"res":900,"samples":48'
r() { /home/claude/bvenv/bin/python scene.py -- "{\"out\":\"/home/claude/drippy/board/$1.png\",$2,$C}" >/dev/null 2>&1; echo "done $1"; }
rm -f board/e_wink.png
for e in alert happy paid blink; do r "e_$e" "\"face\":\"$e\",\"stripe\":\"FF2FAE\""; done
echo ALL2
