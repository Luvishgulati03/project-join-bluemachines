# An application that got out of hand

A local, interactive application concept by Luvish Gulati for a conversation with Blue Machines. It is **not** a Blue Machines product, an internal platform view, or a live voice-agent integration.

## Run it

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, or visit the [published experience](https://luvishgulati.com/blue-machines-outreach/). `npm run build` checks TypeScript and produces a static `dist/`; `npm run preview` serves that build. No API keys or backend are needed. The optional Orb uses the browser's own speech synthesis if enabled.

## What to try

1. Start at the intro and follow the path: six short lessons, each with one interaction and an earned block.
2. Blocks collect in the tray at the bottom and persist in local storage. "skip to the end" pre-fills them and opens Flow Studio.
3. In Flow Studio, run the sample call, then switch on CRM failure and run it again. The trace hands off instead of inventing an order status.
4. Optional side stops: the Orb (scripted, browser speech only) and a redesign idea page.
5. The job page has the CTA and links. The floating "talk to henry" button opens Henry in a new tab.

All sample calls, variables, outcomes and UI data are illustrative. Nothing is sent to a remote service.

## Edit the content

All copy lives in `src/content/`:

- `site.ts` intro, top bar, footer
- `path.ts` units, stops, path labels
- `blocks.ts` earned blocks
- `lessons.ts` lesson copy, prompt wall, quiz questions, GetVocal strip
- `henry.ts` facts about Henry
- `flow.ts` Flow Studio graph, sample calls, explanations
- `orb.ts` orb prompts, scripted replies and workflows
- `job.ts` final page and cards
- `redesign.ts` redesign idea page (placeholder content)
- `links.ts` outbound URLs

Colours live only in `src/styles/tokens.css`. Before sharing, verify the résumé URL and all personal claims against the latest résumé. Do not put client data, credentials, or unapproved company material in this repository.

## GitHub Pages

The included `.github/workflows/pages.yml` builds and deploys to GitHub Pages on pushes to `main`. Pages is enabled for [this repository](https://github.com/Luvishgulati03/blue-machines-outreach), and the live URL is [luvishgulati.com/blue-machines-outreach](https://luvishgulati.com/blue-machines-outreach/). `HashRouter` and Vite's relative base make deep links work without server rewrites.

## Public context

The concept was informed by [Blue Machines' public website](https://bluemachines.ai/), its [role description](https://onboarding.bluemachines.ai/pre-joining/the-role), and its [systems-thinking introduction](https://onboarding.bluemachines.ai/pre-joining/systems-thinking-intro). These sources are context, not a claim about Blue Machines' private architecture. The chapter about GetVocal is grounded in Luvish's résumé-described work on client-facing voice agents using that platform; it does not claim he built GetVocal itself.
