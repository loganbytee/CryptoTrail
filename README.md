# TrailSync

TrailSync is an intentionally imperfect solo project that blends a personal activity journal with occasional blockchain checkpoints. The goal is to capture the feel of a developer tracking both analog life (daily logs, tasks, mentions) and occasional Web3 experiments (token snapshots, chain reflections) while keeping everything in a calm, hobbyist cadence.

## Vision
- keep the interface light and text-first so it can sit alongside other journals.
- introduce optional tokens/blocks that let me note when a crypto observation or new protocol idea showed up.
- export curated timelines for things like habit streaks or research nights.

## Planned components
1. **Daily entries module**: simple templated markdown files for each entry with mood, focus, and follow-ups.
2. **Trail recorder**: small script that merges highlights from the journal with lightweight metadata (weather, energy, tokens, wallet snapshot) to create shareable digests.
3. **Web3 touchpoints**: tracker for on-chain experiments, guild notes, and wallet-state reminders that connect to the journal via tags.
4. **Utility infrastructure**: few helper scripts for date parsing, snippet templating, and burn-down planning.

## Stack ideas
- Markdown-based entries for portability
- Node.js + TypeScript for the tooling prototypes
- Plain JSON / YAML metadata for the recorder
- Minimal CLI glue so I can run in a cozy terminal when inspiration strikes

## Running locally
This is a doc-only snapshot; the scripts will stay illustrative and are not actively run yet.

## Tooling sketches
- `scripts/create-entry.ts` can scaffold a markdown entry and stay super light on dependencies.
- `scripts/generate-digest.ts` and `scripts/list-entries.ts` show how metadata can be collected and sorted for summaries.
- `scripts/tag-mapper.ts` is an experiment to surface the Web3 or habit tags that appear most often.
- `data/entries` plus `data/web3-snapshot.json` house the small fixtures that the helpers consume.

## Next steps
- sketch out the directory layout for `entries`, `scripts`, and `data` holdings
- start modeling a simple recorder script that outputs digested journal pieces
- small helper scripts to create entry stubs and timeline summaries

*TrailSync grows in small, intentional steps.*
