/* Round 6 shared content. Content only: no markup, no styles. Every world reads this.
   Names, photos and amounts are examples. */
window.POOL_DATA = (function () {
  var IMG = '../img/';
  var people = {
    you:  { id: 'you',  name: 'You',    full: 'Jordan', face: IMG + 'you.webp' },
    maya: { id: 'maya', name: 'Kayla',  face: IMG + 'maya.webp' },
    ana:  { id: 'ana',  name: 'Nia',    face: IMG + 'ana.webp' },
    jo:   { id: 'jo',   name: 'Jules',  face: IMG + 'jo.webp' },
    sam:  { id: 'sam',  name: 'Owen',   face: IMG + 'sam.webp' },
    kai:  { id: 'kai',  name: 'Imani',  face: IMG + 'kai.webp' },
    leo:  { id: 'leo',  name: 'Tess',   face: IMG + 'leo.webp' }
  };
  var photos = {
    hotpot: IMG + 'hotpot.webp',  /* group at a hot pot table, night */
    flash:  IMG + 'flash.webp',   /* two friends, flash photo, party */
    laugh:  IMG + 'laugh.webp',   /* two friends laughing outdoors, daylight */
    peace:  IMG + 'peace.webp'    /* two friends on a couch, film look */
  };
  var drippy = IMG + 'drippy.webp';

  /* kind: 'add' (money in) or 'spend' (paid with the pool card). cap = optional sticker caption (example). */
  var moments = [
    { id: 'm1', who: 'ana',  kind: 'spend', amount: 86,  what: 'hot pot',     pool: 'fd', when: 'Today · 7:42 pm', ago: '12 min', photo: 'hotpot', cap: 'hot pot round two', react: [['🔥', 4], ['😋', 2]] },
    { id: 'm2', who: 'leo',  kind: 'spend', amount: 32,  what: 'party stuff', pool: 'bd', when: '40 min ago',      ago: '40 min', photo: 'flash',  cap: 'balloons secured',   react: [['🎉', 6], ['😂', 3]] },
    { id: 'm3', who: 'maya', kind: 'add',   amount: 40,                       pool: 'st', when: '1 h ago',         ago: '1 h',    photo: 'laugh',  cap: 'march, hurry up',    react: [['🙌', 5]] },
    { id: 'm4', who: 'jo',   kind: 'add',   amount: 40,                       pool: 'fd', when: 'Yesterday',       ago: '1 d',    photo: 'peace',  cap: 'see you friday',     react: [['🙌', 3]] },
    { id: 'm5', who: 'jo',   kind: 'add',   amount: 25,                       pool: 'bd', when: 'Yesterday',       ago: '1 d',    photo: null,     cap: null,                 react: [] },
    { id: 'm6', who: 'kai',  kind: 'add',   amount: 150,                      pool: 'st', when: 'Mon',             ago: 'Mon',    photo: null,     cap: null,                 react: [['🌊', 3]] },
    { id: 'm7', who: 'sam',  kind: 'spend', amount: 32,  what: 'groceries',   pool: 'ap', when: 'Sun',             ago: 'Sun',    photo: null,     cap: null,                 react: [['🛒', 2]] },
    { id: 'm8', who: 'leo',  kind: 'add',   amount: 60,                       pool: 'ap', when: 'Nov 25',          ago: 'Nov 25', photo: null,     cap: null,                 react: [] }
  ];

  var pools = [
    { id: 'fd', name: 'Friday dinners', short: 'Fridays', amount: 240, goal: null, goalLabel: null,
      members: ['ana', 'jo', 'sam', 'maya', 'leo', 'you'], inCount: 6, size: 6,
      line: '6 in · Friday 8 pm · ready to spend', when: 'Every Friday · 8 pm', status: 'Booked',
      look: 'photo', cover: 'hotpot', colour: 'red', moments: ['m1', 'm4'] },
    { id: 'st', name: 'Spring trip', short: 'Spring trip', amount: 1180, goal: 1800, goalLabel: 'March',
      members: ['kai', 'maya', 'ana', 'you'], inCount: 4, size: 5,
      line: '4 in · $1,180 of $1,800 · March', when: 'March',
      look: 'sky', cover: 'laugh', colour: 'sky', moments: ['m3', 'm6'] },
    { id: 'ap', name: 'Apartment 4B', short: 'Apt 4B', amount: 145, goal: null, goalLabel: null,
      members: ['sam', 'leo', 'you'], inCount: 3, size: 3,
      line: '3 in · home stuff', when: 'Home stuff',
      look: 'navy', cover: null, colour: 'navy', moments: ['m7', 'm8'] },
    { id: 'bd', name: 'Nia’s birthday', short: 'Nia’s bday', amount: 95, goal: 150, goalLabel: 'Dec 12',
      members: ['jo', 'maya', 'leo', 'you', 'sam'], inCount: 5, size: 6,
      line: '5 in · $95 of $150 · Dec 12', when: 'Dec 12',
      look: 'sun', cover: 'flash', colour: 'sun', moments: ['m2', 'm5'] }
  ];

  /* Friends with new moments (for the row of people at the top of Moments). */
  var fresh = ['ana', 'leo', 'maya', 'jo', 'kai', 'sam'];

  /* The add-money flow: amounts offered, the default, and what the landed moment says. */
  var add = { amounts: [20, 40, 60, 100], dflt: 40, pool: 'fd', from: 'Your linked account', before: 240,
              note: 'Lands in the Pool and shows up in Moments for all 6.' };

  /* Drip: rewards with no cash value. Fixed, stated rewards only. */
  var drip = { total: 120, label: 'Drip', fine: 'Drip has no cash value. It dresses up Drippy and your Pools.',
               items: [{ name: 'Dinner regulars', how: '10 Friday dinners together', got: 7, of: 10 },
                       { name: 'Trip starter', how: 'Spring trip reaches $1,800', got: 1180, of: 1800 },
                       { name: 'Birthday hype', how: 'Everyone adds to a birthday Pool', got: 5, of: 6 }] };

  var copy = {
    tagline: 'The social layer of money',
    promise: 'One Pool and one card for every group you’re in.',
    steps: '$40 steps to $240',
    examples: 'Names, photos and amounts are examples.'
  };

  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function pool(id) { for (var i = 0; i < pools.length; i++) { if (pools[i].id === id) return pools[i]; } return null; }
  function moment(id) { for (var i = 0; i < moments.length; i++) { if (moments[i].id === id) return moments[i]; } return null; }
  function says(m) { var p = people[m.who]; return m.kind === 'add' ? p.name + ' deposited ' + money(m.amount) : p.name + ' spent ' + money(m.amount) + ' on ' + m.what; }

  return { people: people, photos: photos, drippy: drippy, moments: moments, pools: pools, fresh: fresh,
           add: add, drip: drip, copy: copy, money: money, pool: pool, moment: moment, says: says };
})();

/* Round 7 additions (examples): rewards path, Drippy, cards. Rewards name is a placeholder until Hussam picks one. */
(function (D) {
  D.reward = {
    name: 'Drip', have: 320, fine: 'No cash value. You keep your Drip; unlocks are levels.',
    how: 'You get Drip when you add to a Pool, post a moment or bring a friend in.',
    path: [
      { at: 100,  name: 'Founding badge',       what: 'On your profile, forever',               icon: 'star', done: true },
      { at: 250,  name: 'Custom card looks',    what: 'Pick colours for every Pool card',       icon: 'card', done: true },
      { at: 400,  name: 'Full Drippy',          what: 'Plans, books and pays for your Pools. Try the preview now', icon: 'drippy', next: true },
      { at: 600,  name: 'Members-only events',  what: 'Pool nights in St. Louis',                icon: 'gift' },
      { at: 800,  name: 'Pool Club tee',        what: 'First clothing drop, members only',       icon: 'tee' },
      { at: 1000, name: 'A say in what’s next', what: 'Vote on new features',              icon: 'spark' }
    ]
  };
  D.drippy = {
    hello: 'Friday dinners has $240 and all 6 are in. Want me to find a table for Friday at 8?',
    asks: ['Find a table for 6 on Friday', 'How close is Spring trip?', 'Plan Nia’s birthday under $150', 'Remind everyone it’s at 8']
  };
  D.cards = { fd: { last4: '2048', look: 'red' }, st: { last4: '7731', look: 'sky' }, ap: { last4: '5519', look: 'navy' }, bd: { last4: '0612', look: 'sun' } };
})(window.POOL_DATA);
window.POOL_DATA.drippyImg = '../img/drippy.webp';

/* Round 8 additions (examples). Pool colours, plan lines, Drippy asks, and the two voices.
   Core app content only; Discover keeps its own data in discover.js. */
(function (D) {
  function m(n) { return D.money(n); }
  D.r8 = {
    /* Each pool owns a colour: c = the colour, ink = text on it, tint = its light tint, night = the colour in the Night look */
    colour: {
      fd: { c: '#D93042', ink: '#FFFFFF', tint: '#FCE7E9', night: '#D93042' },
      st: { c: '#86CBEB', ink: '#172B47', tint: '#E4F5FC', night: '#86CBEB' },
      ap: { c: '#172B47', ink: '#FFFFFF', tint: '#E6EAF0', night: '#2A4A78' },
      bd: { c: '#FFD83A', ink: '#172B47', tint: '#FFF6CF', night: '#FFD83A' }
    },
    plan: { fd: 'Friday 8 pm · Booked', st: 'March · Goal $1,800', ap: 'Home stuff · Every month', bd: 'Dec 12 · Goal $150' },
    ctx: { fd: '6 in · Friday 8 pm', st: '4 in · goal $1,800 · March', ap: '3 in · home stuff', bd: '5 in · goal $150 · Dec 12' },
    /* Drippy for you (not one pool): its own line and asks. Pool lines stay inside their pool. */
    me: { line: 'Want a Sunday recap of all your Pools? One note: what each Pool added, spent and posted.',
          asks: ['Send me a Sunday recap', 'How close is Spring trip?', 'What’s coming up this week?'] },
    bank: '4321',
    you: { since: 'Founding member', badge: 'Founding' },
    /* Drippy inside each pool: one specific line, then asks for this pool */
    line: function (id, bal) {
      if (id === 'fd') { return 'Friday dinners has ' + m(bal) + ' and all 6 are in. Want me to find a table for Friday at 8?'; }
      if (id === 'st') { return 'Spring trip is at ' + m(bal) + ' of $1,800 for March. Want me to look at places to stay?'; }
      if (id === 'ap') { return 'Apartment 4B has ' + m(bal) + ' for home stuff. Want me to start the next grocery list?'; }
      return 'Nia’s birthday has ' + m(bal) + ' of $150 for Dec 12. Want a plan that fits?';
    },
    asks: {
      fd: ['Find a table for 6 on Friday at 8', 'Remind everyone it’s at 8'],
      st: ['Find places to stay in March', 'How close is Spring trip?'],
      ap: ['Start the grocery list', 'What did we spend this month?'],
      bd: ['Plan Nia’s birthday under $150', 'Ideas for a gift from all of us']
    },
    reply: {
      'Find a table for 6 on Friday at 8': 'Looking at spots near you that fit $240 for 6. I’ll bring three back here.',
      'Remind everyone it’s at 8': 'Done. Everyone gets a reminder Friday at 6.',
      'Find places to stay in March': 'On it. I’ll keep it inside $1,800 for 5 people.',
      'How close is Spring trip?': 'Spring trip is at $1,180 of $1,800, so $620 to go by March.',
      'Start the grocery list': 'Started one with the usual: coffee, eggs, paper towels. Add anything?',
      'What did we spend this month?': 'Owen spent $32 on groceries Sunday. That’s it so far.',
      'Plan Nia’s birthday under $150': 'Dinner, cake and balloons for 6 fits in $150. Want the details?',
      'Ideas for a gift from all of us': 'Three ideas under $60 coming up. Nia mentioned film cameras twice.',
      'Send me a Sunday recap': 'Done. Every Sunday you get one note: what each Pool added, spent and posted.',
      'What’s coming up this week?': 'Friday dinners at 8 on Friday. Nia’s birthday is Dec 12.'
    },
    /* Two voices: playful (light slang, never trying too hard) and plain */
    voice: {
      play: {
        /* Money from the bank is on its way, never shown as arrived */
        landed: function (p, a) { return m(a) + ' is heading to ' + p.short; },
        to: function (p) { return 'heading to ' + p.name; },
        recent: 'Just now', momentsSub: 'Only friends. Only Pools you’re in.', drippyHi: 'Hey Jordan',
        newPool: 'New Pools are coming. Hang tight', photo: 'Photos are coming. Save that pic',
        soon: 'Coming soon, promise', card: 'Card details are coming soon', members: 'The members list is coming soon',
        bank: 'Linked bank settings are coming', said: 'Saved. Your note shows on the moment'
      },
      plain: {
        landed: function (p, a) { return m(a) + ' on its way to ' + p.name; },
        to: function (p) { return 'on its way to ' + p.name; },
        recent: 'Recent', momentsSub: 'From Pools you’re in', drippyHi: 'Drippy',
        newPool: 'New Pools are coming', photo: 'Photos are coming',
        soon: 'Coming soon', card: 'Card details are coming', members: 'The members list is coming',
        bank: 'Linked bank settings are coming', said: 'Note saved'
      }
    }
  };
})(window.POOL_DATA);
