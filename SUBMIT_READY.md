# SUBMIT_READY — ETH Tomorrow

- Slug: `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`
- Judul: ETH Tomorrow: Sharpest Price Call Wins — $2, 3 paid (1st $1.30)
- Deadline: 10 Des 2026 07:00 WIB; blind R1 9 Des 15:00 WIB — submit sebelum itu.
- Line final (129 karakter, 131 bytes, 1 kalimat, ≤240):
  > Long ETH tomorrow — the Fed announces its rate decision with ETH oversold at $1,430 after a 14% weekly slide; wrong below $1,381.
- Harga live dipakai (cek 9 Des 2026 ~08:30 WIB): ETH ~$1,430 — CoinGecko
  $1.427,35 (01:29 UTC), Finnhub 1428,74 USDT (01:25 UTC), CoinGlass $1.434,9.
  7d -13,8%, RSI harian ~28 (oversold), support S1 $1,381, pivot/resistance
  $1,466–$1,500. Katalis: pengumuman keputusan suku bunga The Fed besok 10 Des
  (FOMC 9–10 Des). Invalidation $1,381 < harga $1,430 — konsisten LONG.
- Local eval (LOCAL EVAL, bukan DEV/server): v1 LONG 25/25 vs SHORT 24/25 →
  final 25/25 (seri skor, presisi + spesifisitas naik; iterasi berhenti).
  Detail: `../LOCAL_EVAL.md`.
- Kit check (kit bundle af8c6b26): 4 passed (competition_open, snapshot,
  license_osi, entrypoint), 2 skipped, 1 failed = `transcripts_present`
  (placeholder — transcripts asli dibundle parent). 5 cek "at submission"
  menunggu repo GitHub dibuat + push.
- Determinisme: 3x run `node main.ts`, hash `/output/entry.txt` identik:
  `a149793aa3c0e144b2d6cd4b9443df8de94bccecf9240fed43a151c4e0a9a12f`
- Repo lokal: `~/workspace/makefun/new-bounty-watch/sweep-20261209-0822/entries/eth-tomorrow/`
  (main.ts, README.md, LICENSE MIT, .makefun/owner.json wallet 2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa;
  4 files, 4.962 bytes; git commit 0a50e49)
- Nama repo GitHub yang diusulkan: `eth-tomorrow-call` (owner jehan771)
- README berisi 3 badge make.fun sebagai link (owner jehan771) + About:
  website https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4, topik makefun.
- SIAP push + submit. Instruksi transcript dari RULES.txt (Enter):
  bundle transcripts builder + parent/koordinator (`node cli/makefun.mjs bundle
  --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz`
  + run-record flags lengkap: --prompt-file verbatim, --prompt-origin,
  --prompt-via, --parent-session, --mcp none, --harness Muse --harness-version 1.3
  --provider ipnext --model ipnext/avocado-5.17-v2 --effort default),
  lalu `check --kit <kit> --repo <repo> --transcripts transcripts.tar.gz`,
  lalu submit escrow pakai --keypair:
  `node cli/makefun.mjs submit --competition u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4 --repo-url https://github.com/jehan771/eth-tomorrow-call --commit <sha> --title "ETH Tomorrow Call" --bundle transcripts.tar.gz --keypair ~/workspace/makefun/makefun-keypair.json`
  (perintah submit dijalankan PARENT, bukan builder).
