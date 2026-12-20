# Round 19 · Onboarding and sign-up (brief, 20 Dec 2026)

**The round.** Two first impressions and one trust moment:
- someone who found Pool on their own;
- a friend who came from an invite;
- the moment Pool checks who you are and links a bank, so money can move.

**His adopted rules for this round** (20 Dec):
- One question that changes the next screen.
- Invited people reach their Pool before any setup.
- Ask for notifications only after the first useful moment.
- The rewards path starts with joining already counted.
- The signature action is "an add or a spend the group sees". Every screen names its step of that loop in `STRUCTURE.md`.

**What feeds it:**
- `COMPLAINTS.md` (2,200 recent App Store reviews of Venmo, Cash App, Splitwise, Wise and Revolut). The trust screens answer these themes:
  - hard ID checks;
  - money held with no reason;
  - no person to talk to;
  - surprise charges.
- `REFS.md`: the shipped apps each pattern comes from.

**Read first:** `/home/claude/pool_app/DESIGN.md`, the pool-taste skill, `BUILD-NOTES.md`, `r18/STRUCTURE.md` (how the shell, the panel and the harness work), then this file.

## Setup
- Build in `r19/` from `r18/`. Copy everything except `verdicts/`, `review/`, `BRIEF*`, `FIXES*`, `JUDGE*`, `LOCK.md` and `STRUCTURE.md`. Keep this folder's own files.
- Pin R18's switches to their current defaults: `sun=1`, Hangouts, Add my $50. The panel never shows them; the 18g board still waits for him.
- Version every file `?v=19a`. New files: `r19.js` and `r19.css`, loaded after `r18.*`.
- The harness: `r19/tools/judge.py` from r18's, Before = `/r18/`, stills to `/home/claude/judge/r19/`.

## The one choice: when the trust moment happens (`?ob=1|2|3`)
Everything else below is shared by all three. Each option is truly different in structure.

### 1. At the door (`ob=1`)
- **Pattern:** Cash App's and Chime's onboarding (Mobbin: Cash App "Onboarding", 22 screens; Chime "Verifying identity").
- **Flow:** sign-up runs straight on into the trust steps (your details → the check → link a bank), then Home. An invited friend does the same before they reach the invite.
- **For it:** once you're in, everything works, and it's the most familiar shape.
- **Against it:** it's the longest path before you see anything. The invited friend waits about two minutes to see Kayla's Pool.

### 2. At the first add (`ob=2`)
- **Pattern:** Partiful's light sign-up (Mobbin: Partiful "Onboarding": phone, code, name, birthday, in). Money is set up in context.
- **Flow:** sign-up ends after the one question. The trust steps come as one sheet over whatever you were doing, the first time you add money:
  - the +;
  - "Add my $50" after jumping in;
  - your own start amount at the end of New Pool.
- The sheet's header shows "Before your first add" and a thin three-step bar (details · check · bank).
- It ends by returning to the add with the amount kept ("Add $50 to Cabin weekend").
- **For it:** the fastest to value. The invited friend is in Kayla's Pool in about 30 seconds.
- **Against it:** the first add carries the whole interruption.

### 3. With your card (`ob=3`, Pool's own)
- **When:** the same light sign-up and the same trigger as option 2.
- **The card is the progress** (as in New Pool, R18: no bar, no dots). At the top of every trust step sits **your Pool card, covered** (the locked peel cover, R12/R16).
  - **Your details:** your name writes onto the card as you type.
  - **The check passes:** the cover **peels** off with the locked peel and the haptic crescendo, revealing your card.
  - **The bank is linked:** a drop falls from the bank's row into the card's water, and the water rises a little.
  - **Done:** "Add to Apple Wallet" (labelled, it opens nothing) and Continue, back to the add.
- **New people's Wallet:** shows "Your card" covered as the back card, with a quiet "Get your card" (it starts the same sheet). The sun on the Pools screen stays New Pool.
- **For it:** the dullest step becomes Pool's signature moment, and the reason is obvious (to get your card).
- **Against it:** the most motion to build, and it must not feel like a game around a serious step. Keep the wording plain and the peel short (under 1.2s).

## Shared by all three

### The first impression: the welcome (`?s=welcome`)
- The app's sky (never white), with **the Pool's water** in the lower third: KT.Fluid in sky, slow swell, tilting with the phone once motion is allowed on the first tap (the same water as the R18 web page).
- "Pool" in Titan One (20) at the top.
- The headline in Fraunces 900 at the display size, left-aligned: **"One Pool for every group you're in."**
- One line in Figtree 16, ink 2: "Plan together, add together, spend together. Your own card in every Pool."
- Three example Pool cards float on the water as a small fanned stack (Cabin weekend, Friday dinners, Apartment 4B), labelled "Example". They bob with the swell, and tilting parts them slightly.
- The sun **Get started** sits on the water, like the composer and the web page's button. A quiet text button under it: **"I have an account"**.
- Tap haptic. Reduced motion: the water and cards are still.

### Phone and code (Cash App, Partiful)
- **"What's your number?"**
  - The country code (+1) and the number field, focused, with the numeric keypad.
  - The consent line in 13 ink 2 ("We'll text a code. Message and data rates may apply.").
  - The sun **Send code** docked above the keyboard.
- **"Enter the code"**
  - Six boxes. The demo auto-fills from Messages after 1.2s, as iOS one-time-code autofill does, with a tick haptic per digit.
  - "Resend in 0:30" counting down, then "Resend code".
  - "Wrong number?" goes back.
  - A wrong code shakes the boxes once, with one line in the error colour: "That code didn't work. Try again or resend."

### Your name and your face (Partiful's "So your friends know it's you")
- **"What's your name?"** First and last, with "So your friends know it's you" under it.
- **"Add your face"**
  - A 120 circle.
  - "Take a photo" (the camera, mocked as a viewfinder with a capture button) or "Choose from photos" (the iPhone picker, mocked with example photos).
  - Once picked, **your face drops into the water** at the bottom of the screen (the locked drop from a friend's face) with a splash haptic, then rests on the circle.
  - "Later" is allowed (the initials avatar), but the sun only says **Continue** once a face is in.

### Your @ (Cash App's $Cashtag, Venmo's @)
- **"Pick your @"**, pre-filled from your name (@jordan.lee).
- A live check: a green tick for "Available", or "Taken. Try @jordanlee or @jordan.lee2".
- "So friends can find you and message you." Changeable later.
- Invited people get theirs suggested and confirmed in one tap.

### Your birthday
- **"When's your birthday?"** The iOS wheel, with "Pool is 18+. Your birth year stays private."
- Under 18: "Pool is for 18 and over for now." No way forward, no shaming.
- Invited people answer this here too (it's one tap with the wheel).

### The one question (not asked of invited people)
- **"What's your first Pool for?"** Six large rows, each a soft circle with a line glyph and one word, one tap each:
  - **A trip**
  - **Roommates**
  - **Nights out**
  - **A gift**
  - **An event**
  - **Just looking**
- The answer changes the next screen:
  - Every answer except Just looking ends sign-up on **Home with New Pool already open at step 1**, pre-filled for that answer:
    - **A trip:** name "Cabin weekend" as the placeholder, a goal suggested, cover examples of trips.
    - **Roommates:** "Apartment 4B", Add automatically suggested Monthly in step 4.
    - **Nights out:** "Friday dinners", the red colour.
    - **A gift:** "Mom's birthday", a goal, Once.
    - **An event:** "Formal", a goal.
  - **Just looking** ends on Discover's Hangouts.
- Under the rows: "Not sure? You can start any kind later."

### The invited path (first value first)
- **From the web page.** The friend taps "Get Pool to jump in" on the invite web page (R18, `s=invite&app=0`), installs and opens Pool. Pool remembers the link (a deferred deep link).
- **The welcome turns into the invite.**
  - The same sky and water, with **Kayla's Pool card** on the water (her face on its corner, as in the link preview).
  - "Kayla invited you to Cabin weekend · Example".
  - The sun **Jump in**.
- **The minimum before the Pool:** phone, code, name, face, @ (one tap) and birthday. No question and no trust steps, except in option 1.
- **Then straight to the invite sheet,** which shows **Jump in** (the cannonball, locked R18), and then the first minute.

### Notifications, after the first useful moment (never during sign-up)
- **After Jump in,** when the first minute settles, a soft ask:
  - **A sheet** over the Pool: "Know when Kayla adds or the plan changes", with the two most recent kinds of moment shown as example notifications.
  - **The sun** "Turn on" opens the iOS system prompt (mocked).
  - **"Not now"** closes it.
- **After starting a Pool:** "Know when friends jump in".
- The ask never comes back the same day.

### The trust moment (the steps, the same in every option)
Every trust screen has a quiet **"Talk to a person"** at the bottom (it opens a mock chat with a person's face and name: "Mia from Pool · usually replies in a few minutes · Example").

1. **Why, in one screen.**
   - "Before money moves, we check it's really you. The law asks this of every app that holds money. It takes about 2 minutes, and nothing here is ever shown to your friends."
   - Three short rows: Your details · A quick check · Your bank.
   - The sun **Start**.
2. **Your details.** Legal name (pre-filled from your name), date of birth (from your birthday), home address, and the last 4 of your SSN.
   - The address field autocompletes, mocked with three example addresses.
   - The SSN field is secure: masked, with a reveal eye. Under it: "Required by law for anyone who holds money. Encrypted, never shown to friends."
3. **The check.**
   - **The wait:** "Checking…" with the water rising in a small circle, "usually under a minute". Then a success tick and haptic.
   - **`&idv=scan`, the details don't match:**
     - **"One more step: a photo of your ID."** A guided capture: a frame, live tips ("Move closer", "Hold still", "Too much glare"), and auto-capture when it's sharp.
     - **Then a selfie,** in a circle frame: "Look straight ahead". Auto-capture again.
     - **"Checking your photos"** (usually a few minutes), and you can leave. "We'll message you here. You can still chat and plan while you wait."
   - **`&idv=review`, the never-a-dead-end state:** "We're taking a closer look · usually within a day · Talk to a person". It's never "failed" with nothing after it.
4. **Your bank.** "Add money from your bank."
   - A search field. Example banks as plain rows with initials circles (no real bank names): "Example Bank", "Sample Credit Union", "Demo Savings", "Example Federal".
   - Pick one, and a **sign-in-at-your-bank handoff** card shows: "You'll sign in at your bank. Pool never sees your password." Continue to a mocked bank sign-in sheet (the bank's own look, neutral grey, labelled "Example bank screen").
   - **Choose the account:** "Checking •• 4321".
   - **Done:** "Example Bank •• 4321 is linked".
   - The manual route: "Add by account number instead · takes 1–2 business days".
5. **Back to the add, with exact timing.**
   - **The amount stays as it was:** "Add $50 to Cabin weekend · from Example Bank •• 4321 · on its way, usually 1–3 business days".
   - **Add automatically:** if the Pool has it (Kayla set $20 every week, R18 step 4), the opt-in shows its timeline: "Every Friday, $20 · We'll remind you the day before · Stop any time". The switch is **off** until they turn it on.
   - **The add itself** lands the locked way: the bubble-money-mine "On its way".
6. **Face ID to open Pool.** Asked after the first add, never before: "Use Face ID to open Pool" with "Not now".

### The first impression of Home for a new person
- **The Wallet** shows the Pool they joined, or their new Pool. In option 3 it also shows "Your card", covered.
- **The rewards path on You** starts with **"Joined Pool"** already filled as step 1, with "1 of 5" and the next step shown. For an invited person, step 2 "Jumped in" is filled too.
- On You, the path's first circle carries the drop.

### Returning people
- **"I have an account":** phone, then code, then Face ID (mocked), then Home. Nothing else.

## Copy and rules (check every string)
- Never: crew, split, owes, instant(ly), fronting, chasing, earn, interest, yield.
- Pool has a capital P. Hangouts (not open Pools).
- No real bank named, no FDIC claim, no partner names. Names, faces, numbers and banks are labelled Example once per screen.
- No white page or sheet anywhere: the app's sky, with white only on fields, cards and bubbles. A card never sits on its own colour (ΔE00 ≥ 12, R18g).
- One sun button per screen, low and in the thumb zone. Body sizes 16/14/13 only; display, money and Titan One per `DESIGN.md`.
- Haptics: a tick on every keypad digit and code digit; a light tap on each Continue; the splash when your face drops; the success haptic on the check; the crescendo on the peel (option 3).
- Reduced motion: still, with the same states.

## Review panel (r19's `switcher.js` config)
- **Options:** `ob=1` At the door · `ob=2` At the first add · `ob=3` With your card, as phone previews, each with its clip (the whole trust moment).
- **Play it:** "Sign up on your own" (`&r19=signup`), "Come from Kayla's invite" (`&r19=invited`), "Your first add" (`&r19=firstadd`), "When the ID needs a photo" (`&idv=scan`), "A closer look" (`&idv=review`).
- **Rate** (MSG-style ids):
  - OPT-1, OPT-2, OPT-3;
  - WELCOME (the first impression);
  - QUESTION (the one question and the pre-fill);
  - INVITED (the invited path);
  - TRUST (the check and the bank screens).
- **Keep or cut**, each with its own clip or still: `facedrop`, `codefill`, `softask`, `autotimeline`, `talkperson`, `pathstart`, `fancards` (the welcome's floating cards).
- **Before | after:** none (every screen is new). Feel it on.

## Checks (add to the harness, then run all)
- Every new screen at 390 × 844 and 390 × 664 for all three options, both paths, `idv=scan` and `idv=review`. Every sun button and field visible at 664 above the keyboard.
- **The flow order per option:**
  - The invited path reaches the invite sheet in 6 screens or fewer in options 2 and 3.
  - Option 1 reaches it only after the trust steps.
- **The one question's pre-fill:** each answer opens the right New Pool values; Just looking opens Discover.
- **No notification ask before the first useful moment.**
- **The rest:** no white page; the contrast matrix still passes; banned words; capital P; one sun per screen; body sizes; haptic calls per step; reduced motion; labelled examples; no real bank names (check against a list of the 30 biggest US banks); the clips.

## Write in `STRUCTURE.md`
- Each screen's one job.
- Its step in the signature loop (cue, action, outcome, learning; most onboarding screens say "before the loop").
- The eye path.
- Deep links.
- Calls you made.
- Doubts.
