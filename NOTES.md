# Richard Montgomery — build notes (Queue 2 #10, GitHub after Fort Stikine)

## Verified facts (see SCRIPT.md for sources)
- American Liberty ship built 1943 Jacksonville; Aug 1944 crossed
  Atlantic with 6,127 tons munitions for Cherbourg via Thames.
- 20 Aug 1944 dragged anchor, grounded on Nore sandbank near
  Sheerness; hull hogged/cracked, forward holds flooded.
- Salvage recovered about half cargo until 25 Sep 1944; ~1,400
  tonnes explosives remain in wreck. Nobody killed; never exploded.
- Dangerous Wreck, exclusion zone, monitored/surveyed; three masts
  long visible above water.
- 2026 engineers removed three masts (collapse risk onto cargo),
  taken to Historic Dockyard Chatham; explosives still in place,
  continuous monitoring.

## Build
- Template: fort-stikine-short (team's own code), renamed montgomery.
- Script 203 words, 16 sentences. Voice avocado_v2:vdc_3756 speed
  135, 56.698 s, 3.58 words/s. TOTAL 1701 frames, 30 fps, 10 shots
  (shots.json). Composition MontgomeryShort.
- Audio mix.wav 56.698 s, -14.0 LUFS, true peak -1.2 dBTP,
  music +3 dB / SFX -6 dB.
- tsc clean. Stills inspected frames 100,350,600,850,1050,1250,
  1380,1500,1600,1670; fixes: camera push offsets restored, wreck
  sunk deeper (decks awash, masts up), steam bubble puffs removed,
  callback boat hidden (masts removed 2026, empty water + wreath).
- 2K test: 5 frames scale 1.3333 (out/stills/z2k_*), verify 1440x2560.

## Render (GitHub, after Fort Stikine)
- Workflow: ~/workspace/richard-montgomery-workflow-render.yml —
  20 ranges frames 0-1700 (1x86 + 19x85 = 1701), frames-XX backups,
  image2 -framerate 30 before -i, per-range count check,
  numpy+pillow QA (failure fails job), artifact
  richard-montgomery-final, no -shortest.
- Parent: push repo najeebkhan1075/richard-montgomery-short
  (execution-risk), add workflow via GitHub web UI (CLI token lacks
  workflow scope), trigger fresh run, assign watchman.
- On finish: verify EXACTLY 1701 frames, 1440x2560, 30 fps, ending,
  blackdetect; save out/richard-montgomery/video.mp4; GitHub Release
  v1.0; curl-verify; numbered delivery; Drive upload "3D 2k shorts"
  (jibooooo1075@gmail.com) number+name; title/hashtags file; start
  next queued story (Black Tom) on GitHub immediately.
