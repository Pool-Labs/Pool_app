# R19 references (Mobbin, iOS, looked at 20 Dec 2026)

- **Cash App · Onboarding** (22 screens). Phone or email, then a code ("You can request another code in 50 seconds", "Need help logging in?"), date of birth with its reason, $Cashtag, notifications ("Turn on" or "Skip"), then the card offer. One question per screen, with the button at the bottom. https://mobbin.com/flows/6262682d-9373-4089-bc19-4cf75f9772b7 · https://mobbin.com/flows/52c01e84-1cf8-4268-a89e-6ab01327d2c0
- **Partiful · Onboarding** (18 screens). "Join the party" (phone), the code, "What's your name? So your friends know it's you", "Add your birthday · Your birth year is kept private", then straight into the app. The light shape behind options 2 and 3. https://mobbin.com/flows/dc648fc2-71e4-44f0-a0fe-e6459884414c
- **Chime · Verifying identity** (13 screens). "Verify your identity · How it works" with three numbered rows (photo ID, selfie, verified), a capture frame, uploading, a selfie circle, then "Your account is waiting". https://mobbin.com/flows/9d0a1507-23f6-4dce-8beb-785ebcc3cdff
- **Wise · Verifying identity** (22 screens). "How would you like to verify?", the ID frame with "make sure all the details are clear", and "Can we run an automatic check of your selfie?" with a manual option that "might take longer". https://mobbin.com/flows/898f1907-18b8-4c5a-929a-e24227d5a193
- **PayPal · Linking a bank account** (8 screens). "Start using your bank today", what the link is used for, and "Add bank manually instead (May take up to 3 days)". https://mobbin.com/flows/29ee8829-a2bc-4a79-8c6a-b4ed82d6bf8c
- **Affirm · Linking a bank account** (7 screens): "Choose your primary bank account", then "Link a new bank account". https://mobbin.com/flows/35c3530c-3249-4007-9277-fff3bc736b9f
- **Bank pickers:**
  - Copilot through Plaid: "Select your institution" with search and a grid. https://mobbin.com/screens/93a1f045-b0ae-41d8-a969-9c1be98cdf4a
  - Public: "Select your bank", search, rows. https://mobbin.com/screens/e9751140-1246-484d-998e-2db0a650e33c
  - Lightyear: "Choose your bank", rows. https://mobbin.com/screens/abe3c5dc-af06-4703-9ecb-ddc2848ddf57

  Pool shows example banks with initials circles and no real names.
- **Venmo · personal profile** ("Alex Smith @almobbin") and the tax-info form (legal name, date of birth, home address, SSN/ITIN with a reveal eye, "We'll keep it secure"). https://mobbin.com/flows/d9afb003-5b8d-4666-998d-f345f2dca433

## 19j (Mobbin, iOS, looked at 25 Dec 2026)

- **The messier invite (`&inv=2`):** the pile borrows from photo stacks and stickers, never from paper, tape or doodles.
  - **Locket · a friend's photo with the next ones stacked behind it, tilted** ("2 / 4"). The mess comes only from angles and overlap. https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1
  - **Locket · "Pick your highlights from last week"**: crisp white borders round the picked photos (the prints' 3pt border). https://mobbin.com/screens/e1011e7d-6e33-405f-8436-36d17f84cfc3
  - **BeReal · a post**: the front camera as a small framed print laid over the main photo (the two-camera stack), candid and unposed. This search found no Mobbin screen showing a post (only BeReal's empty Home), so it is cited from the app itself.
  - **Partiful · event page**: the host's own voice and photo stickers on the invite, lowercase and casual (Kayla's "get in, the cabin's booked", her face as a die-cut sticker; R17's sticker look). https://mobbin.com/screens/f5ba6d0e-eb17-49ae-8063-66a725ced089
- **"What do you share money for?" (`&ask=1`):** iOS Settings selection (an icon, the label, a check at the right only when picked; no chevrons, no chips).
  - **ClassPass · "Which activities interest you?"**: a grouped list, a check per pick, Continue. https://mobbin.com/screens/8d90a79c-dc19-4c6b-be31-4a1854ff3acd
  - **Timeleft · "What are you looking for?"**: pick a few, Continue low. https://mobbin.com/screens/11458086-e876-4d7a-a0e0-13ddcc2cb15b
  - Pool's rows are all things people share money for again and again (no gift, no one-off event), and Skip is there for anyone who'd rather not say.
- **Notifications from the moment you join:** iOS provisional authorization (`UNAuthorizationOptions.provisional`, iOS 12+) delivers quietly to Notification Center with no prompt; the soft ask later asks for the full permission (Lock Screen, sound) and the system prompt follows Turn on. Android 13+ (`POST_NOTIFICATIONS`) has no quiet tier, so it asks at that same moment (build note).
- **Message the founder, the Pool team chat:** iMessage's group thread (one name above each sender's first bubble, the group's picture as the header) and Messages' pinned conversation at the top of the list.
