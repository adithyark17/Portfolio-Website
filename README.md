# Adi Rajesh, portfolio

A portfolio that behaves like a payment. One line leaves the rosette in the hero, passes through the work and ends in a receipt for the visit. The statement page lists everything outside work as card transactions.

## Run it

```bash
npm install
npm run dev
npm run build
```

## Change the words

All copy and links are in [`lib/content.ts`](lib/content.ts).

- `draft` entries and "To add" boxes show locally and on previews. Production hides them.
- `recommendations` hides its section in production while empty.
- `writing` appears once it has three pieces.
- `music` is the record on the home page. `wallet`, `film` and `dilemma` are the three things to play with on the statement page. All four hold stand-ins, hidden in production until `draft` comes off.
- `site.booking` turns the email buttons into calendar links.
- `public/Adithya_Rajesh_Resume.pdf` is the public résumé, without the phone number.

Numbers inside the interactive figures are made up, and each figure says so. Keep it that way.

## How it works

- `components/Thread.tsx` measures each `data-stop` section and draws the line as you scroll.
- `lib/rosette.ts` draws the pattern as one closed curve, seeded by the time of the visit.
- `components/Receipt.tsx` works out shared office hours. Nothing leaves the browser.
- Animation switches off for people who prefer reduced motion.
