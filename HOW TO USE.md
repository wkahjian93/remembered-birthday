# Customer Relationship App: how to use it

**The problem:** your birthday wishes sound like every other agent's, so customers reply "thank you" and the conversation stops.
**The fix:** each wish carries a poster with your face, mentions 2 things that customer actually cares about, and ends with one specific question, so they reply with real news instead of "thanks".

## One-time setup (5 minutes)

1. **Open the team app on your phone:** https://remembered.dwz-rooms-server.workers.dev
   - Sign in with your email and the 6-digit code sent to you. You stay signed in for 7 days. Only emails your team leader has approved can get in.
   - **There is no password**, so there's nothing to forget or reset: each time you sign in, a new code goes to your email. No code? Check spam, or ask your team leader to check your email is on the team list.
   - Open it in Chrome (Android) or Safari (iPhone), then **Add to Home Screen**. It opens like an app with its own candle icon.
   - Your customers and photos stay on your phone only. AI is paid for by the team, with daily limits, so you don't need your own key.
2. In the app, tap **Me**:
   - Choose your face photo (clear, front-facing, just you).
   - **Best poster:** add **My cake photo**, a photo of you holding a birthday cake on a plain background. Tap **Choose my cake photo**, or **Make one with AI from my face photo** (uses 1 of your daily AI pictures, done once). The app removes the background, so you stand on the poster holding the cake. If the background isn't plain, the photo goes in a gold arch frame instead.
   - Enter your name and sign-off (e.g. `Kah Jian · REDEFINE`).
   - Tap **Save my details**.

**For the team leader:** add a teammate in Cloudflare under **Zero Trust → Access controls → Policies → Remembered team → Include → Emails**. Change daily limits in `server/wrangler.toml`, then redeploy. To update the app, edit `docs/index.html`, commit, and redeploy the Worker from `server/` (GitHub Pages is switched off).

## Every birthday (about 2 minutes)

1. **Birthdays** tab: customers are sorted by whose birthday is next. Tap **Create poster**.
2. Pick colours, pattern and artwork style (or leave them on Auto), then tap **Create birthday poster**. The AI artwork takes 30–90 seconds.
3. Read the poster and message, and edit any word. Tap **Update poster with my edits** if you changed the poster line.
4. Tick the 3 checks (nickname, facts, your face), then **Share poster + message** → WhatsApp → the customer. Nothing sends until you tap send in WhatsApp.
5. Tap **Mark as sent**. Next year the app will avoid repeating the same topic.

## Animated poster (optional, the biggest "wow")

The poster shows you holding a birthday cake out to the customer, with "from <your name>" under their name, so it's clearly **their** birthday and **your** wish. With an OpenAI key, the AI paints you holding the cake (pose: **Presenting a cake** or **Singing to them**). Without a key, the Quick design shows your photo with a cake beside it and a speech bubble.

1. After creating the poster, scroll to **Animated poster**.
2. Leave **Add a soft music-box tune** ticked (an original tune, so there are no copyright issues), then tap **Make animated poster**. It takes about 8 seconds. **Keep the screen open** while it works.
3. Watch it. In **Before you send**, choose **Animated poster**, tick all 4 checks, then **Share animated poster + message** → WhatsApp.

Optional: open **Use my own voice instead of music** to record or upload a short voice note. It replaces the tune.

If your phone makes a **WebM** video (some Android browsers), the app warns you. If WhatsApp won't send it, choose **Poster image** instead.

## Three occasions

On **Create**, pick the occasion first:

| Occasion | When | What the poster shows | The message |
| --- | --- | --- | --- |
| 🎂 **Birthday** | Their date of birth | You holding a cake (your cake photo) or a drawn cake | Mentions 2 things they care about, ends with a question |
| 🤝 **Policy anniversary** | Each year from the **policy start date** (add it under Customers → Edit) | "Thank You", a gold laurel medal with the years together | A sincere thank-you for N years of trust. It never says why they bought, what the policy covers, or offers anything. |
| 🧧 **Chinese New Year** | The coming New Year (2027: 6 Feb, Year of the Goat) | 新年快乐 in gold, red lanterns, mandarin oranges and ang pao, zodiac medal | A personal blessing tied to what they care about, wishes only, no promises |

### Two more, any time something happens

| Occasion | When | What the poster shows | The message |
| --- | --- | --- | --- |
| 💙 **Claim done** | Right after a customer's claim is settled | "Take Care", calm emerald with soft lights, a gold heart; you with hand on heart or bringing a fruit basket. No balloons or confetti. | Gentle care for their recovery (or their family's). Never names the illness, hospital or amount, and the **poster never mentions the claim**, because others may see it. Ends by asking how they are. |
| 🎉 **New policy** | A customer starts a policy with you | "Thank You" either way. **First policy:** a thank-you handshake and gold heart. **Bought again:** "Thank you again" + years-together medal. | Thanks them for their trust and says you're there whenever life changes. Never describes the plan, coverage or premium, and never asks for referrals. |

- Choose the occasion on **Create**, or open a customer (tap their name) and tap **💙 Claim done** / **🎉 New policy**.
- **Claim done:** pick the claim type (Hospital stay, Surgery, Accident, Critical illness, Other), whether it was for the customer or a family member, the settled date, and an optional note (e.g. "resting at home"). Notes with amounts, IC or policy numbers are blocked. For a **death claim**, call or visit the family in person; the app doesn't make a poster for that.
- **New policy:** the app guesses **First policy** or **Bought again** from their earlier policy date (you can change it). Add their reason in their words if you like (e.g. "so Chloe's education is planned").
- **Brand-new customer?** Tap **+ Add them first**, save them, and you come straight back to the thank-you poster. After **Mark as sent**, the app offers to save the policy date as their client-since date, so their anniversary reminders start.

The Customers list shows each customer's next birthday and anniversary, soonest first, with a **Thank-you poster** button when a policy start date is saved. The app won't make an anniversary poster without a real start date, so it never guesses the years.

## Import customers from ePartner

**Best way: the ePartner PDF (no AI, nothing leaves your phone)**
1. In ePartner, open the Policy Listing and save it as PDF.
2. In the app: **Customers → Import from ePartner → 📄 ePartner PDF, Excel or CSV**, and pick the PDF.
3. Long names that wrap onto two lines are joined back together. If ePartner says "There are a total of 419 records" but the PDF holds fewer, the app tells you how many were cut off, so you can save the PDF again or paste the rest.

**Or copy and paste (also no AI)**
1. In ePartner, open the policy list ("There are a total of … records").
2. Select the whole table from "No." to the last row and copy it.
3. In the app: **Customers → Import from ePartner → Paste ePartner list**, then **Read pasted list**.

The app keeps only **Policy Holder, DOB, Commencement Date and Status**. Policy numbers, premiums, payment details, plan codes and Life Assured are read past and never saved, and the pasted text is cleared.

How it reads the list:
- **Policy Holder** is the customer, and **DOB** is their birthday.
- **Client since = their earliest real policy's Commencement Date**, whether it's still in force or was later surrendered or terminated. Policies that never really started don't count (Withdrawn, Declined, Freelook, "waiting for validate"), nor do policies starting after today. You never type it: the policy anniversary falls on that date each year, and the birthday, anniversary and CNY messages all say the same "N years with you", counted to the occasion's day.
- Several policies for one holder become one customer.
- Holders with **no in-force policy**, and **your own policies**, come in unticked.

Then **check before saving**. Use the filters (Needs a look / New / Updates / No change / All) and Tick all / Untick all. Dates are read as day/month/year. Rows with unreadable dates or 2-digit years must be fixed or unticked.

**Re-import a newer list** the same way: birthdays and policy dates are replaced with the new values, while your nicknames, priorities and message history are kept. Customers not on the new list are shown so you can remove them, but nothing is removed unless you tick it and confirm.

Other ways: **Excel (.xlsx) or CSV** with Policy Holder / Name, DOB and Commencement columns (same 📄 button, read on your phone), or **Photos or screenshots (AI)**: pick several at once from your photo library (up to 3 are read at the same time; tap 📷 again to add more to the same list), when you can't copy (it sends the image to the AI, so crop out what you don't need).

**One customer, many policies.** The same name and birthday is always one customer. The earliest policy is their client-since date (for the anniversary); later policy dates are kept and shown when you edit them ("Policies started: …"). If a customer is ever saved twice, the top of Customers shows **Merge duplicates**: it keeps one, with all priorities, wishes and policy dates. Adding someone by hand who already exists opens the existing one instead.

## Reminders

- **Inside the app:** every time you open it, **Coming up in the next 7 days** shows at the top, followed by **This month**. Each has a Create button. On phones that support it, the app icon shows a count.
- **Phone calendar:** **Add new customers to my calendar** creates yearly birthday and anniversary entries that remind you 3 days before and at 9am on the day. **Full calendar + monthly summaries** also adds a summary on the 1st of each month. On iPhone, import into a new calendar called "Customers" so you can replace it later.
- **Cloud sync (team link):** your contacts, 定联 prospects and Me details are saved on the REDEFINE team server under your sign-in email, so your phone, iPad and laptop show the same list, changes on one appear on the others within about a minute (or tap **☁️ Sync now** under **Contacts → ☁️ Sync & backup**), and deleting the app or changing phone loses nothing: sign in again and everything comes back. Only you can see your own list. If two devices change the same contact, the later change wins. A **Download backup** file is still a good extra copy. The OpenAI key and push-notification settings stay on each device.

## 定联 (Routine Engagement)

**The problem it fixes:** agents give up on 定联 because recording is tedious and nobody tells them who to talk to next, so prospects go cold and get lost.

Open the **定联** tab. The red number on it is how many prospects are due. **Search** is always at the top: type 2–3 letters of a name, remark or last chat.

**Today** (5 minutes a day)
1. The ring shows today's target, **3 D · 3 C · 2 B · 1 A** (smaller if a group has fewer people), plus your 🔥 streak.
2. Below are the exact people to talk to: overdue first, ⭐ favourites on top, each with a chat idea.
3. After chatting, tap **✓ Talked**, then pick the platform and a one-tap note (*Replied story, Commented post, Liked post, Chatted, Sent info, Festival greeting, Voice note*) or type your own. You can change the date if it was yesterday.
4. Finish all of today's chats for confetti 🎉. Talk first, open later: **no sales intention** in 定联 chats.

**How often each group comes back:** A every week · B every 3 weeks · C every 6 weeks · D every 8 weeks.

**All prospects**
- Group counts plus filters: **All · Due · ⭐ · A · B · C · D · Talked this week**, showing 20 at a time with **Show 20 more**.
- **✓ Talked** on every row, so you can chat with anyone **before they're due**. It simply resets their next date.
- **Sort**: Due first · A–Z · Recently talked. Each prospect takes one line, so about 9 fit on a phone screen.
- **While selecting, search to tick**: type a name in the search box, tick them, then type the next name. Your ticks are kept. **☑ Selected (N)** shows everyone you've ticked before you act.
- **☑ Select many**: tick people, or **Select all**, then in one go **✓ Talked** (same platform and note for everyone, e.g. Instagram · Commented post), **Group** (move all to A/B/C/D), **⭐**, or **🗑** (asks first).

**Adding prospects**
- **+ Add prospects**: type or paste names, one per line, and pick the group. Duplicates are skipped.
- **📷 Photo / screenshot**: WhatsApp chat list, contacts, followers, name card or handwritten list. The AI reads **names only**, and you check them before they're added.

**Prospect details** (tap a name)
- **✓ Log a chat**, any time.
- Group A/B/C/D (you decide), ⭐ favourite, name and remark.
- **Results**: Opened, Presented, Closed (with **ANP in RM** and **NOC**, and any date up to today).
- **After recording Opened** (appointment made): the app offers **📅 Add to REDEFINE Calendar**, with the appointment pre-filled ("Appointment: name", plus the date and time you pick). Check it and tap Add in the calendar.
- **After recording Presented:** the app offers **🎙 Record in REDEFINE On Field**, so you can speak your meeting notes and build their client farm. On Field opens ready for that person: their own farm record if the name matches exactly, otherwise a new client with that name (you can still pick someone else under "Which client?").
- **History, with Edit on every chat and result.** Fix a wrong ANP, NOC, date, type or note, or delete a record that was saved by mistake. Each change asks you to confirm.

**Since you started** (bottom of All prospects): total prospects opened, presented and closed, NOC and ANP, closes by group, and a **Closed cases** list showing who closed and which group (A/B/C/D) they were in when they closed. Tap a name to open them.

**This week**: chats, active days, opened, presented, closed, NOC, ANP, plus **badges** (5 active days, 30 chats, 3 upgrades, 3 opens/presents, a close) and **🏆 Team ranking by chats**. The ranking counts effort, never sales.

**Pop-ups** (Reminders box on the Today screen): tap **🔔 Turn on pop-ups**, pick the time for your daily reminder, and keep the **9pm nudge** on if you like. The pop-up says how many prospects are due, plus customer birthdays and anniversaries today. Use **Test in 15 s** to check it. iPhone: add the app to your Home Screen first. Names never leave your phone; only counts are used.

**For the Group Manager:** **Team 定联 (numbers only)** at the bottom of Today shows each agent's chats, days, open, present, close, NOC and ANP for this week and last week.

## Clients

- The **Clients** tab is your client list. ePartner imports and every 定联 close land here. A person can also be saved with another category if you need it: **💼 Client** (bought a policy through you), **📝 Nominee** (nominated by one of your clients), **🔗 Referral** (referred by a client or another contact), **🎯 Prospect** (someone you are approaching) or **😊 Friend**.
- **Add a contact:** pick the category first. Nominees and referrals can note who nominated or referred them. Only clients have policy dates. A client can be saved before you know their birthday; the app shows "No birthday saved" until you add it (no birthday, no birthday reminder or poster).
- **Change a category** (e.g. a nominee buys a policy): open them, tap the new category, Save. It's the same record, so their priorities, wishes and history stay, and the change is noted ("History: Nominee → Client"). When someone becomes a Client the app offers a thank-you poster for their first policy. Marking a New policy poster as sent for a non-client also offers to make them a Client.
- **All clients:** filter by category (only categories you use are shown), **Sort: Next occasion first · Name A–Z · Birthday Jan–Dec** (with month headings), and **Birth month** to see one month only.
- **Birthdays only / Anniversaries only / Both:** the switch at the top of Clients changes Coming up, This month and All clients (with Anniversaries only, the month sort and month filter use the policy date). The app remembers your choice.
- **🔔 Lock-screen pop-ups (like WhatsApp):** turn them on right at the top of Clients. Pick the pop-up time and what to be reminded about (🎂 Birthdays, 🤝 Anniversaries or Both). You get a pop-up the day before and on the day, even when the phone is locked; it shows how many, never names. **Test in 15 s** checks it. iPhone: first Share → Add to Home Screen, open the app from that icon, then turn pop-ups on (iOS 16.4 or newer). Each phone or iPad is turned on separately.
- **Coming up keeps them apart:** **🎂 Birthdays** (all categories) and **🤝 Policy anniversaries (clients)** are separate boxes, for the next 7 days and for this month. Anniversary and claim posters are for clients only.

## Priorities, search and 中文

- **✏️ Priorities** sits beside Wish / Skip in Coming up (gold "Add priorities" when the customer has none). On Create, the "No priorities yet" warning is a button: tap it, add 1–3 things, Save, and you're back on Create.
- **Search on Create:** type part of a name above the Customer list.
- **中文:** on Create, choose **Poster and message language → 中文**. The poster headline (生日快乐, 感谢有你, 新年快乐, 保重身体, 感谢信任), speech bubble, poster line and WhatsApp message are in Chinese. With team AI the message is written in natural Malaysian-Chinese style; without AI a Chinese template is used (priorities are quoted as you typed them). The app remembers your choice.
- **中文 message for the client, any poster:** under the WhatsApp message, tap **中文 message** (or **English message**). Only the message is rewritten; the poster stays as it is. **Write a different message** keeps the language you picked.

## 定联 and customers, linked

- A 定联 prospect with the same name as a customer (remarks in brackets are ignored) shows **👤 Also your customer** with their birthday and anniversary, and **Open customer**.
- A customer who is also a 定联 prospect shows **🤝 Also in 定联: Type B · last chat …** with **Open in 定联**.
- **A 定联 close goes straight into your client list.** Record **Close** and the person is added to **Clients** (or moved there if they were saved as a nominee, referral, prospect or friend), with the close date as a policy date. Then tap **🎂 Add birthday** (if missing) or **🎉 Thank-you poster for the new policy**.

## Hundreds of customers: what you see

- **Coming up in the next 7 days** (top of Customers): who to decide on, each with **🎂 Wish** / **🤝 Thank** (make the poster) or **Skip** (no more reminders for that occasion this year, with Undo). Undecided people come first; a busy week shows 5, with the rest folded below.
- **This month** shows the totals, with the full list folded when it's long.
- **📥 Import from ePartner** folds away once you have customers.
- Two tabs at the top of Customers: **Coming up** (the reminders above) and **All customers (N)**. The **📋 View all N customers** button does the same.
- **All customers**: search (name or what they care about), filters **All · Next 30 days · This month · Not wished yet · 🔕 Reminders off**, 20 at a time. Each customer takes one line (next date, name, 🎂/🤝 days to go, ✓ wished or – skipped), so about 9 fit on a phone screen. Tap the name to edit, **Poster** to make the next occasion's poster.
- **Turn reminders off for one customer**: Edit, then untick **🔔 Remind me about this customer's birthday and anniversary**.
- **Pop-ups** only count customers you haven't wished or skipped yet, with reminders on.

## Adding a customer

- **Nickname, date of birth and at least one priority** are needed. Gender is optional.
- Write priorities as short phrases that fit "I remember…":
  `Chloe starting Primary 1 next year` · `the Penang Bridge half marathon` · `saving up for a first home`
- **Never** enter IC numbers, policy numbers or medical details. The app blocks anything that looks like an IC number.

## What the app does with messy data

| Situation | What happens |
| --- | --- |
| Missing nickname or DOB, future DOB, impossible date | Won't save, and tells you what to fix |
| No priorities | Saves after asking you, and warns that the wish will be generic |
| Born 1 Jan – 20 Feb | Chinese zodiac left blank, because Lunar New Year varies and the app won't guess |
| No API key / AI fails | Falls back to the Quick design + template wording and tells you why |
| Edit, delete, restore backup, replace photo or key | Asks you to confirm first |
| Recording under 3s, over 60s, unreadable or very quiet | Rejects it or warns you, and asks you to record again |
| Poster changed after the animated poster was made | Old video is discarded, and you tap "Make animated poster again" |
| Microphone blocked | Tells you how to allow it, or to upload a voice note instead |

## Good to know

- **Feel:** buttons press down when tapped, tabs fade, and pop-up boxes slide up; a box that closes when you tap outside can also be swiped down. Phones set to Reduce Motion get no animation.
- **Privacy:** on the team link your contacts and Me details sync through the REDEFINE team server under your email (only you see them); the OpenAI key stays on the device. Nickname, birthday, priorities and your photo are sent to OpenAI only when you tap Create. PDF, Excel, CSV and paste imports are read on the phone. Use **Backup & restore** monthly, because clearing browser data erases the list.
- **Cost:** you pay OpenAI per image and per message. Check current prices on OpenAI's pricing page. Medium quality is the sweet spot.
- **Models:** default is `gpt-image-2` for images and `gpt-5-mini` for writing. You can change both in **Me** if OpenAI renames them.
- **Kelly** is a made-up example customer. Delete her once you've added real customers.
