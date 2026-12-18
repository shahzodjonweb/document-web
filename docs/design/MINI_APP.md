# The app inside Telegram (Mini App)

The bot opens this web app inside Telegram, always (there is no switch; the bot keeps working
beside it): from the one button below the message field, **DOC Master mini-app** (the owner's,
2026-11-28: a reply-keyboard button, as other bots have; the menu button beside the field, with
those words, took the field's room, and is Telegram's Menu with the commands again), from the
bot's **📱 Open app** buttons, and, as before, from the editor's and deck/CV setup's own buttons.
It needs the HTTPS address on Admin → Integrations → Telegram bot. It is the same `/{locale}/app`
as the website, with a frame of its own. Nothing changes in a plain browser.

Signing in:

- **Inline buttons** open it with Telegram's launch data: `POST /auth/telegram/miniapp`.
- **The keyboard button** opens it with none (Telegram gives an app opened from a keyboard no
  initData), so "inside Telegram" also means a named Telegram client (`WebApp.platform` is
  `unknown` only in a plain browser), and the button's address carries a signed sign-in,
  `tg_launch` (document-platform `telegram/keyboard.py`, `identity.keyboard_token`: the account
  and its auth_version, 180 days). The layout takes it off the address first, then trades it at
  `POST /auth/telegram/keyboard`, replacing any other account's session in the web view. One that
  no longer works offers «Yangi tugma olish»: `WebApp.sendData('keyboard')`, and the bot sends a
  fresh button (Telegram closes the app). The bot sends the button at /start, once to every chat,
  and again before it ages out.

Sources: core.telegram.org/bots/webapps (the Web App API) and the TelegramUI kit's tokens,
researched 2026-11-27.

## Opening: one loading screen

Opening takes a few steps (the page from the server, the frame, signing in, the account's
language, a start screen), and each would draw a screen of its own. Inside Telegram one screen
stands over them all (owner, 2026-11-28: "one loading screen instead of 2–3 glitching screens"):

- Telegram's own placeholder: the app calls `WebApp.ready()` once, only when its first screen is
  in place with its data (`layouts/default.vue` `finishBoot`, at most 8 s after mounting).
- A splash for a client that shows the page sooner: `server/plugins/telegram-script.ts` adds,
  on `/{locale}/app` pages only, a before-paint check (`#tgWebApp…` in the address or
  sessionStorage, `tg_launch`, or a `WebApp` with initData or a named platform) that sets
  `html.tg-boot`, and a full-screen splash (the icon and a spinner) in Telegram's background
  and button colours from the address. `finishBoot` removes the class.

A plain browser sees no splash.

## Frame

- Telegram draws the top bar (the bot's name, Close, the ⋮ menu) and Back. The app draws no
  sidebar, top bar or logo (`layouts/default.vue`, `html.tg-app`, `assets/css/miniapp.css`).
- **Three places** in a bar of the app's own: **Home** (`/app`, the bot's main menu as a screen),
  **Tasks** (`/app/jobs`) and **Profile** (`/app/account`: plan and weekly limits, Plans and
  payment, Invite friends, Settings, Language, PDF editor, Prompt guide, Contacts and support).
  The bar shows on those three screens only; switching places replaces history and taps a
  selection haptic.
- **Back is Telegram's.** Every other screen turns on Telegram's Back: it returns the way the
  customer came, or, opened straight from the chat, to the place the screen belongs to (a task →
  Tasks, Plans/Invite/Settings/Help/Guide → Profile, anything else → Home). In-page back links
  are hidden. A screen a bot button opens on its own (the editor, deck and CV setup) keeps
  Telegram's Close until the customer moves inside the app, as those screens run Back for their
  own sheets.
- **The main action is Telegram's button at the bottom** (`usePrimaryAction`): a tool's
  Check, then Start; a result's Save to phone. The page's own button gives way to it. It is
  shown disabled, never hidden, while the step cannot run, so the page does not jump.
- **Settings** is also in Telegram's ⋮ menu (SettingsButton). Coming back from being minimised
  (`activated`) reloads the account, as a task may have finished or a plan been paid.
- Inputs are at least 16px (iOS zooms otherwise); the page does not bounce past its ends.

## Colours

The customer's own Telegram theme, followed live (`themeChanged`): its page and card colours,
main text, links, separators and buttons are written into the app's tokens
(`useTelegramApp` `applyTelegramTheme`), and Telegram's header, background and bottom bar are
set to the page colour by key, so they follow the theme too. Secondary greys and danger stay the
app's own. Every text colour is held to 4.5:1 on what it sits on: a Telegram colour short of it
keeps its hue and is darkened or lightened just enough (Telegram's default blue under white
text is 4.2:1 in light and 3.5:1 in dark). The website's theme picker is hidden inside Telegram.

## Language

The bot's buttons open one address for everyone, so inside Telegram the **account's language
leads**: the app moves to it after signing in, and never rewrites the account's language from
the address (the website does the opposite). Profile's Language row changes both.

## Results reach the chat

As the bot's would, a task started inside Telegram (a tool, an AI document; the editor and the
deck editor already did) asks for `deliver_to_chat`, so the file arrives in the chat even if
the app is closed; the result screen says so. Telegram must be allowed to write to the person
first (`requestWriteAccess`, asked only of someone who never started the bot).

**Saving to the phone.** A download link does nothing in a phone's web view, and a PDF opened in
it has no way back. Telegram saves the file itself (`WebApp.downloadFile`, 8.0+) from a link
that needs no session: `POST /artifacts/{id}/link` signs one result of one account for five
minutes, stops when the account signs out everywhere, and the download answers Telegram Web's
origin. On older clients only Send to chat is offered.

## Links

A link to another site opens in the phone's browser (`openLink`), a t.me link inside Telegram
(`openTelegramLink`), with the app left open. Payment pages already open outside (inPAY); since
Bot API 10.2 Telegram's methods do not work on another site inside the web view.

## Opening a screen directly

`t.me/<bot>?startapp=<name>` (once the owner sets the bot's Main Mini App in @BotFather) opens:
`tools`, `jobs`, `plans`, `invite`, `settings`, `help`, `profile`, `create_pdf`,
`create_slides`, `create_cv`, `scan`, `ielts`, `ielts_writing`, or `job_<id without dashes>`.
Anything else is Home. `ielts` and `ielts_writing` show IELTS only to the accounts it is shown to
(`GET /ielts/config`); others see that it is not open for them.

## IELTS preparation

`/app/ielts…` (components/ielts/, locales/ielts.ts, assets/css/ielts.css) is the bot's IELTS hub
for the accounts it is shown to: a Home card and a menu entry appear only then. The hub (three
questions the first time, the essay check, the library by skill, the student's bands), the
check itself (task, question, a typed essay with a word count and an exam timer, or photos and
files read into the box first), its result (bands, the marked essay, notes, better words, the PDF)
and the library. Telegram's Back walks the check's steps, then leads to the hub. Inside Telegram
the check's report comes to the chat too (`deliver_to_chat`), the bottom button sends the essay
and saves the PDF, and library PDFs are saved by Telegram from a short-lived link
(`POST /ielts/library/{slug}/{part}/link`). `npm run test:ielts` covers it.

## AI categories on Create

AI PDF and AI Slides open with the bot's category lists (`GET /studio/categories`, behind
the owner's switch at /ops/categories): the same items, names and order, each a `.tg-cell`
with a tile, its line and a chevron; a group opens its own list; Boshqa is today's form. A
category's screen shows its own instructions (the bot's prompt, no emoji), the description,
files where it takes them (`ai_source`: PDF, Word, TXT), an example, the language and the
weekly line. Telegram's main button is Create, one tap that makes, quotes and sends it; the
review shows only when it has something to say (the weekly limit, a clamped count). Telegram's
Back walks up category → group → list before it leaves Create. With no list from the server,
Create is today's form. In a browser the page draws its own button and back link.

On Home, AI PDF and AI Slides are shown as categories too (owner, 2026-11-28): the card says
«Qanday PDF/taqdimot kerakligini tanlang — tezda tayyorlab beramiz» and lists the kinds, two to
a row (`studio/CategoryShortcut.vue`), each a link straight to its place on Create:
`?category=`, a group's list `?group=`, Boshqa `?other=1`. The lists are read with the rest
while the app opens on Home, so the card is whole when the loading screen lifts; a service
with no list keeps its one card.

## Known limits

- Telegram Web (web.telegram.org) runs the app in an iframe, where browsers may refuse the
  session cookie as third-party; phones and Telegram Desktop are unaffected.
- Telegram's launch data is accepted for five minutes after opening; after that the session
  cookie carries the customer. A cleared cookie needs the app reopened from the bot.
- Not checked on real iOS/Android/Desktop clients yet; `tests/mini-app.mjs` drives a recorded
  fake of Telegram's object.

## Checks

`npm run test:mini-app` (needs the build served on :3002, or `MINI_APP_WEB_ORIGIN`), and
`npm run test:categories` for the category picker (`CATEGORIES_WEB_ORIGIN`).
