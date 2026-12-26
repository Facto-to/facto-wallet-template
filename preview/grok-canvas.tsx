// A small stand-in for Grok's "grok/canvas" kit, enough to run the wallet in a normal browser. It answers every Facto call from
// sample-data.json. What you save lasts until the page is loaded again. Behaviour on a real phone in Grok can differ.
import { createElement, useEffect, useRef, useState } from 'react';
import sample from './sample-data.json';

export { useEffect, useRef, useState };

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

// The wallet reads rates and limits from the terms in Facto's answers, which Facto writes in Chinese whatever the wallet's language.
// The sample data holds plain values; these are the four phrases the wallet looks for.
const PERIOD = { month: '每月', 'half-year': '每半年', year: '每年' };
const terms = ({ cashback, first_tier, limit, spend_limit, ...rule }: any) => ({
  ...rule,
  says: [
    cashback && `返现 ${cashback}%`,
    first_tier && `${first_tier}%`,
    limit && `${PERIOD[limit.every]}最多 ${limit.most}`,
    spend_limit && `额度：${spend_limit}`,
  ].filter(Boolean),
});
const payment = ({ cards, campaigns }: any) => ({
  cards: cards.map((card) => ({ ...card, rules: card.rules.map(terms) })),
  campaigns: campaigns.map(terms),
});

// Cards and settings changed in the wallet, kept in memory.
const save = ({ holdings = [], remove_holdings = [], profile = {} }: any) => {
  const { get_wallet: wallet, my_cards: mine }: any = sample;
  Object.assign(wallet.profile, profile);
  const known = mine.cards_to_add.flatMap(({ brand, cards }) => cards.map((card) => ({ brand, card })));
  for (const { product_id, version = null } of holdings) {
    const { brand, card } = known.find((k) => k.card.product_id === product_id);
    if (card.saved) continue;
    card.saved = true;
    wallet.holdings.push({ product_id, version, design: null });
    mine.cards.push({ product_id, name: card.tier === brand ? brand : `${brand} ${card.tier}`, tier: null, is_default: false, campaigns: [] });
  }
  for (const { card } of known) if (remove_holdings.includes(card.product_id)) delete card.saved;
  for (const [holder, key] of [[wallet, 'holdings'], [mine, 'cards']]) holder[key] = holder[key].filter((x) => !remove_holdings.includes(x.product_id));
  return { status: 'saved' };
};

const answer = async (tool: string, args: any) => {
  await wait(120);
  if (tool === 'save_profile') return save(args);
  if (tool === 'get_context') return payment(sample.payments[args.merchant ?? 'store']);
  if (tool === 'get_my_cards') return sample.my_cards;
  if (tool === 'record_event') return { status: 'recorded', event_id: `sample-${Date.now()}` };
  return sample[tool] ?? { status: 'ok' };
};

export const definePage = ({ tools }: any) => ({
  tools: Object.fromEntries(
    Object.entries<any>(tools).map(([name, { tool, args }]) => {
      const run = async (given: any) => structuredClone(await answer(tool.split('/')[1], given ?? {}));
      if (!args) return [name, { call: run }];
      let kept: any;
      return [name, { call: () => (kept ??= run(args)), refetch: () => (kept = run(args)) }];
    }),
  ),
});

// "asset:face-<key>" and "asset:icon-<key>" are pictures a Bot uploads to the Page. Here the preview server gets them from Facto's
// site. Like Grok, this gives the wallet a blob address; the wallet reads no other kind.
export const Image = ({ src, alt, width }: any) => {
  const [blob, setBlob] = useState<string>();
  useEffect(() => {
    let left = false;
    fetch(`/picture/${src.replace('asset:', '')}`)
      .then((r) => (r.ok ? r.blob() : undefined))
      .then((b) => b && !left && setBlob(URL.createObjectURL(b)));
    return () => { left = true; };
  }, [src]);
  return blob ? createElement('img', { src: blob, alt, width }) : null;
};

export const Floating = ({ children }: any) =>
  createElement('div', { style: { position: 'fixed', zIndex: 1, left: '50%', bottom: 16, transform: 'translateX(-50%)' } }, children);
