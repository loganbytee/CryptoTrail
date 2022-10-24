# Entry Workflow

The diary entries should stay simple:
- create a markdown stub per day with a title, mood, energy, and a small checklist.
- keep a matching `.meta.json` file that lists the same mood/energy values plus any tags.
- keep everything in the `entries` folder so I can browse them without opening a heavy app.

When I want a digest, I run `generate-digest.ts` or another helper script; it reads every metadata file, sorts them by `date`, and outputs a roll-up string. The diff between a raw entry and the metadata is intentional—metadata files let me build visualizations or share with friends without sending the entire entry text.

Extras:
- the helper scripts live inside `scripts/` so I can keep the logic separate from the hand-written notes.
- `data/entries/` is a quick bucket for drafts, exports, or snapshots that I can share.
