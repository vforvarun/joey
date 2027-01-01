# Recording Joey's lines with Natasha (FreeTTS.ai)

Joey plays a recorded clip for any line listed in `src/data/voice.json`; other lines use the device voice.
Clips were made with the FreeTTS.ai connector (voice `en-AU-NatashaNeural`, speed 1), one request at a
time within the free daily allowance (50 a day; the terms forbid scripts and getting around limits).

Work in a scratch folder (these scripts read and write files in the current directory):

1. `npx tsx scripts/natasha/rest.ts rest.json` (run from the Joey folder, or give the full path): lines not recorded yet.
2. `python3 batch.py`: splits them into batches of ≤1950 characters (`rbatches.json`).
3. For each batch K: `python3 show.py K` prints the text; generate it with Natasha, read the
   `audio://` resource to get the mp3, then `python3 rcut.py K <mp3>`.
   rcut splits at sentence pauses, matches clips to lines by length, writes `public/voice/n-*.mp3`
   and adds them to `voice.json`. A batch whose clip lengths don't fit is rejected (nothing written).
