# Round 3, take three: natural, everyday photos (home and out together), no posed or stock-looking shots.
# 20 wall slots (0-13 show on iPhone; 2, 6, 7, 11 face front; 0, 4, 9, 13 sit edge-on; 14-19 desktop only) + the hero-card photo.
import pathlib
H = pathlib.Path(__file__).parent
c1 = [l.rstrip('\n').split('|') for l in open(H / 'c1.txt')]
c2 = [l.rstrip('\n').split('|') for l in open(H / 'c2.txt')]
c3 = [l.rstrip('\n').split('|') for l in open(H / 'c3.txt')]
def r(s): return {'a': c1, 'b': c2, 'c': c3}[s[0]][int(s[1:])][1] if s[0] in 'abc' and s[1:].isdigit() else s
def S(pairs): return [(r(k), v) for k, v in pairs]
HOME = S([('a53','Card night'),('b68','Apartment 4B'),('c0','Birthday fund'),('c6','Late night snacks'),('b14','Game night'),
          ('a46','Foosball rematch'),('b50','Pizza Friday'),('b67','Roommates'),('c13','Movie night'),('c1','Sunday reset'),
          ('b75','Floor 2'),('b64','Potluck'),('zkOvxSsdpks','Jam session'),('a48','Cards and snacks'),('c19','Kitchen dance party'),
          ('b6','Power outage'),('a9','Friendsgiving'),('b88','Room 212'),('c2','House 7'),('-hGvEa4-5vU','Dinner rotation')])
OUT = S([('a92','Pickup hoops'),('a127','Ski trip'),('YXov2eIjflo','Ice cream run'),('ZrDbMXLlgwk','Lunch spot'),('a93','Court 3'),
         ('a123','Road trip'),('U_v2LK2V6aM','Night market'),('jnvG6QW26zw','Camping trip'),('juPhSsmqEFk','Porch hang'),('a146','Airport run'),
         ('F9xt_Q-9VYw','Park day'),('0grigvCjqFc','Spring break'),('b69','Trail day'),('a115','Sunday hoops'),('a117','IM basketball'),
         ('a103','Shootaround'),('2d9VmkqIwXc','Block party'),('HX_s7FBlEic','Campus bench'),('uOKPjJLXQGU','Study abroad'),('95vufT_ML5U','After the show')])
MIX = S([('a115','Sunday hoops'),('c6','Late night snacks'),('c0','Birthday fund'),('ZrDbMXLlgwk','Lunch spot'),('c1','Sunday reset'),
         ('juPhSsmqEFk','Porch hang'),('YXov2eIjflo','Ice cream run'),('b67','Roommates'),('jnvG6QW26zw','Camping trip'),('2d9VmkqIwXc','Block party'),
         ('c13','Movie night'),('b50','Pizza Friday'),('F9xt_Q-9VYw','Park day'),('95vufT_ML5U','After the show'),('c19','Kitchen dance party'),
         ('zkOvxSsdpks','Jam session'),('a9','Friendsgiving'),('b6','Power outage'),('uOKPjJLXQGU','Study abroad'),('a48','Cards and snacks')])
NEW = {'S1': (HOME, r('b64'), 'u'), 'S2': (OUT, 'ZrDbMXLlgwk', 'u'), 'S3': (MIX, r('c6'), 'u')}
