/* Pool · Round 18 · 18g: the name for public plans on Discover (his call between two, 18 Dec): Hangouts by default, &name=public shows
   Public Pools. A hangout holds no money, so "Pool" always means money and cards. Loaded first, so Discover's, R17's and the app's strings
   read it when they render. Code names stay as they are. */
(function () {
  var pub = new URLSearchParams(location.search).get('name') === 'public';
  var plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
  window.PN = pub ? {
    key: 'public', head: 'Public Pools', count: function (n) { return plural(n, 'public Pool', 'public Pools'); }, start: 'Start a public Pool',
    radar: 'Public Pools around you', age: 'Public Pools are 18+. You approve everyone who asks.', line: 'Public Pools are for plans. Money stays in private Pools.',
    only: 'Plans only. Money stays in private Pools.', lede: 'Plans near you. Money stays in private Pools.', moves: 'Money only moves inside private Pools, never in public Pools.',
    pool: 'private Pool', empty: 'Ranks, the map and public Pools show up here.'
  } : {
    key: 'hangouts', head: 'Hangouts', count: function (n) { return plural(n, 'hangout', 'hangouts'); }, start: 'Start a hangout',
    radar: 'Hangouts around you', age: 'Hangouts are 18+. You approve everyone who asks.', line: 'Hangouts are for plans. Money stays in Pools.',
    only: 'Plans only. Money stays in Pools.', lede: 'Plans near you. Money stays in Pools.', moves: 'Money only moves inside Pools, never in hangouts.',
    pool: 'Pool', empty: 'Ranks, the map and hangouts show up here.'
  };
  document.documentElement.setAttribute('data-name', window.PN.key);
})();
