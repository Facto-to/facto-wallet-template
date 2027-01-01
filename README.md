# Facto Wallet for Grok Bot

A credit and crypto card wallet that opens inside a Grok Bot chat. It shows every card you saved in Facto, which one pays the most back for a purchase, and how much extra you earned by using it. This repository holds the source of that wallet and the instructions a Bot follows to build it.

![Four screens of the wallet with sample data: my cards, extra earned, worth a look, and one card](docs/screens.png)

<sub>Sample data. Rates and offers in the picture may be out of date.</sub>

## Features

- **My cards.** The real card faces in a stack, your everyday card in front, and the card to use now above them. Tap a card for its spending, rates, limits and offers.
- **Extra earned.** What you got back this month beyond what your usual card would have paid.
- **Worth a look.** Offers with the amount still left, benefits that changed, and where each card pays more.
- **Settings.** Region, currency, time zone, alerts and what the Bot may do.
- Add a card: search or browse every card Facto knows, choose the tier, and save several at once.
- Add a purchase, and undo it, without leaving the chat.
- The wallet's own words come in English and Chinese. The Bot picks the language of the chat.

## How it works

```
Grok Bot ──reads──▶ template/wallet-page.md ──downloads──▶ dist/facto-wallet.canvas.tsx (one fixed commit, sha256 checked)
   │
   └─publishes──▶ a private Page in the owner's chat ──calls──▶ Facto, over the owner's own connection
```

The wallet is a Grok Page: one React file that may import only from `grok/canvas`. It has no server of its own and stores nothing. Every figure comes from Facto's tools at the moment the Page is open, and Grok asks the owner before the Page saves anything.

A Bot changes three marked places in the file and nothing else:

| Marked line | What goes there |
|---|---|
| `// pictures` | The names of the owner's card pictures, 20 at most |
| `// language 1 of 2` | `"zh"` or `"en"`, for the wallet's own words |
| `// language 2 of 2` | The same language, for the words Facto returns |

## Quick start

### Use it

You need Grok Bot. Open the [Facto Wallet template](https://x.ai/bot/l3IJeKWg7ZBTPDMEHg75l) and choose **Add to Grok Bot**. The Bot helps you connect Facto and save your cards, then builds the wallet in the chat.

To give the wallet to a Bot you already have, connect it to Facto with this custom connector, add the text of [`template/wallet-page.md`](template/wallet-page.md) as a skill, and ask for your wallet:

```
https://facto-agent-beta.vercel.app/mcp
```

### Run it on your computer

You need Node.js 20 or later.

```bash
git clone https://github.com/Facto-to/facto-wallet-template.git
cd facto-wallet-template
npm install
npm run preview
```

Open <http://localhost:4173>. Add `?lang=zh` to see the wallet's own words in Chinese. The preview uses made-up data, needs no account and forgets what you save when the page reloads. Card pictures are loaded from Facto's site, so without a network the cards show their names.

The preview replaces Grok's kit with a small stand-in, so check anything about scrolling, the keyboard or closing the Page in the real app.

## Project layout

| Path | What it is |
|---|---|
| `src/wallet.canvas.tsx` | The source to read and edit. The Chinese in it is the wallet's own words and the phrases it reads in Facto's answers |
| `dist/facto-wallet.canvas.tsx` | The built file that Bots download. Do not edit it by hand |
| `dist/SHA256SUMS` | Its checksum |
| `template/wallet-page.md` | The instructions a Bot follows to build the Page |
| `preview/` | Sample data and the stand-in for `grok/canvas` |
| `scripts/` | Build, check and preview |

## Development

| Command | What it does |
|---|---|
| `npm run preview` | Serves the wallet with sample data and rebuilds on refresh |
| `npm run build` | Builds `dist/` from `src/` and prints the checksum |
| `npm run check` | Fails if `dist/` is out of date, a marked line is missing, or the file uses something Grok refuses |

Grok refuses Pages that use `innerHTML`, `setAttribute`, `matchMedia`, `prefers-color-scheme`, `fetch` or `<form>`. This list comes from our own tests, so it may be incomplete or change.

### Releasing a version

1. Edit `src/wallet.canvas.tsx`, run `npm run build`, and commit `src/` and `dist/`.
2. In `template/wallet-page.md`, put that commit's full hash in the address and the new checksum next to it.
3. Add a line to the [changelog](#changelog), run `npm run check` and commit.

The address names a commit, so later changes on `main` never reach a Bot by accident. Bots also check the checksum and refuse a file that differs. A wallet that is already in someone's chat stays as it is until its owner asks the Bot to rebuild it.

## Changelog

Newest first, in Beijing time (UTC+8). Template versions are the ones Grok shows for the published template.

| Date | What changed | Template | Commit |
|---|---|---|---|
| 2027-01-01 20:44 | Fixed: a wallet opened while the chat's keyboard was still up stayed too short, so its sheets ended above the bottom of the screen. | 11 | `58e1999` |
| 2027-01-01 15:47 | Cards under What changed show short labels that fit, and the same sentence is no longer shown twice after a tap. | 10 | `b58c375` |
| 2026-12-28 13:10 | The preview in the chat always shows the card cover, without the menu bar. Tap it to open the full wallet. | 9 | `e25cf81` |
| 2026-12-26 21:02 | Add cards from the wallet: search or browse, pick several tiers of one brand, and save them at once. Region, currency and time zone are picked from lists. | 8 | `557a24e` |
| 2026-12-26 03:29 | Fixed: a new Bot could open an older wallet made by another Bot instead of building its own. | 6 | `cc04b2e` |
| 2026-12-26 02:36 | First public version. | 4 | `4a2abc1` |

## Privacy

- The source holds no personal data, and the Page is private to its owner.
- The Page talks only to Facto, through the connection the owner approved in Grok.
- When you open an issue, leave out card numbers, account details and screenshots of your own wallet.

## Limits

- The wallet shows rates for four usual payments: $50 in a store, $40 of food delivery, a $30 ride and a $20 AI subscription. Ask the Bot about any other amount.
- Changing a card's tier is done in the chat.
- Cashback figures are estimates based on published card terms. The card issuer decides what you are paid.

## Contributing

Issues and pull requests are welcome. Run `npm run build` and `npm run check` before you open a pull request, and add a screenshot from the preview if the change is visible.

## License

No license has been chosen yet, so all rights are reserved: you may read the code here, but reuse needs Facto's permission. Icons from Lucide keep their own license, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Card names, card designs and logos belong to their owners. Facto is not affiliated with or endorsed by the card issuers, the card networks or the makers of Grok.
