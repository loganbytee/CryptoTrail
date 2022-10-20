# Digest Reflection Notes

TrailSync's digest is supposed to stay lightweight. The plan right now is to keep every journal entry as a small markdown file, then collect a few metadata points (mood, energy, focus, tags) in nearby JSON files. The digest generator can merge those snippets into a timeline block that I can paste into another report or drop into a quick Twitter thread if something interesting happened.

Key qualities:
- no build scripts, just a couple of node scripts for experimenting with metadata
- entries stay readable in raw markdown so I can reread a day later with minimal ceremony
- digests should be exportable as plain text so I can copy them into a messenger or note app

Next moves:
1. write a helper that collects the metadata files and sorts them by date
2. let the helper annotate where a Web3 note had to do with wallets or tokens
3. keep a changelog of the digest behavior so I can revisit what got better vs what felt forced
