"""Fills the research page's placeholders and writes insights/index.html from shell.html + body.html."""
from pathlib import Path
H = Path(__file__).parent
body = (H / 'body.html').read_text()

IDEA = '''
  <div class="four">
    <div><span>1</span><b>Who’s in</b><p>Friends’ faces in a ring that fills as each one chips in.</p></div>
    <div><span>2</span><b>Is it happening</b><p>Money against the goal, and what happens next: “One more and Drippy books it.”</p></div>
    <div><span>3</span><b>What Drippy is doing</b><p>Each search, hold and payment, as it happens.</p></div>
    <div><span>4</span><b>Where the money went</b><p>Every dollar in and out, with a receipt for everyone.</p></div>
  </div>
  <p class="why">Why it works:</p>
  <ul>
    <li><b>Not knowing is the real stress.</b> In a UCL study, a 50% chance of a shock was more stressful than a certain one: “it’s much worse not knowing.” David Maister’s rule of queues says the same: uncertain waits feel longer than known ones. Rory Sutherland on Uber: “What we really hate is the degree of uncertainty about its arrival.”</li>
    <li><b>Seeing friends chip in makes people chip in.</b> About half of people give when they see others give. Savings groups with public goals and peer monitoring made 3.7 times as many deposits, while a much higher interest rate did nothing for most people.</li>
    <li><b>Seeing the work builds trust.</b> When cooks and diners in a dining hall could see each other, diners rated the food 22.2% higher and service got 19.2% faster.</li>
  </ul>'''

def card(n, h, ev, do):
    return f'''    <article class="card"><h3><span>{n}</span>{h}</h3>
      <p class="ev">{ev}</p>
      <p class="do">{do}</p></article>'''

P = [
 ('Friendship runs on not keeping score, and shared bills force friends to keep score.',
  'In Margaret Clark’s experiments, strangers doing a task together picked different-coloured pens, so each person’s work could be counted, 90% of the time. Friends did it 30% of the time, and people hoping to become close only 12.5%. 69% of US adults have covered a group cost expecting to be paid back, and 26% of them say it damaged a relationship (Bankrate, 2025).',
  '<b>Do:</b> show “in” or “not in yet”, never “owes”, and record chip-ins, never who ate more. <b>In v12:</b> “friends start keeping score” names the problem, and “nobody keeps score” names the fix.'),
 ('Being owed hurts because the loop stays open.',
  'US adults say friends owe them $926 on average from dining, travel and events, and 32% of Gen Z held back from asking so friends wouldn’t feel pressured (PayPal, 2024, vendor survey). 76% of Gen Z who fronted money for a group trip or event weren’t fully paid back (Zelle, 2026, vendor survey).',
  '<b>Do:</b> settle before the plan, and let Drippy send every reminder so no friend has to ask. <b>In v12:</b> the new “Always know who’s in” section.'),
 ('Paying first makes the fun feel free.',
  'Almost two-thirds of people would rather pay for a $1,200 holiday in advance than afterwards (Prelec and Loewenstein, 1998). Watching a cost tick up spoils the fun, which researchers call the taxi-meter effect.',
  '<b>Do:</b> name each pool’s purpose when it’s made, so the fun is already justified, and show the plan rather than a per-person split. <b>In v12:</b> “The money’s already in. Nobody reaches for their own card.”'),
 ('A chip-in is an RSVP that means it, when it’s tied to a near plan.',
  '77% of people have accepted an invitation they didn’t want (Givi and Kirk, 2023). Prepaying alone doesn’t end no-shows: at a theatre festival, people who prepaid for all four plays had a 21.5% no-show rate, against under 1% for single-play tickets (Gourville and Soman).',
  '<b>Do:</b> tie each chip-in to one plan, collect it days ahead, and make “I’m out this time” one private tap. Don’t claim Pool ends flaking until Pool has its own data. <b>In v12:</b> “Money in means you’re in.”'),
 ('People chip in when they can see their friends chipping in.',
  'About half of people are conditional cooperators who give when others give (Fischbacher, Gächter and Fehr, 2001). In Chile, savings groups with public goals and peer monitoring made 3.7 times as many deposits, while a much higher interest rate had no effect for most people (Kast, Meier and Pomeranz, 2018).',
  '<b>Do:</b> a live ring of faces, with the host chipping in first so it never starts empty. Nudge latecomers privately, never in front of the group. <b>In v12:</b> the hero ring, and the pool filling in the Tahoe chat.'),
 ('Showing the work makes people trust and value a service.',
  'People can prefer a slower website that shows its effort over an instant one with the same results (Buell and Norton, 2011). Boston residents shown the city’s work trusted government 14% more (Buell, Porter and Norton, 2021). Transparency exposes sloppy work just as fast, so the work has to be good.',
  '<b>Do:</b> Drippy narrates every step and every dollar in a feed the whole group sees. <b>In v12:</b> Drippy’s steps tick over before every answer and every booking.'),
 ('Every group has a planner, and the planner ends up being the bank.',
  '63.3% of trip planners say the trip only leaves the group chat because of them, and budgets were their top stress (Klook, 2026, ten countries, vendor survey). 47% of Gen Z say they’ve gone into debt covering group costs (Zelle, vendor survey).',
  '<b>Do:</b> make the planner the hero, and the first person to sign up. <b>In v12:</b> “Stop being the bank” is one of the headline options, and the chat section says “the planner stops being the bank”.'),
 ('Close friends take time, and standing plans make the time.',
  'It takes more than 200 hours together before you can call someone a close friend (Hall, 2018). Americans spent about 20 minutes a day with friends in person in 2020, down from 60 nearly two decades earlier (US Surgeon General, 2023). 44% of Gen Z and millennials have skipped big social events because of cost (Ally, 2025, vendor survey).',
  '<b>Do:</b> make the weekly or monthly plan the default pool, so the hours add up. <b>In v12:</b> the groups section opens with Hall’s figure, cited.'),
 ('Gen Z wants to be open about money without being exposed by it.',
  'Gen Z is the most open generation about money: 52% are comfortable discussing their bank balance with friends or family, against 33% of boomers (Bankrate, 2025). 22% of young adults often feel anxious when they’re unsure they can afford a plan (Ally, vendor survey).',
  '<b>Do:</b> agree the amount once, at setup, keep personal finances private, allow a quiet “sit this one out”, and have Drippy plan to the pool, never to the richest friend. <b>In v12:</b> Build your pool, a new FAQ, and “so nobody gets priced out”.'),
 ('People trust a shared pot when they can trust the rules, not the treasurer.',
  'A sorority treasurer at Mississippi State took about $375,000 a year for roughly eight years by over-reimbursing herself (Insurance Journal, 2022). Elinor Ostrom found that shared resources last when membership is clear, members help make the rules and monitoring is cheap.',
  '<b>Do:</b> nobody, the host included, can move pool money to themselves; everyone sees every transaction; the group sets its rules at the start. <b>In v12:</b> “No one person holds the money” in Built for friends, and in the FAQ.'),
]
PSYCH = '''<section id="people" aria-labelledby="people-h">
  <h2 id="people-h" class="disp">What the psychology says</h2>
  <p>Ten findings about money between friends, from relationship science, behavioural economics and recent surveys. Each comes with what Pool should do about it and where it now shows on the site.</p>
  <div class="cards">
''' + '\n'.join(card(i + 1, *x) for i, x in enumerate(P)) + '''
  </div>
  <h3 class="sub">Droplets and streaks: five rules</h3>
  <ul>
    <li><b>Count streaks in weeks, and forgive.</b> People keep going while a streak is intact and drop off once it breaks (Silverman and Barasch, 2023). Count weeks or plans (“8 Fridays in a row”), let any chip-in count, give the group a freeze, and never name who broke it.</li>
    <li><b>Never take droplets away.</b> Losses weigh more than equal gains (Kahneman and Tversky), so expiring points would feel like a fine.</li>
    <li><b>Rank groups, not friends.</b> Ranking friends inside a pool is keeping score. Leaderboards compare pools, and each person’s droplets stay private.</li>
    <li><b>Show progress toward the plan.</b> Coffee-card customers bought faster as they neared a free coffee (Kivetz, Urminsky and Zheng, 2006). Show “$340 of $480 for the cabin”, with the host’s real chip-in as the head start.</li>
    <li><b>Let the group pick the card look together.</b> People value what they help make (Norton, Mochon and Ariely, 2012), so a look the group picked becomes a shared trophy.</li>
  </ul>
  <p class="cav">Read these as direction, not forecasts. Vendor surveys are commissioned and mostly non-random, and much of the academic work comes from lab studies or savings programmes outside the US.</p>
</section>'''

CH = [
 ('The social layer of money', 'Your positioning, now on the page: the what-is section, the first FAQ and the footer. Nobody fronts; groups share and spend together.'),
 ('The hero ring ends on “Booked”', '“Friday dinners” fills from 3 of 6 to 6 of 6, then books. The map shows up in the first three seconds, Bier’s rule.'),
 ('Four headlines to compare', 'The approved “Spend it together”, plus “Everyone’s in”, “Nobody fronts. Nobody chases.” and “Stop being the bank”, in the three-dot menu.'),
 ('Always know who’s in (new)', 'The same Tahoe trip two ways: a group chat where Maya is still out $320, and a pool that fills, says what happens next, then books. Zelle’s 76%, cited.'),
 ('Set it up once, use it all year', 'Weekly groups keep apps alive and trips churn (Braid, Locket), so the steps lead with long-term pools.'),
 ('“Money in means you’re in”', 'Chip-ins work as RSVPs that mean it, and “The money’s already in” uses the pay-first effect.'),
 ('Drippy asks, then books', 'One friend has said yes, and your yes books it. Receipts carry a confirmation number. 32% would let an agent choose if they approve first; 9% would let it act alone.'),
 ('Drippy shows its work', 'Each search, hold and payment ticks over before the answer, and one of its six jobs is now “Shows its work”.'),
 ('A weekly ask', '“What’s the plan this weekend?” gives Drippy a weekly habit, after Locket’s weekly Rollcall.'),
 ('Drippy, in one chat window', 'Idea bubbles and a type box. Drippy books, answers money questions (“What did we spend on food?”), and sends nudges you pick the tone of, privately.'),
 ('Your year, pooled (new, a proposal)', 'A tap-through recap of a group’s year with earned awards only, after Spotify Wrapped and Partiful’s year in review.'),
 ('No one person holds the money', 'A new fact and an FAQ line. Paying in first is common now; this is the edge. Per your call, the page makes no comparisons with bill-splitting apps.'),
 ('Build your pool (new)', 'Pick the purpose, the people, how often and how much. See your year together and what one person would otherwise front, then save it into the waitlist. Ally’s $250 a month, cited.'),
 ('A waitlist that says why it asks', 'A line under each optional field, and after you join, a card with a seat for each friend in your group.'),
 ('FAQ built for trust', 'Who controls the money, whether Drippy can spend without asking, where the money will be kept, what if a plan costs more than you can spend, and what happens if someone leaves.'),
 ('Close friends take 200+ hours', 'The groups section opens with Hall’s figure, cited, so standing plans read as the point.'),
 ('Liquid grounds', 'Each section drips into the next, with faint pool-floor light, in four strengths you can switch between. From your note: subtle drips and liquid, still pastel pink.'),
 ('Drippy’s character switch', 'The eight characters from the character board, redrawn everywhere on the page from the three-dot menu.'),
]
CHANGES = '\n'.join(f'    <div><b>{b}</b><p>{p}</p></div>' for b, p in CH)

CALLS = '''    <li><b>Pick the headline.</b> Compare the four in the three-dot menu. “Spend it together” is close to Splitcard’s “Collect Together. Spend Together.” My pick is “Nobody fronts. Nobody chases.” It says what only a pool can do, and it answers the strongest finding here, the open loop.</li>
    <li><b>Decide who can say yes for the group.</b> The site promises nothing gets booked without a yes. The rule could be the host alone, approvers the host picks, or more than one yes above an amount. My pick: the host picks the approvers, and above an amount the host sets, Drippy waits for two yeses. The card should enforce it, not just the app.</li>
    <li><b>Confirm the promises on the page.</b>
      <ul>
        <li>Nudges are private.</li>
        <li>Nobody, the host included, can move pool money to themselves.</li>
        <li>Anyone can sit a round out privately.</li>
        <li>Someone who leaves gets their share of what’s left.</li>
        <li>Drippy says “booked” only with a confirmation number.</li>
        <li>The year recap, which the page labels as an example.</li>
      </ul>
      Each is backed by the research. Each is now on the page, so each needs a yes or an edit.</li>
    <li><b>Chip in from a link, with no app.</b> This is the strongest growth idea in the research, and it isn’t on the page yet. My pick: build it, and add it to “How a pool works” once it’s confirmed.</li>
    <li><b>Commit to no paid placement.</b> “Drippy works for your group, not for advertisers” is the strongest trust line available, and it gives up one revenue stream. My pick: commit to it.</li>
    <li><b>Choose the bank with revenue in mind.</b> An exempt partner bank earns about two and a half times the card fees of a capped one. Write “no interest anywhere” into the contract either way.</li>
    <li><b>Set the launch shape.</b> Go campus by campus, show real counts only, and give groups passes to skip the line together. No invite gates.</li>
    <li><b>Set the droplet rules.</b> Count streaks in weeks, let any chip-in count, give groups a freeze, never name who broke a streak, never take droplets away, and rank groups, not friends.</li>'''

def L(items):
    return '<ul class="src">' + ''.join(f'<li><a href="{u}">{t}</a></li>' for t, u in items) + '</ul>'
S_P = [
 ('Clark, record keeping in two types of relationships, 1984','https://clarkrelationshiplab.yale.edu/sites/default/files/files/Record%20keeping%20in%20two%20types%20of%20relationships.pdf'),
 ('Bankrate and YouGov, money taboos, 2025','https://www.bankrate.com/press-releases/talking-about-money-is-more-taboo-than-politics-religion-and-weight/'),
 ('PayPal and YouGov, owed money, 2024','https://newsroom.paypal-corp.com/2024-07-24-Owed-Money-Youre-Not-Alone-Heres-How-to-Ask-For-It-Back-Politely'),
 ('Zelle, group chat research, 2026','https://www.zelle.com/press-releases/new-zelle-research-group-chat-lit-settling-another-story'),
 ('de Berker and others, uncertainty and stress, 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC4820542'),
 ('Maister, the psychology of waiting lines','https://davidmaister.com/blog/201/The-Psychology-of-Waiting-Lines.html'),
 ('Sutherland on Uber, Unleash podcast','https://www.unleash.ai/diversity-equity-inclusion/podcasts/the-magic-of-behavioral-science'),
 ('Prelec and Loewenstein, the red and the black, 1998','https://ideas.repec.org/a/inm/ormksc/v17y1998i1p4-28.html'),
 ('Givi and Kirk, saying no to invitations, 2023','https://www.apa.org/news/press/releases/2023/12/say-no-invitation'),
 ('Gourville and Soman, pricing and the psychology of consumption, 2002','https://hbr.org/2002/09/pricing-and-the-psychology-of-consumption'),
 ('Fischbacher, Gächter and Fehr, conditional cooperation, 2001','https://econpapers.repec.org/RePEc:zur:iewwpx:016'),
 ('Kast, Meier and Pomeranz, peer savings groups, 2018','https://econpapers.repec.org/RePEc:eee:deveco:v:133:y:2018:i:c:p:275-294'),
 ('Buell and Norton, the labor illusion, 2011','https://ideas.repec.org/a/inm/ormnsc/v57y2011i9p1564-1579.html'),
 ('Buell, Kim and Tsay, cooks and diners, 2017','https://econpapers.repec.org/RePEc:inm:ormnsc:v:63:y:2017:i:6:p:1673-1695'),
 ('Buell, Porter and Norton, government transparency, 2021','https://phys.org/news/2021-11-transparency.html'),
 ('Klook, travel planner survey, 2026','https://www.klook.com/newsroom/travel-planner-survey-2026/'),
 ('Hall, hours to make a friend, University of Kansas, 2018','https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend'),
 ('US Surgeon General advisory, via STAT, 2023','https://www.statnews.com/2023/05/02/loneliness-surgeon-general/'),
 ('Ally Bank, the hidden cost of friendships, 2025','https://media.ally.com/2025-07-30-New-Ally-Bank-Survey-Reveals-the-Hidden-Financial-Cost-of-Friendships'),
 ('Insurance Journal, sorority treasurer case, 2022','https://insurancejournal.com/news/southeast/2022/09/20/685729.htm'),
 ('Ostrom, design principles for shared resources','https://www.lincolninst.edu/publications/conference-papers/design-principles-robust-property-rights-institutions/'),
 ('Silverman and Barasch, broken streaks, 2023','https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions'),
 ('Kivetz, Urminsky and Zheng, the goal gradient, 2006','https://home.uchicago.edu/ourminsky/Goal-Gradient_Illusionary_Goal_Progress.pdf'),
 ('Norton, Mochon and Ariely, the IKEA effect, 2012','https://doi.org/10.1016/j.jcps.2011.08.002'),
 ('Kahneman and Tversky, prospect theory, 1979','https://doi.org/10.2307/1914185'),
]
S_M = [
 ('Cash App, Pools launch, 2025','https://cash.app/press/cash-app-launches-pools-for-group-payments'),
 ('Cash App, Pools usage and first-time connections','https://cash.app/press/cash-releases-see-whats-new'),
 ('PayPal Pool Money returns, TechCrunch, 2024','https://techcrunch.com/?p=2915218'),
 ('Plurel','http://plurel.us/'),
 ('Splitcard','https://splitcard.com/'),
 ('Braid, “My company died”, Every','https://every.to/p/my-company-died-learn-from-my-mistakes'),
 ('Locket, weekly Rollcall, TechCrunch, 2025','https://techcrunch.com/2025/11/03/lockets-social-app-is-picking-up-steam-with-gen-alpha'),
 ('Partiful','https://partiful.com/'),
 ('Lapse downloads drop, Appfigures, 2023','https://appfigures.com/resources/insights/20231117/5-lapse-loses-momentum-as-downloads-drop-70-percent'),
 ('Robinhood’s waitlist, Growth Playbook','https://thegrowthplaybook.substack.com/p/how-robinhood-turned-a-landing-page'),
 ('Nikita Bier on going viral, Lenny’s Newsletter','https://www.lennysnewsletter.com/p/how-to-consistently-go-viral-nikita-bier'),
 ('Nubank’s IPO filing, TechCrunch, 2021','https://techcrunch.com/2021/11/01/nubanks-ipo-filing-gives-us-a-peek-into-neobank-economics/'),
 ('Spotify Wrapped Party, 2025','https://newsroom.spotify.com/2025-12-03/wrapped-party-how-to/'),
 ('FTC and Cleo AI, 2025','https://www.ftc.gov/news-events/news/press-releases/2025/03/cash-advance-company-cleo-ai-agrees-pay-17-million-result-ftc-lawsuit-charging-it-deceives-consumers'),
 ('Synapse shortfall, Banking Dive','https://www.bankingdive.com/news/cfpb-hold-synapse-accountable-missing-customer-funds-90-million-mcwilliams/757330/'),
 ('12 CFR 328.102, FDIC name and logo rules','https://www.law.cornell.edu/cfr/text/12/328.102'),
 ('IRL founder charged, TechCrunch, 2024','https://techcrunch.com/2024/07/31/founder-behind-social-media-app-irl-charged-with-fraud'),
 ('FTC rule on fake reviews, 2024','https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials'),
 ('Tea app breach, AP via WLOX, 2025','https://www.wlox.com/2025/07/26/tea-an-app-women-anonymously-talk-about-men-they-date-has-been-breached-user-ids-exposed/'),
]
S_A = [
 ('OpenAI winds down Instant Checkout, CNBC, 2026','https://www.cnbc.com/2026/03/20/open-ai-agentic-shopping-etsy-shopify-walmart-amazon.html'),
 ('Walmart on ChatGPT checkout, MarTech','https://martech.org/walmart-says-chatgpt-checkout-converted-3x-worse-than-its-own-website/'),
 ('Visa Intelligent Commerce','https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21361.html'),
 ('Stripe Issuing for agents','https://docs.stripe.com/issuing/agents.md'),
 ('Accenture on shopping agents, via AI News, 2026','https://www.artificialintelligence-news.com/news/ai-shopping-agents-consumer-trust-accenture-report/'),
 ('NMI consumer research, 2026','https://www.nmi.com/about-us/news/nmi-research-consumers-want-ai-to-help-them-shop-not-control-their-spending/'),
 ('YouGov on AI shopping agents, 2025','https://yougov.com/en-us/articles/53060-reality-checks-talkshow-agentic-ai-shopping-agents-michael-nevski'),
 ('Harris Poll for Quad, sponsored AI results, 2026','https://www.prnewswire.com/news-releases/75-of-americans-say-they-would-lose-trust-in-ai-shopping-if-results-were-sponsored-302739901.html'),
 ('Federal Reserve, average debit interchange fees','https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm'),
 ('Booking Holdings Q4 2025 results','https://www.sec.gov/Archives/edgar/data/1075531/000107553126000008/q4-25bkngearningsrelease.htm'),
 ('Viator partner resources','https://partnerresources.viator.com/'),
 ('Ticketmaster affiliate FAQ','https://developer.ticketmaster.com/support/faq/'),
 ('Operator buys eggs, Washington Post via NZ Herald','https://nzherald.co.nz/business/i-let-chatgpts-new-agent-manage-my-life-it-spent-55-on-a-dozen-eggs/YZB6UAFYIVCNBBFCN3ANROIV5U'),
 ('Air Canada chatbot ruling, CBS','https://www.cbsnews.com/news/aircanada-chatbot-discount-customer'),
 ('Consumer Bankers Association, agentic payments paper, 2026','https://consumerbankers.com/wp-content/uploads/2026/01/CBA-Agentic-Symposium-White-Paper-2026-01v2.pdf'),
 ('Spotify Wrapped 2025 reach, TechCrunch','https://techcrunch.com/2025/12/04/spotify-says-wrapped-2025-is-its-biggest-yet-with-200m-users-in-its-first-day'),
]
SOURCES = f'''  <h3 class="sub">Psychology</h3>{L(S_P)}
  <h3 class="sub">Market</h3>{L(S_M)}
  <h3 class="sub">Drippy and agents</h3>{L(S_A)}'''

for k, v in {'<!--IDEA-->': IDEA, '<!--PSYCH-->': PSYCH, '<!--CHANGES-->': CHANGES, '<!--CALLS-->': CALLS, '<!--SOURCES-->': SOURCES}.items():
    assert body.count(k) == 1, k
    body = body.replace(k, v)
doc = (H / 'shell.html').read_text().replace('{{BODY}}', body)
(H / 'index.html').write_text(doc)
print('insights', len(doc) // 1024, 'KB')
