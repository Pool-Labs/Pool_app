#!/bin/bash
cd /home/claude/drippy
C='"t":0.45,"dec":0.25,"lap":16,"fill":14,"front":0,"key":1500,"kpos":[3,-4,6],"ksize":6,"rim":520,"world":0.05,"coat":0.25,"rough":0.45,"bump":1.0,"res":900,"samples":48'
r() { /home/claude/bvenv/bin/python scene.py -- "{\"out\":\"/home/claude/drippy/board/$1.png\",$2,$C}" >/dev/null 2>&1; echo "done $1"; }
for e in smug look alert happy wink blink; do r "e_$e" "\"face\":\"$e\",\"stripe\":\"FF2FAE\""; done
r turn_l '"face":"smug","stripe":"FF2FAE","view":"yaw","yaw":-14'
r turn_r '"face":"look","stripe":"FF2FAE","view":"yaw","yaw":14'
r s_red '"face":"smug","stripe":"E3262F"'
r s_lime '"face":"smug","stripe":"C6F432"'
r s_sky '"face":"smug","stripe":"7CC8FF"'
echo ALLDONE
