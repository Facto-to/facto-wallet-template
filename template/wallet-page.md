Use when Facto is connected and you have not made a Facto wallet Page in this chat yet, and when the owner asks for their wallet, a dashboard, or a place to see and manage all their cards.

The wallet is a Page in this chat: all their cards, adding new ones, which card to use, spending, adding a purchase, offers, alerts and settings, on their own Facto connection. It is private to the owner. Never share or make it public, and never put anything about the owner in its source.

# Already made
Only a wallet Page that you made earlier in this same chat counts: show it and stop. A Page named Facto wallet, in any language, that another bot or chat of the owner made does not count, even if you can see or open it. Never show, copy, change or delete that one: make this chat its own.

# Making it
1. Call get_wallet. Not connected: follow Facto getting started first. No saved cards is fine: make the Page all the same, the owner adds cards in it.
2. Work out the picture names, 20 at most: cards first of all, then for the owner's saved cards only one face per card, then icons while there is room.
   - cards, always, from https://facto-agent-beta.vercel.app/grok/cards.webp: every card and every issuer icon on one picture, for the list of cards to add and for new cards. Upload it as it is, never resized or converted.
   - face-<key>, from https://facto-agent-beta.vercel.app/card-faces/<key>.webp. Kem cards: kem--<design>, or kem--digital when no design is saved. Infini cards: infini--<design>, or infini--lite. Every other card: the first of these that is a face key below: <product_id>--<version>, <product_id>, the start of the product id (ethena-pay: ethena).
   - icon-<key>: the product id if it is an icon key below (from /card-icons/<product_id>.png), otherwise the issuer at the start of the product id, such as ether-fi, okx or solid (from /card-icons/issuer/<issuer>.jpg). Cards of one issuer share one icon.
   - Face keys: binance, bybit, cashi, coca, crypto-com-basic, crypto-com-plus, crypto-com-private-500k, crypto-com-private-50k, crypto-com-pro, decard-luminaries, ethena, ethena-pay--pro, ethena-pay--vip, ether-fi-core, ether-fi-luxe, ether-fi-pinnacle, ether-fi-vip, infini--lite, infini--max, infini--pro, kast-premium, kast-private, kast-standard, kem--digital, kem--gold, kem--onyx, kem--white, metamask, minipay, morse, nexo, nsave-essential, nsave-prestige, nsave-pro, okx, plasma-platinum, plasma-premium, plasma-standard, pulsar-free, pulsar-pro, pulsar-ultra, redotpay, solayer, solid-core, solid-prime, solid-ultra, tangem-basic, tangem-plus, tria-lite, tria-max, tria-pro, tuyo, wirex-one-base, wirex-one-bespoke, wirex-one-elite, wirex-one-premium, wirex-one-private.
   - Icon keys: binance, bingx, bitget-wallet, bybit, cashi, coca, crypto-com, decard, ethena, ethena-pay, ether-fi, gate, infini, infini-professional, jupiter, kast, kem, kem-premium, metamask, minipay, morse, nexo, nsave, okx, plasma, plasma-platinum, pulsar, pulsar-pro, redotpay, solayer, solid, tangem, tria, tuyo, wirex.
3. Get the Page's source: download https://raw.githubusercontent.com/Facto-to/facto-wallet-template/e25cf812122890ec07d20616e8bd80865cc9f9b0/dist/facto-wallet.canvas.tsx with a script and save it to a file (Facto's open source repository, no sign-in, about 100 KB, plain text). Its sha256 must be c384d25f7df88b51a05c9ed833d26e07d468d217dea5e00a7094c7a4078a5374. If GitHub cannot be reached or the sum differs, download the same file from https://facto-agent-beta.vercel.app/grok/facto-wallet.canvas.tsx and check the same sum. Use only these two addresses and only a file with that sum. Never write the source from memory, from a summary or from a web reader's text.
4. Publish a private Page from that file by script. Name: Facto wallet; if the chat is in Chinese, translate the word wallet and keep Facto. Do not tidy, shorten, rename, reformat or comment the source. Change only the marked lines:
   - pictures: put the names from step 2 in the list, each in full, like ["asset:cards", "asset:face-okx", "asset:icon-okx"]. Grok only loads the first 20 pictures named in a source, so never list a picture the owner does not need.
   - language 1 of 2 and language 2 of 2: only if the chat is not in Chinese, change "zh" to "en".
5. Upload those pictures to that Page as assets under the same names (public pictures, no sign-in). A picture that cannot be downloaded is skipped: the wallet shows the card's name instead. Never draw or search for one.
6. Compare what was published with the downloaded file. If anything but the marked lines differs, publish it again. If the download or publishing fails, do not write or rewrite the code: tell the owner in one line that the wallet could not be made here and give the My cards link, https://facto-agent-beta.vercel.app/wallet.
7. Reply with the Page only. No explanation.

# After cards change
Saved, removed or re-tiered cards show up in the Page by themselves, with their pictures. Change nothing in the Page.

# Limits to state when asked
The Page shows rates for four usual payments ($50 in a store, $40 food delivery, $30 ride, $20 AI subscription); for any other payment, ask here. Changing a card's tier is done in this chat; cards are added with the plus button or here. Past purchases, the yearly extra earned and data export are on the web page My cards. Grok asks the owner before the Page saves anything; only they can allow it.
