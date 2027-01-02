# Sahasranama Guru: handoff for another developer or AI

Owner: Pranav. Repo: https://github.com/pranavbpk/vishnu-sahasranam-
Live site (GitHub Pages): https://pranavbpk.github.io/vishnu-sahasranam-/
Updated: 9 Nov 2026 (live = Version 106, Guru Test and Guru Dev = build 305).

## What the app is
A free web app (PWA) for learning Vishnu Sahasranamam the guru-shishya way:
listen, repeat each line after the guide, say the whole verse, record yourself,
then read the meaning. One new verse a day, revision after 1, 3 and 7 days.
Extras: Swadhyayam (guru's class recordings, owner and students only),
My slokas (owner only: add any audio + words and practise it), Satsang dates,
Learn (meanings, stories, how to read), Telugu/Hindi interface.

## Files
- Three copies of ONE code file (Dev → Test → Prod), from 9 Nov 2026:
  - `index-dev.html`: "Guru Dev" (red DEV tag). ALL new work goes here first.
  - `index-proto.html`: "Guru Test" (amber TEST tag). Owner + a few testers.
  - `index.html`: the LIVE app (Prod). One file: HTML + CSS + vanilla JS. No framework, no build step.
  - The copies differ only in the `var ENV='dev'|'test'|'prod'` line (top of the first script), title, manifest
    and version label. Never hand-edit Test or Prod: use `python3 tools/promote.py dev test` and,
    only after the owner says "go live", `python3 tools/promote.py test prod` + `git tag vNNN`.
    `python3 tools/promote.py check` shows each copy's build.
  - Storage: Dev/Test prefix every localStorage key, IndexedDB name and Cache name with `dev_` / `test_`
    (env block patches Storage/IDBFactory/CacheStorage). On first open they copy the live data once,
    read only (flags `<prefix>__init`, `<prefix>__idb_<name>`). Prod keeps the plain names. Live data is never written by Dev/Test.
  - Shared files (audio/, img/, content/, satsang.json): only add; never change a format Prod reads. New format = new file name.
- `docs/GEMINI-BRIEF.md`: one-page brief to paste into another AI. `tools/smoke.py`: checks every main screen for errors.
- `sw-proto.js`: service worker (offline cache) for all pages.
- `manifest.webmanifest` (live), `manifest-test.webmanifest` (Guru Test), `manifest-dev.webmanifest` (Guru Dev).
- `audio/vNNN.m4a`: guide audio for verses 1-108 (owner's voice).
  `audio/cuts.json` = pause between line 1 and line 2 (seconds) per verse.
  `audio/trim.json` = [speech start, speech end] per verse.
  `audio/all108.m4a` + `audio/all108.json` = all 108 verses in one file.
  `audio/ex/*.m4a` = example words for the "How to read" table.
- `content/*.json`: Guru explains, stories, Dhyanam, why-we-chant, arrangement, students list.
- `img/story/*.jpg`, `img/mean/*.jpg`: pictures (AI made, owner chosen).
- `satsang.json`: satsang dates and links.
- `preview-future.html`: static, clickable preview of future screens (not part of the app).
- Old versions live on the `backups` branch (backups/index-vNN.html), not on main.

## How the code is organised (inside index-dev.html)
- State: one object `S`, saved to localStorage key `sp2` with `sv()`.
  Recordings in IndexedDB `sp_rec`; owner data (My slokas etc.) in its own IndexedDB stores (`oPut`).
- Verse data: array `V` (n, sa = Devanagari lines, te = Telugu lines, pr = dash read-aloud lines, en, tip).
  Meanings in `M`. Telugu/Devanagari dash lines in `DASH`. Dhyanam in `DHY`, `DHYD`, `DHYE`.
- Rendering: `render()` builds HTML strings and morphs them into `#app`; `render(1)` replaces fully.
  Top-level views: `view` = 'home' or 'verse'. Home tabs: `HT` = today / prac (Revise) / sat / lib (Learn) / me (You).
  You sub-pages: `HMS`. Owner pages: `OWNP`. Overlays: `ovl()` (guided practice sheet `rpSheet()`, etc.).
- Clicks: one delegated listener on `#app` reads `data-act` (+ `data-v`). Owner actions live in the `OWNA` object.
- Guided practice ("Repeat after me"): `RP` state, `rpStart()`; steps line1 x2, line2 x2, whole x3.
- My slokas: `SLK` list, player state `MYP` (`mypStart`, `mypRound`, `mypQ` piece queue), words timeline `myTimeline`.
  Build 287: Lines in the sound ⋯ menu has ✂ Split the sound in two (myspl, cut at the longest pause near the middle) and 🧩 Learn in 2 small pieces (mypz: cuts sound + words, cut saved in `x.soft`). Learn with guru groups soft-cut pieces (myGroups): piece 1, piece 2, then the full line. Join on a soft cut merges the words back. Words view auto-scrolls to the line being chanted (myScrollLn). Build 290: on Lines in the sound, tap a word (MYWD) to move it (and the words after/before it) to the next line or the line above (mywmv); the sound is not changed. Build 291: Edit sloka has a Sound step (Change › → Record / Audio file → Use this sound: myrepl keeps the words, resets timings, then opens Tap along). After saving a new sloka with 2+ word lines, Tap along opens straight away (MYTAPNEW) with a Skip button (tapskip). Tap along is a visible step on Edit sloka. Build 292: main setup is now one screen "Set up the parts" (myT2Page, MYT2, t2* actions): audio plays, all words shown, tap the first word of each part after a pause; Save rebuilds the words as one line per part and sets x.lt, so sound and words match. Opens after saving a new sloka or changing the sound; old tap along kept under More ways to fix. Build 293: layout D compact Today list (tdCompact): one row with all revision numbers, one row per new verse, real total minutes; Listen/Chant pills and step strip hidden in D. Build 294: layout D home rebuilt (bigHome → dhHead + practice card + dhTiles). Header style S.dhs: big / circle (default) / portrait / arch, switch "Test · header" under the Today layout switch. Tiles: Swadhyayam wide (owner/students only) + Parayanam, Learned wide + Verses a day. 🔔 opens Satsang (badge = events in 30 days). Revision numbers tap to the meaning view. Build 299: Swadhyayam links (swLinkBox, swlink: YouTube → l.yt plays in an in-app youtube-nocookie iframe sheet swYtSheet, minutes counted from the player state via postMessage; audio link → l.url plays in the normal player), sleep timer chip (swslp, SWSLP checked in swTick), one line a day card after 20 min (swLineCard, S.swtk, listed in All my notes). My slokas guide help/my-slokas.html (English/Telugu/Hindi, ?l=) opened from the small ? in the My slokas headers (myHelpU). Build 300: soft echo at line ends (echoW in wordsHTML): last word ending ah/ih/uh (or ః / ः) shows the echo in small raised letters; setting S.echo (You → Look, default Show). Build 301: small examples card (echCard, ECH en/te/hi) inside How to read (rdTable): end of line = soft echo, middle = as written, no h = nothing. Build 304: old practice screen header is two lines (no New screen chip; '✨ Try the new practice screen' link at the bottom); its end screen fits one view (More tiles in one row, Show verse + Stop here side by side, dvRow/DVN); .rpsheet .rpverse no longer shrinks/clips on small phones (vFit measures scrollHeight, floor 0.82, sheet scrolls). Swadhyayam: real listening log S.swlog (swLog: class, day, start/end, seconds heard, from→to, kind a/y/v) from swTick, YouTube and the video sheet (video now counts); 'Last heard' line + 📊 Details page (swHist: By day / By class with Clear/Partly/Hear again, ⭐ recall check, my 3 points l.pts); 'heard' only counts after real listening (l.acc ≥ 50%). My slokas: ⋯ › 📤 Share or save (share with someone / copy for me / words only / just the sound; MYSH sheet, two taps so iPhone allows the share), 🛟 Keep and share card (📦 Back up all, 📥 Add from a file: myImport, .sloka.json with base64 sound), storage.persist(), Save my progress now carries sloka words and timings (restored as x.nos = needs sound). Drag bars: Guru explains/stories (data-seek gx), My slokas full view, old Listen page (myl). Build 305: shared/backed-up sloka files are now a readable page (<name>.html: name, words, playable sound; data in <script id="sg-sloka">, sound only once in the <audio> tags; myHtml/myUnHtml; old .sloka.json still imports). YouTube and class videos open in a floating player (#swfl, outside #app so it keeps playing across screens; ⌄ Small / ⤢ / ⇅ move / ✕; flShowYt, flShowVid, flSync, flClear). Now-playing bar (#npbar, npSync every 0.7 s) for Swadhyayam audio when you leave its page: tap to go back, ⏸/▶, ✕ hides.
- Version: `var APPV=<n>` (Guru Test build number). The app compares it with the server copy and shows "New version ready". Bump it on EVERY change.

## iPhone rules learned the hard way (do not break these)
- Never use Web Audio (AudioContext) for playback: it silenced HTML audio in the Home Screen app.
- `play()` must run inside the user's tap. If a file must load first, play the silent clip `SWSIL` on the same element inside the tap, then swap `src`.
- iPhone sometimes fires an early `ended`, and after a jump back it can briefly report the old position. Guard both (see `myPlaySpan`, the 1.5 s early-ended guard).
- Fixed backgrounds inside scrolling boxes don't stay fixed on iPhone: use a `position:fixed` layer instead.

## Working rules agreed with the owner
1. Change `index-dev.html` only. Bump `APPV` +1 every time. When it works, `tools/promote.py dev test`.
2. Make it live only when the owner says "go live": `tools/promote.py test prod` (does the title, manifest,
   hsBar() returns '', VLBL='Version N · date', removes the build label), commit, `git tag vN`, push the tag.
   Roll back = check out the previous tag's index.html.
3. Before every push: syntax-check the script (extract <script> blocks, `node --check`), test at phone size (393x852).
4. Anything touching sound: Guru Test first, the owner tests on his iPhone.
5. Never name books, institutes or commercial recordings inside the app. Guide audio = owner's own voice only.
6. Meanings, Telugu/Hindi wording and pronunciation are drafts for the guru's review.
7. Plain, simple wording in the app and in replies to the owner.

## Status and next ideas (8 Nov 2026)
- Live (index.html) = Version 106. Everything newer is only in Guru Test (index-proto.html), waiting for the owner's iPhone test and "go live".
- Being tested in Guru Test, owner still choosing:
  - Today layouts A/B/C/D (S.tdl), switch under the Today card. D (build 284) = clean: small streak pill, verse chips, clearer Swadhyayam card (tdDone, swHomeD), parayanam moves to the top when it is within 2 days (satSoon).
  - Repeat after me screen: old (rpSheet) or new (rpSheet2), S.gsty, "Old screen" button.
    Build 285: in the new style the finish screens (done, revdone, after recording) also use the new look: g2Done(). 
  - Verse meaning picture: slim row (small round picture + caption) while listening/chanting, big band on finish screens (vBand(n,sm), S.vpic Show/Hide), caption from MCAP. Verse 1 has two test pictures (S.v1p a/b: img/mean/v001.jpg, v001b.jpg).
  - My slokas player views (S.mpv): focus / karaoke / mini / full.
  - Vishnu picture behind verses (S.vbg: Soft / Clear / Off).
- Sound fix in build 274 (guided practice re-seeks until the part really plays from its start, because iPhone sometimes ignores a jump back). Must be tested on the owner's iPhone before going live.
- Build 276: verse + read-aloud lines shrink to fit the screen (vFit, never below 62%).
- Build 277: draggable progress bars ([data-seek]) in My slokas player and the PL players.
- Clickable previews (not part of the app): preview-future.html, preview-mysloka.html, preview-108.html.
- Planned: Azure hosting (Static Web Apps + Functions + Cosmos DB free tier) for real satsang booking, messages and sign-in; full chant parts (opening prayers, Dhyanam, 108, Phala-shruti, Lakshmi Ashtottaram) each with its own progress; class satsang with pranayama for the guru's students.

## Rules for any other AI helping (Gemini, Copilot, ChatGPT)
- Work only on index-dev.html (Guru Dev), then promote to Test. Never edit index.html, sw-proto.js caches, content/students.json or the owner-only areas (Swadhyayam, My plans, OWN/OWNH checks) unless the owner asks in plain words.
- Do not add any analytics, tracking, ads, third-party scripts, fonts or CDNs, cookies, or calls to any server or API that are not already in the file. No new fetch() to outside addresses. Say so clearly if a feature would need one.
- Do not ask for, store or print passwords, tokens, keys, email addresses, the guru's OneDrive link, or the owner's progress file.
- Keep: one file, vanilla JS/CSS, no build step, no framework. Keep the iPhone audio rules above.
- Never name books, institutes or commercial recordings inside the app.
- Bump APPV by 1 for every change. Test at 393x852. Check the script with node --check.
- Give the owner a short list of what changed and how to test it.

## Build 306 (12 Nov 2026) — Dev only
- After the last revision verse, the "Wonderful! ... learn something new" page (transMsg) counts down 8 s and starts the new verse by itself (TRC, trcStart/trcStop); "Start now" and "✋ Wait, I need a moment". Setting S.autoc ('0' = wait for a tap) in Language & display › Repeating.
- Top messages (tmShow) never float over the completion screen (END); they wait 2 s after it closes (TMEND/TMHOLD).
- Repeat after me pauses (Paused card, same round kept via GRES) when the view leaves the practice screen (check at the top of render()) or when other sound starts (HTMLMediaElement.play wrapper: Swadhyayam, My slokas, videos, the PL players). rpAway() is shared with the screen-lock pause.
- Echo letters: default saffron #a8431a at .7em (contrast 5.7:1 on ivory; old gold was 3:1). S.ecol s/m/g (Saffron, Maroon, Gold old) in Language & display, with a preview; html[data-ec].
- My slokas ⋯ menu: ⏱ Fix timing (tap along) opens the tap page directly; 📑 Duplicate copies words, timings and sound (new id, "(copy)", practice history cleared).

## Build 307 (12 Nov 2026) — Dev only
- Old | New practice-screen switch (gsw()) at the top of every Repeat after me screen (both styles, all phases); the old screen's How to say chip is icon-only (🗣) there to make room. Setting moved to Language & display › How I practise › Practice screen (removed from Look). The bottom "Try the new practice screen" link is gone.
- Read-aloud (dash) lines have their own setting S.dl (English default; తెలుగు / हिन्दी), in Language & display › Language & reading, with a preview. dashL() no longer follows the app language or the Read in chips (S.rd); My slokas (scLine) and Dhyanam follow dashL() too.
- Nothing on the practice screens shrinks any more (.rpsheet>*{flex-shrink:0}); the screen scrolls instead. Fixes the squashed record card on smaller phones.
- Your-turn sound S.tbell: 'bell' (default; 880/1320/1760 Hz, ~1 s, louder), 'soft' (old 660 Hz beep), 'off'. Same AudioContext chime() as before (v60 baseline), only the notes changed. Tapping a choice plays it.

## Build 308 (12 Nov 2026) — Dev only
- Your-turn sound (S.tbell): 'temple' (default; old 'bell' maps to it), 'hand' (3 quick high rings), 'voice' (speechSynthesis "Your turn" / మీ వంతు / अब आप in the app language), 'both' (temple bell + voice), 'soft', 'off'. Bells are synthesised in the same AudioContext as before (tbPlay: strike noise + inharmonic partials with a slow shimmer); no sound files. Voice needs an iPhone check (speech may change the phone's sound settings for the next guide clip).
- New practice screen header: the How-to-say button is now 🗣 (same as the old screen), not 📖.

## Build 309 (12 Nov 2026) — Dev only
- Bells lower and softer: temple bell 300 Hz with fewer bright partials, hand bell 620 Hz, overall gain 0.32 (peak ~0.23, about the old beep). No bell when the learner taps Skip ahead (RP.nobell); the bell rings only when the guru finishes by himself.

## Build 310 (12 Nov 2026) — Dev only
- Old practice screen header: Old|New, then 🗣, then a 14 px gap (.gcgap) before Close, so Close is not hit by mistake.
- New screen finish (g2Done): compact step strip (stepStrip in .g2-ss, title line hidden): Listen ✓ Chant ✓ Record Meaning Finish/Next.
- Hidden verse (from memory) on both screens: a note card on top of the blurred verse (hidOv, .hidw/.hidov) "🙈 Hidden · chant from memory / Tap to peek"; tapping it shows the verse for that round (RP.peekR = n:round, checked in hideNow). Banner no longer adds "· from memory" (it was cut off).

## Build 311 (12 Nov 2026) — Dev + Test
- Old practice screen's "Take saved / Finish today" page (gcontSheet, shown after recording and after reading the meaning) now has the same top bar as the other old screens: verse title, Old|New switch (gsw), 🗣, gap, Close (gstop). Before, it had no switch, so you could not change to the new screen there.

## Build 312 (12 Nov 2026) — Dev only (batch 2: documents)
- New reader PDFs in `docs/pdf/` (made by `python3 tools/make_pdfs.py FONTDIR`, which loads index-dev.html and runs `tools/pdf_build.js` on the app's own data; fonts from github.com/google/fonts: TiroDevanagariSanskrit, NotoSerifTelugu, Inter). Each file has an echo copy and a `-noecho` copy:
  - `fullchant-sa|te|en.pdf`: all parts (opening prayers, Yudhiṣṭhira/Bhīṣma, nyāsa, dhyānam, 108 verses, phala-śruti, ending), How to read page (RB rules + echo card), read-aloud lines, per-verse tips (sa/en only; tips are English).
  - `meanings-en|te|hi.pdf`: every verse with read-aloud line, meaning, each name, special benefit.
  - `verses108.pdf`: new copy of the 108-verse PDF (the old root file `vishnu-sahasranamam-108-verses.pdf` stays for live).
- App: `docBtn(stem,name,sub)` = "⬇ Save or share the PDF" (prefetch `docLoad`, `docShare` → share sheet with the file, else opens the PDF). On Full text (108), The full chant (follows the script chip), Verse meanings (follows the language chip), Dhyanam. `docUrl` picks `-noecho` when S.echo='0'.
- Echo: `echoChips()` (Show/Hide, same S.echo) on Full text and The full chant; echo now shown on Full text, full chant read-aloud lines and the verse meaning page (`echoLn`).
- Fixed: Full text page was 58 px wider than the phone (long nowrap words).
- Rebuild the PDFs whenever verse text, dash lines, meanings or tips change.

## Build 313 (12 Nov 2026) — Dev only
- The full chant · text (fcPage) redesigned: one reader for all 7 parts incl. the 108 verses (FCSEC 'v108', jump row 1·10…100, ids fcv1..108). Numbered part pills (.fc2nav, current one centred by fcNavC), part header card (Part N of 7, title, one line; Dhyānam shows the dhyanam picture), script segmented control + echo on/off chip, verse rows with number badge and green read-aloud line, big Next part button (last part: Save or share). ⬇ PDF chip opens a small sheet (FCPDF): Whole chant in the current script, or Just the 108 verses. Read-along note moved to a folded "About this text" at the bottom. Dhyānam part links to the Dhyanam page (LPBACK 'fc' brings you back).
- Chant correctly: "Full text of all 108 verses" row removed (now inside the reader); Dhyanam row kept. ftPage still reachable from the home Read panel.

## Build 314 (12 Nov 2026) — Dev only
- Full chant reader: Opening line is now "Prayers before we begin" (no other deities named). Slimmer part header (title + "N / 7 · range" on one line), smaller Dhyānam picture (16:6). ⬇ PDF opens a compact two-button row (Whole chant · script / 108 verses only). Dashed line between verse and read-aloud lines, stronger line between verses.
- Test looks (S.fcst, chips "Test · look" at the bottom): a Cards (default), b Book (centred, ॥ n ॥, ❁ between verses, read-aloud on a soft green panel), c Simple (saffron rule on the left, "Verse n" label).

## Build 315 (12 Nov 2026) — Dev only
- Full chant reader: each read-aloud word is underlined (fcLn: span.fw, marks like | ||1|| span.fwm not underlined), so you see which syllables are read as one word. Same underlines in all PDFs (rebuilt).
- Look (Cards / Book / Simple, S.fcst) moved off the page into Language & display, next to the soft echo setting. Echo chip removed from the page (the echo setting still applies). The page now has only: parts row, part header, script switch, verses, Next.

## Build 316 (12 Nov 2026) — Dev only
- Echo on/off chip back on the full chant reader (default on, same S.echo as settings).
- Names: Learn rows "The full chant, start to end" = the reader (LP 'fc'); the old arrangement page (ARR, LP 'arr') is now "How the full chant is arranged" (te/hi too).

## Build 317 (12 Nov 2026) — Dev only
- How to read (rbBody) starts with rd4(): "Read in 4 steps" (RD4 en/te/hi drafts): underlined = one word (▶ audio/ex/dash), aa/ee/oo longer (▶ long), h at the end = soft echo (▶ h), | and ॥ pauses; then "▶ Hear it all together: verse 1" (audio/v001.m4a via rdplay '../v001') with verse 1's underlined read-aloud lines. Old tables, chanting rules and 8 rules fold under "More rules ›" (details.rd4m). The first-day card on Today (S.rdSeen) is now rd4(1) with Got it. The in-practice 🗣 sheet still uses rdTable.

## Build 318 (12 Nov 2026) — Dev + Test (builds 312–318 promoted to Test)
- 🗣 How to say sheet in practice: "All reading rules" (and the sheet outside a verse) now show rd4More() = the 4 steps (without the verse 1 button, rd4(0,1)) + "More rules ›" with the old table. The verse's own tips stay on top.

## Build 319 (12 Nov 2026) — Dev + Test (batch 3: easier My slokas sync)
- 👆 Set up the parts (myT2Page) no longer needs live tapping. On open it decodes the sound (x.vs) and suggests the parts itself (myAutoT2): with 2+ typed lines, one part per line, each line start matched to the best pause (myAlign, DP); with one long line, one part per clear breath (pause ≥ max(0.3 s, 45% of the longest)), each pause matched to a word boundary by syllable length (mySyW/myMora: long syllables 1.3) with a bonus after | । ॥ and never before a mark.
- Tap a word = hear it (myT2Times spreads each part's words over its voiced time; myT2Play lights the word and part). ✂ between words = new part there (time = nearest pause to the word); ✂ join = merge. ◀ ▶ on a part = move it to the pause before/after (then plays it). － Fewer / ＋ More = re-suggest with one part less/more. ▶ Play all with word highlight. Re-opening a set-up sloka keeps its saved parts.
- Cuts now go in the middle of the silence (myGapCut, never more than 0.45 s before the voice): myCutsFromLines uses myGapAt for every line start, so piece ends no longer clip the soft echo. Old Tap along unchanged.
- Tested on the 108 guide recordings (audio/cuts.json): typed in 2 lines, the split lands in the right pause for 108/108 (106 within 0.35 s of the known cut, 2 in the same long pause, nearer the voice) in Devanagari, Telugu and English letters. Pasted as one line: the line-2 split is at the right word for 101/108 (Devanagari/Telugu) and 98/108 (English letters); the misses are one word off, fixed with one ✂. Test script: tools/test_sync.py.
- Help page (help/my-slokas.html) step 2 text updated en/te/hi; its screenshot b_tap still shows the old screen.

## Build 320 (12 Nov 2026) — Dev + Test
- New sound player (myNewPlayer, mynewplay/mynewsk, seek 'mynew'): after recording or choosing an audio file (Add a sloka and Edit sloka › Sound › Change), ▶/⏸, drag bar, time, ⏪ 5 s / 5 s ⏩. Uses the shared MYA element with dataset.id='new'.
- No bleeding into the next line: mySpanFix(x,sp) moves a part's start and end into the middle of the silence around it (myGapCut). Used by the player (mypStart span + piece-by-piece queue) and Learn with guru (prSpan), so older slokas (cuts at voice start − 0.08 s) are fixed too, without re-saving. Player end check every 50 ms (was 80). Checked on 347 parts of the 108 verse recordings: every end is in silence, at least 0.12 s before the next voice.
- Repeats now stop and restart inside the silence, so the round-to-round restart is softer. Fading is not possible: iPhone ignores audio.volume, and Web Audio is banned for playback (see iPhone rules).

## Build 321 (12 Nov 2026) — Dev + Test
- Line matching for typed lines (myAlignL) also checks that each line's voiced length fits its syllables (DP over line → pause), so a long last line can't land in a 1 s tail of sound. Tested with the owner's Dvayam recording (108 s, 11 typed lines, 19 breaths): before, the last line was put at 106.9 s; now the ślokas' boundaries land on the long pauses (40.6 s, 86.1 s). 108-verse test unchanged (tools/test_sync.py).

## Build 322 (12 Nov 2026) — Dev + Test
- Repeat fix (owner: "audio stops after 1 repetition"): rounds never run into the file end any more (MYP.e capped at dur − 0.12 s, also for line-by-line pieces), and mypTick re-seeks/re-plays for up to 3 s until playback is really inside the round (MYP.ok, like myPlaySpan). Reproduced in Playwright with an iPhone-like copy (play() after 'ended' does nothing, first seek after 'ended' ignored): build 321 whole sloka × 3 stopped after round 2; 322 finishes every round in every mode.
- Parts follow the breaths (myAutoT2(x,null)): breath = pause longer than an Otsu split of the pause lengths on a log scale (myBreathThr); typed line breaks are always part starts too (myAlignL → Am); words matched by myAlignB (DP that can skip a breath, checks each part's sound length against its syllables, never starts a part on | । ॥). myTrimVs ignores a short sound (< 1.5 s) after a long silence (≥ 2.5 s) at the start/end; x.tend set before it. myAutoT2(x,-1) = old line-only matching.
- Tests (tools/test_sync.py): typed lines → line break right 107/108 (the other in the same pause); one pasted line → 106/108 Devanagari/Telugu, 100/108 English letters. Owner's Dvayam (108 s): 21 parts; ślokas 2 and 3 and the last śloka split exactly at the metre's breaks.
- Save goes straight to practice: myQuickParts (after myMakePieces / new sound) sets the parts by itself (myApplyParts, shared with t2save) and opens the player; note "✅ Parts follow the pauses in the sound · Check them ›" (x.chk, ✕ = mychk). Set up the parts no longer opens by itself.
- Player: "How to learn" row: 🗣 Repeat after me (Learn with guru) · 🪜 Line by line · 🔁 Whole. Line by line (mypLineQ) = for each line, its small pieces (cut at the tiny pauses inside it, each ≥ 0.8 s, max 6) then the whole line, each N times (MYP.ql labels, MYP.qli line index; Previous/Next and tapping a line jump by line). Card header shows "Line 4 of 21 · piece 1 of 2" (mypHd).
- Help page step 2 updated (en/te/hi drafts).

## Build 323 (12 Nov 2026) — Dev + Test (owner: still some bleeding on iPhone, e.g. end of line 2 of his Dvayam)
- Owner's case: "…vaan" fades out by 11.45 s, clean silence, next voice at 12.55 s; 322 stopped at 12.11 s (middle of silence, max 0.45 s before the voice) and still bled on iPhone, so the phone keeps playing for a while after pause().
- Parts now STOP soon after the voice ends (myGapEnd: gap start + min(0.25 s, 40% of the gap)) and START just before the next voice (myGapCut, unchanged). mySpanFix uses myGapEnd for ends; Line by line pieces only cut at pauses ≥ 0.25 s, with separate stop/start points; Set up the parts "Hear part" and ◀ ▶ use mySpanFix too.
- Stop delay learning: myLagLearn reads where the sound really stopped 350 ms after pause() and keeps a running value S.mylag (0–0.5 s); myStopAt asks to stop that much earlier (player mypTick and myPlaySpan, so also Learn with guru and the setup page). Starting value 0.15 s on iPhone/iPad, 0.03 s elsewhere; it learns downwards too. Shown in the player ☰ sheet: "Phone stop delay: N s".
- Tests (Playwright, owner's Dvayam, Line by line): simulated phone that stops 0.3 s late → 322: 8 of 15 stops ran into the next voice; 323: 15/15 in silence after the first stop, last word kept (≥ 0.11 s tail). No-delay browser: learns ~0, 15/15 in silence, no word clipped. Repeat test (iPhone rules) still finishes every round.

## Build 324 (12 Nov 2026) — Dev + Test
- Owner: Line by line in the player still bled, while Lines in the sound played cleanly. Difference: the player tick (mypTick) redrew words/progress (mypGlow, mypInfo → mfTick may render()) BEFORE checking the stop; the lines page uses the light myPlaySpan. Now mypTick checks the stop first and, when the stop is < 0.25 s away, sets an exact setTimeout for it (MYP.arm; guarded by round key and paused state). myPlaySpan has the same exact timer. Simulated busy screen (120 ms per redraw): stops land on time (learned delay ~0 instead of 0.12). Repeat test (iPhone rules) still finishes every round; nothing ever reaches the file end now.

## Build 325 (12 Nov 2026) — Dev + Test
- My slokas guide PDF (2 pages, English): docs/pdf/my-slokas-guide.pdf (+ identical -noecho copy, because docUrl adds -noecho when echo is hidden). Source: tools/guide/my-slokas-guide.html, printed with Playwright page.pdf (A4). Sections: A the simple way (record yourself, 1 s pause after each line, one line of words per pause), B a recording by someone else (break lines where the chanter breathes, then Check them › once), C How to learn, If something is not right. No sources named.
- In the app: My slokas › ⓘ How it works card ends with "📄 Guide: record, add and practise" + docBtn (⬇ Save or share the PDF). Step 3 text of the card updated (Repeat after me, Line by line, whole).

## Build 326 (12 Nov 2026) — Dev + Test
- My slokas guide PDF rebuilt: 4 pages with an example in every section and real screenshots (owner asked: where to press Enter, audio pauses). tools/guide/img/: add.png (words box with "↵ Enter" badges drawn by a mirror-div overlay), wave_good.png / wave_other.png (matplotlib waveforms of the owner's Dvayam: closing sloka with ~1 s pauses, and sloka 1's breaths), play.png (player after Save, How to learn boxed), check.png (Set up the parts: part 3 = only "pra:rabdham", tap "join 3 and 4" — a real result of the auto parts). Order: A record it yourself → C How to learn → B someone else's recording → fixes. Card text says "4 pages with screenshots and examples".

## Build 327 (12 Nov 2026) — Dev + Test (batch 4: play by voice, floating video)
- Link `?play=N` opens the verse player on verse N (`&x=3` = 3 times; `?play=learned`, `?play=all`). The query is removed with history.replaceState. If iPhone blocks autoplay, the player shows "Tap ▶ Play to start verse N" (PL.vc flag). Helper `vcPlay(n,rep)`.
- In-app mic: 🎤 chip in Revise › Play a verse (`data-act="vcmic"`, `vcMic()`), Web Speech API (`webkitSpeechRecognition`, lang en-IN, 5 alternatives). `vcParse()` understands digits and English number words up to 108, "N times"/twice/thrice, "stop", "all learned". Messages go through JMSG.
- You › MORE › "🗣 Play by voice" (HMS 'voice', `vcCard()`): mic how-to + Siri Shortcut steps (Ask for Input: Number → Open URLs `<page>?play=` + Provided Input → name "Play verse"), copy link button (`vcCopy`), "Try it: verse 1". Note shown: Shortcut links open in Safari, so progress there is separate from the home-screen app.
- Floating player (#swfl): the small box is dragged by its top bar (pointer events, `flDragInit`), position saved as viewport fractions in `S.flp`, clamped on screen (top ≥ 30 px) and on resize. ⇅ button removed. Class videos get a ⧉ picture-in-picture button (`flPip`, standard API or `webkitSetPresentationMode`) and `autopictureinpicture`. YouTube can't be put in PiP from the page (cross-origin iframe): footer tells the user to use full screen › PiP inside the YouTube player.
- New text is English only (te/hi drafts not made).
- 328: Siri steps clearer (owner added "Ask for URL" by mistake): step 3 says search "Open URLs", not "Ask for URL", insert Provided Input after play=; step 4 shows what the finished shortcut reads.
- 329: Siri steps now 3 actions: Ask for Input (Number) → URL action (link + Provided Input) → Open URLs. Owner's 328 attempt failed ("couldn't convert from Rich text to URL"): the link had been typed as the Provided Input variable's name.
- 330: ?play link: the language picker (first visit in Safari) no longer covers the player; an empty or bad ?play= goes to Revise › Play a verse with a message ("no verse number after play=") instead of silently showing Today.
- 331: ?play= value parsed with vcParse (accepts "Twelve", "verse twelve", "12 three times", "12.0"). A bad or empty link leaves a lasting note (VCLM) on Revise › Play a verse saying what arrived. Siri steps now use Ask for Input type Text (Siri handles spoken numbers better). Owner: the direct link worked; via Siri it landed on Revise (= empty or unreadable number).
- 332: 🎤 now opens a text box and focuses it; the user taps the keyboard's own dictation mic (owner: web speech recognition just listened and did nothing on iPhone). Box plays by itself 1.3 s after a valid number arrives (vcKey, vcTry, VCK, VCV); Enter or ▶ Play also work. Old vcMic() kept but unused.
- 333: Swadhyayam links: YouTube playlists (youtube.com/playlist?list=…) now play (embed videoseries?list=, ytList/ytSrc/ytOut, l.ytl; l.src keeps the original link). Before, a playlist link had no v= so it was saved as an audio link (l.url) and silently failed. Old saved YouTube links are fixed on display/open (swFixYt). A YouTube link with neither video nor playlist gives a "copy it again" message; non-audio, non-YouTube links get a warning when added. Each item in "On this phone and links" has ⋯ options (SWOPT): Rename (SWREN), Heard it (+1), Start fresh, Open in YouTube/link, Copy link, Delete (2 taps).
- 334: small video player drag fixed for fingers: in mini mode a see-through layer (.fl-ov, FLOV) sits over the video, so a finger on the video drags the box (the YouTube iframe used to swallow the touch; only the thin top bar could drag). Tap without moving = make big. touchmove preventDefault stops page scroll while dragging. New ⏯ button in the small player (flPP: video element play/pause, YouTube via postMessage pauseVideo/playVideo).

## Build 346 (14 Nov 2026) — Dev + Test
- Bug: on the new practice screen, "Next verse ›" after a revision (data-act revgo) was caught by the Revise-tab handler, so the screen only moved on by the 3 s auto timer; opening Meaning/Benefit/How to say did not stop that timer, so the next verse opened under the meaning. Now any tap on the revdone screen (except revgo) cancels the timer (RP.hold hides the old screen's bar) and revgo in revdone calls revGo().
- Telugu/Hindi: new screen banner/header/dock text split into spans and ~90 UIT entries + UIP patterns added (block after var UIT, "b346"). Scan of Today, Revise, both practice screens, done/saved/meaning sheet, full chant reader in te/hi shows no English left except satsang details and dash words.
- Read-aloud lines on practice screens bigger: min(1.45rem,5.9vw) (dash-first 1.6rem); vFit still fits the screen.
- Revise › Your verses headings: coloured bars with icon + count (vh-d 🔔 Revise today, vh-s ⏳ Coming back for revision, vh-o 📿 All learned · tap a number).
- Revision done for today: slim card with a "Next · Tomorrow / In N days · k verses" chip (revNext()).
- Meanings: each name follows the meaning language (nmS: te → Telugu via toTe, en → English letters from the dash form, hi → Devanagari); Library verse meaning shows the verse in Telugu when the language is Telugu.
- Today: "Paused midway…" replaced by a small pill "⏸ Paused | N to revise · M new" (.tpz2).
- Full chant reader: "▶ Play the whole chant" (fcWholeBtn, FCORD, fcWholeKeys, FCA.whole): Opening → The question → Nyāsa → Dhyānam → 108 verses as one queue, switches part and scrolls as it goes; ✕ stops; "Play all from this part" on later parts. Phala-śruti/Ending have no audio yet. v108 keys always use audio/vNNN.m4a.

## Build 347 (14 Nov 2026) — Dev + Test
- Chant together (S.tog, default on; setting "Chant together at the end" in Repeat after me): one extra whole-verse round appended to the normal steps (RP.togR = its round). Guru audio plays, banner "Chant together" (teal, .g2-st.tog / old screen "🙏 Chant together"), words highlight; when the audio ends rpTurn() skips the turn and calls rpNext(). Counts exclude that round (stCnt()).
- One counting style: "time N of M" + dots (.g2-dots) on the new screen; old screen rpLabel "Whole verse · time 2 of 3"; dock "N to go".
- Parayanam on Today: full banner only on the day/live; 1–2 days before a slim strip (.satsl) with ✕ (S.satx = date|id hides it for today); earlier only the 🔔 badge and Satsang tab (satDays()).
- Layout D: learned / verses a day / parayanam tiles moved into a side tab on the right edge (.sdtab, SDO) that slides out a "My progress" drawer (.sdrw.dts) with the same tiles (Learned → all verses sheet, Change → pace sheet). Owner's Swadhyayam tile stays in the panel. S.sdt='0' brings the old tiles back.
- Name pill: "🪷 Vishnu Sahasranamam" (big) + "Part N of 6 · name ▾"; "Sloka Guru" title kept.

## Build 348 (14 Nov 2026) — Dev + Test
- ROOT BUG of 347: a new helper satDays(x) overwrote the existing satDays() (Satsang special days), so home() → hsSat → satDaysCard threw on every Today render and the Satsang tab: taps on Today (bell, sloka library close, side tab, Done for today) did nothing. Renamed to parDays(). Check for duplicate `function name(` before adding helpers.
- Any tap other than the side tab closes the My progress drawer (SDO=false in the delegate).
- Side tab → maroon/saffron ribbon bookmark (.rib, dhRib) hanging beside the picture inside .dh (scrolls with the page, doesn't cover the card): %, learned of total, verses a day, ⋯. Drawer header in the ribbon colours.
- Chant together: before the round a 3 s intro (togIntro/togCue: hand bell + spoken "Now, all together" in the app language, purple banner with 3-2-1, pause/skip work), then the guru plays; banner purple (.g2-st.tog) so it differs from Listen/Whole verse.
- Button sweep (work/sweep.py: every visible data-act on 13 screens, touch taps, Chromium): 207 taps, no errors.

## Build 349 (14 Nov 2026) — Dev + Test
- Today "Practice done" card (tdDone, layout D) = style A3 chosen by owner: header "✅ Practice done today · 🙏 time" (duplicate streak pill removed), row "📗 Learned" and row "🔁 Revised", at most 3 number chips each, then "+N ›" (data-act tdmore, TDM='l'|'r') opening a bottom sheet with all numbers; every chip opens its verse meaning (mvopen). CSS .tdD3*.
- Ribbon unchanged; first-time hint bubble "👆 Tap for your progress" (.ribh) until the ribbon is tapped once (S.ribSeen).

## Build 350 (14 Nov 2026) — Dev + Test, not live
- Practice banner (new screen): sub line is now just the part ("Line 1 · time 1 of 2", "Whole verse", recap "Verse N"); "Guru says / Say" removed. Big word stays Listen / Your turn / Chant together.
- Read-aloud lines in Telugu/Hindi (DASH.te / DASH.sa, 108 verses) now follow the same chanting sounds as English: final visarga → స్/स् (s), శ్/श् (sh, ష్/ष् before ట/ఠ), ఫ్/फ़् (soft f before p), dropped where English drops it (v13). 220 words. How to read 'f' row in te/hi updated. Draft for guru check.
- Full chant reader: dash words light up while a verse plays (fcHL every 110 ms, syllable-weighted, line split from audio/cuts.json for the 108 or TCUT for parts; TRIM gives speech start/end). In 'Play the whole chant' the next 108 verse starts 0.25 s after the last sound (fcEarly on timeupdate); gap after 'ended' 700 → 150 ms.
- 📤 Send to guru: on both Take saved screens and on every take in a verse's takes list and My recordings. Uses the share sheet with the audio file and a short note (en/te/hi); falls back to a download. recSend/recFind/recLatest, data-act recsend ('n:N' = latest take of verse N).
- Swadhyayam: each item is a Guru's class (od folder or phone file) or Other listening (YouTube/links), swGuru(l), change with ⋯ › "🪔 Guru's class · change" (l.cat g/o). Only guru minutes go to S.swd (daily target/streak); other minutes to S.swo. My listening page: 7-day split card and new first tab "📜 What I heard" (one row per item per day, 🪔/🌼, minutes). By day rows show 🪔/🌼.
- My plans: added Hear the meaning, Remember the order, Time to learn each verse (Next) and Automatic check of my recording (Later).

## Build 351 (14 Nov 2026) — Dev + Test, not live
- Full chant: the 1000 names part always uses the Sahasranamam data (fc108(): TRKD.vsn when another part is being learned). Before, with Dhyānam chosen on Home, the 1000 names page listed the Dhyānam verses.
- Jumping while "Play the whole chant" plays: tapping a part tab plays from that part, "Jump to N" plays from verse N, ▶ on any verse carries on the whole chant from there. A part without audio (Blessings, Ending) can be opened to read; the audio keeps going and the view stays (FCA.hold).
- Telugu/Devanagari read-aloud lines (108) re-aligned syllable by syllable with the English line: lone half-letters joined (మా-న్ → మాన్), consonants moved to match (చ-క్ర → చక్-ర, వస్-థా → వ-స్థా, తి ర → తిర్ అ), regrouped into the same words as English, visarga per syllable (భః-శ → భశ్ శ). 162 lines changed; v38 line 2 fixed by hand (ద్ధిర్ ఋద్-ధో).
- Ribbon: shows on the Big header too (regex missed the style attribute); Portrait/Arch keep 64 px free on the right so the name pill isn't covered (class hasrib).
- ⚙️ and 🔔 on Today (layout D) open You / Satsang with ✕ Close back to Today (meopen, satgo + MEFROM).
- Swadhyayam card on Today: wide centred play button (Continue listening / Play the class / Pause, time below).

## Build 352 (14 Nov 2026) — Dev + Test, not live
- One sound at a time: HTMLMediaElement.prototype.play is wrapped (medHook). Any verse/guide/player/full-chant sound pauses Swadhyayam audio (swTick + swStop(1)) and the Swadhyayam YouTube player (postMessage pauseVideo). Starting Swadhyayam pauses the last verse sound (guided practice via rpPause). Muted plays ignored. Sound change: owner to test on iPhone.
- Swadhyayam card on Today: round gold ▶ on the right, same look as the Tomorrow's verse strip (.dt-plr); the wide button from 351 is gone.

## Build 353 (14 Nov 2026) — Dev + Test
- Swadhyayam ▶ on Today: green (2e9b57 radial) and 42 px, same size as the Tomorrow's verse button.

## Build 354 (14 Nov 2026) — Dev + Test, not live
- Whole chant now plays ONE file: audio/full.m4a (146 pieces: opening 1–6 + om, question 7–22, nyāsa 1–7, dhyānam 1–8, 108 verses; each trimmed to speech, 0.35 s between verses, 1 s between parts; AAC 64k mono, 33.3 min, 16 MB) with audio/full.json {key:[start,dur,cut]}. Built by work/full.py (TRIM for the 108, energy detection for parts). Lets it keep playing when the iPhone locks. sw-proto.js lets full.* bypass the cache like all108.
- fcPlay(k,true) in whole mode → fcOnePlay (seek in the file); single ▶ per verse and "Listen to this part" still use the per-verse files (fcPlay2). fcOneTick on timeupdate follows the verse (FULL), switches part, scrolls, saves S.fcres every 4 s; highlight uses FULL start/dur/cut.
- Settings › Full chant: speed (S.fcsp 1 / 1.1 / 1.2, pitch kept), pause between verses (S.fcgap s/m/l = +0, +0.6, +1.2 s; extra pause only while the screen is on), sound (S.fcmute: muted, words still light up, Wake Lock keeps the screen on). Same three as chips in a sticky bar under "Playing the whole chant".
- Carry on: stopping, closing the reader or pausing remembers the spot (S.fcres); the reader shows "Carry on · whole chant · Part N · verse M" and "↺ Start from the beginning".
- Sound change: owner to test on iPhone (locked screen, speed, sound off).

## Build 355 (14 Nov 2026) — Dev + Test
- Full chant reader, not playing: fcHero() card (maroon→saffron, gold border, 🪔): "Play the whole chant", or after a stop "You stopped at Part N · verse M" + two buttons "▶ Carry on" (gold) and "↺ Start again" (outline); small line with the current speed/pause/sound.
- Playing: sticky bar "Whole chant · playing" + ✕ + 🔊/🔇 button; two clear choice rows "⏩ Speed: Normal | Bit faster | Faster" and "⏸ Pause: Short | Medium | Long" (classes fcsr/fcsl/fcsb — don't reuse .seg, it is used elsewhere).

## Build 356 (14 Nov 2026) — Dev + Test
- Full chant card made small and calm: one light sage row (fch2: ▶ + "Play the whole chant" / "Carry on · whole chant · Stopped at Part 5 · verse 23") + small "↺ Start again" box. Playing bar and Speed/Pause rows in the same light sage; chosen option white with a green ring. Settings summary line removed.

## Build 357 (14 Nov 2026) — Dev + Test
- Full chant playing card (fcpc): round play/pause, "Whole chant · Part N · verse M", "■ Stop" pill (no ✕); three small boxes SPEED / PAUSE / SOUND showing the current choice; Speed and Pause open a small choice strip (FCPOP) with the chosen one green with ✓; Sound toggles (box turns soft red when off). Light sage colours.

## Build 358 (14 Nov 2026) — Dev + Test
- Whole chant keeps playing when you leave the reader: "⌄ Hide" button in the player card (fcmin) and Close ✕ of the reader (lpclose) no longer stop it while it plays (paused → still stops and remembers the spot). Mini player #fcbar (fcBarSync every 700 ms, sits above the tab bar and above the Swadhyayam bar): 🪷 Whole chant · Playing · Part N · verse M · "Open ⌃" (back to the reader at the right part), ▶/❚❚, ■ stop. Hidden on the reader, in practice and in Play a verse. fcOneTick re-renders only on the reader.

## Build 359 (14 Nov 2026) — Dev + Test
- Full chant reader names the two halves: a small map under the part tabs "Pūrvāṅgam (parts 1–4) → Sahasranāma (part 5) → Uttarāṅgam (parts 6–7)" (tap jumps to that group, current one highlighted), and a coloured tag on each part card ("Pūrvāṅgam · the opening, before the names" etc.). te/hi in UIT.

## Build 360 (14 Nov 2026) — Dev + Test
- Full chant player (ideas from owner's Gemini mock-ups): ⏮ / ⏭ beside play (fcprev: restart verse if >2.5 s in, else previous; fcnext), "Verse i of n · Part N · name", a tappable verse progress strip for the current part (fcgo), a "Whole chant | This part only (n)" switch (S.fcsc; This part stops at the end of the part, FCA.part), a 4th box FOLLOW On/Off (S.fcfol; Off = page does not scroll or switch part), Speed gets Slow (0.85). Also in Settings. Rejected from the mock-ups: dark karaoke bar, verse-loop button, 1.5x.

## Build 361 (14 Nov 2026) — Dev + Test
- 4 full chant player styles to choose from, temporary switch "Test · player style A B C D" above the player (S.fcps): A card (current), B bottom dock like a music app with ⚙ opening a settings sheet (FCSET), C warm temple card with one row of small chips (fcPopH for the choice strip), D one slim pill with ⚙ for the rest. Remove the unchosen ones and the switch once owner picks.

## Build 362 (14 Nov 2026) — Dev + Test
- Revise › Your verses: Weekly recap / Listen to all learned moved up, above the "All learned" grid (owner: they were lost under 89 numbers). Grid folds to the latest 16 (+ the chosen verse) when more than 24 are learned, with "Show all N ▾" / "Show fewer ▴" (VSALL).

## Build 363 (14 Nov 2026) — Dev + Test
- Revise › All learned: range tabs (1–20 · 21–40 · …, only ranges with learned verses; VSR, follows the chosen verse unless a tab was tapped) instead of the long grid / Show all; 🔍 in the header opens the type-a-number box (jsr).

## Build 364 (14 Nov 2026) — Dev + Test
- Revise › All learned: three coloured boxes with counts replace the colour legend: 🔔 N Revise today · ⏳ N Coming back · 🌿 N Strong. Tap one to show only those numbers ("Showing … only · Show all N"); tap again to show all. Range tabs only for the shown list (VSST).

## Build 365 (14 Nov 2026) — Dev + Test + NEW Preview
- New 4th copy: index-pre.html "Guru Preview" (ENV=pre, storage prefix pre_, purple PREVIEW tag, manifest-pre.webmanifest so it can be its own Home Screen icon). Prod-like: owner's chosen look fixed in code when ENV===pre: Today layout D (tdL), circle header (dhS), bottom tabs (HS=B); test switches hidden (hsBar, tdlBar, dhStyleBar, mypStyleBar, full chant player-style switch). Full chant player = style A until owner picks.
- tools/promote.py dev pre — run it together with dev test after every build.

## Build 366 (14 Nov 2026) — new app order, Dev + Preview only (NEWORG(): ENV dev or pre)
- Learn: search, Today verse, LISTEN & READ (The full chant, Meanings), CHANT CORRECTLY (How to read the dash lines, Dhyānam, Full text and PDF), GO DEEPER (Stories, Verses for life's needs, Why we chant), Coming later folded in a <details>.
- You: progress card, My journey, MY THINGS (recordings, Back up my progress), SETTINGS (Language & display, Reminders, Start again last), HELP (How to use, Play by voice), ONLY YOU (ownYou) + Guru tools, Swadhyayam time card, Works offline as a small line at the end.
- Revise "Chant all 108 with me" (allBtn, data-act fc108) opens the full chant player at Part 5 with This part only (carries on in the 108 if stopped there). Old Chant all 108 player kept for Test/Live.
- When owner approves: make NEWORG() return true everywhere.

## Build 367 (15 Nov 2026) — Dev + Preview only (not Test, not live). All behind NEWORG()
- Full chant reader: part tabs, Pūrvāṅgam map, part header card and the big "Listen to this part" button replaced by one journey card (fcJourney): three columns Pūrvāṅgam / Sahasranāma / Uttarāṅgam with numbered dots 1–4 · 5 · 6–7 (tap = open part; current group tinted), then "Part N of 7 · verses …", part name, one line, and a small "▶ Listen · this part" pill (fcPartBtn, same fcall action); Dhyānam shows a round picture; link "ⓘ How the full chant is arranged ›" opens LP 'arr'. Play the whole chant row stays on top.
- Revise: Weekly recap and Listen to all moved to two labelled buttons in the Revise title bar (.rvq). "Your verses" card now only the Revise today / Coming back lists; new card "🎧 Practise any verse" (status boxes, range tabs, number grid, 🔍) with vsSelNew(): chosen verse number + first line, "How many times 1× 3× 5×", big Play, 🎤. Legend line dropped.
- Today: sloka chooser is a full-width card (.dh-slk3): lotus icon, LEARNING NOW + "Change ▾" pill, Vishnu Sahasranamam, Part N of 6 · name.

## Build 368 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- Revise: "Strong" box/label renamed "By heart" (te కంఠస్థం, hi कंठस्थ); Practise any verse header says "All N learned". The "Chant all 108 with me" card on Revise replaced by a slim "📜 Chant along · The full chant, or any part" row that opens the full chant page (one place for all parts).
- styles/players.html: mock-ups of 3 full chant player styles (A Now playing, B Read along + dock, C Parayanam mode) + mini player and lock screen; not wired into the app. Owner to pick.

## Build 369 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- All three full chant players built for the owner to test (S.fcpn: na A Now playing full screen · nb B Read along + teal dock with Options sheet · nc C Parayanam mode, dark). Switch in the ⋯ menu (A/C), in the dock page (B) and on the page under the hero. fcNew() replaces fcWholeBtn in NEWORG. FCOV = big player open; "📖 Read all the verses" closes it to a sticky "Open player" bar; ⌄ = the old mini bar above the tabs (tap Open brings the big player back). New actions fcpn, fcmenu, fcread, fcov, fcpdfo, fcfols, qts, fcpprev/fcpnext (part jumps). "Listen · this part" now uses the one-file player in This part only. Progress bar updated from fcOneTick (fcNpTick). Big verse uses class fc2v with data-fck and is rendered before the list, so the word highlight lands on it.
- Quiet time (S.qt, on by default; setting in Repeat after me + player menus): screen stays on while the full chant plays; New version bar hidden while practising/chanting (html.qton); one-time tip how to turn on Do Not Disturb (OK / Don't show again, S.qtTip).
- "By heart" → "Kaṇṭhastham" (te కంఠస్థం, hi कण्ठस्थम्).
- YouTube embed (Swadhyayam): iframe now sends referrerpolicy strict-origin-when-cross-origin + origin/widget_referrer params (YouTube refuses embeds with no referrer: black player, no controls). Needs owner's check.
- Testing tip: python http.server has no byte ranges, so seeks in full.m4a fail; use a range server (scratch rs.py) to test jumps.

## 15 Nov 2026 — preview page only (not in the app): styles/parayanam.html
- Light Parayanam mode mock, working (fake timer, no sound): words light up and verses move on by themselves; header ⌄ · ⓘ how to do parayanam · अ/అ language (Sanskrit/Telugu/Hindi/English, show verse+read-aloud / read-aloud only / verse only, text size auto fit A−/A+) · ⚙ settings (whole/this part, speed, pauses, sound, move on by itself / when I tap, quiet time). "Where am I" box (part + verse + ⏱ min left, tap → all 7 parts with "Chant only this"); two styles: top line or side rail. Views: One verse (auto-fit big text) · All verses (scrolls with chant) · Book (PDF-style pages, sound on/off). 💡 Tip and 📖 Meaning on the verse. "Joining a parayanam" Satsang card mock. Real verse text/dash/tips/meanings for 1–4 from the app.

## Build 370 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- Player D "Parayanam (light)", owner chose the top-line layout; now the default style (S.fcpn||'nd'); A/B/C still in the style switch (⚙ sheet / page chips).
- fcD(): header ⌄ · ⓘ (FCDS how) · अ/అ (lang: FCSC sa/te/hi/en, S.fcshow both/dash/scr, S.fcfs −1/0/1) · ⚙ (scope, speed, pauses, sound, S.fcauto "Next verse comes by itself / when I tap ▶", quiet time, PDF, Stop, style). Where box (part, verse, ⏱ fcLeft() min left, updated in fcNpTick) → map sheet with all 7 parts, minutes from FULL (fcSecTimes), "▶ Only this" (fcall, now also for v108 via FULL keys). 7-part bar + Pūrvāṅgam/Sahasranāma/Uttarāṅgam labels. Views S.fcdv: one (fcDCard big + fcFitD auto font size, then script grown into spare room), list (all verses of the part, current scrolled to centre), book (page style, sound on/off, Save PDF). 💡 Tip / 📖 Meaning sheets from fcMeta() (V.tip / M.v for 108; TMEAN / DHY.m for parts); chant keeps going.
- Hindi script option in the full chant (Devanagari verse + Devanagari read-aloud lines: DASH.sa / FC.d / FCDH.d); FCSC remembered in S.fcscr.
- fcauto off: fcOneTick pauses at the start of each new verse.

## Build 371 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- Learn › LISTEN & READ: new first row "🪔 Parayanam mode" (data-act paray): opens the full chant in player D and starts the whole chant (carries on from S.fcres if saved).
- Player D colours (S.fcth, ⚙ › Colour, 8 swatches): lt Chandan (default, light), mr Temple (dark maroon), kum Kumkum (red), kes Kesari (saffron), hal Haldi (turmeric yellow), tul Tulasi (green), nil Neela (Vishnu blue), kam Kamala (lotus pink). All colours are CSS variables on .fnd (.fnd.th-xx).
- Big text in All verses (current verse larger, others dimmed) and Book (current verse marked with a coloured edge); size follows A−/A+ via --fz. Current verse scrolls to the top of the list so the next verses follow below.
- Full screen (S.fcfull, ⤢ in the header or ⚙): one slim line on top (part · verse · minutes left · ⚙), verse area fills the screen, small ◀ ❚❚ ▶ and view switch 1 / ☰ / 📖 at the bottom; ⤡ leaves full screen.

## Build 372 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- Verse codes on every verse in all 3 views (fcCode): Op Opening, Qn The question, Ny Nyāsa, Dh Dhyānam, SN Sahasranāma (108), Ph Phala-śruti, End Ending (e.g. "SN 18", "Op ॐ"). Explained in ⓘ.
- Ornament between the verse and the read-aloud lines (fcOrn: line · ❁ · line in the colour's accent) when both are shown.
- Header bigger (46 px icons, title .86rem bold); ⤢ Full moved next to the view switch at the bottom. Full screen bottom: bigger view buttons with icon + word (One / All / Book), bigger ◀ ❚❚ ▶.
- Words in the read-aloud lines stay whole (inline-block); only a word longer than the line splits at a dash. fcFitD now only checks height/width, so text is bigger.
- The verse line being said glows softly (fcHL sets .lnon on .fc2t>div, mapped from the read-aloud line). "Verse only" keeps the read-aloud lines hidden in the page (fnd-hide) so the glow still follows the voice.

## Build 373 (15 Nov 2026) — Dev + Preview only, behind NEWORG()
- Parayanam mode (player D) is follow-only: no ◀ ▶ verse buttons. Bottom = ☰ Parts · ❚❚ · ■ Stop (full screen: ❚❚ only; parts via the top line). Map sheet renamed "Choose a part": rows not tappable; each part has "▶ This part only" (fcall) and "▶ From here to the end" (new action fcfrom: whole chant from that part). "Next verse: Comes by itself / Wait for me (tap ▶ to go on)".
- All verses / Book: fcFitCur() shrinks the current verse (--fzc down to 0.55) until it fits the scroll area; fcFollowWord() (called from fcHL when the yellow word changes) scrolls so the current verse (or the word, if the verse is taller than the screen) stays in view. Smaller spacing and bottom padding 30vh so the last verse can reach the top.

## Build 374 (15 Nov 2026) — Dev + Test + Preview (owner: "push it to dev and test and preview"). NOT live.
- NEWORG() is now true for test too (dev, test, pre), so the new Learn/You order, Revise changes and all players are in Guru Test.
- Player D: ◀ ▶ verse buttons are back (owner). Bottom: ☰ Parts · ◀ · ❚❚ · ▶ · ■ Stop; full screen: ◀ ❚❚ ▶.
- Parayanam style (⚙ › 🪔 Parayanam style, and app Settings › Repeat after me area: Tradition + Saṅkalpa): S.fctrad gen|vai (General / Vaishnava), S.fcsk saṅkalpa screen before starting (default on: date, tradition, "I chant for" chips, optional name, Begin / Carry on / Start from a part; saved in S.fcskl), S.fcbell temple bell at start and end (default on, tbPlay 'temple'), S.fcrep repeat SN 108 once/2/3 times (fcOneTick + ended handler, shows "time k of n"), S.fcgrp group style tags "🙋 Leader" first half / "👥 All" second half, S.parc parayanams completed (counted when a whole-chant run ends) + closing screen "सर्वं श्रीकृष्णार्पणमस्तु".
- Tradition order (fcFlow2, draft for guru): General = Opening → Question → Nyāsam → Dhyānam → Pañcapūjā* → 108 → Phala-śruti* → Ending*; Vaishnava = Guru vandanam (ācārya taniyans)* → Opening → Question → Nyāsam → Dhyānam → 108 → Phala-śruti* → Ending*. (* = to be recorded, shown in Choose a part as "to be recorded" and skipped.)
- Settings sheet chips always readable on dark colours.

## Build 375 (15 Nov 2026) — Dev + Test + Preview. Not live.
- Full names instead of short codes (fcCode → "Sahasranāma · verse 18", "Phala-śruti · verse 1", "Opening prayers · Om"); legend removed from ⓘ.
- Divider now reads "❁ READ ALOUD ❁" (same idea as the PDF's "READ ALOUD" label). Verse stays ~80% of the read-aloud size.
- Soft picture behind the verse (S.fcbg, ⚙ › Picture behind the verse, on by default): fcPicU() → Dhyānam: img/story/dhyanam.jpg; 108 verse: img/mean/vNNN.jpg if MPIC, else its story picture (STO[x].v + hasPic); everything else: the home Vishnu picture (IMG, via an injected .fnd-bgp.dflt rule). opacity .13 (.2 on dark colours) with a radial mask. Shown in One verse and on the current verse in All verses.
- Leader can start anywhere: "Where to start" sheet has "Start at a verse": part dropdown + verse number (book numbering, e.g. The question 7–22) + ▶ Start (action fcat; wrong number shows the valid range). Whole chant then continues in order.
- Picture idea pending: Yudhiṣṭhira asking Bhīṣma (owner to make with AI; would become the background for The question).

## Build 376 (15 Nov 2026) — Dev + Test + Preview. Not live.
- Learn: "The full chant" row removed (it opened the same Parayanam player); one entry "🪔 Parayanam mode · Chant, listen or read along · whole chant or any part". Revise "Chant along" row now opens Parayanam mode (paray). Reading only: Learn › Full text and PDF. The old reader page (fcPage) is still the page behind the player.
- ■ Stop in Parayanam mode closes the player (LP='') instead of showing the old reader page.
- App Settings › 🪔 Parayanam: "Read-aloud lines (the dash lines)": Show with the verse / Hide · verse only / Read-aloud only (same S.fcshow as अ/అ › Show).
- Echo letters (sup.ech: ha, hi, hu) in their own colour in the player: --ech saffron #c8641e on Chandan, blue #1565c0 on Haldi/Kesari/Kamala, light blue #7fd8ff on dark colours; bigger and bolder.

## Build 377 (15 Nov 2026) — Dev + Test + Preview. Not live.
- Learn › "📜 The full chant · Read and listen · every part, verse by verse" is back (action fcread2, flag FCRD=true): the reader page with ▶ on each verse, Listen this part, Play the whole chant as the plain inline card player (old fcWholeBtn path, no Parayanam overlay). Stop there keeps you on the page. "🪔 Parayanam mode" (paray) sets FCRD=false; the mini bar "Open" returns to Parayanam if it was started there.
- Verse heading badge (fnd-no) colours per theme via --bdg/--bdgc: Chandan saffron/white, Temple·Tulasi·Neela gold/dark, Kumkum gold/red, Kesari maroon/cream, Haldi kumkum red/white, Kamala magenta/white; list badges use the same colour.

## Build 378 (15 Nov 2026) — Dev + Test + Preview. Not live.
- One verse view, "Verse only" and "Read-aloud only" were huge (auto-fit filled the card). fcFitD now caps the size at 30 px when only one block shows (40 px for the read-aloud lines when both show, script grown up to 34 px); a hidden read-aloud block no longer counts; A+ / A− still scale from there.

## Build 379 (15 Nov 2026) — Dev + Test + Preview. Not live.
- Default Parayanam colour is Haldi (S.fcth||'hal').
- Old players A/B/C removed from use (owner): fcPn() always 'nd', fcSw() returns '' (no style switch anywhere). The full chant page always uses the plain card player (style 'a'), no "Test · player style" row. Code for A/B/C still in the file, unused.
- Owner reported YouTube in Swadhyayam now working (after build 369 referrer fix).

## Build 380 (15 Nov 2026) — Dev + Test + Preview. Not live.
- Parayanam mode: tap the verse area (data-act fcqk on .fnd-st) to show a quick bar at the top (fcQkH, FCQK, fcQk timer 5 s): 🔊/🔇 Sound (fcmu), Speed cycles Slow→Normal→Bit faster→Faster (fcqsp), A− / A+ (fcqfs, S.fcfs −1..1), 🎨 Colour cycles FCTH (fcqth), ⚙ More (opens settings). A tap never pauses or skips. Works in normal and full screen.
- Bell fix: the bell + "parayanam completed" count rang when iPhone fired 'ended' early. fcOneTick now keeps FCA.ok (last position reached by smooth playback, jumps over 6 s ignored). The 'ended' handler only finishes if FCA.ok is within 6 s of the end of v108:108; otherwise it carries on from FCA.ok (up to 3 times, then pauses and saves the spot).

## Build 381 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Parayanam mode top = Option A (owner picked from preview-paray-top.html): header ⌄ ⓘ | big serif "Parayanam" + "Vishnu Sahasranamam" | अ/అ ⚙ (.fnd-hd2, .fnd-hic — note .fnd-ic was already used for the verse-card chips). One "journey" card (fcJour(I), button data-act fcds/map): ring medallion with verse n of N (ॐ for parts without numbers), PART n · group, part name ("The 1000 names" for part 5), paused / "time k of n" / "Tap to choose a part ›", minutes-left box (#fndln, updated in fcNpTick via fcLeftA), track grouped Pūrvāṅgam ✓ / ◆ Sahasranāma / Uttarāṅgam (.fnj-dn/.fnj-on — plain .dn clashes with an old rule). Colours from theme vars; time box uses --bdg/--bdgc. Full-screen top unchanged. Old where box + segs code left unused in fcD.
- Home progress badge shapes (from preview-ribbon.html) selectable: You › Language & display › Progress badge on Home: 🎗 Ribbon (default) · ⭕ Ring · 📿 Mala (108 beads) · 🪟 Glass · 🚩 Flag. S.ribst, ribSt(), RIBST, dhRib() (.rb2 .rb-ring/.rb-mala/.rb-gl/.rb-fl). Same tap → My progress. Badge only shows on Today layout D (as before).

## Build 382 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Old practice screen: "Chant together" banner now purple like the new screen (.rpph.tog, added in rpSheet when ph==='listen' && (togNow()||RP.togin)).
- Well done screen (endHTML): wrapped in .endw (min-height calc(100svh - 150px)); hero fills the space, bigger stars/title/quote/buttons. Draft Sri Vaishnava look in preview-welldone.html (not in the app yet).
- Screen lock in Parayanam: fcWake() kept a dead lock (iPhone drops it on its own) and never asked again. Now wkLive() checks .released, a 'release' listener clears FCWL, qtSync (every 1 s) re-asks, plus on visibility and on any tap/click. If the phone refuses 3 times or has no Wake Lock, a 1-px muted looping video (NSV, nsOn) keeps the screen awake. wkWant() also covers Repeat after me (RP.on && !RP.paused) when Quiet time is on. Tested with a stand-in lock: dropped lock re-taken within 1 s.
- Known, not fixed (suggested to owner): parayanam count (S.parc) adds one if the run ends with Whole chant, even if it started mid-way or was "This part only" earlier. Unmark only exists as "undo all" in Verses I already know.

## Build 383 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Well done screen styles (You › Language & display › Well done screen): S.wdst c Classic (default) | k Kaavi (temple wall stripes) | p Pattu (silk + zari) | n Neela (Perumal blue); S.wdnm t Thenkalai | v Vadakalai. "👁 Show me" (wdshow) opens a demo. svEnd(): SVDEF (inline SVG defs: svchak chakra, svshk conch, svnT/svnV namam), SVMED medallion (namam on a lotus seat). Chakra on the viewer's left, conch on the right (as held by Perumal). From the owner's Gemini mock: śubhamastu pill, 3 real tiles (verses learned, days in a row, today's verses), flower shower svPetals() (once per screen, 🌸 Puṣpa vṛṣṭi to repeat, off with reduced motion), Tiruppallāṇḍu 1 (Telugu script + IAST + meaning) on alternate days with Gita 18.66, 📤 Share the blessing (svShare). Not taken from Gemini: the "99% Chandas & Swara" tile (not measured), the hexagram chakra.
- This part only during a chant: strip under the journey card (fcPStrip) "stops after <part> · Whole chant"; at the end of the part fcPartDone() (FCPDN) offers Carry on (fcfrom next part), this part again, Close. Parayanam mode always starts as Whole chant (paray sets S.fcsc='w'). Count: FCA.c0 (passed the very start, fcT0) and !FCA.wasP, kept in S.fcres.c0 for resume; closing screen says when not counted (FCNC).
- Unmark one verse: ✎ on the chosen verse in Revise › Practise any verse → unSheet: Needs more practice (unwork: S.rev[n]={stage:0,due:today}, stays learned) or Not learned yet (unnot: removed from learned/known/rev, S.pos moved back to it). After a session S.pos now skips verses already learned.
- Swadhyayam video in the page (FLM 2): #flslot at the top of swPage; flPlace() (rAF loop flLoop while FLM 2) lays the same #swfl player over the slot; scrolled away or on another screen → .dock small player top-left; tap it (fl-dk) → back to the slot / Swadhyayam page. ⤢ big (FLM 0), ⌄ Small from big returns to the page. Drag only for the old free small player (FLM 1).

## Build 384 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Well done: owner liked both the first Sri Vaishnava design and the Gemini-style one → Layout setting S.wdly s Simple (svEndS: stripe, śrīmate line, conch · namam · chakra row, kaiṅkaryam, quote, ācārya line) | g Grand (svEnd, default). Two more colours from the Gemini mock: ch Chandan (sandalwood cream, gold frame) and ra Rātri (night brown, gold). Settings: Classic · Kaavi · Pattu · Neela · Chandan · Rātri, Layout, Namam.
- Docked Swadhyayam video is now a slim bar across the top (like the owner's example): small video left; ⤢ back to the class, ↺10, ↻10 (flSeek: <video> currentTime or YouTube seekTo with SWYTC from infoDelivery), ▶/❚❚ (flPPIcon), ✕. Tap the small video → back to the page. Fix: inline check uses the slot's own height.

## Build 385 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Change several verses at once: Revise › Practise any verse › ✎ (unmode) → tap numbers (unpick, UNSEL; works across range tabs, "Select all shown") → 🔔 Needs more practice / ↩ Not learned yet → one confirm (UNASK) → undo2. Same rules as the single-verse ✎ (build 383). S.pos moves back to the earliest verse taken off.

## Build 386 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner agreed the app was getting heavy. Language & display: Well done screen and Progress badge folded into "🎨 More looks" (MLK). Default Well done look: Vaishnava tradition (fcTr()==='vai') → Kaavi (Grand); General → Classic; only if S.wdst not set.
- Unmark: "Needs more practice" is the main choice (single sheet and select bar); "Not learned yet" is a small link "Or start … again from the beginning".
- Copies explained to owner: Dev = Claude only; Guru Test = every new build, try new things; Guru Preview = owner's daily practice; Live = family and everyone, only on "go live".

## Build 387 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Bug (owner): did verse 1 in Preview, marked 1–75 as known; Today showed 76 but tapping opened verse 2. Not reproducible from a fresh load; cause: an open/paused practice list in memory (e.g. pace 2 → [1,2]) still held verse 2. Fix lstFix(): after mkdo / mkundo (and on gresume) any list holding a new verse that is now learned is dropped (rpKill, LST=[], GPAUSED/GRES cleared); gresume with no list starts a fresh session.
- Tirumaṇ progress badge (owner idea): RIBST 'nm' (default for Vaishnava tradition, else Ribbon). Namam shape follows S.wdnm (Thenkalai/Vadakalai); the red śrīcūrṇam fills from the bottom with % learned (clipPath); "76 of 108" pill and "2 a day · 70%".

## Build 388 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Gemini's three progress badges (owner's mock), in More looks: gd Golden tirumaṇ (gold namam on a gold lotus, red line fills with %, pills "75 / 108", "69%", "1 a day") — default for Vaishnava tradition; ar Temple arch (three bars white-red-white fill with %); md Medallion (bronze disc, namam inside, red progress ring). Namam paths shared in NMP (t/v). Watch for class name clashes: .arb was taken → .rbab/.rbaw.
- Swadhyayam: folder link history S.swlh (last 5, swLH on save/copy) shown under the link box when no link is set ("Links you used before · Use"). "🔁 Bring from another copy" (swCopyBox/swCopyFrom) in More: reads the other copy's raw localStorage (window.LSRAW, set before the ENV prefix patch) and its IndexedDB sg_own 'lec' (window.IDBRAW, only if indexedDB.databases() lists it), merges sw* settings (fills gaps, merges maps/arrays) and classes with web links (YouTube/OneDrive/http); phone-file classes are skipped. Source copy is not changed.

## Build 389 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Golden tirumaṇ badge redrawn to match the owner's Gemini picture exactly: wide ivory arms with gold edge and slanted tops, tapered red-orange flame in the middle (fills from the bottom with %; the rest shows faintly), gold lotus under the neck, pills: maroon "75 / 108" with gold border, tan "69%", white "1 a day". Now the default badge for everyone (S.ribst unset → 'gd'); other shapes stay in More looks.

## Build 390 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner: the drawn golden tirumaṇ didn't look like Gemini's. Now the badge uses the Gemini picture itself (GDIMG, cut out of the owner's screenshot with a transparent background, 183×267, 12 KB PNG), shown 56 px wide; pills stay live. The picture's red line is fixed (no fill); progress is in the pills. Swap GDIMG for a cleaner original if the owner sends one.

## Build 391 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner sent the clean original Gemini picture. GDIMG now cut from that file (namam + lotus only, transparent, 168×254, 128-colour PNG, ~9.5 KB). Same size on screen (56 px wide); pills stay live; red line fixed (no fill).

## Build 392 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner asked for a smaller tirumaṇ: .rb-gd .gdi width 56px → 44px. Pills unchanged.

## Build 393 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Bug (owner, Preview): after today's practice, "Continue · verse 76" opened verse 2. Real cause: verse 2 was due for revision, and beginSession() puts due revisions first. Build 387's stale-list guess was not the cause. Fix: when S.doneDay===tdy() (extra-verse button), beginSession keeps only the new verse(s); due revisions stay in Revise. The main "Start today's practice" still does revisions first (its card lists them).

## Decision (16 Nov 2026) — no build
- Show script / dash lines choice: previewed (preview-dash.html), owner asked if it adds confusion. Advice taken: keep script + dash lines for everyone, no new setting. Revisit only if real users ask.

## Build 394 (16 Nov 2026) — Dev + Test only (Preview and Live not changed).
- Home top from the owner's Gemini mock: new badge style sc "🐚 Shankha & chakra" (now the default when S.ribst is unset; listed first in More looks). Shankha left ("91 / 108 · learned"), chakra right ("84% · 1 a day"), each on a gold arc open at the bottom that fills with progress (scArc). Pictures cut from the owner's Gemini screenshot (SCIMG.s / SCIMG.c, ~5 and 7 KB) — swap for sharper originals if he sends them. Vishnu circle 146→164 px, less zoom (background-size 132%) so more of the figure shows, via .dh:has(.scb). No "Tap for your progress" hint for this style (it covered the title). Both sides open progress (sdo).

## Build 395 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner: in Preview the Home screen style colours did nothing. Cause: they only styled the old Home (bigHome bv1..7); the D · Clean header (dhHead) ignored hmV(), and Classic (0) even switched Preview back to the old Home. Now dhHead adds class dv+hmV() to .dh; CSS .dh.dv0..dv7 colours the top (background, title, pills/icons, Learning now card, Listen/Chant/Meaning, circle ring; dark ones 2 Temple, 4 Festival, 6 Royal get a rounded dark panel with gold). 1 Sunrise = the look it had. The bigHome condition now also runs for Classic when tdL()===D.

## Benchmark 1 (16 Nov 2026) — build 395, commit 20847e5
- Owner chose D · Clean Home with bottom tabs as the app's look. Whole app as of build 395 (all old Home layouts A/B/C/Now, header styles big/portrait/arch, test switches) saved on GitHub branch benchmark-1-build395 (also archive/all-home-styles-b395, same commit). Tags cannot be pushed through the session proxy, so branches are used. Do not delete these branches.

## Build 396 (16 Nov 2026) — Dev + Test + Preview. Not live.
- D · Clean is the only Home in every copy: tdL() always D, dhS() always circle, HS always B; test bars (tdlBar, dhStyleBar, hsBar) return empty; Settings rows "New home look (test)" and "Today layout (test)" removed; Gemini look (S.gem) always on. Old code paths are still in the file (not deleted yet) — only switched off. Delete later after a few weeks, once nothing is missed.

## Build 397 (16 Nov 2026) — Dev + Test + Preview. Not live.
- Owner picked option A from preview-align.html: .dh-circ .dh-c 124 → 136 px, background-size 150%, position 50% 40% (Vishnu centred crown to feet), margin -14px auto 16px so the colour rings (Royal has 8 px of rings) no longer touch "Sloka Guru". Shankha & chakra style keeps its own size rule.

## Build 398 (17 Nov 2026) — Dev + Test only (Preview and Live not changed).
- New practice screen (.g2): read-aloud lines bigger (min(1.55rem,5.8vw)), verse smaller and softer on top (sa/enb 1.05rem, te 1.12rem, opacity .8). sheetVerse() adds class sh<both|scr|dash> to .rpverse.
- One setting S.fcshow (both / scr = verse only / dash = read-aloud only) now used by practice AND Parayanam. Moved to You › Language & display › "👁 What to show while chanting" (removed the duplicate chips under 🪔 Parayanam). In practice, "Verse only" still shows both for a NEW verse (!it.r, not recap). Old practice screen keeps its sizes; only the show/hide rule applies.

## Build 399 (17 Nov 2026) — Dev + Test only (Preview and Live not changed).
- Practice and Parayanam now have separate show choices: S.prshow (practice, sheetVerse) and S.fcshow (Parayanam, unchanged, also set from Parayanam's अ/అ menu). Both in You › Language & display › How I practise › "👁 What to show while chanting" as two rows (Practice / Parayanam), default both. data-act 'prshow'.

## Build 400 (17 Nov 2026) — Dev + Test only (Preview and Live not changed).
- Revise (NEWORG): the "Your verses" card is gone. vsTop() puts the three counts (🔔 Revise today · ⏳ Coming back · 🌿 Kaṇṭhastham) right under the revision bar. Tap Revise today / Coming back → its list opens just below (tap again closes; VSO, session only; null = auto: Revise today opens by itself when verses are due). Revise today list: up to 6 + "Start revision ›"; Coming back: up to 8 + "+N more". Kaṇṭhastham toggles the old VSST filter on the Practise any verse numbers. The counts row inside Practise any verse is removed in NEWORG.
- Range tabs in NEWORG show the fixed block (81–100), so a block with one verse no longer shows "81" twice.

## Build 401 (17 Nov 2026) — Dev + Test only (Preview and Live not changed).
- Swadhyayam new look (owner chose the mix of Gemini's tabs + this-week card; preview swadhyayam-mix-preview.html). swPage0() now returns swNew(): progress line (#ow-today kept) + 📊 (swhist) + ⚙️ (swset); tabs SWT2 L/B/N:
  - Listen: calm twilight-blue hero (.swn-hero, gold play) around swPlayer(l,pl,{svg:1}); label "THIS WEEK'S CLASS" when l is swWeek(), else NOW PLAYING; nothing playing → swWeekCard() or swContinue() in the hero (.swn-idle); then swLineCard() + swUpNext().
  - Library: swClasses({noWeek:1}) + swLocal() + Add a link + Add from phone files.
  - Notes: chips SWNF all/doubt/notes/line → swDoubtCard / swNotesList / swLines.
  - ⚙️ bottom sheet (SWSET): reminder and goal, bring from another copy, how-to, account and folder, 🎓 My students (OWN only, "only you see this").
- The 6 page-style chips are no longer shown; old style code kept, unused. OWNA handlers swt2/swnf/swset are added right after MSF is declared (OWNA must exist first — adding them earlier broke the whole script in testing).

## Build 402 (17 Nov 2026) — Dev + Test only.
- Swadhyayam fixes from the owner's iPhone test: note box Cancel was white on white (now dark); "This class · N notes" has its own soft panel with space below and a ⌄/⌃ arrow; ✕ delete buttons 40px circles; top line shows "N min to go today"; bigger › arrows on folders and fold rows (.swn scope).
- Library: msPanel(o.flat) always shows the list (the Hide/Show fold could not close when a folder held only sub-folders, so Hide did nothing). Tapping a class (msplay) or a phone file/link (swopen) now switches to the Listen tab and scrolls up, so you see the player (before, it started in the background on the Library tab and looked like nothing happened). Wrappers are added after try{msRedirect()} because OWNA.msplay is defined there.
- On this phone and links: swLocal2() — type icon (YouTube / link / phone), title, "YouTube · 36 min · heard 0 of 3", progress bar, big round play, 44px ⋯.

## Build 403 (17 Nov 2026) — Dev + Test only.
- Practise any verse: header ✎ is now a "✎ Edit" pill (✕ Done when on), 🔍 42px, per-verse ✎ (.vsun) 44px; headphone icon hidden in that header and subtitle shortened to "N learned · tap a number" so the title fits on one line.

## Build 404 (17 Nov 2026) — Dev + Test only.
- Read-aloud lines bigger than the verse on EVERY chanting screen, not only the new practice screen: CSS moved from `.g2 .rpverse.sh*` to `.rpverse.sh*` (old practice screen, Weekly recap), and plSheet (Listen to all, Play a verse, Chant all 108) now adds the sh<both|scr|dash> class and follows S.prshow.
- Revise lists (Revise today / Coming back) show 3 rows, then "Show all N ⌄" / "Show less ⌃" (VSMORE, session only).

## Build 405 (17 Nov 2026) — Dev + Test only.
- Practise any verse: the 🔍 number box was a full-width box. Now one compact line: "Verse number [ 96px box ] ✕" (vsSelNew wraps #jv in .vsjv); ✕ and 🔍 toggle JSR (jsr action now toggles and only focuses when opening).

## Build 406 (17 Nov 2026) — Dev + Test only. To undo: index-proto.html/index-dev.html from commit 1451d68 (build 405).
- Swadhyayam (from swadhyayam-clickable.html, owner said go ahead):
  - 📊 / ⚙️ are 58px tiles with labels "My listening" / "Settings".
  - Listen: swJoin() card "Swamy's class · <when> · Join on Teams/WhatsApp ›" above the player; swWeekBars() (7 days, bar = minutes vs goal, tap a day, "N of 7 days with your full 60 min"); swFromClass(l) (open doubts / notes of the playing class → Notes tab filtered, action swnf2); then Up next.
  - Class link: swClsCheck() reads class-link*.txt from the ROOT of the guru's OneDrive folder (MSF.path[0]) after each msList, at most every 4 h (↻ Check the file now in ⚙️, owner only). Line with https = link; first other line = when. Stored in S.swcls {u,w,at}. Students see it after signing in; nothing is stored in the app code.
  - Library: heading "Swamy's classes" (crumb hidden at the root), slim folder rows; swLocal3(): "My other listening · N", filters All / YouTube / Links / Phone (only when >3), 3 rows then Show all, slim rows; one "＋ Add a link or a file" button opens a sheet (SWADD) with the link box and the phone-file picker (sheet closes after adding).

## Build 407 (17 Nov 2026) — Dev + Test only.
- Bug in 406: an extra </div> after "Check the file now" (owner-only class-link section) closed the ⚙️ sheet early, so Reminder, How to, Account and folder, My students fell outside the sheet (owner saw them missing). Fixed.
- Join card now shows on the Listen tab even when no class is playing yet (was only added next to the player card).

## Build 408 (17 Nov 2026) — Dev + Test only. To undo the 5 ideas: commit c467779 (build 407).
- From swadhyayam-clickable-2.html (owner said go ahead):
  - swRing(m,g): minutes ring floated in the hero (top bar removed; header keeps "N of 60 min · to go" text).
  - swPlan(m,g,l): Today's plan, ticks by itself: Listen (minutes ≥ goal) · Recall your 3 points (a class whose points are due: never recalled and not written today, or last recall ≥3 days; button swrc) or Write 3 points from this class (swnf2) · One line from today (S.swtk[today]; button swline forces the line card via SWLINEF).
  - swTip(l): one tip, hidden for the day with ✕ (S.swtipno).
  - Notes › All starts with swPtsSec(l): current class 3 inputs (swpts3) or its points; other classes with points (latest 3) with 🧠 Recall check (SWRC hides the text) → I remembered ✓ (x.rc=today) / Show me; ✎ Edit.
  - l.pts stays the OLD string format ("1. …\n2. …") so the older 3-points textarea keeps working; swPA() reads both string and array. New fields: l.ptsd (date written), l.rc (last recall date). Note: an action named swpts already existed (old textarea) — new one is swpts3.
  - Library: "YOU ARE HERE" tag on the class that is playing; that row gets a blue border.

## Build 409 (17 Nov 2026) — Dev + Test only. To undo the look only: commit c1a9e87 (build 408).
- Swadhyayam polished look (preview swadhyayam-polish-preview.html, Peacock): SVI line icons (tabs, My listening/Settings, Important/Note/Doubt via swPolish() on the swNew output, folders, YouTube/link/phone rows, tip, add); swRing() is now a japa mala (beads = goal/2, 15–45; one bead per 2 min at a 60-min goal; gold, green when done); "‖ श्रीमते रामानुजाय नमः ‖" line at the top of Listen (owner asked for Ramanuja sampradaya wording instead of Sri Gurubhyo namah; draft for guru review); teal Peacock hero with gold; soft borderless cards with shadows; bigger sentence-case section titles; Notes tab badge is a red count.

## Build 410 (17 Nov 2026) — Dev + Test only.
- Owner: Close and Back buttons in different colours. A MutationObserver (after msRedirect) tags buttons after each render: text "Close"/"✕ Close" → .btn-close (soft red: #fdeceb bg, #a3352a text); text starting ‹ / ← / Back, and folder crumbs except the current one (msup with a next sibling) → .btn-back (soft teal: #e7f2ef bg, #0d5c58 text). Applies across the whole app.

## Build 411 (17 Nov 2026) — Dev + Test only.
- Picture-in-picture for OneDrive video classes already existed (flPip, ⧉ in the floating video header, <video autopictureinpicture>, only when pipOK()). Made it findable: button now "⧉ Float" in gold, and the hint says it keeps playing while you use other apps. Owner to test on iPhone (a Home Screen app's PiP support varies by iOS version). The whole app cannot float — iOS only lets a video do that.

## Build 412 (17 Nov 2026) — Dev + Test only.
- Owner: OneDrive video classes played sound only, no picture. Cause: LEC names drop the file extension, so swIsVid(l.name) was false for ".mp4" files without "video" in the name → no "🎬 Watch video" chip, and msplay opened them in the audio player.
- Fix: msPlay sets l.vid=1 for video files (also for existing entries); video classes now open straight in the video window (floating player with ⧉ Float) instead of the audio player; swLVid(l) used for the Watch video chip and the error message; swwatch starts from l.pos unless audio of that class is actually playing. Watching still counts minutes (SWVB → swAddM).

## Build 413 (17 Nov 2026) — Dev + Test only.
- Owner: ⧉ Float did nothing on his iPhone (video plays). flPip() errors were swallowed. Now: try webkitSetPresentationMode first (iPhone), check after 0.8 s; else standard requestPictureInPicture; if neither opens a small window, fall back to the iPhone's own full-screen player (v.webkitEnterFullscreen), whose controls have a picture-in-picture button and which goes to a small window when you swipe Home; the hint line under the video explains this (and shows the error name if any). Home Screen web apps on iPhone often block direct PiP — to be confirmed on the owner's phone.

## Build 414 (17 Nov 2026) — Dev + Test only.
- Owner: the small video player that appears at the top while scrolling Swadhyayam (FLM 2 dock bar) should be draggable. Now: press on the video and drag → it becomes a small floating card (video + ⤢ ↺10 ↻10 ▶ ✕) wherever you drop it; place saved in S.fldp. Drag it back to the very top → it becomes the top bar again. Tap (no drag) on the video still goes back to the class. Click after a drag is ignored (FLNOCLK).

## Build 415 (17 Nov 2026) — Dev + Test only.
- Owner: the dragged floating card was bigger than the top-bar video. Card now clamp(150px,44vw,190px) wide (same as the top video), smaller controls row.

## Build 416 (17 Nov 2026) — Dev + Test only.
- Owner: the button row in the top bar kept the video small. Small player (FLM 2 when scrolled) is now always a video-only card (class fre), at the top-left by default or wherever dragged (S.fldp); no snap into a bar. Tap the video → ⤢ ↺10 ↻10 ▶ ✕ over the bottom of the video for 3.5 s (FLSH/flShow; tap handled in pointerup because pointer capture retargets the click). ⤢ goes back to the class. Native video controls are switched off while small (they showed a black frame with ▶ and mute). After the iPhone full-screen player closes, the video resumes if it was paused there.

## Build 417 (17 Nov 2026) — Dev + Test only.
- Owner: small video too big; wanted the size of the first top-left video. Card width clamp(128px,40vw,178px) (about the old top-left size), smaller on-tap buttons.

## Build 418 (17 Nov 2026) — Dev + Test only.
- Owner: keep both sizes (40% and 60%) and let users choose. Small video: ＋/－ button among the on-tap buttons switches small (default) / bigger (S.flsz), remembered. First 3 times the video shrinks, its buttons and a hint "Drag to move · ＋ bigger" show for 5 s (S.flhn).

## Build 419 (17 Nov 2026) — Dev + Test only.
- Owner asked if the buttons on the small video are hard to press (they were ~24 pt). Small size now shows 4 spread-out 40 pt buttons over the video: ⤢ top-left, ✕ top-right, ▶ (46 pt) centre, ＋ bottom-right; ±10 hidden at the small size (still in the bigger size and the class player). Tapping an empty part of the dimmed video hides the buttons.

## Build 441 (20 Nov 2026) — Guru Test only (index-proto.html). Owner testing 1, 2, 3+ new verses a day.
- Spoken tip before each NEW verse (phase 'tip', tipSheet/tipGo/tipSay): speaks the verse's existing v.tip with the phone voice (speechSynthesis, en-IN if present) as a placeholder for the guru's recorded tip; then the guide starts by itself. Buttons: Start the verse › (tipgo), 🔁 Hear the tip again (tipagain). If the phone won't speak (no voice / no tap), the text shows and it moves on after 8 s. Once per verse per session (TIPDONE). Not for revisions or recap.
- Record once a day: recLater() = another new verse still comes later in today's list → no record button, a "No recording now · you'll record once, after your last new verse today" card (laterNote), Next verse is the main button. The last new verse keeps "Tap to record". Both old and new screens; Record my take chip still in More.
- After recording: "Hear yourself, then the guide" card (mgCard) plays the take, then the guide verse, once by itself (mgPlay; mgUnlock on the stop tap for iPhone), with ⏭ Skip / 🔁 Hear again and the verse's Listen for line. Stops on Next, Stop here, Close, Record again.
- Tested in a phone-sized browser: old screen 1 and 2 verses, new screen 2 and 3 verses. Sound still to be tested on owner's iPhone.

## Build 442 (20 Nov 2026) — Guru Test only.
- Owner (iPhone): first line of a new verse got cut after the spoken tip. Fix: after the tip, a short 'tipgap' phase (0.9 s, or 1.5 s if the phone voice was still speaking and had to be stopped) before rpListen, so iOS can switch back from speech to normal sound. The real fix is the owner's own recorded tip audio (no phone voice).

## Build 443 (20 Nov 2026) — Guru Test only. Levels now differ clearly (hideNow):
- Beginner: text never hidden (as the setup screen says). Normal: new verse hidden only on the last say-it-alone round; revision hidden on your turn. Advanced: new verse lines shown, whole-verse turns hidden; revision hidden. Guide chanting: always shown. Tap to peek and S.hide unchanged. Setup screen wording not changed yet (Telugu/Hindi strings keyed on the English text).

## Last known good Guru Test = build 440 (owner, 20 Nov 2026)
- Saved on the backups branch as backups/index-proto-v440-good.html (from commit de56809). To revert Guru Test: copy it to index-proto.html, set APPV to the next number, push.

## Build 444 (21 Nov 2026) — Guru Test only.
- Owner: no bell since 441. Cause (iPhone): the phone voice used for the tip puts the Web Audio context (window._ac, used by chime/tbPlay) into 'interrupted', and the code only resumed it when 'suspended'. Now every check resumes when state !== 'running', plus acWake() after the tip and on any tap.

## Build 445 (21 Nov 2026) — Guru Test only.
- Owner: bell still silent after 444. New approach: each bell (temple, hand, soft) is drawn once with tbPlay into an OfflineAudioContext, turned into a WAV blob (wavBlob) and played with its own <audio> element (BELLS[k]); unlocked muted on the first taps (bellUnlock, only when the guide isn't playing). ring(k) uses the clip, falls back to Web Audio (bellWA) if the clip can't play or the guide is playing. chime, fcBell and togCue use ring().
- Owner: couldn't mark a "Needs more practice" verse back to complete (playing it from Practise any verse never counts; only the daily revision moves it on 1/3/7 days). Now: ✎ sheet shows "🌿 I know it well: Kaṇṭhastham" (unokv → delete S.rev[n]) when the verse is in S.rev; ✎ Edit multi-select has a green "🌿 Kaṇṭhastham" button (UNASK 'ok' → undo2 deletes S.rev for the chosen verses).
- Preview only (not built): preview-vspick.html — Practise any verse with the number grid folded under "Choose another verse" (and the big number), closing by itself after a pick; 🔍 and ✎ move into the folded part.

## Build 446 (21 Nov 2026) — Guru Test only. Owner said go ahead on preview-vspick.html.
- Revise › Practise any verse (NEWORG): the range tabs + number grid are wrapped in <!--PK--> markers and moved by vsPkMove() into a fold under a "Choose another verse" button (vspk-b). The big verse number (vsel-nb, "change ⌄") also toggles it (act vspk, VSPK). Picking a number (jpick) folds it again. Opens by itself in ✎ edit mode (UNM), with the Kaṇṭhastham filter (VSST), or when no verse is chosen. Header ✎ Edit and 🔍 moved into the fold footer ("🔍 Type a number", "✎ Change marks"); header shows only ✕ Done while editing. Colour key line added inside the fold.

## Build 447 (21 Nov 2026) — Guru Test only.
- Owner: bell "doesn't ring always". b445 used 3 audio elements unlocked with a MUTED play (may not count as a real unlock on iPhone) and fell back to Web Audio, which iPhone mutes with the silent switch. Now: one element BELLA, unlocked with an unmuted 0.1 s silent clip (SILURL) on a tap while the guide is quiet (bellUnlock, also calls acWake); each bell swaps its blob src (BURL[k]). AbortError (one bell replaced by the next) is not treated as a failure. navigator.audioSession.type='playback' where supported (iOS 17+), so Web Audio fallback ignores the silent switch.
- Bell log for testing: blog() keeps the last 12 tries in localStorage 'sg_blog'; Guru Test shows the last 8 under the version line on Today / You ("🔔 Bell log"). Reasons logged: ✓, clip not made, not unlocked yet, guide still playing, ✗ error → web audio (state), bell is set to Off. Remove before going live.
- Not built yet (owner asked 21 Nov where it is): preview-nov21.html ideas — 🔔 Messages / For today, My journey dots, Level label, Meaning on the finish screen are preview only.

## Build 448 (21 Nov 2026) — Guru Test only. Owner said "ok sure" to the preview-nov21.html ideas 1, 2 and 4.
- 🔔 on the home header (dhBell) now opens "For today" (MSO, msSheet, msgList): Today's practice / Revise N / New verse (act start, while S.doneDay≠today), My slokas due (OWN, ownp my), Swadhyayam minutes left (OWN or swinv+swok, ownp sw), Satsang in the next 7 days (satgo). Worked out live, so rows vanish once done and reset each day. Badge = number of rows. Any other action closes the sheet. Pop-up toast for My slokas now reads "🎵 My slokas · N due for revision · Open ›" and tapping it opens My slokas.
- My journey (calCard): each day shows dots — green f = whole practice finished (new S.dayv[d].f, set where S.doneDay is set), gold ring p = part done, grey x = missed (past days after the first practice day), purple s = Swadhyayam goal met. Practised days before 21 Nov count as done (no flag then). Legend line. Day details (calDet) as a list; today is shown by default.
- Finish screen (g2Done, new style) after recording or when there is no recording now: meaning card mCard(n) — short meaning (M[n].v), ▶ Hear it (phone voice placeholder, mcSay), Names one by one (M[n].w), Full meaning ›, ✓ I've read it. Meaning step ✓ (MSEEN) only after one of those. Before recording the old "Meaning of verse N" button stays.

## Build 449 (21 Nov 2026) — Guru Test only. Owner feedback on 448.
- Recording didn't start on iPhone (and a tap then opened the meaning): b447 set navigator.audioSession.type='playback', which switches the iPhone microphone off. Removed. If getUserMedia fails now, RECERR shows a clear line under the Tap to record button and the screen goes back to the record button (GS.afterRec=false, RP.phase 'done') instead of sitting on "Take saved".
- Meaning voice (mcSay) kept talking after Finish: MCSPK flag; any other action cancels speechSynthesis.
- "Type a number" in the Practise any verse fold didn't work on iPhone (focus from a timer doesn't open the keyboard) and sat too close to the numbers. Now a real box in the fold footer (#vpk + Go, Enter works) that picks the verse (vpkGo → JVV, fold closes); dashed line and more space above it.
- Revise today: owner played verse 61 and it stayed in Revise today. plRevCount(): a single verse due today played to the end (all its times, PL.one) now counts as revised (advanceRev + histMark 'r' + addDay); player line shows "✓ Verse N revised · back in N days" (or "now Kaṇṭhastham").

## Build 450 (21 Nov 2026) — Guru Test only. Owner agreed: a revision counts only when you chanted it.
- Every due revision ends with "How did it go?" (rvAsk, classes .rvask*): 👍 Good (act revgo → advanceRev: 1, 3, 7 days, then Kaṇṭhastham) or 🔁 Not yet (act revny → RVNY[n]; revResult keeps the stage, due tomorrow). No tap → Good after 6 s (was 3 s; only for rt 'due'). Shown on both old (rpSheet revdone) and new (g2Done rd) screens; new style hides the big dock button while the question shows.
- Practise any verse: when the chosen verse is due today, "🔁 Revise verse N now · about 1 minute · this marks it done" (act rev1 → revOne(n): one-verse session LST=[{rt:'due'}], LST.rv1; ends like a single practice — doesn't set doneDay or move S.pos — with "✓ Verse N revised · back in N days" / "comes back tomorrow"). Line under it: "▶ Play is listening only".
- Removed b449 plRevCount (playing to the end no longer counts).

## Build 451 (21 Nov 2026) — Guru Test only.
- Practice level chip (lvlChip, 🌱 Beginner / 🌿 Normal / 🌳 Advanced ⌄) on: new practice header (g2-t), old practice header (gvHead, not recap), Today card next to "N verses a day" (.pacelv), Revise tab under Today's revision (.lvrow). Tap → lvlSheet (LVO) with a one-line description of each level; choosing uses the existing 'level' act; works mid-practice.
- Revise tab › Revise today rows: the button is now "🔁 Revise" (act rev1 → one-verse revision) instead of ▶ listen; Coming back rows keep ▶.
- b448 meaning card renamed .mcard2 (its CSS was changing the older <details class="mcard"> meaning box).
- Owner asked what "Not learned yet" (start again) does — answered, no change: off the learned list (count down), out of Revise (S.rev deleted), S.pos moves back to the earliest such verse so it becomes the next new verse; already-learned verses after it are skipped; streak/days/recordings stay.

## Build 452 (21 Nov 2026) — Guru Test only.
- "📋 How the app works" page (LP 'rules', rulesHTML, data APPRULES + APPRULESV): all the app's rules in plain words, grouped in tap-to-open topics (classes .apr*; .rul* and RULES were already taken). Opened from You › Help, Learn › Help, and the How to use page. Same content as claude/app-rules.md in the project — keep both in step on every rule change and bump APPRULESV.
- Today card: level chip moved under the "Today's practice" title (.thl2, plain text style "🌿 Normal ⌄"); removed from under the Start button (owner: didn't look good).

## Build 453 (21 Nov 2026) — Guru Test only.
- Owner couldn't see the level button: once today's practice is done the Today card is tdDone() (no chip) and the Revise card is the "Revision done" / "No revision due" state (no chip). Chip now also in the tdDone header (.tdl3) and under both Revise card states (lvr). Rules page wording + APPRULESV updated.

## Build 455 (23 Nov 2026) — Guru Test only. Owner's 9 points.
- Revise header: Weekly recap / Listen to all buttons had class "rvask" (clashed with the b450 "How did it go?" box, so they showed as plain grey buttons). Back to "rvq".
- Mark known verses: could not reproduce a failure (works in Chromium, en/hi). Sheet now shows "Already learned: 1–60, 61–88" (rngTxt), tells you when the chosen verses are already learned, and on success closes and shows a green line on the Revise tab for 6 s (MKDONE). Asked owner what he saw.
- Guru's tip: big brown banner removed; one compact tip card (.tip2: "👂 Guru’s tip · Read it, then the guide starts", text, 🔁 Hear again). "Test voice" line removed.
- Verse on all practice sheets (sheetVerse): each half-line split into its two padas, one row each (pdS for script: split at the space nearest the middle; pdD for dash lines: split at PADA[n].w[L], audio/pada.json). Rows are nowrap and pdFit() shrinks a row to fit the width (min 62%); runs after render, after 120 ms and on font load/resize. Sizes: Telugu 1.6rem, Sanskrit 1.7rem, English 1.3rem, dash 1.2rem (dash-first mode: script 1.1, dash 1.5).
- Take saved (new screen, g2Done 'saved'): first only "Hear yourself, then the guide". When it ends or Skip (mgMark('') → MGD[vi]=1, re-render), it is replaced by the meaning card (picture max 96px, text clamped to 4 lines) and one chip row: Hear again · Record again · Send to guru · 👁 Verse (opens a sheet, DVS) · Benefit. No "Show verse" expander, so nothing pushes the screen. Old screen unchanged.
- Revision "Well done / How did it go?" no longer moves on by itself (was 6 s for due, 3 s for others); waits for a tap. "New verse starts in" countdown 8 s → 15 s.
- Weekly recap: tapping it opens a sheet: "This week’s verses" (learned in the last 7 days, from S.hist[n].l) or "Everything I’ve learned". recapList(m), recapWeek(), rcSheet(), RCS.
- Bell log under the version line removed.
- APPRULES: "waits for your answer", Weekly recap wording; APPRULESV 'Build 455 · 23 Nov 2026'.
- preview-nov23.html (not in the app): 4 = "I already know this verse" quick check (3 screens) + lamp path / always-on I've got it for learners; 7 = new Practise on my own screen. Screenshots: docs/screens-nov23/.

## Build 456 (23 Nov 2026) — Guru Test only.
- Bug: "Undo: unmark the N verses I marked" did nothing — My slokas' OWNA handler also has 'mkundo' (cut-marker undo) and caught the tap first. Revise undo is now data-act 'knundo', with a green confirmation.
- Bug: Weekly recap "This week" missed verses that had been unmarked and learned again (hist[n].l kept the first date). recapWeek() now also reads S.dayv[d].l for the last 7 days; unmarking sets hist[n].un=1 so the next learn updates h.l.
- Guru's tip = tipCard(n): lavender card "👂 Listen for" + 🔈/🔊 button (tipagain); one row per sentence (max 3), dash words as pills (tipPill regex on Capital-dash-words); "Word: hint" split into pill + hint.
- Quick check (point 4): tip screen buttons side by side: "Start the verse ›" / "✓ I know it · Quick check". qkGo(): RP.steps=[2], RP.qk=1 → guide once, your turn with text hidden (hideNow), no class chanting (clsOn false when RP.qk) → phase 'qkask' (qkSheet): 👍 Yes, I know it (learned, S.rev={stage:1,due:+3}, histMark l, goNext with skipN) / 🔁 Not fully (RP.qk=0, rpStart, tip skipped); chips Hear the guide again (qkagain), 👁 Verse.
- "I've got it" on line turns: rpMore() now skips all remaining line steps up to the whole verse (and on whole verse, the remaining repeats). Not in quick check.
- Sizes follow You › Language & display › What to show (S.prshow): both → Read aloud 1.5rem, script te 1.2 / sa 1.3; script only → 1.75/1.9; read aloud only → 1.75.
- Practise on my own (point 7): verse() returns ownHTML() on the Say tab: ✕ header with level chip, sheetVerse (not hidden unless 👁 Hide text), panel 🎧 Listen (id gBtn2, g2Lbl via gUi) / 🪜 Line by line (rpstart) / 🎙 Record; progress bar + 3 dots; after a take: Your takes (open) + mHL meaning card (new verses); chips Meaning/Benefit/How to read; dock ▶ Continue with the guru (gresume) + I'm done for today / Next verse ›. Old own-practice code still there (unused for the Say tab).
- APPRULES: quick check + I've got it lines. Screens: docs/screens-nov23b/.

## Build 457 (23 Nov 2026) — Guru Test only. Owner's screen-fit points.
- Practise on my own (ownHTML): title tag in colour (.o2tag "✨ New verse · 1 of 2" / "🔁 Revision"); paused banner .o2pz is an orange card "Guru practice paused · Carry on below on your own" with ▶ Continue (gresume) inside it. Listen / Line by line / Record, thin bar, ▶ Continue with guru + Next verse › are now a fixed bottom panel (.own2 .o2d, spacer .o2sp). Time label short (gTime data-s). Verse sizes unchanged.
- Tip screen (tipSheet): new style uses the g2 header; Start the verse / I know it are fixed at the bottom (.tipdk). After the spoken tip the guide starts by itself after TIPWAIT = 6 s (was 0.9 s) with a visible countdown (#tipcd, RP.tipAt, RP.tipI).
- Listen / your turn (rpSheet2): meaning picture strip (vBand) removed. Record screen before recording (g2Done): picture strip removed for new verses; duplicate "Record my take" chip removed.
- recLater() returns false: every new verse is recorded straight after it is learned (bug: with 2 a day and verse 2 passed by quick check, verse 1 was never recorded).
- Take saved meaning card: picture as a 74 px thumbnail, text 3 lines, so the screen fits.
- APPRULES: recording + tip auto-start lines; APPRULESV 'Build 457'. Screens: docs/screens-nov23c/.

## Build 458 (23 Nov 2026) — Guru Test only. Owner's points after testing 457.
- Skip / I've got it / I'm done: .g2-hint line under the dock says what the right button does (skipHint). New style: tapping I've got it when it would skip practice (rpMore()>0, not quick check/recap) pauses and opens gotSheet: Keep practising / Yes, skip ahead / Don't ask me again (S.gotOK).
- Tip folds to one line (.tipc3.tmin, RP.tipMin) once the spoken tip ends; tap or 🔈 opens it again.
- Meaning flash fixed: RECPEND keeps the record screen ("Getting the microphone ready…") while getUserMedia starts; before, the saved screen with the meaning showed for a moment on iPhone.
- Meaning card: ▶ Hear it ⇄ ⏹ Stop (MCSPK); EN · తె · हि pills (S.ml); default mL() = S.ml, else Telugu if the verse is read in Telugu (S.main), else app language. Title "What it means".
- Take saved: chips row (Hear again, Record again, Send to guru, Verse) above the meaning, one line, scrolls sideways.
- Record screen: 📜 Verse chip in "Practise this verse again" (dvsSh pop-up); Show verse details at bottom removed there.
- Kaiṅkaryam (Sri Vaishnava Well done, grand + simple): śubhamastu pill, maṅgaḷam box, śaraṇam line and big meaning card moved behind two chips (svMore): 🌸 Today's blessing (svBless sheet with maṅgaḷam, śaraṇam, Share) and 📖 Verse N meaning. Classic Well done unchanged.
- Full screen: fsHint() card on Today when not opened from the Home Screen icon (✕ sets S.fsX). iPhone Safari can't go full screen from a page.
- Screens: docs/screens-nov23d/.

## Build 459 (23 Nov 2026) — Guru Test only
- Skip note (skipHint(five)): green pill with a pointer (::before at --ax, 87.5% or 70% when a 5th button shows) up to the button it explains; one short line: "Skip → go to your turn now", "I've got it → skip to the whole verse", "I've got it → skip the other N repeats", "I'm done → move on".
- Start the verse: round countdown inside the button (tipRing, #tipring with inline conic-gradient via ringBg(); a CSS var inside conic-gradient computed to none here). RP.tipMs; tipEnd re-renders. Old text line under the buttons removed.
- Full screen: Today card (fsHint) removed; ⛶ icon in the Today header (dhFs) only when not opened from the Home Screen icon. Android/computer: requestFullscreen. iPhone: how-to sheet appended to body (fsShow; inside the header it sat under the tab bar).
- Screens: docs/screens-nov23e/.

## Build 460 (23 Nov 2026) — Guru Test only
- Owner: marked 80–92 "start again" but still saw them as learned / in Revise. Code path for "not learned yet" (undo2 'not', unnot) checked in a test: it does remove them from learned and Revise. Most likely the big "🔔 Needs more practice" button was used (that keeps them learned and puts them in Revise today); "start again" was only a small link under it.
- Change marks bar: 🔄 Start again is now a third button next to Needs more practice / Kaṇṭhastham, with a one-line explanation under the buttons. One-verse sheet: Start again is a full option card. Notice after: "🔄 verses 80–92 are off your learned list and out of Revise. They come back as new verses, from verse 80."
- Today header 📖 How to read icon unchanged (still first icon).

## Build 461 (23 Nov 2026) — Guru Test only
- Owner's phone after Start again on 80–92: Revise correctly showed 79 learned, but the Today "Practice done today" card still listed 88, 89, 90… (learned) and 85, 86, 87 (revised) from today's day log. tdDone() now only shows verses still on the learned list. Day log itself unchanged (streak/history safe).

## Build 462 (23 Nov 2026) — Guru Test only. Root-cause fix for "started-again verses still show"
- Cause: Start again correctly removes verses from S.learned and S.rev, but ~10 screens read today's day log (S.dayv[today].l / .r) directly and never checked S.learned. 461 fixed only the Today card.
- Fix: one helper dvT(k, day) = day-log list filtered to verses still learned. Now used by tdDone (Today card + "+N ›" sheet), tdMsg, dayDone, endHTML/svEnd (Well done), svMore, svShare, endMean, todayV, ydLine (yesterday's verse), homeOld paused count.
- Not filtered on purpose: S.dayv itself (never changed), streak/dayKind, goNext (new-verses-per-day limit). My journey day details (calDet) keep the true record and add "🔄 Since started again: …".
- Tested: learned 1–92, today learned 88–92 + revised 75, 85–87, then Start again 80–92 → learned 79, next new 80, Revise 75–79; Today card "Revised 75"; Well done "Revised 75"; My journey shows the note; streak unchanged.

## Build 463 (23 Nov 2026) — Guru Test only
- Audio clipping (owner: "cut off during line 1 / line 2"). Measured all 108 recordings (tools/make-segends.py, ffmpeg, -30 dB from peak):
  - Line 2 and whole verse were stopped at duration − 0.15 s; 51 verses still have sound there → last syllable clipped. Now they play to the natural end ('ended' moves on).
  - Line 1 / half-lines stopped at the cut − 0.03 s; on some verses line 1 is still ringing at the cut. New audio/segends.json: stop just before the next part starts (next sound − 0.04 s, max +0.35 s after the cut). segB() uses it (SEGE). Median +0.25 s. Re-run tools/make-segends.py after re-recording a verse or changing cuts.json / pada.json.
  - sw-proto.js: pada.json + segends.json cached offline; CORE gt-core-v5.
- Full meaning sheet text was in CAPITALS: class clash (.mct = card title style, uppercase). .msheet .mct reset.
- Meaning card language switch (EN · తె · हि) bigger: .98rem, 38 px wide.
- Kaiṅkaryam simple layout (svEndS, what the owner sees): today's verses as tappable coloured chips (learned teal, revised gold), streak + count line in a soft gold box, the maṅgaḷam back on the card (script + English, no transliteration), thank-ācārya line, Share. Blessing sheet button removed from this layout. Fits 393 × 852.

## Build 464 (23 Nov 2026) — Guru Test only. Third practice style "Guru" (S.gsty='mix'), for the owner to try
- From preview-nov23d design E. Choose in You › Settings › Practice screen (Old / New / 🧘 Guru & śiṣya) or the Old | New | Guru switch in the practice header.
- gNew() = New or Guru: every former S.gsty==='new' check now uses it, so Guru shares all New screens (tip, quick check, record, saved, own practice).
- rpMix(): only the listen / your-turn screen differs: thin today bar; strip with a round face (art/guru-face.jpg while listening, art/sishya-face.jpg on your turn, seconds badge #rpcd), title "Listen · Line 1", counts "Guru chants it 1 of 3" / "Say it 2 times"; 👥 class chanting inside the strip; lesson path with counts (Line 1 ×N › Line 2 ×N › Whole verse ×N); warm card (.g3-card) with the verse centred, the practised line big (script ~30 px) and the other line small/faded (.rpverse.s0/.s1). Player: Hear again · Pause · Done (turn) / Skip (listen); "✓ I've got it — skip …" pill (rpskip, same ask-once); Next verse link on revisions.
- New action rpturnok = end this turn now (rpNext). Tip screen in Guru style shows art/guru-sishya-draft.jpg above the tip.
- Art is a DRAFT cropped from the owner's Gemini mock-up — replace with our own artwork before going live; guru to approve.
- Read aloud rows are width-limited by pdFit (one pada per row), so they grow only a little; script grows ~20.8 → ~30 px.

## Build 465 (23 Nov 2026) — Guru Test only. All test styles (owner: "add all styles as options in settings; the whole app in that style")
- STYS: old, new, mix (Guru & śiṣya), slim, pic (Guru picture), gem (Gemini green), gemm (Gemini maroon, owner's 3rd Gemini screenshot), par (Pārāyaṇam). gNew() = anything but old; gLay() = one of the 6 test styles.
- Header Old|New switch is now a small <select class="gsel"> with all styles; You › Settings › Practice style has all as chips.
- render() sets html[data-sty]=gLay(). Theme CSS sets --acc/--soft/--sf with !important (JS writes --acc inline on <html>), so buttons, nav, Today card, chips, done/record banner (.g2-st) and the test-style player follow the style. gem green #1f5d45, gemm maroon #7a1f2b (+ cream bg), par red #b4232a (+ yellow bg).
- rpMix() handles all 6 layouts: mix = face avatar; pic = picture + glow on guru/student + strip + path; gem = picture with green strip over its edge + dots, pill "Skip → whole verse", right button "I've got it" (ends turn); gemm = maroon strip with step bars "step N of M", Today verse bar in the dock; par = strip + path inside one yellow/maroon card; slim = strip + path. Centred verse for mix/pic/par (.g3c), left for slim/gem/gemm.
- Tip screen picture (.g3-tpic, renamed: .g3-pic clashed with the style class g3-pic) for mix/pic/gem.
- Not themed yet: own-practice screen tags, some hard-coded teal bits in Revise/Learn. Old and New look unchanged.
- Screens: docs/screens-nov23h/.

## Build 466 (24 Nov 2026) — Guru Test only. Owner's points on the test styles + 4 new styles
- Resume: rpSave() stores S.rpRes {d,n,round,steps,cut,togR,r} at every round start (rpListen) and on rpClose (also sets GRES). rpStart uses GRES or S.rpRes (same day, same verse, same new/revision kind, round>1): RP.round restored, RP.resumed set, tip skipped, strip says "↪ Carrying on where you stopped". Survives closing, Home, and the app being closed. Cleared when the verse's last round ends (rpNext).
- Header (New + all test styles, tip and record screens): g4Head(title, sub, level?, closeAct) = one aligned row: ✕ · Verse N / sessPos · level chip · 🗣️ · style menu (g4-sw: emoji label with an invisible <select> over it).
- rpMix rewritten: one-row see-through player (g4-dock: Hear again · Last verse · Pause · Skip/I'm done · I've got it, + Next verse on revisions instead of Last verse); no separate pill/hint lines. Big timer ring (#rpring, ringBg) in the strip (Guru & śiṣya: face left, ring right). Read aloud min(1.75rem,7.4vw) and words wrap (.wd nowrap) instead of shrinking; script min(1.2rem,5.1vw). Pictures 118 px (pic, gem).
- I've got it is its own action rpgot and also works while listening (rpGot: skips the current listen + rest of that part). Ask-once via gotNeed2(); Settings › How I practise › "Before I've got it skips ahead: Ask me first / Don't ask" (act gotask, S.gotOK).
- Progress: hlTick and rpTick are wrapped (g4L / g4T → g4P) to fill the ring and the mala beads (listen fills, your turn drains).
- New styles: mala (📿 Japa mala: tulasi-bead timer, round mala player with Last verse top, Hear again left, Play centre, Skip/I'm done right, I've got it bottom, tassel), bgp (🌄 Picture behind: guru-śiṣya picture as the whole background, glassy card), side (💬 Guru beside verse: guru face beside the script while he chants, student beside Read aloud on your turn), lotus (🪷 Lotus mandala: picture band, navy-gold strip with mala timer + conch/chakra, manuscript page card, lotus petals inside a mala ring; owner's Gemini picture). Art still the draft art/*.jpg.
- Meaning: tapping Full meaning / Names / Close no longer stops "Hear it"; the meaning sheet slides up once (MSH.t, .msheet.up) and has its own ▶ Hear it / ⏹ Stop.
- Screens: docs/screens-nov24/.

## Build 468 (24 Nov 2026) — Guru Test only. Owner's second style list (all styles)
- Verse (sheetVerse, every style incl. Old): script = one row per half-line (`.pd.sl`, no pdS split), so line 1 = pādas 1+2, line 2 = pādas 3+4; read aloud unchanged = one pāda per row (4 rows). pdFit/g4Fit shrink down to 50% before wrapping (`.pdw` / `.wrp`). Fixed CSS specificity: `.prb:not(.wrp) .ln .pd{nowrap}` (b467's nowrap lost to an older `white-space:normal`, so read-aloud rows were wrapping).
- Box vs player: g3-card no longer stretched to the dock; g4Dock() (called from pdFit) sets .g2-sp to (screen bottom − top of the player) + 16 px, so the box always ends above the controls (works with the scaled mala/lotus rings).
- Class chanting: clsSw() = label + on/off switch (role=switch). New style: the switch sits in the "Line 1 · step 1 of 3" row (g2-sl), no separate pill row.
- ⚙️ in the practice header now opens the real Settings: Home's settings HTML moved into setBody() (homeOld calls it); gsetSh() shows it in a sheet, practice paused, "How I practise" opened. Done resumes.
- Old style: Pause (theme colour), I've got it (green), Hear again (saffron). After "Hear yourself, then the guide" finishes (MGD[vi]), the card folds away and a small "👂 Hear again" chip (id mgS) sits next to Record again; mgMark re-renders for Old too.
- Recording screen in all test styles (recSheet, class g5rec): the Old/New layout (red Recording bar, one hint line, compact verse, Stop) with the style's colours; Stop is sticky at the bottom. Lotus = parchment verse; Picture behind / Guru beside = faded picture behind the verse.
- Picture behind: picture moved from the top band into the verse box background (84% cream over it).
- Japa mala: ring 204 px, labels see-through (no tiles), strip uses the plain ring timer (no bead timer).
- Lotus: player scaled .62 (.56 under 800 px, .52 + no top picture under 760 px). Waiting for the owner's Gemini picture to rebuild it exactly (not in the repo; only cut art).
- Screens: docs/screens-nov24c/.

## Build 469 (24 Nov 2026) — Guru Test only. Lotus style built from the owner's own Gemini pictures
- Owner sent the full Lotus picture, a blank version of it and the lotus player alone (originals in docs/gemini-lotus/).
- New art cut from the blank picture: art/lt-top.jpg (top picture), art/lt-strip.webp (teal strip with gold frame and bead circle, transparent outside), art/lt-book.jpg (open book with cords; divider and the bead overlap painted out), art/lt-lotus.webp (lotus player inside the bead ring with tassel, transparent outside).
- Lotus header (g4Head, c==='lotus'): maroon title, level pill, ⚙️ circle, Close pill (as the picture). 📖 Tips and 🪷 Meaning are not in the Lotus header.
- Strip: live text over lt-strip; number + Timer/Listen/Paused in the bead circle (.g6-tm); gold conch hidden, chakra SVG right (G6ORN).
- Book: .g4-book uses lt-book.jpg stretched to the box (100% 100%).
- Player (.g6-dock/.g6-ring): lt-lotus image with 5 invisible buttons over the petals: top Last/Next verse, left Hear again, right Skip / I'm done, bottom Skip → whole verse (rpgot), centre ▶/II. Ring 186 px (170 under 800 px, 156 under 700 px).
- Top picture height = clamp(0, 100dvh − 664 px, 212 px); hidden under 700 px. Page background plain cream (Vishnu backdrop hidden in Lotus).
- Screens: docs/screens-nov24d/.

## Build 470 (24 Nov 2026) — Guru Test only. Owner's list after b469 (all styles)
- Audio never cut: audio/segends.json redone (/tmp script, same idea as tools/make-segends.py but: threshold p95−26 dB, line-1 / half-line end = just before the next sound (onset held 60 ms) − 0.08 s, never earlier than b463, at most +0.45 s, still < cut+0.5 so segB accepts it). 41 verses' line-1 ends moved later (soft tails were clipped, e.g. v2, v19, v57).
- Bug: Pause then I've got it / Skip started the next part playing but still showed Paused. rpListen and rpTurn now set RP.paused=false.
- Meaning ▶ Hear it in Telugu/Hindi: pickVoice(l) picks a real te/hi voice (iPhone used the English voice = silence); if the phone has none, a toast says where to add it (Settings › Accessibility › Spoken Content › Voices).
- What to show while chanting: "Script only" now applies straight away, new verses too (the forced 'both' for new verses removed).
- After-recording screen: Old style now uses the same screen as the other styles (gcontSheet → g2Done('saved')). While "You → Guide" plays it is one small row with Skip (.g7-mg); Hear again · Record again · Send to guru · Verse (· Benefit) are always-visible tiles (.g7-sc) above the meaning, so nothing jumps and Verse is never pushed off.
- slkLbl(): "🪷 Vishnu Sahasranāmam · Verse N of 108" (other parts: "Dhyānam · śloka N of M" etc.) at the top of every verse box, all styles.
- Lotus (owner forwarded Gemini's advice: no full picture pieces): banner picture art/lt-banner.jpg only; strip = CSS teal gradient #2b7e70→#1f6358 with #d9a74a frame, 24-bead SVG timer (number + Timer), 2 rows (title; step text + class switch); book = CSS palm-leaf card (#fdf9f0→#f8efe0, #d4b483 border, red side stitching), script 16.5 px, read aloud 23 px bold, current word #f8d377; dial = SVG (44-bead ring + lotusSvg + tassel) with 5 buttons 60 px, in the page flow (never over the text). art/lt-top/strip/book/lotus/band/bead kept but unused.
- New style: verse box with two soft panels (saffron verse, teal read aloud), no underlines, current word saffron pill; I've got it (turn) is a golden button (.g7-got).
- Today's blessing: a clear card button "Tap to open · a verse for you" with a soft pulse; its sheet has a warm, light backdrop (svbbg) instead of grey.
- Guru picture: chant together shows the guru & student picture in the strip (.g7-pr). Styles with their own guru picture (pic, gem, bgp, side, mix, lotus) no longer show the Vishnu picture behind.
- Guru beside verse: face is small (44 px) on the card's top corner (guru left, you right), card full width.
- Screens: docs/screens-nov24e/.

## Build 471 (24 Nov 2026) — Guru Test only. Lotus layout notes from Gemini (owner forwarded)
- Strip is one flex row: bead timer (number + Timer) · title + step text · class chanting switch on the right; no absolute layers.
- Dial: clamp(180px, 48vw, 220px), own dock with 12 px gap above, buttons 54 px.

## Build 472 (24 Nov 2026) — Guru Test only. Owner's list after b471 (most items common to all styles)
- One verse-box design for every style (Old, New, all test styles; bgp keeps its picture): palm-leaf card (#fdf9f0→#f8efe0, #d4b483 border, thin red inner line, gold corner flourishes --g7tl/tr/bl/br), verse heading = saffron ribbon, read aloud heading = teal ribbon, lotus garland divider (--g7div SVG) between them, current word saffron pill. Script 17 px (faded half 14.5), read aloud up to 28 px bold (pdFit still shrinks), faded read-aloud half fixed 17 px.
- slkLbl() ribbon ("🪷 Vishnu Sahasranāmam · Verse 82 of 108") sits ON the box's top edge (absolute, maroon/gold), so it takes almost no height. Lotus: moved from above the tabs onto the card.
- After recording: "You ➜ Guru" row with both faces; the one playing glows with sound bars; ⏭ (to the guru) and ⏹ Stop while playing. Hear again (after it finished) re-shows the row with Stop (mgplay now renders; mgMark('') always re-renders). New act mgnext.
- Today's blessing sheet: near-opaque warm backdrop + forced warm colours inside, in every Well-done layout (was grey on the maroon/navy/brown ones).
- What to show: verified mid-verse in every style (same handler).
- Old style: ✓ I've got it while listening (gold), and Last verse / Next verse always shown (greyed when not usable); 4 controls in one row.
- Lotus: palm-leaf card like the owner's reference (red side ribbons, garland divider, 🪷 READ ALOUD). Controls: S.lctl 'row' (default, like the reference: cream dock with gold top and lotus, Last verse · Hear again · big green ▶/❚❚ · Skip/I'm done · I've got it) or 'dial' (owner's Gemini lotus picture art/lt-lotus.webp, live labels). Choice in Settings › How I practise › "Lotus mandala · buttons". Dial play button now shows ▶ or ❚❚ (was always "▶/II", so it looked like it did nothing).
- Guru beside verse: face moved up beside the line path so it doesn't cover the ribbon.
- Screens: docs/screens-nov24f/.

## Build 473 (24 Nov 2026) — Guru Test only
- Owner's 4 Gemini colour pictures saved: docs/gemini-lotus/colours/lotus-{navy,saffron,maroon,green}.jpg.
- Lotus made like them: ornaments cut from the maroon picture with the cream keyed out (art/gm-div.webp lotus garland, gm-vine.webp side vines, gm-corner-{tl,tr,bl,br}.webp, gm-lotusic.webp, gm-dock.webp control frame with lotuses and tassels; buttons are live HTML on top). Strip: colour gradient + gold corner flourishes + round timer. Title row above the tabs. Colour S.lcol navy (default) / saffron / maroon / green / teal, in Settings › How I practise (Lotus only). Controls row: Last verse · Hear again · ▶/❚❚ · I'm done/Skip · I've got it.
- Gemini lotus garland (gm-div) is now the divider between verse and read aloud in EVERY style.
- Sizes (owner): verse 20 px, faded half 17 px, read aloud up to 28 px bold. Recording screen: normal sizes (18 / 20 px), all styles.
- Guru beside verse: the face sits on the timer in the strip (g7-sw); floating face removed (it covered the line path).
- Today's blessing backdrop is now a light see-through tint so the kaiṅkaryam screen stays visible behind.

## Build 474 (24 Nov 2026) — Guru Test only. Owner's list (most items for every style)
- Strip in every style (New g2-st, all test styles via rpMix, Lotus g6-st): faceAv() on the left = guru face while listening, śiṣya on your turn, guru & śiṣya picture when chanting together (label GURU / YOU / TOGETHER, soft glow while chanting); timer ring on the right. Class switch moved into the second row (.g9-r2) so the title never gets cut. Old style: face beside the Listen / Your turn heading (oFace). Old per-style faces (mix av, side g7-sw, pic pair) replaced by this.
- Chant together = purple strip in every style (.g3-st.tog; Lotus keeps its gold frame). The 🙏 icon in the timer is gone (🎶 now).
- Line highlight: the line being chanted has a soft gold band in the script and in Read aloud. Static for Line 1 / Line 2 steps (.rpverse.s0/.s1), follows the guide's voice on whole-verse listening (hlTick adds .lcur). hlTick now keeps the faded-word class (pf). Not on the recording screen.
- Read aloud words underlined again (gold, 2 px) in every style, Lotus too.
- Verse box: 2.5 px gold border + kumkum inner line, corners 38 px; heading ribbons 1.5 px gold borders.
- Lotus divider smaller (min(210px,62%)); Read aloud up to 31 px, faded half 21 px. pdFit now gives all rows of a block one size (faded rows sized on their own) and sets it as important, so faded rows shrink to fit too.
- Title ribbon ("Vishnu Sahasranāmam · Verse N of 108") now has a gap above the box (top −41 px, box margin-top 46 px), temple colours (maroon/red with gold double ring). Practice + recording, every style. Lotus keeps its plain title line.
- Lotus: 2 new colours, 🪔 Vedic (kumkum → saffron) and 🦚 Peacock (Settings › How I practise). Verse text in maroon, Read aloud in each colour's dark tone (--lsc / --lrt); language tab and title follow the colour.
- Small phones (375×667): Japa mala ring over the verse box is as before (b473), not new.
- Screens: docs/screens-nov24h/.

## Build 475 (24 Nov 2026) — Guru Test only. Owner's list after b474
- Bug: "Practise this verse again" (Small pieces / Line by line / Whole verse) on the record screen kept the old chant-together step number (RP.togR), so the counts were cut: Line 2 ×0, Whole verse ×0, no "1 of 3", and Line 2 became "Chant together". omw/oml/omp now reset RP.togR/togin and add the chant-together step fresh. Every style.
- Paused: the ⏸ emoji (blue tile on iPhone) replaced by two drawn bars (.pzi), every style; Lotus timer gets a darker centre and gold bars, title stays gold.
- Class switch pushed to the right end of the strip's second row (margin-left:auto), every style that has it there.
- Tip screen: the title ribbon no longer sits on the (folded) tip — card margin-top 46 px on .tipsh, every style.
- Lotus tip screen: sheet now gets the lc-<colour> class, so verse (maroon --lsc), Read aloud (--lrt), language tab and Start button follow the chosen colour. Tip card: cream with gold border and a colour stripe, fits its text (fit-content), smaller font.
- After recording (every style): "🎧 Compare your pronunciation with the guru" line above You ➜ Guru; ⏭ bright orange, Stop bright red, ▶ Play bright green. (They looked faded because an old rule set opacity .55 on every span in .g7-mg, including the button group.)
- Screens: docs/screens-nov24i/.

## Build 476 (24 Nov 2026) — Guru Test only
- Tip screen, every style: "👂 Listen for" is ONE line always (also while the tip is spoken), so the verse box never moves down. Tap the line: full tip opens as a small panel over the verse (RP.tipOpen; tipexp toggles); 🔈 on the same line. RP.tipMin no longer used by tipCard.
- Start the verse: calm cream/gold button with brown text and a gold countdown ring (tipRingBg), every style (was dark blue; Lotus was the theme colour).
- Screens: docs/screens-nov24j/.

## Build 477 (25 Nov 2026) — Guru Test only. Owner's list after b476
- No dark navy: Lotus --acc #16374f → calm teal #23806f (tabs, chips, Settings options, You tab, Next verse, step circle). Lotus default strip colour is now teal (Navy chip removed; saved 'navy' shows as Teal; Teal first in the list). Peacock made brighter. Lotus header title text maroon (was navy #1e3358).
- Read aloud bigger, every style: raFit() runs at the end of pdFit (before g4Dock). If pdFit would shrink a read-aloud block below min(26px, 6.6vw) (faded half: min(19px, 4.8vw)), the rows keep that size and wrap at a word (.pd.raw, text-wrap:balance, words nowrap). Not on the recording screen / verse sheets.
- Lotus: buttons follow the verse box (margin-top 6px, no longer pushed to the bottom) and are position:sticky bottom:0, so a tall box never hides them. Banner picture only when 100dvh > 880px.
- Lotus title: Georgia, maroon with gold glow, gold lines + gold lotuses (gm-lotusic) either side, "VERSE 91 OF 108" in a gold pill underneath (slkLbl now wraps the text in em.g7-vn; other styles unchanged).
- Side buttons coloured, every style that has them: Last verse / Next verse teal, I've got it gold (Lotus row + dial, g3-b row, Japa mala ring, New style g2-b). icSvg() draws ⏮ ⏭ ⏩ ⏸ ▶ (iPhone shows those as blue emoji tiles).
- Record / after-record screen (.rpsheet.g2d), every style: guru & śiṣya picture (art/guru-sishya-draft.jpg) behind instead of Vishnu.
- After recording: the meaning stays folded (.mfold "What it means · opens when you have heard yourself and the guru") while You ➜ Guru plays (incl. Hear again); opens when it ends or on Stop.
- Screens: docs/screens-nov24k/.

## Build 478 (25 Nov 2026) — Guru Test only. Owner: Read aloud must fit on screen, nothing cut
- Title ribbon ("Vishnu Sahasranāmam · Verse N of 108") now sits ON the top edge of the verse box in every style (box margin-top 20 px, ribbon top −15 px; was a 46 px gap). Lotus too: slkLbl is no longer pulled out above the tabs; it stays inside the g4-book card with its own cream/gold look (serif maroon name + gold VERSE N OF 108 pill), one line.
- Lotus Read aloud starts from the left like every other style (verse script unchanged).
- vsFit() (runs in pdFit after raFit, before g4Dock): if the last Read aloud row would sit under the buttons (.g2-dock rows, Japa mala ring, Lotus .g8-b row −24 px for the garland), it adds step classes to .rpsheet: vf1 smaller lotus divider + tighter gaps; vf2 hides the decorative picture (g3-pic2 / g3-tpic / g2-top / lt-banner) and Old-style gaps; vf3 verse script min(17px,4.4vw) and New style's "Today · verse" row. Read aloud size never changes. Not on the recording screen. Auto-scroll still covers small phones / Japa mala.
- End mark: .lendw .wd min-width auto (the | / || no longer draws over the last word), words nowrap. raFit end: per .ln, if the row is wider than its box, the widest word (+mark) gets smaller; if it would drop below 85 % and has syllable dashes, it gets .wbr instead (inline-block, breaks after a dash, same size, mark stays after the last part).
- Tap to record + "Say the verse once, on your own": cream pills with gold border, dark maroon text (were hard to read on the guru & śiṣya picture).
- In-app rules + APPRULESV updated.
- Screens: docs/screens-nov25a/.

## Build 479 (25 Nov 2026) — Guru Test only. Owner: verse 84 (and every verse) still needed scrolling; everything from the left
- Verse script starts from the left in every style too (Lotus was centred); script rows get 7 px left padding so the first letter never sits under the gold line band.
- Long Read aloud words: the b478 JS shrink / .wbr code is gone. CSS only: .wd and .lendw are max-width 100 %, white-space normal → a word stays on one row when it fits, a longer word breaks after a syllable dash at full size; .lend nowrap keeps | / || after the last part. Nothing gets smaller.
- vsFit: new step vf4 = Read aloud rows closer (line-height 1.22, no row margins; letter size unchanged) and script line-height 1.3. Also counts the tip-screen buttons (.tipdk) and, on the play screen, the progress bar under the verse (.rpsheet>.rpbar, only when it is below the Read aloud top). New style vf2 also hides the strip's dots + bar (the text already says "time 1 of 3").
- Test method: copy of index-proto with env(safe-area-inset-top)=59px / bottom=34px at 393×852 (iPhone 15/16 Pro), all 108 verses, revision + Start the verse, every style: 0 overflow except Japa mala (ring). Play screen (Lotus, New) 0. Telugu script can't be measured here (no Telugu font in the test browser); vsFit uses the phone's real sizes.
- Screens: docs/screens-nov25b/.

## Build 480 (25 Nov 2026) — Guru Test only. Owner: Read aloud rows should be filled, not one word per row
- Read aloud (practice sheets, not recording/compare): each verse line (.ln) is one flowing block; its .pd rows are display:inline (a space between), so words fill a row and go to the next row only when it is full. Line 2 starts on a new row. pdFit and g4Fit no longer shrink .prb in .rpsheet; raFit always sets the fixed size (26 px, faded line 19 px, capped by screen width).
- Bug fixed: g4Fit set script sizes without !important (lost to the stylesheet) and ran before vsFit changed sizes, so in the line-2 step the verse script row could be cut (e.g. ॥८५॥). g4Fit now uses !important; vsFit re-checks every script row at the end and shrinks only a row that is cut.
- Test: iPhone Pro size with insets, all 108 verses × every style (except Japa mala), revision whole verse + line 1 step + line 2 step + Start the verse: no overflow, nothing cut. Play screen (Lotus) 0.
- Screens: docs/screens-nov25c/.

## Build 481 (25 Nov 2026) — Guru Test only. Owner: Verse only / Read aloud only must be big
- What to show: one choice for practice and parayanam (prshow and fcshow are set together; Settings shows one row "Practice and Parayanam"). Owner had picked Read-aloud only and still saw the verse (probably the Parayanam row).
- Read-aloud only (rpverse.shdash): raFit size 30 px (faded line 22 px). Verse only (rpverse.shscr): script 30 px (faded 22 px), words fill each row (.pd display block, white-space normal), line 2 on a new row; pdFit/g4Fit don't shrink it.
- vsFit: also works for Verse only (measures the script block); after the vf steps, if Verse only / Read aloud only still doesn't fit, it steps the size down (×0.96) but never below 24 px. A sticky dock (Lotus) is measured where it would stick at the bottom, not right under a short box. The final "no script row cut" check now includes Verse only (a very long compound shrinks only its own line, e.g. verse 15 line 2).
- Test (iPhone Pro size with insets): all 108 verses × Lotus, New, Old, Mix, Gemini green, Picture (+ Slim, Palm, Side, Background, Gemini maroon for Read aloud only) × revision whole verse / line 1 / line 2 + Start the verse, for all three choices: 0 overflow, nothing cut.
- Screens: docs/screens-nov25d/.

## Build 482 (26 Nov 2026) — Guru Test only. Owner: Maha Pranam, Today's lesson scrolls, line 1 small / line 2 big, tip play/pause
- How to read: the "dh, bh, th" row is now "kh, gh, th, dh, bh (Maha Pranam): say with a puff of air", sub "ba → bha · th is not as in “the”" (te/hi: ఖ ఘ థ ధ భ మహాప్రాణాలు / ख घ थ ध भ महाप्राण, drafts for guru review). Same ▶ clip (dh) until the owner records "ka kha, ga gha, ta tha, da dha, ba bha". No highlights or chips in the dash lines (owner: keep it simple; 100 of 108 verses have these letters).
- Verse only (and record screen): long compounds no longer shrink their line. scrW(t,mn,n,L) builds the te/sa script lines: words over 14 letters get <wbr> at name joints taken from DASH[mn][n][L] (never inside a joined letter: steps back over a virama), marks glued with nbsp; .rpverse.shscr .vw white-space normal. Both lines now one size. Checked all 108 × te/sa × text size 0/1/2: no cut row, same size both lines, nothing under the buttons.
- Pranam / Today's lesson: label and chips on one row; revision verses as small number chips, 3+ in a row merged (81–86); count badge; I am ready + Not now in one sticky row at the bottom; smaller lamp/text; with more than 8 verses the subtitle and message hide (.prsm); under 700 px tall the subtitle hides. Fits 393×852 at every text size up to 25 revisions + 3 new; on a 375×667 phone 15+ revisions still scroll (button stays visible).
- Listen for tip: the round button is ⏸ while the tip is spoken, ▶ otherwise. Pause stops the voice and the countdown; the guide waits for Start the verse. ▶ plays the tip again (countdown after it).
- Screens: docs/screens-nov26a/.

## Build 483 (26 Nov 2026) — Guru Test only. Owner: verse script a little bigger; "Say it 2 of 4"
- Verse + Read aloud (shboth, not Read-aloud-first), every style incl. Lotus: verse script 23 px (was 20 px, line 2 always 17 px, and g4Fit shrank each line to fit one row). Now one size for both lines, wraps at a word (scrW name joints for long compounds); g4Fit skips it. Faded line in a line step stays 17 px. vf3 (tight screens) steps it to 20 px. Recording screen unchanged.
- Bug: after "I've got it" skipped line rounds and the phone was locked / app left (rpAway → GRES), GRES had no togR, so on return the chant-together step was counted as an extra whole verse ("Say it 2 of 4", should be 2 of 3). GRES now saves togR; restore clamps togR to the steps length. Reproduced and checked in the test browser.
- Test (393×852, insets 59/34): all 108 verses × te/sa × Lotus, Mix, Old, Gemini maroon, Picture, Slim, Side, Background, Palm, Gemini green × revision whole verse / line 2 step / Start the verse: 0 cut, 0 under the buttons.
- Ribbon "Vishnu Sahasranāmam · Verse N of 108": not changed in b482/b483.
- Screens: docs/screens-nov26b/.

## Guru Test build 484 (27 Nov 2026) — not live
- Owner: top bar was cluttered (level chip, Tips, Meaning, Settings). Now the practice top bar (g4Head, all g4/g6 styles) is only ✕ · title · ⚙️ (plain gear, no label). Level chip removed from the practice screen (still in setup, Settings, Today card, after practice).
- Tips and Meaning moved onto the verse card: vActs(n) row at the bottom of .rpverse, only on practice screens (sheetVerse(1) in rpMix/rpSheet2). "💡 Tips · verse N" (rdopen) always; "🪷 Meaning · verse N" (g4mean) only when g4MOk() (revision, seen, or after recording) — no dimmed button.
- vsFit over() now measures the .vacts row too; on crowded verses (vf2+) the row tightens. 393×852: 3 of 648 verse/style/script combos still go 2–8 px under the buttons (auto-scroll keeps the line in view); 430×932 none. Small phones (SE) already scrolled before.
- Labels are English only for now (no te/hi UIT yet).
- Screens: docs/screens-nov27a/.

## Guru Test build 485 (27 Nov 2026) — not live
- Owner: Read aloud should be English dash lines for every script tab. dashL() now returns 'en' unless S.dl is 'te'/'hi' (Settings › Read-aloud lines: English / తెలుగు / हिन्दी; "Same as the verse" removed). Before, Telugu/Hindi tabs switched the dash lines to Telugu/Hindi letters. Flashcards / 108-cards (FCSC) now follow dashL() too. Checked practice + Listen to all, Mix/Lotus/Old, te/sa/hi tabs.
- Listen to all / Play a verse (plSheet): Back/Pause/Next chips had been pushed below the screen by the bigger verse (b477–483). Now a fixed dock (.g2-dock.pldock): seek bar + ⏮ Last verse · ⏸ Pause/▶ Play · ⏭ Next verse (one verse: Start / Next disabled). Close stays at the top. Sheet gets bottom padding (.plsh) so the verse scrolls above the dock.
- Weekly recap unchanged (steps [2]: guru once, you once; hidden on your turn at Normal/Advanced since recap items count as revision).

## Guru Test build 486 (27 Nov 2026) — not live
- Owner: b485 misread. Read aloud must follow the script tab: Telugu → Telugu letters, Hindi → Hindi, Sanskrit/English → English. dashL() now derives only from rdL(); the old Settings override S.dl (his phone had it set to English, which made the Telugu tab show English — the original bug) is ignored and the Settings "Read-aloud lines" row is removed. Flashcards back to following their card script (FCSC). Checked with S.dl='en' saved: te/sa/hi tabs give Telugu/English/Hindi in practice and Listen to all.
- Tips / Meaning (vActs) moved to the top of the card: zero-height .vacw before the first block, buttons absolute at the right of the 📜 VERSE label row. Script-only mode and Lotus (no label row) get an in-flow right-aligned row (.vacw.fl). Labels shortened to "💡 Tips" / "🪷 Meaning". Soft (.q, opacity .5) while the guide chants or it's your turn. vsFit no longer counts the row. Checked 11 styles × both/read-aloud/script: no overlap with tabs or verse.
- Weekly recap Good/Not yet idea dropped (owner left it to Claude; revisions already bring weak verses back).
- Screens: docs/screens-nov27b/.

## Guru Test build 487 (27 Nov 2026) — not live
- Owner still saw read-aloud mismatch. Agreed rule: Sanskrit → English read aloud, Telugu → Telugu, Hindi → Hindi, English → English. The tab is the only thing that decides.
- rdL() no longer turns Sanskrit into Hindi when the app language is Hindi, and ignores a stale S.rd that doesn't match the shown script (S.main). Settings main-script dropdown now clears S.rd; choosing Hindi as app language at first setup sets the Hindi tab.
- Tested: app language en/te/hi × Mix/Lotus/Old × tapping each of the 4 tabs, with the old S.dl='en' saved — verse and read aloud match every time.

## Guru Test build 488 (29 Nov 2026) — not live
- Owner: keep the existing Parayanam start screen, add the new one (preview C + D, from the Gemini round 2 talk) as a style chosen in Settings.
- Chant settings › Parayanam style › "Start screen style": Classic (default, fcSankalpa unchanged) · 🪔 Lamp & together (S.fcskst='lamp'). Hook is one line at the top of fcSankalpa.
- Lamp screen (fcSkLamp): ॥ श्रीः ॥, shankha · tirumaṇ · chakra, śrīmate rāmānujāya namaḥ, date + next special day from SAT.days (satsang.json), lamp (tap → flame + bell; no second bell at begin), occasion chips (S.fcskoc), On my own / Together (S.fcskw), kaiṅkaryam saṅkalpa करिष्ये/करिष्यामः + English, + Add a prayer (S.fcskn, same field as classic), 5 dots from FCORD (Opening › Question › Nyāsa › Dhyānam › 1000 names, from S.fcres), Carry on (fcbegin res), Start from the beginning, Choose a part (fcskmap), "N this month · N in all" (new S.parm {m,c}, counted with S.parc).
- Together screen (fcSkTog, FCSKT): occasion chips, names on this phone (S.fcppl, default Amma/Nanna/Me; tap = leave out S.fcppo; add; remove greyed), How we chant S.fcgm: all / leader first half (sets existing S.fcgrp='1') / share → split 108 by people + "Send each person their part" (navigator.share, else wa.me). Begin together = fcbegin.
- S.fcskl now also stores oc and w. No server; no live "online" counts.
- Own palette (.fnd.skl, cream/maroon/gold), ignores the chant colour. All saṅkalpa text drafts for guru review.
- Test 393×852: lamp, lit, together, share, settings, classic unchanged; no JS errors. Screens: docs/screens-nov29a/.

## Guru Test build 489 (29 Nov 2026) — not live
- Owner: add taniyan and the 48-day mandala to the Lamp style.
- Taniyan row (fcTanRow) on the Lamp and Together screens: closed = "📿 Taniyan · say first"; tap opens the card: guru paramparā taniyan (lakṣmīnātha samārambhāṁ…) + ācārya taniyan by Settings (S.fctan th = Maṇavāḷa Māmunigaḷ, default · va = Vedānta Deśika · gp = paramparā only), Devanagari + roman, "🙏 I have said the taniyan" → S.fctand=today, row shows "✓ Taniyan said" for the day. No taniyan audio yet.
- Mandala (fcMd/fcMdRow), beside the lamp: "Start a 48-day mandala" → S.mand={s:start,d:[days]}. A day counts when a full parayanam is completed (same place as S.parc). Shows "Mandala · day N of 48" + bar, "✓ chanted today" / "chant today to keep going"; a missed day → "A day was missed · N of 48" + "Start again from today"; 48 done → "Mandala complete 🙏" + start new. Settings: Show / Hide (S.fcmd).
- Chant settings shows the two new rows only when Lamp style is chosen.
- Lamp smaller (100×70), "+ Add a prayer" moved into the Saṅkalpa label row so the screen still fits 393×852 without scrolling (taniyan card open scrolls, as a reading card).
- Screens: docs/screens-nov29b/.

## Guru Test build 490 (29 Nov 2026) — not live
- Owner: a parayanam start screen that works for any sampradayam, as another setting.
- Start screen style is now Classic · 🪔 Lamp · Universal (S.fcskst='uni') · 🪔 Lamp · Sri Vaishnava ('lamp'). fcLampOn() = either lamp style; fcUni() = universal.
- Universal differences: ॐ in place of the tirumaṇ; "oṁ śrī gurubhyo namaḥ" in place of śrīmate rāmānujāya namaḥ; occasion chips Nitya · Ekādaśī · Pūrṇimā · Satsang · Special (no Tiruvōṇam); saṅkalpa श्रीभगवत्प्रीत्यर्थं श्रीविष्णुसहस्रनामपारायणं करिष्ये/करिष्यामः ("For the Lord's joy, I/we chant…"); Guru vandanam row (fcGvRow) in place of the taniyan: ॐ श्री गुरुभ्यो नमः । हरिः ॐ ॥ + optional "My guru's prayer" typed in Chant settings (S.fcgv, up to 600 chars, Save prayer). Same "I have said it" (S.fctand).
- Shared by both lamp styles: lamp, mandala, Together screen, step dots, Carry on. Taniyan setting shows only for Sri Vaishnava; guru prayer box only for Universal.
- Classic unchanged. Screens: docs/screens-nov29c/.

## Benchmark 2 (29 Nov 2026) — build 490, commit 4d6d141
- Owner asked to mark build 490 as a benchmark before the six-ideas changes. Saved as GitHub branch benchmark-2-build490 (same way as Benchmark 1; tags can't be pushed through the session proxy). Do not delete. To go back: copy index-proto.html from that branch.

## Guru Test build 491 (29 Nov 2026) — not live. Six ideas from other apps (owner's screenshots: Ashtotra, Art of Living, a meditation app, Shaivam)
- Patch: tools/patches/p491.py. Screens: docs/screens-nov29d/.
- 1 Today as a checklist (D layout, before the day is done): tdCheck() replaces tdCompact(). Rows with circles: Revise (verse chips, "N done"), New verse N (first line), Record your take (done when S.dayv[today].k has a take), Swamy's class (owner/students only; ring fills by minutes; ▶ = swhplay; tap = Swadhyayam). Header shows "X of Y" (tckHead) instead of ⏱ minutes. The ⏸ Paused line is hidden in D (rows show it). Swadhyayam tile under the card is hidden while the checklist shows it (TCKSW), back after the day is done. Week rings (wkRings, Mon–Sun, dayKind f/p/x) under the Start button, also after the day is done; tap a day → You › My journey on that day.
- 2 Mini players (#fcbar whole chant, #npbar Swamy's class) restyled: dark teal card, gold art tile, gold round play, ✕, thin gold progress line (fcbar now shows fcTime().p). Open ⌃ label hidden (tap the bar opens).
- 3 Settings (Language & display, .sgx-b): CSS only — every chip group with aria-pressed shows as a grouped list with ✓; a single on/off chip shows as a switch; section labels small caps. Example line under Main script (verse 1 line 1 in the chosen script).
- 4 My journey: calendar days drawn as rings (full = done, half = part, pale = missed), today has a gold outer ring; Swadhyayam dot kept.
- 5 "You were interrupted last time" sheet (#intrsh, outside #app so page inputs survive): shown when you tap Start practice or Begin parayanam and S.intr=1. S.intr set by rpAway (left the app during Repeat after me) or when the whole chant was playing, the app was hidden and the audio came back paused. Begin re-sends the original tap; Not now closes; Don't show again → S.intrOff. Begin also sets QTSH so the Quiet time tip doesn't show twice.
- 6 Satsang › Special days: month calendar (sdCal) above the list; dots from satsang.json days (ek/vk = Ekādaśī green, id starting pu = Pūrṇimā gold) and SAT.events (Satsang teal); tap a day shows its name; ‹ › moves -1..+6 months. Pūrṇimā shows only once such days are added to satsang.json.
- Tests: node --check; tools/smoke.py all screens no errors; 393×852 and 375×667; parayanam begin through the sheet starts the chant (FCA.k=open:1).

## Guru Test build 492 (29 Nov 2026) — not live. Language & display: Open / Compact / Old page
- Patch: tools/patches/p492.py. Screens: docs/screens-nov29e/. Previews it came from: preview-settings.html (A) and preview-settings-b.html (B).
- setBody() is now a switch (S.setlk: 'a' Open default, 'b' Compact, 'old' Old page); the old page is setBodyOld(), unchanged. Nothing removed.
- Open and Compact show 6 everyday settings with the existing actions: lang (chipsApp), main (+ example line), prshow (+ live sample, stnDemo), fs (fsChips), theme (themeBtns), level (levelChips). Headings: coloured band (.stn-h) in the theme colour.
- Compact: one row each with the current choice (pTxt = text of the pressed chip); tap → slide-up sheet (SETB) with the same choices + Done.
- "More settings": 🗣 Practice & Parayanam (old How I practise section, note: also in the ⚙ on those screens) and 🎨 Look & more (old Look section + Show all three scripts). Sub-page = SETSUB, cut from setBodyOld() output with that section forced open and its header removed; "‹ Language & display" goes back. SETSUB/SETB reset on mesub.
- Tests: node --check, smoke.py 13 screens no errors, all three looks + sheet + both sub-pages at 393×852.

## Build 493 (30 Nov 2026) — Guru Test only
- Today checklist (tckRows): at most 3 rows — Revise, New verses, Swamy's class. Verse numbers are chips: red = to do, green ✓ = done, 🎙 = recorded. "Record your take" row removed (recording is part of each new verse). Rows show a part ring when some verses are done.
- Revise chips now start the short revision of that verse (act rev1), not the meaning page (mvopen).
- My journey: selected day = filled circle in the theme colour with a white number (no orange box); day card = plain card with a thin line on the left (no yellow box).

## Build 494 (30 Nov 2026) — Guru Dev only (index-dev.html). New rule: new work goes to Guru Dev first.
- App name in one place: `var APP={name:'Sahasranama Guru',short:'Sloka Guru'}` right after the ENV line. All in-app uses read it (Today header, welcome, backup/share, calendar files, lock-screen player). Translation table key "Sahasranama Guru" and page <title>/manifest (set per copy by tools/promote.py) are separate.
- Today list builder: `TODAY_SRC` + `todaySrc({...})`. kind 'learn' gives rev()/nw() chips; one learn source = Revise and New rows (same as 493), two or more = one row per sloka with Revise/New chips. Other kinds give rows(). who() limits who sees a source. TCKMAX=4, rest under "+N more" (act tckmore). Sources now: vsn (Vishnu Sahasranamam), swa (Swamy's class, owner/invited).
- Tested in a phone-sized browser: same look as 493 with one sloka; with test sources added: 2 sloka rows, Gita row, "+1 more · Ekādaśī chant", rename shows on the header, revise chip still starts the revision. No errors.

## Build 495 (30 Nov 2026) — Guru Dev only. TEST: Hanuman Chalisa
- content/hanuman-chalisa.json: first sloka as its own content file (43 parts: Dohā 1–2, Chaupāī 1–40, Dohā 3; Devanagari, common Awadhi text typed by Claude, draft for guru review; owner's Telugu PDF has some different readings). Telugu shown via toTe().
- Own progress in S.hc {on, pace, lr{i:date}, rv{i:{st,due}}, day{date:{l,r}}}. Revision 1/3/7 days, then known. No guide audio yet: learn by reading, "I've learned it", Good / Not yet.
- Page HT='hc' (hcPage). Learn tab has a "Learn by heart" block (Vishnu Sahasranamam, Hanuman Chalisa test). Today: registered with todaySrc({id:'hc'}) — once switched on, Today shows one row per sloka automatically.
- App name: owner-only "App name (only you)" in You › Language & display (S.appNm overrides APP on this phone only; Reset goes back). Changing it for everyone = edit the APP line.

## Build 496 (30 Nov 2026) — Guru Dev only
- Sloka pictures: a Today source can give img() (+ zoom); Today's per-sloka row and Learn › Learn by heart show a round picture. Vishnu Sahasranamam uses the existing Vishnu picture (IMG, zoomed 190%). Hanuman Chalisa picture: img/deity/hanuman.jpg (owner-made with Gemini, 30 Nov; 480px), set in content/hanuman-chalisa.json ("img", "zoom") — build 497.

## Build 498 (30 Nov 2026) — Guru Dev only. OWNER-ONLY "My path" preview
- You tab: row "🛕 My path · Preview · only you can see this" shown only when OWN. Page HT='path' (pathPage) returns "Not available." for anyone else.
- Header (guru face, Hari Om), 3 numbers (streak, verses known, parayanams), toggle My path now / One year on (example), SVG hill path to a gopuram with 5 stations (tap → scroll to card), one card per step with real data: verses learned (+ Hanuman Chalisa test), meanings opened (S.mseen), dharma cards opened (S.dsSeen), parayanams (S.parc), days this month, Swamy's classes (S.swlog, S.swd), next-step buttons; This month list; one-line reflection (S.pathRefl).
- Dharma sandehalu sample cards inside step 2 (DSQ: lamp, namaste, 108, Ekādaśī), Children / Young people level, story, try today. DRAFTS for Swamy's review. Principle: open to every child any time, never gated behind finishing a sloka.
- Public preview pages (preview-app-plan, preview-daily-journey, preview-sadhana) removed from the site at the owner's request (still in git history). Private previews now go to Claude artifacts.

## Build 499 (30 Nov 2026) — Guru Dev only
- Two more dharma sandehalu cards (owner asked): why we wear tilak (ājñā point; ūrdhva puṇḍram / vibhūti / kumkum by tradition) and "33 crore gods" (33 koṭi = 33 kinds: 8 Vasus, 11 Rudras, 12 Ādityas + 2; one Truth, many names; Yājñavalkya's 3,306 → one). Drafts for Swamy.

## Build 500 (30 Nov 2026) — Guru Dev only, owner-only
- My path page now has two views (PMODE): "My path" (unchanged) and "Sishya's way" (sishyaPage): guru as the ground (guru face + "gurur brahmā" line + classes heard), a five-wick lamp lit from the guru's lamp (flame size from progress), five threads Śravaṇam (hear and learn) · Kīrtanam (chant) · Mananam (understand and ask; dharma sandehalu cards here as paripraśna) · Smaraṇam (remember daily) · Sevā/kaiṅkaryam (serve, coming), and "Offered at the Lord's feet this month". Draft for Swamy.

## Build 501 (30 Nov 2026) — Guru Dev only: two looks to choose from (owner-only "Look A / B" switch on each screen; S.uiJr, S.uiSat, S.uiTd; default A)
- My journey (calCard): summary (days this month, in a row, Swadhyayam) + A Circles (filled = done, half = part, plain = missed, purple corner dot = Swadhyayam, gold ring today, maroon ring selected) or B Lamps (flame per day: full, small, unlit; purple dot).
- Satsang (hsSat; old one kept as hsSatOld): A Picture first (guru-sishya hero, next satsang + plan, next special day with Gajendra picture + Remind, coming days list + "See the calendar", group row, Coming later folded) or B Calendar first (header with picture, month calendar, coming days, satsang + plan, group, Coming later).
- Today's practice: A Slim rows (tck-slim: smaller rows, no arrows) or B Tiles (tdTiles: a tile per sloka with picture, ring and "2 to revise · 2 new"; class / other rows as wide tiles).

## Build 502 (2 Dec 2026) — Guru Dev only. IAST option for English letters
- Owner asked for the scholarly spelling (as in chanting videos, e.g. kāmahā kāmakṛtkāntaḥ) as an option for advanced users.
- You › Language & display › Show the verses in › English letters now has a second choice: Simple (default, as before) · IAST (advanced), with a one-line note. Setting S.enst ('' or 'ia').
- iastOf(s) makes IAST from the Sanskrit text (ṁ for anusvāra, ḥ for visarga, ' for avagraha, dandas and verse numbers dropped). enStyle() swaps V[i].en for the IAST lines (original kept in v.en0); called at the top of render() and only redoes work when S.enst changes. Everything that shows English letters (verse card, guided sheet, full chant, Read in chips) follows automatically. Dash lines are unchanged.
- Shown only in the Open/Compact page (stnItems), not in Old page.
- Patch: tools/patches/p502.py. Tests: node --check; tools/smoke.py 13 screens no errors; verse 32 shows "kāmahā kāmakṛtkāntaḥ kāmaḥ kāmapradaḥ prabhuḥ"; switching back to Simple restores the old English line.

## Guru Test build 494 (2 Dec 2026) — IAST only
- Owner asked to move only the IAST option to Guru Test (not Dev builds 494–501). p502.py applied to index-proto.html with APPV 493→494. Guru Test is now 494 = 493 + IAST; Guru Dev stays 502.
- Next full "dev test" promotion will bring 494–501 as well (Dev already has IAST, so nothing is lost). Test numbers jump from 494 to the Dev number then.
- Tests: node --check; smoke.py 13 screens no errors; IAST on/off on verse 32.

## Build 503 (5 Dec 2026) — Guru Dev only. Phala-śruti and Ending audio (owner's voice)
- 42 files: audio/phala/p1–p33.m4a, response lines audio/phala/r22, r24, r25, r27, r28 (… Om nama iti after verses 22, 24, 25, 27, 28) and r33 (Śrīmannārāyaṇāyeti samarpayāmi), audio/end/e1, e2 (Yadakṣara…, Visarga…) and e3 (Śrī Kṛṣṇārpaṇamastu). Processed like the verse audio: trim 0.25 s before / 0.5 s after speech, highpass 70 Hz, loudnorm −18 LUFS, AAC 96k mono 44.1 kHz.
- Keys: 'phala:N', 'phala:rN' (response after verse N), 'end:1–3'. FC items without a number get x.k at load ('r'+previous number in phala, next number in end); key code uses x.k||x.n||'om'. fcAu maps the new keys; FCORD now runs to phala and end; FCSECS phala 447 s, end 24 s; TCUT has the line pauses (p15 and p24 set by hand).
- Whole chant in Dev plays audio/full2.m4a + full2.json (= full.m4a unchanged + 1 s + 42 pieces, 0.35 s gaps, 1 s between parts; 41.2 min, 20 MB). Live and Guru Test still use full.m4a, so they are unchanged until promotion. The 'finished' check uses end:3. sw-proto.js lets full2.* bypass the cache too.
- Removed the "Phala-śruti and the ending prayers are still to be recorded" line on the done screen; times say 41 min; 'The full chant' parts page says "In the app: blessings and ending" (en/te/hi).
- To check by ear: r25 (Śrī Vāsudeva namo'stuta) and p28 may be cut at the very end (sound still going when the recording stopped). Short line pauses: p15, p23, p29.
- Patch: tools/patches/p503.py. Tests: node --check, smoke.py 13 screens no errors, phala page shows 39 ▶, single play r25, whole chant from phala 32 → end:2 → finish (bell, parayanam counted).

## Guru Test build 495 (5 Dec 2026) — Phala-śruti + ending audio only
- Owner said "move to Guru Test" and chose only the new audio (not Dev builds 494–501). p503.py applied to index-proto.html: Guru Test 495 = 494 + phala/ending audio + whole chant on full2.m4a. Guru Dev stays 503.
- Tests: node --check; smoke.py 13 screens no errors; phala page 39 ▶; whole chant from phala 32 through end:3 → finish.

## Build 504 (5 Dec 2026) — Guru Dev only. Repeated verses in the full chant (general style)
- Owner noticed nothing repeated in the parayanam. Now, by default: verses 107 and 108 twice; Phala-śruti 27 (Śrī Rāma Rāma Rāmeti) 3 times, with its response line (Śrī Rāmanāma varānana Om nama iti) after each time (owner's choice); Phala-śruti 32 (Ārtāḥ viṣaṇṇāḥ) twice. Same recording replayed; no new audio.
- FCRPT table + fcRptN(k). fcOneTick replaces the old 108-only repeat: the repeat unit is the verse plus its response line when one follows (phala:N + phala:rN); FCA.rb/FCA.rp count per unit.
- Parayanam ⚙: "Repeat the last verse (SN 108)" replaced by "Repeated verses": As usual (default) · Once each (S.fcrpt '0'). Old S.fcrep left unused.
- Times now say 42 min.
- Patch: tools/patches/p504.py. Tests: node --check; smoke.py 13 screens no errors; playback log from phala 26: 26 > 27 > r27 > 27 > r27 > 27 > r27 > 28 … 32 > 32 > 33; from 106: 106 > 107 > 107 > 108 > 108 > phala 1.

## Guru Test build 496 (5 Dec 2026) — repeated verses only
- Owner asked to move only the repeats change. p504.py applied to index-proto.html: Guru Test 496 = 495 + repeated verses (107/108 ×2, phala 27 ×3 with response each time, phala 32 ×2; ⚙ Repeated verses). Guru Dev stays 504.
- Tests: node --check; smoke.py 13 screens no errors; playback log from phala 26 correct.

## Build 505 (5 Dec 2026) — Guru Dev only. Satsang look C · Weekly (default in Dev)
- Owner's voice-call design (preview: preview-satsang-weekly.html). Owner switch on Satsang is now A · Picture / B · Calendar / C · Weekly (S.uiSat, default 'c').
- Repeating satsangs: satsang.json "weekly" (Live/Test ignore it) + default SATW in code: Vishnu Sahasranama Parayanam every Friday 7:30 pm Melbourne, from 11 Dec 2026. Fields: sk kind, sty style, rep w/m, nth (monthly week, 5 = last), start = first one. satOcc() expands the next 6 weeks; satEv() now includes them (so Today's satsang lines and banner see Fridays too).
- Kinds SKIND: par Parayanam, dis Guru's discourse, bha Bhajan evening, mea Meaning circle, dha Dharma sandehalu, fes Festival / special day; each with a running order. Parayanam style SSTY: vai (Śrīśaileśa, Lakshmi Ashtottaram) / gen (Ganesha, Guru). Orders are drafts for the guru.
- User view (hsSatC): hero with countdown, I'm coming (opens the details sheet = satCard3 + What happens) and Add weekly (.ics with RRULE); Coming up list with kind filter chips (a repeating one shows twice at most); order for the next one (live: done / now marks by elapsed minutes); Verse of the week (cycles 1–108 by week); My week (S.days, 👥 on group days); Special days; Reminders switches S.satRem d/h/q (alarms in the .ics only; no push); Invite someone; Organise a satsang; Group updates; Coming later.
- Organiser view (satOrgView, SO state, soGrab keeps typed values across re-renders): My satsangs (own invites with Edit / ✕; satsang.json ones listed read-only for the owner), kind, name, chant + style (parayanam), one-line about, weekly / monthly / one-off, day, time, length, place, call link, bring, organiser name + WhatsApp, running order editor (↑ ↓ ✕, + Bhajan / Guru's talk / …, main sloka can't be removed), Make the invite → WhatsApp share / copy link.
- Invite links carry new short keys k sk, y sty, r rep, n nth, a about, o ord (order only when changed). Old links still work.
- satCard3: prep card and "Start the parayanam" only for chanting kinds (par, mea, fes).
- Patch: tools/patches/p505.py. Tests: node --check; smoke.py 13 screens no errors; organiser one-off discourse → link → guest page gets kind + order; weekly .ics has RRULE:FREQ=WEEKLY and 3 alarms; dark theme looked at.

## Build 506 (5 Dec 2026) — Guru Dev only. Practice sound safety
- Owner: when a new verse came, the guide was cut off, the practice screen went away and the voice kept going.
- Reproduced in a browser: during a revision, Next verse / I'm done (act 'next' → goNext) opened the "Now let us learn something new" screen (transMsg) while the old verse's guide, its turns and class chanting kept running behind it (RP.on stayed true, rpA never paused). Same when moving to a new verse that starts with the spoken tip: old guide sound ran on under the tip.
- rpHalt(): rpKill + clsStop + timers + rpA.pause + wake lock release, RP.on=false. Called first in goNext().
- rpStart(): pauses rpA and class chanting before anything else.
- Watchdog (1 s): guide sound playing while RP is off, view isn't 'verse' or the transition screen shows → rpHalt(). In listen, if the phone paused the sound (call, Siri, other app) for 3 s while the app is visible → RP.blocked → "Tap to continue" banner (was stuck looking like it played).
- Guide load error: retries the same .m4a once (no .mp3 files exist), then "The guide’s sound did not load… ↻ Try again" (act rperr). Was "Guide audio for this verse is coming soon."
- Patch: tools/patches/p506.py. Tests: node --check; smoke.py 13 screens no errors; scenario runs (Next during revision, Next during new verse, external pause, load error, hide/show, full revision → revdone, 2 new verses with tips) — no sound without its screen.

## Build 507 (5 Dec 2026) — Guru Dev only. Cut points, Revise looks A/B, Chant along rule
- Owner asked to check that line by line / small pieces / whole verse never cut a sound and each part starts on time.
- Measured all 324 boundaries (tools/cutcheck). Old data: on ~45 boundaries Line 1 / half 1 ran on into the next part's first sound (up to 0.45 s); with the phone's ~0.1 s stop delay almost every boundary touched it. Three half-line starts were inside sound (19 line 2, 36 line 2, 92 line 1: half 2 began on the wrong syllable).
- New files (Dev only reads them): audio/cuts2.json, pada2.json, segends2.json. Stop ≈ 0.1 s after the voice fades and ≥0.14 s before the next sound; next part starts 0.08 s before its first sound. Median stop moved 0.38 s earlier (no more trailing silence + next syllable). Hand-set 19/36/92 (sound runs on through sandhi), 21 kept. Live/Test still use cuts.json etc.
- segB accepts a stop up to 1 s before the next start (was: stop had to be ≥ start). Listen stop is now armed with a timer when < 0.25 s away, so it pauses on time (measured: within 0.02 s) instead of up to one 40 ms poll late.
- Whole verse and line 2 play to the file end. Recordings that END while the voice is still sounding (the file itself is cut; app can't fix): 1, 3, 20, 36, 38, 43, 44, 45, 46, 49, 51, 108 → re-record list.
- Revise look switch at the bottom of Revise (owner test): Old · A · B (S.rvsty, default 'a' in Dev).
  - A: same page; the three boxes open like folders (white tab, coloured border wraps the list, ▲ open / ▼; Kaṇṭhastham opens its own list of chips that play); "Choose another verse" picker and ✎ Change marks replaced by the My verses card (mvCard); tapping a number picks it in Practise any verse and scrolls there.
  - B: Today's revision card + due verse chips, then My verses; tap a number → verse sheet (1×/3×/5×, Play, Revise now if due, Meaning, change this verse / I already know it).
  - Mark verses (both): Step 1 tap numbers, Step 2 Practise more / I know it well / Learn again / I already know it (only fitting ones), confirm, toast with Undo (8 s, snapshot of learned/rev/known/pos). "Already know some verses?" link hidden in A/B. Actions are handled in a capture click listener (mv*, rvsty; vso ok / vspk / unmode / jpick tweaks in A/B).
- Chant along card on Revise (A/B): only when all 108 are learned and none is still in revision (chantOk).
- Patch tools/patches/p507.py. Tests: node --check; smoke.py 13 screens no errors; screenshots A/B/marking/sheet; logic run (know well + undo, learn again, already know, practise more, chant rule); playback logs v62 line, v39 pada, v4 line: pauses at the new stop points, next parts start at the new starts.

## Build 508 (5 Dec 2026) — Guru Dev only. Shorter revision
- Owner said yes to lighter revision. rvShort(it) (revision item, not recap, S.rvln≠'full'): stage 0 (first revision) RP.steps=[2,2], later stages [2]; no chant-together (RP.short). New verses, line/pada modes and Weekly recap unchanged.
- Not yet (short mode): one more whole-verse round straight away (RP.extra), then "🔁 One more time, done · Next ›", and RVNY → back tomorrow. Good: next stage as before (1, 3, 7 days).
- Setting: Practice level sheet (lvlSheet wraps lvlSheet0) › Revision Short (default) / Full (3 rounds + chant together, old behaviour). Capture listener act 'rvln'.
- Patch tools/patches/p508.py. Tests: node --check; smoke 13 screens clean; run: v38 stage 0 → steps [2,2] → Not yet → extra round → Next → due tomorrow; v39 stage 1 → [2] → Good → stage 2, back in 7 days; setting toggles.

## Guru Test build 497 (5 Dec 2026) — crash fix + cut points only
- Owner said OK to move these two. p506.py (sound safety) + p507a.py (only the audio cut-point part of 507: cuts2/pada2/segends2, segB guard, timed stop) applied to index-proto.html. Not moved: Revise looks A/B, chant along rule, short revision, satsang C, Dev 494–501.
- Tests: node --check; smoke 13 screens clean; Next during revision → sound stops; phone pause → Tap to continue; v39 small pieces stop/start at the new points.

## Build 509 (5 Dec 2026) — Guru Dev only. Revise look C
- Owner wants to try C. Switch at the bottom of Revise: Old · A · B · C; default C in Dev (S.rvsty).
- C = Revise today card + due verse chips (rvBToday) → the three folders (cTabs = vsTop part of vsCard; closed by default, VSO='') → "🎧 Practise any verse" card (mvHead: "Any of the 108 verses · learned or not", progress bar, No. ▶ Open box (Enter works), 🔍 Find a name → inline search using meanHits with RVM.q, results open the verse sheet) → 108 grid → small "✎ Change several verses at once" link → chant along rule → switch.
- Verse sheet (B and C): learned not due → 🙏 Practise with the guru (rvFree: LST [{i,r:1,rt:'free'}], single, full whole-verse rounds, no revision-plan change; rvShort skips rt 'free'); not learned → ▶ Listen, ✨ Learn it now with the guru (rvFree learn: a normal new-verse practice, marks learned at the end), I already know it.
- B now has the same Practise any verse header; A's grid title is "All 108 verses".
- Patch tools/patches/p509.py. Tests: node --check; smoke 13 screens clean; name search "govinda" → verses 20, 58 → sheet; No. 75 + Enter → not-learned sheet → Learn it now starts verse 75 (tip, line steps); verse 20 Practise with the guru → full rounds, S.rev unchanged.

## Build 510 (5 Dec 2026) — Guru Dev only. Revise look D · Simple
- Owner found C cluttered (108 grid + colour key repeating the 3 boxes + 3 find controls). D (preview https://claude.ai/artifact/HpLhyQi5gizmHdxEmL5ZR5) built; switch Old · A · B · C · D, default D in Dev.
- D: Revise today card + chips → three folders (closed) → dCard "🎧 Practise any verse": one search box #rvdq (number → that verse; text → meanHits names), results live in #rvdres; Recent (S.rvrec, last 5 opened/played/practised from this page, filled up with the latest learned); "Browse all 108 verses ›" → full page .mvbrw (RVM.br) with mvCard (filters, ranges, grid, Change several verses at once) and ✕. Verse sheet as in C (mvTray). Leaving Revise closes the browse page.
- Patch tools/patches/p510.py. Tests: node --check; smoke 13 screens clean; search "govinda" → 20, 58; "95" → verse 95 (not learned) → sheet, Recent updated; browse → grid → sheet; mark two verses from browse.

## Build 511 (5 Dec 2026) — Guru Dev only. Revise look D default, switch moved to settings
- Owner: "D is good, make it default; keep the others in settings". rvSw() now returns '' (no switch on Revise). You › Language & display › Look & more › "Revise page look": Simple (D) · C · B · A · Old (act rvsty, S.rvsty, default 'd').
- Patch tools/patches/p511.py. Tests: node --check; smoke 13 clean; stnSub('1') shows the chips; tapping C sets S.rvsty='c'.

## Build 530 (7 Dec 2026) — Guru Dev only. One-line meanings + Listen to the meanings
- content/oneline.json: one plain line per verse for all 108, [en, te, hi] (Claude drafts, condensed from the full meanings; guru review). Embedded as var OL.
- Learn › Verse meanings: teal "🎧 Listen to the meanings" card (Today · N / Learned (n) / All 108, ▶/❚❚, ■ stop, Next ›). Plays audio/vNNN.m4a (olA, plain <audio>, no Web Audio), then reads OL[n] with speechSynthesis in mL() (pickVoice; toast once if no te/hi voice), 0.8 s gap, next. Wake lock while playing; pauses when the screen locks (iOS stops speech anyway). Any other tap (except ol*, clang, mlv) stops it.
- View switch under search: ▦ Numbers (old grid) / ☰ One line each (MLV, list of 108 rows, green number = learned).
- Verse meaning page: "In one line" card under the verse with ▶ Hear the meaning (same player, rng 'one'); old card renamed "Full meaning".
- Patch tools/patches/p530.py. Tests: node --check; smoke clean; run: learned list → verse → meaning → next verse, pause, leaving stops, Hear the meaning starts verse 3. Not yet tested on iPhone (sound).

## Build 531 (7 Dec 2026) — Guru Dev only. Parayanam: Start button, current verse only, Rama Rameti repeat
- ↺ Start button (fcst-b, act fcstart) in the styled dock (left edge), the plain bar (after Parts) and the full-screen bar. Two taps within 3.5 s (FCSTT; first tap shows a toast) → whole chant: first of FCA.keys (open:1); one part (S.fcsc 'p'): first key of that part. Resets FCA.rb/rp.
- All verses / Book: while playing (FCA.k && !FCA.pz) the container gets .fco → only .cur verse shows, plus a Next › line (FNX). Paused → whole part shows to scroll and read.
- Repeats (fcOneTick): the base verse now repeats itself (hasR = on the r-key); phala:27 plays 27, 27, 27, then r27 (Om nama iti) once. Setting text updated.
- Small phones (≤380 px): plain bar buttons 44 px, gap 5 px.
- Patch tools/patches/p531.py. Tests: node --check; smoke clean; list/book 1 verse while playing, 108 when paused; Start 2 taps → open:1; sequence 26 → 27×3 → r27 → 28; 393 and 320 px screenshots.

## Build 532 (7 Dec 2026) — Guru Dev only. Draggable lotus bar
- Styled Parayanam screen (fcStyDock, pg=1): the lotus progress bar (.sty-pg) can be dragged or tapped. Capture pointerdown on document; fcPgAt → percent; fcPgKey(p) inverts fcPos weights [1,1,1,1,6,1.4,1.4] to a section and a key (no :r keys; only FCA.keys in whole mode); label .sty-pgl "1000 names · verse 44" (clamped 18–82%); FCDRG keeps the drag position across re-renders; on release fcOnePlay(key) (resets rb/rp, part in part mode).
- Patch tools/patches/p532.py. Tests: node --check; smoke clean; drag 0→50% shows "1000 names · verse 44", release at 86% → phala:24 playing; tap at 40% → v108:21.
- Text size check (no change, owner asked only for advice): with script + read aloud both on, 393 px phone: read aloud ~19–20 px, script ~15–16 px (0.8×), held by Steady size cap max(17, width/16.5); ~100+ px free in the card on most verses.

## Build 533 (7 Dec 2026) — Guru Dev only. Bigger Parayanam text (owner: go ahead)
- fcFitD steady cap max(17, w/16.5) → max(18, w/15); styled-screen script ratio 0.8 → 0.82; read-aloud line-height on styled screens 1.72 (was ~2.05; the loose spacing was what kept the text small).
- Verse 45 at 393 px: read aloud 20.3 → 22.9 px, script 16.2 → 18.7 px (more lines, names kept whole). Verse 5 (long words) only ~3% bigger. Long verses still shrink to fit.
- Patch tools/patches/p533.py. Tests: node --check; smoke clean; before/after screenshots.

## Guru Test build 533 (7 Dec 2026)
- Owner said "move": python3 tools/promote.py dev test → Guru Test = Dev 533 (includes Dev 516–533). Live not touched. Smoke on index-proto.html: 13 screens clean.

## Build 534 (7 Dec 2026) — Guru Dev only. Chips slide into view, one close/back look, Saṅkalpa follows the style
- uiStrips() (after jStripPos in render): any sideways-scrolling strip in #app with a selected child (.on / aria-pressed / aria-selected) slides it into view when the strip first appears or the selection changes (WeakMap STRK per strip; skips .jstrip, .fc2nav which have their own).
- The full chant: fcSeekRes() on fcsec and fcread2 scrolls to the paused verse (FCA.k + FCA.pz) or Parayanam's carry-on verse (S.fcres.k) when it is in the open part (not the first verse); fcHere() marks it .fc2here "📍 You stopped here".
- uiNorm() (in render, before trRun): header close chips ("Close", "✕ Close", "Close ✕", "✕") become one round ✕ (button.xb + SVG XSVG); "‹ Back"/"‹" chips a round ‹; "‹ Today" etc. a pill (xb xbl) with the word. Skips big buttons (btn, fnd-sk2…), delete/remove actions, mini players get the SVG only. Parayanam fnd-ib/skl-ib keep their look, SVG glyph.
- Classic Saṅkalpa: two wide choices first: 🪷 For the Lord (Bhagavat prīti, 'lord') and 🌏 For everyone (Lokāḥ samastāḥ sukhino bhavantu, 'loka'). Done screen names them.
- Saṅkalpa / Parayanam complete / part complete: when a screen style is on (S.fcclean='s') the root gets fcStyCls + .sk-sty and fcStyDeco (picture, colours, gold buttons, scrim for text). Haldi only when styles are off.
- preview-app-styles.html: static preview of the whole app in 5 Parayanam styles (Today, Revise, Learn, Practise, Saṅkalpa). Not built yet; owner to choose.
- Patch tools/patches/p534.py. Tests: node --check; smoke 13 clean; screenshots: part 5 opens at verse 101 with the marker, Saṅkalpa in Haldi/Peacock/Temple/Palm-leaf/Nīla/Śrī Vaiṣṇava, Learn and journey headers.

## Build 535 (7 Dec 2026) — Guru Dev only. "Parayanam finish" for the whole app
- Owner: keep every screen, the Vishnu photo and the layout; only borrow the Parayanam style's colours, gold borders, corners, gold buttons, bottom bar.
- S.apst: '' Off (default) · 'par' same as my Parayanam style · any FCSTY key. Setting under You › Colours ("Parayanam finish", astSet). astApply() runs inside applyTheme (light mode only): html[data-ast]=key, overrides --acc/--soft/--sf, sets --as-deep/--as-deep2/--as-tint/--as-gold/--as-goldfg (bright gold for dark styles ASTDK, brown gold for light ones).
- CSS html[data-ast]: gold border + 4 gold corner ornaments on .card .tcard .rvx .ltoday .lpar .rlist .sc-hero .sdc .dh-slk3 .mesum; gold .hgo .btn.sf .rvxgo .lpar-go .ska-go; section labels .hh in deep colour with a gold line; bottom bar .htabs deep gradient with gold active pill; selected chips deep.
- Not yet themed: a few hard-coded teal/green bits (Listen/Chant pills on Today, practice level greens, practice-screen buttons).
- Patch tools/patches/p535.py. Tests: smoke 13 clean; screenshots Off / Peacock / Temple on Today, Revise, Learn, You, practice.

## Build 536 (7 Dec 2026) — Guru Dev only. Finish fix + home ideas
- Satsang invite lost its colour under the finish (corners replaced its gradient). astCorn() now adds .asc (gold corners, 14 px) only to finish cards with no background-image; coloured cards keep their look with the gold border. Patch tools/patches/p536.py.
- preview-home-new.html: 3 home ideas (A Calm & simple, B Step by step, C Temple welcome) + Now, Peacock finish, Vishnu photo kept (preview-assets/home-vishnu.png). Owner to choose.

## Build 537 (7 Dec 2026) — Guru Dev only. Today easier for kids and elders (CSS only)
- Words under the 4 round icons on Today (::after by data-act: Read · Settings · Full · Messages; te/hi too).
- Second lines in cards/lists ≥13.5 px and darker (#4a4236); .mute darker.
- Today's practice card: flex column, Start today's practice (order 1) right under the heading, then the list, Look switch (kept, owner), week. Vishnu circle 136 px.
- With a finish on: Listen/Chant/Meaning pills white + gold border + style colour, Change pill style colour, round play gold.
- Patch tools/patches/p537.py. Tests: smoke 13 clean; before/after screenshots Today + Learn (Peacock and Off).

## Build 538 (7 Dec 2026) — Guru Dev only. Home tidy + Satsang list (owner)
- Removed the words under the round icons on Today (b537-1 gone); small gap under icons.
- Dark Today header: "Part n of 6 · …", "learned", "a day" light again (b537-3 had made them dark on red).
- Satsang: green "● Online" pill (sOnl) in list rows and the big card; rows have a date tile (.sc-dt, style colour top); kind label in style colour; "You're coming" green pill; order numbers in gold circles.
- Patch tools/patches/p538.py. Smoke clean; before/after screenshots Today + Satsang.

## Build 539 (7 Dec 2026) — Guru Dev only (owner, voice)
- Practice done card: done line (one line, time right) → Normal chip → Learned/Revised → week (week no longer jumps to the top with a stray dashed line). CSS order on .tcard.tdone.
- Satsang details sheet: sticky top bar .sc-top (kind + repeat + ✕ close); old .sc-shh header and bottom Close removed; title + small lines light on the dark card; Online green pill; What happens tighter (sub-lines one line).
- Learn › Chant along (.lpar-go) gold in every style.
- Patch tools/patches/p539.py. Smoke clean.

## Build 540 (7 Dec 2026) — Guru Dev. Done card on fewer lines; gap; Revise level chip
- Done card: "✅ Practice done today · time · Normal ⌄" one line; Learned + Revised side by side (.tdD3-rr); then week.
- Gap under the Today header 32 → 16 px (.dh mb 0, .dh-panel pt 0).
- Revise: separate Practice level box (rvD2) removed; lvlChip('rvlv') in the Today's revision heading.

## Build 541 (7 Dec 2026) — Guru Dev. Satsang page in parts
- Hero on top; Coming up lists the ones after it. Switch .sc-seg (SSEG, act satseg): Order · Get ready (verse of the week + my week) · Reminders · Holy days; only one part shows.
- MORE card: Invite someone · Group updates · Organise a satsang (.sc-mr rows). "Coming later" card removed.

## Build 543 (7 Dec 2026) — Guru Dev. Parayanam always ends on "Parayanam complete" (owner, voice)
- Bug: a parayanam started from the full chant text (FCRD true, e.g. Today's 📜 Full icon → Play) ended on Part 7 of the full chant, because fcWholeBtn went to fcRdTop and never showed fcDoneScr.
- fcWholeBtn now returns fcDoneScr() first whenever FCDONE is set. FCFROM remembers the tab before 'paray' / 'fcread2'; Close (fcdonex) clears the full chant (FCRD, LP, FCPDN…) and returns to that tab (default Today).
- Patch tools/patches/p543.py. Tests: before/after Playwright (Today → full chant → end: before = Part 7, after = complete screen, Close → Today); smoke clean.

## Build 544 (7 Dec 2026) — Guru Dev. Parayanam screen (owner, voice)
- All verses / Book: fcFitCur now also grows the current verse (--fzc up to 1.7, steps of 0.06) into the empty space under Next, but only when it is the only verse showing (no other visible .fnd-li/.fnd-bv); the Next line's height is kept free.
- Next verse in its own colour: calm blue #2f5d8a, italic (.sty-nxv, .sty-nxt badge blue; non-style screens wrap the ↓ line in span.fnd-nxv).
- Start button (.fcst-b) stands out: bold, tinted pill with a border in the theme colour.
- Verse only (S.fcshow='scr'): fcSW() splits each script line (.fc2t>div) into .fsw word spans (dandas/numbers left plain) and lights the word being chanted (.fswon, same colours as .fwon) instead of the whole line. Each script line takes the time of its matching dash lines (from fcHL's W list); words share it by letter count (marks/virama not counted). fcFollowWord follows .fswon first.
- Patch tools/patches/p544.py. Tests: before/after screenshots 393×852 and 430×932 (style S list/book/one-verse-only, plain list); smoke clean.

## Build 545 (7 Dec 2026) — Guru Dev. Parayanam fixes from owner's iPhone screenshots
- Next row (FNX) now sits outside the scrolling box in All verses and Book, so the style's bottom fade/mask never cuts it. One-verse: last .fnd-pk gets 10 px bottom padding (cleared the frame corner).
- Next verse text bright saffron #e8590c, bold, no italics; Next badge back to the style ribbon colours (--rb/--rbfg).
- Start button: solid style ribbon colour (--rb, gold text/border in Nīla/Peacock); --acc + white on non-style screens.
- Book: Sound on / Save PDF row (.fnd-bkt) hidden while chanting (.fco).
- Quiet time tip: light ivory card with gold border and moon badge, slides up from the bottom (transform transition), shorter text, "🙏 Got it" + "Don’t show again" link. Still once per session, 15 s.
- Śrī Rāma Rāma Rāmeti: phala:27 audio starts with "Īśvara uvāca" (speech 0.7–2.7 s, Śrī Rāma from ~3.17 s). Repeats now jump to segment start + FCRSK['phala:27']=3.05, so Īśvara uvāca is said once; word highlight on repeats starts there too.
- Patch tools/patches/p545.py (+ #qttip.on !important colours). Smoke clean; screenshots 430×932 Nīla one/list/book + tip.

## Build 546 (7 Dec 2026) — Guru Dev. Saṅkalpa tidy (owner)
- ✕ / ⚙ corners: dark navy glass circles (44 px) with gold border and white icon, clearly visible on any style.
- "Parayanams completed: N" is an ivory pill with dark brown text and red number (was faint light text on the light bottom).
- I chant for: even 2-column grid (wide For the Lord / For everyone span 2), white boxes with soft gold borders; the chosen one is pale gold with a green ✓ badge in its corner (the ' ✓' text in the label was removed). Name box matches.
- Patch tools/patches/p546.py. Smoke clean; screenshot Krishna blue.
- Mock-ups only (not built): Home in the Parayanam scene (A full page scene in Krishna blue / Peacock / Kumkum, B scene in the header only) — scratchpad CSS injected over Today; Learn › Parayanam card options A slim / B whole card / C three tiles.

## Build 547 (7 Dec 2026) — Guru Dev. Chant along card choice + Home picture (owner, voice)
- You › Language & display › Look: "Chant along card (Learn)" chips Now · A Slim · B Whole card · C Three tiles (S.lpst, default 'b'; 'n' = the old gold bar). lrnPar() renders .lpx-a/.lpx-b/.lpx-c; B uses picImg('dhyanam') in a round frame and a round gold ▶; Read the book / PDF as a link row (.lpx-l).
- "Home picture" chips Off · 🦚 Parayanam scene at the top (S.apsc='1'; turning it on sets S.apst='par' if the finish was off). astApply sets html[data-asc] = 'd' (dark style, ASTDK) / 'l' (light) / '' and --as-bg url(art/sty/bg/<key>.webp).
- Scene CSS: .dh gets the style picture (cover, top) with a soft white veil, rounded bottom; Sloka Guru title, ring labels and Learning now card sit on ivory plates with text = --as-deep darkened (color-mix with black), so every style reads (checked kri, pea, kum, nil, lot, tem, sap, kes, pit, ora). Vishnu circle untouched.
- Patch tools/patches/p547.py. Smoke clean.

## Build 548 (7 Dec 2026) — Guru Dev. Krishna touches on Today (owner picked the v2 mock-ups)
- Progress tile '🦚 Peacock feather' (RIBST 'fea', first in the list): 66 px ivory tile, gold border; feather image (art/sty/sym/fea.webp) fills with colour from the bottom by % learned (clip-path), then %, N of 108, "N a day". One-time move (S.feaMv): users on Glass ('gl') switch to 'fea'.
- My progress window (.sdrw.dts): 214 px, header in --as-deep with feather + gold border, icons flute (Learned) / conch (Verses a day) / chakra (Parayanam), learned bar like a bamboo flute filling gold with a feather at the tip.
- Week (.wkrs): bamboo flute with 7 holes, done days gold, today white ring, feather at the end. Applies in every look.
- Swadhyayam on Today (.dt-sw): card in --as-deep with Om badge, gold border, faint feather.
- Sloka Guru title (Home picture on): flute on the left and peacock feather on the right of the ivory pill.
- Patch tools/patches/p548.py. Smoke clean.

## Build 549 (8 Dec 2026) — Guru Dev. Today's practice card before practice (owner)
- Start today's practice (.tcard .btn.hgo): style colour (--as-deep) with gold text and a gold ▶ circle, 50 px (was a big yellow bar).
- Checklist: soft gold borders, gold tick rings. Swamy's class row ([data-act=ownp]) in the style colour with an Om badge (only while not started/done) and a faint feather.
- Look A/B switch smaller, right aligned. CSS only. Patch tools/patches/p549.py. Smoke clean.

## Build 550 (8 Dec 2026) — Guru Dev. Checklist chips capped
- tckChips(): more than 5 chips in a row → first 4 + dashed "+N" chip (i.tck-more). Owner's screenshot had 6 revise chips on two lines. Patch tools/patches/p550.py. Smoke clean.

## Build 551 (8 Dec 2026) — Guru Dev. Progress badge options A/B/C in Settings (owner by voice)
- You › Language & display › Progress badge on Home now also has: '🦚 Small box' (RIBST 'fsm': feather tile without the feather picture, ivory, short), '⭕ Ring round Krishna + line' ('krl': gold ring round the Krishna circle filling to % learned + tappable line "N of 108 learnt · % · N a day" under Sloka Guru), '⭕ Ring round Krishna + badge' ('krb': same ring + tappable "N / 108" gold badge at the circle's lower right). Line/badge open My progress (data-act sdo).
- krSt()/krPc()/krX() helpers; ring = .dh-c.kr::after conic-gradient with --krp; only on the circle Home (dhS()==='circle', currently always), otherwise falls back to the small box. Default unchanged ('fea').
- Patch tools/patches/p551.py. Smoke clean. Screenshots checked at 390 px.

## Build 552 (8 Dec 2026) — Guru Dev. Parayanam screen tidy (owner's iPhone screenshots, voice)
- Title "Vishnu Sahasranamam" (.sty-nm .gt) bigger (1.22rem) and bolder (900, darker drop shadow) for contrast on picture styles. Full screen (fcStyFull) now also shows it as a slim line under the top row (.sty-fnm, 1.05rem).
- Verse label (.fnd-no, e.g. "Sahasranāma · verse 61") bigger: ribbon styles 1.04rem with more padding, plain 1rem.
- Start: the oval g4Toast is gone here. First tap slides up a bar from the bottom (#fcsl, fcSlide/fcSlideX, outside #app): "Go back to the start? · Of this part / Of the whole chant" + "Start again" button + ✕; hides after 5 s. "Start again" (or a 2nd tap of Start within 5 s) runs fcStartGo(), then a small green "✓ Starting from the beginning" bar.
- Speaker lines (Yudhiṣṭhira / Bhīṣma / Arjuna / Pārvatī / Brahmā / Śrī Bhagavān uvāca…): .fnv-sp and .fc2sp are now a centred saffron pill, 🗣, bold 1.06rem. Book view now shows them too.
- Patch tools/patches/p552.py. node --check OK; smoke clean; screenshots 393×852 (Peacock: one verse, full screen, book, Start bar, speaker pills).

## Build 553 (8 Dec 2026) — Guru Dev. Today's Swadhyayam card + Revise boxes (owner, voice)
- Today's Swadhyayam card (.dt-sw, dhSw): "Swadhyayam · my study" label bigger (.88rem, bold gold, one line), class name smaller (.92rem, max 2 lines), feather moved to the bottom-left behind the Om (faint), ▶ button 46 px with a gold ring and above everything.
- Revise: Revise today / Coming back / Kaṇṭhastham boxes slimmer (padding 4 px, smaller text); "by heart" under Kaṇṭhastham (.kby, hidden in Telugu/Hindi UI). "Each new verse comes back after 1, 3 and 7 days" (.rvxn/.revn) dark and semi-bold.
- Patch tools/patches/p553.py (CSS + one label). Smoke clean.
- Waiting: owner's screenshots of the "Mark verses / change several at once" problem (selection across verse pages interrupted by a sheet sliding up).

## Build 554 (8 Dec 2026) — Guru Dev. Revise lines styled (owner, voice)
- "Each new verse comes back after 1, 3 and 7 days" (.rvxn/.revn) is a teal-lilac italic pill (distinct from "✅ Revision done for today"); Practise any verse subtitle (.mvsub) a blue-lilac italic pill. Patch p554.py.

## Build 555 (8 Dec 2026) — Guru Dev. Phone reminders (Web Push) on Azure
- App (p555.py): You › Reminders starts with a "📲 Phone notifications" card (pshCard). "Turn on reminders" asks permission inside the tap, subscribes via the service worker (VAPID key from /api/push/key), saves to /api/push/save, then sends a test. Then: two times (practice S.push.t, evening S.push.ev) and switches day / rev / stk / sat / sw (sw only for owner and students). Test + Turn off. State sent with the subscription (pshState): last practice day, streak, revision due dates, next new verse, Swadhyayam goal/minutes today. Re-sent when it changes (checked every minute and when the app is hidden, at least every 6 h). Only on the Azure address (pshApi() is empty on github.io). iPhone: Home Screen app only.
- Notification tap opens the page that subscribed; #sat opens Satsang, #sw opens Swadhyayam (pshNav, also via postMessage from the worker).
- sw-proto.js: push + notificationclick handlers (additive, live app unaffected).
- Server: api/ = Static Web App managed Functions (Node 20, v4 model): GET push/key, POST push/save|off|test. api/src/store.js = Azure Table Storage table pushsubs (one row per phone, key = sha256(endpoint)). App settings: PUSH_TABLE_CONN, VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT.
- Sender: .github/workflows/push-reminders.yml every 15 min runs tools/push/send.js (decide(): morning practice in [t, t+3h) if not practised today; evening streak nudge in [ev, ev+3h) if streak alive and not practised; Swadhyayam at ev+30 if minutes < goal; parayanam/satsang from satsang.json events + weekly/monthly, 22–26 h before and ≤75 min before; max 2 per run; sent map stops repeats; 404/410 removes the phone). Needs GitHub secrets PUSH_TABLE_CONN, VAPID_PUBLIC, VAPID_PRIVATE; skips until set. Manual run has a Dry run option. tools/push/test.js = unit tests (node tools/push/test.js).
- One-time setup: azure/push-setup.sh in Cloud Shell (storage account + VAPID keys + SWA app settings), then 3 GitHub secrets.
- Portability (AWS later): plain Web Push + JSON; store.js is the only Azure-specific file (swap for DynamoDB); send.js can run as Lambda + EventBridge.
- Note: GitHub pauses scheduled workflows after 60 days with no commits to the repo.
- Email (weekly summary, parayanam invites) not built: step 2, needs Azure Communication Services Email + users' addresses.

## Build 556 (8 Dec 2026) — Guru Dev. Krishna look on Satsang, Learn, Revise, You (owner, voice)
- render() sets html[data-kt] = sat / lib / prac / me on those main pages (not sub-pages, Learn pages or owner pages).
- CSS only (p556.py): faint feather (top right) + flute (bottom left) fixed behind the page (#app::before, z-index -1), soft theme glow at the top; page title in the deep theme colour (--kd = --as-deep or --acc), bigger, with a small feather and a gold line under the header; section heads (.hh, .sc-hh, .swst-gh) bold deep colour with a gold ❖ and gold line; cards/lists ivory with soft gold borders; Satsang hero gold border + feather, Coming up card gold left edge + faint flute, part switch in a gold-edged box; Revise card and You summary with a faint feather.

## Build 557 (8 Dec 2026) — Guru Dev. Fix: blank page when playing a verse from Revise (owner)
- Cause: build 556 put #app in its own layer (position:relative; z-index:0) for the Krishna background, so the verse player sheet (opened from Kaṇṭhastham / Recent / Practise any verse) sat under the fixed Vishnu picture layer (data-vbg). Only the picture showed.
- Fix: data-kt (Krishna look) is now off while the verse player (PL.on), guided practice (RP.on) or the end screen (END) is showing. Tested: Kaṇṭhastham › verse 40 opens the player with picture styles 1 and 2.

## Build 558 (8 Dec 2026, owner said go ahead) — single-verse player in the practice-screen style
- Branch preview-558-kanthastham, not on main until the owner says yes. plSheet with PL.one: plHead1 (✕, "Verse N · Listen and revise", guru banner), plLbl1 label, Meaning button (plmean → MSH.n, mSheet now accepts MSH.n). Patch tools/patches/p558.py.

## Build 559 (8 Dec 2026) — Guru Dev. How to read languages + easier settings navigation (owner, voice)
- 📖 How to read sheet (rdSheet) follows cL() = S.ml (meaning language) || S.lang. After picking Telugu once in a meaning page it stayed Telugu with no switch. Now English / తెలుగు / हिन्दी chips at the top (clang → S.ml). rdTable also uses cL().
- Settings: on You › Language & display a floating "👀 See it on Today" pill (setpeek) saves HMS/SETSUB/SETB/panel/scroll in SETRET and opens Today; any home tab then shows "⚙ Back to settings ✕" (setret restores the same page and scroll; ✕ = setretx). Back inside a settings sub-page (SETSUB) now returns to the settings list instead of You. setPeekH() is drawn next to plSheet in render.

## Build 560 (8 Dec 2026) — Guru Dev. Single-verse player tidy (owner, voice)
- pl1: bright Meaning pill (.pl1m, own row; was the faded practice "quiet" chip), bigger "Vishnu Sahasranāmam · Verse N of 108" label (.96rem, more room above the script tabs), and one "Show: Verse · Read aloud · Both" row (plShow1, act prshow → S.prshow/S.fcshow, shared with practice and parayanam). No other settings on this screen. Patch p560.py.

## Build 561 (8 Dec 2026) — Guru Dev. Live preview in Language & display (owner, voice)
- While You › Language & display is open (pvOn), a floating 👁 Preview window (#pvbox, outside #app, managed by pvTick every 600 ms) shows the app itself in an iframe (same page, #pv=today|verse|prac|lib), scaled to ~196 px wide, with Today / Verse / Revise / Learn tabs. When S changes (any setting) the iframe reloads after 350 ms. ✕ folds it to a "👁 Preview" pill (remembered in localStorage sg_pvo).
- Preview copy (PVW = inside an iframe with #pv=): sv() does nothing, pshSync does nothing, media play() is a no-op, pointer-events off, pop-ups hidden. It opens the chosen screen ~0.4 s after load.
- "See it on Today" pill moved to the left so both fit.

## Build 562 (8 Dec 2026) — Guru Dev. Verse player uses the Parayanam-style language button (owner chose B)
- pl1: script tabs and the Show row are gone from the card; one "🗣 सं · En ▾" pill (pl1Pill) next to Meaning opens a Language sheet (pl1LangSh, act pl1lang): Verse in (rdsel sa/te/hi/en), Read aloud in (English = prshow both / Off = prshow scr), Show (both / dash / scr). Same settings as practice (S.main/S.rd, S.prshow; S.fcshow follows).
- Step 2 (not done, needs owner's OK after a screenshot): same button on the practice screen. Parayanam keeps its own script choice (FCSC) today; joining the two is part of step 2.

## Build 563 (8 Dec 2026) — Guru Dev. अ language icon at the top; verse player matches practice (owner, voice)
- Round अ icon (.lgi, act pl1lang) in the top bar: next to ⚙ on the new practice screen (g4-ics) and top right on the verse player. Opens the Language sheet (pl1LangSh, now drawn globally next to setPeekH). Script tab row hidden on .rpsheet.g2 and pl1; the player's pill removed.
- Verse player: script lines wrapped in .ln l1/l2 (like practice), current line glows (plTick toggles lcur from PL.T), script text min(1.32rem,5.4vw), full opacity; Meaning centred.
- "🗣 Read this aloud" badge saffron (#f08a24→#c2410c, gold edge) everywhere instead of teal.
- Not done yet: Parayanam keeps its own script choice (FCSC) and its own अ sheet; joining them is the next step.

## Build 564 (8 Dec 2026) — Guru Dev. अ on every verse screen (owner)
- lgiFix() runs after every render (render is wrapped, not in the preview copy): adds the अ button (act pl1lang) to the old-style practice header (.gtop), Listen to all (.plsh .row) and the verse page (.o2h). Script tab rows hidden there too. New practice screen, weekly recap, done screen and the verse player already had it (563).
- Read this aloud badge forced to a compact pill everywhere (display:table).

## Build 565 (8 Dec 2026) — Guru Dev. Words cut off in a new verse + Read this aloud colours + bigger verse label (owner, voice)
- Owner heard words cut on verse 80 (listen and chanting). Guide cut points were tight (line 2 started 0.08 s before the voice, half-line 6 0.06 s), and the your-turn window ended before the class chanting finished its second time (~0.2–1 s short), cutting the last word.
- tools/fix-margins.py: reads cuts2/pada2/segends2 (Guru Test), writes Guru Dev's own audio/cuts3.json, pada3.json, segends3.json. Starts move earlier to 0.18 s before the next sound (soft sounds at -40 dB count), never into the previous sound; stops move later to 0.25 s after the sound, never within 0.2 s of the next sound. Only widens. 90 of 108 verses changed. Points inside joined-up sound (6, 19, 21, 36, 78, 92) unchanged. Verse 80: line 2 7.48→7.39, halves 3.40→3.29 / 10.91→10.88, stops 6.57→6.73, 3.07→3.27, 10.62→10.78.
- clsPlay: class voices start 0.1 s after the guide start (they lag the guide); RP.end/RP.dur extended so your turn lasts until the class has finished all repeats (+0.7 s).
- "Read this aloud" badge: soft gold (#fff7e0→#f6dea0), deep maroon text, maroon speaking-person SVG icon with saffron sound waves (was saffron + blue 🗣 emoji). Telugu/Hindi labels kept.
- "Vishnu Sahasranāmam · Verse N of 108" ribbon on practice/verse screens .74→.95rem, more padding; card gap 30 px.
- Week strip: preview only (slim dots under the Today's practice heading with "N of 7 days this week"), not built; waiting for owner.

## Build 566 (8 Dec 2026) — Guru Dev. Slim week strip (owner said yes, voice)
- wkRings(): adds "N of 7 days this week" (days with dayKind f or p) and class wk6. CSS: strip sits right under the Today's practice heading (order 0; after the done block when finished), slim cream box, 22 px dots: gold = practised, light gold = part done, teal ring = today, dates hidden. Bamboo flute + feather off. Patch p566.py.

## Build 567 (9 Dec 2026) — Guru Dev. Owner's list of 19 (batch 1)
- First-time setup no longer shows the old home banner: homeOld() returns setupPage() (picture, "Welcome", the same setup questions in one card, sticky "Done, let's begin") while !S.setupDone.
- Read-aloud icon: saffron disc with a white speaking head and gold waves (replaces the small maroon head everywhere the old SVG was used), text #7c2d12, pill shape. Same icon (i.rai) on "Read aloud in" labels and the 🗣 language buttons (Parayanam, single-verse player).
- Repeat tags: RPTX/rptTxt/rptTag read FCRPT (v108:107 ×2, v108:108 ×2, phala:27 ×3, phala:32 ×2). Shown in Parayanam (big card + list) and under the verse ribbon in practice/revision/single-verse player for 107 and 108.
- Tips/Meaning stay bright during listen/your turn (.vacw.q opacity 1).
- Parayanam styled screens: top round icons are cream with a gold border on every style (were dark teal on the peacock picture). Part-done buttons get dark text (the "again" button was invisible on Peacock).
- Revise: Revise today/Coming back/Kaṇṭhastham boxes slimmer; Recent chips 38x32; Browse all tiles 42 px high, smaller numbers.

## Build 568 (9 Dec 2026) — Guru Dev. Owner said yes to 3, 4, 8, 10, 13 + fixes
- 3: practice/revision/single-verse verse box in the Parayanam card look (double gold border, cream).
- 4: practice header shows the level chip (lvlChip 'g4lv' → existing level sheet; level sets your-turn length and hiding). Parayanam styled header: speed chip (fcqsp cycles fcSp; label from fcSpL).
- 8: satsl/satban parayanam bar goes to the top of Today when the parayanam is ≤2 days away (satSoon also uses parDays).
- 10: tdName(): "Today's name" card on Today (one name a day, in order through M[n].w, from 1 Jan 2026; meaning in app language; Verse N › opens the verse card). Meanings listening track waits for recordings.
- 13: vcard action opens the Revise verse sheet (mvTray, RVM.sheet) on any tab: Today's learned/revised chips and My journey › By verse "Show verse ›". No autoplay.
- Satsang details sheet: .sev invite card was cream with white text (unreadable); now teal with gold border.
- Peacock is the default Parayanam style (fcStyK default 'pea'; one-time S.fcstyV=1 sets fcsty 'pea', fcclean 's').
- You › "Start again" renamed "Start point & restore"; page starts with a "Restore from a backup ›" row (opens Back up page).
- My journey (and other You sub-pages jr/again/bk/recs/rem) get the Krishna look background (data-kt); top 3 counters are slim one-line pills.

## Build 569 (9 Dec 2026) — Guru Dev
- You (owner only): small card "App name for now: Avichchinna Sadhana" + other ideas (Nitya Sadhana, Abhyasa, Sadhana Deepa).
- preview-dec9.html (not part of the app): Satsang D (Peacock), Satsang E (Simple list), Swadhyayam tab mock.

## Build 570 (9 Dec 2026, evening) — Guru Dev. Owner's follow-ups to 567–569
- Today's name is now a slim moving strip at the very top of Today (tdName → .tdnt marquee, 42 s loop, pauses while pressed, still for reduced-motion): name in Sanskrit + English dash line + English meaning ✦ Telugu name + Telugu meaning ✦ Sanskrit + Hindi meaning. Tap opens tdnSh() sheet (all 3, Open verse N ›, Names from: My verses / All 1000 names, Hide). Pool (tdnPool): S.tdnSrc 'my' (default) = names of learned verses, or the verse being learned if none; 'all' = every name. S.tdnOff hides; setting row tdnSet() in You › Language & display (after Home picture). Actions tdnsh, tdnsrc, tdnoff, tdnon. Old .tdnm card no longer used.
- Parayanam pill (.satsl) one line, smaller, glows gently 3 times (no flashing); ✕ kept.
- Today checklist chips: when every verse in a row is done and there are 3+, one chip "✓ 81–85 🎙" (or "✓ N verses" if not consecutive); otherwise up to 3 chips + "+N"; chips never wrap.
- Verse box (practice/revision/single verse): double gold line removed, single 2 px gold border only.
- preview-dec9b.html (not the app): Krishna look Soft / Rich for Revise, Satsang, Learn, You; My journey watermark A (symbols in each box) / B (soft Krishna sky); Swadhyayam Peacock / Simple list.

## Build 571 (10 Dec 2026) — Guru Dev. Owner's follow-ups to 570
- Today's name: the moving strip is gone. tdName() now draws a calm card (.tdn2): lotus, "Today's name", the name and its meaning. Three slides (Sanskrit + dash line + English meaning / Telugu name + Telugu meaning / Sanskrit + Hindi meaning) fade in turn every 6 s (CSS only, 18 s loop, still for reduced-motion). Tap opens the same tdnSh() sheet. Gap above the hero removed (.tdn2 margin-bottom -8px, .satsl -6px against the 14 px flex gap).
- Swadhyayam card on Today: Om replaced by an SVG of a lamp over an open book (data URI on .dt-b::before); a gold ring round it (.dt-b::after, conic-gradient, --swp) fills with today's study minutes against the goal. Label "Swadhyayam · daily sādhana".
- "Listen for" tip voice (tipSay rewritten): voice woken on the first tap (ttsUnlock), cancel() only when something is speaking (then speak after 180 ms), utterance kept in window._tipU, resume() before speak, one retry after 1.3 s if it has not started, and if it still fails by 3.2 s the tip opens to read with a 9 s countdown. 'interrupted' errors ignored.
- Verse box (practice, revision, verse page): clear 2.5 px gold border (#c8962e) with a soft gold halo; read-aloud panel line #d9a74a. Selector raised to html:not(#z1..#z4) to beat the b568 rule.
- Read on my own (LP='scr', Learn › Listen & Read): one long page, opening prayers → ending, no Next. scrKeys() walks FCORD (all FC/DHY text, not only parts with audio), text from fcLinesK. Sticky bar: ☰ Jump to (parts + 1–108 grid), "where am I" label, अ sheet (script via FCSC/S.fcscr, dash lines S.scrdl, text size S.scrfs 0–4), ▶ Auto. Auto-scroll: requestAnimationFrame, 5 speeds (SCRSP px/s), wake lock, pauses on any touch outside the controls, stops at the end / on leaving. Place remembered in S.scrk (1.2 s after scrolling stops) → "Continue from verse N". Tap a 108 verse → vcard sheet. Not counted as a Parayanam; nothing else tracked. Container class .scrl (.scr already exists elsewhere).
- You (owner): "Looks to choose later" card linking preview-dec9.html and preview-dec9b.html.
- Patch tools/patches/p571.py.

## Build 572 (10 Dec 2026) — Guru Dev. Owner's new recordings of all 108 verses + phala 1, 6, 12, 15; level chip off the practice header
- Level chip (Normal) removed from the practice header (g4-ics). Level stays in ⚙ and on Today's card.
- tools/audcheck.py NEWDIR: length, loudness, true peak, clipping, noise, start/end silence, longest pause, and a same-verse check (DTW of log-mel features vs the old take; ratio own/neighbour < 0.85 for all). Results: tools/audcheck-2026-12-10.json. No wrong verse, no clipped samples; ~20 takes peaked at -0.1…-0.5 dB, so all are levelled.
- tools/audswap.py NEWDIR: audio/v2/vNNN.m4a = new take levelled to -17 LUFS / -1.5 dBTP (AAC 72k 48 kHz mono); audio/v2/cls/vNNN.m4a = class chanting from the new take (3 voices ±2.5 % pitch, 28/52 ms late, soft room, ≈ -21 LUFS like the old cls). Cut points carried from cuts3/pada3/segends3 by DTW alignment, then snapped to the real pause with b565 margins (start 0.18 s before sound, stop 0.25 s after, ≥0.2 s from the next sound); where there is no pause (joined-up sandhi, 37 half-line points) the cut goes to the quietest 50 ms within ±0.35 s. Line 2 found a real pause in every verse. trim2 = voice start/end (30 dB below peak, stretched over a soft attack/tail). Writes audio/cuts4.json, pada4.json, segends4.json, trim2.json.
- Verse 108 NOT swapped: the new take has an extra ~4 s phrase before line 1 (sections 0.66–4.92 / 5.69–11.26 = line 1 / 11.79–17.84 = line 2). Old take + old points kept (n<108 rule in the paths) until the owner says what it is.
- tools/audjoin.py NEWDIR: phala 1, 6, 12, 15 levelled to the other phala pieces → audio/v2/phala/pN.m4a; audio/v2/all108.m4a + .json (each verse trimmed, 0.6 s apart, {n:[start,dur,cut]}); audio/full3.m4a + .json = full2 with the new verse and phala takes swapped in (same gaps, each piece matched to the loudness of the piece it replaces; phala cut points carried by DTW). 39.7 min.
- index-dev.html (p572.py): gSrc / rpUrl / fc path use audio/v2/ for verses 1–107; class chanting audio/v2/cls/; phala 1/6/12/15 from audio/v2/phala/; trim2, cuts4, segends4, pada4, v2/all108, full3. sw-proto.js: v2/all108 and full3 bypass the cache like all108/full2. Live (index.html) and Guru Test (index-proto.html) still use the old audio and files.

## Build 573 (10 Dec 2026) — Guru Dev. Owner's list (screenshots)
- Revise: Today's revision chips 40x34, Go smaller. Browse all 108: status tiles, range chips, number tiles (36 px) smaller.
- Practice / revision / single-verse box (CSS block <style id="b573"> before </head>): single 2 px gold border, no halo ring; ribbon teal (like Parayanam) without rings; current line = soft colour only (no inset bar or outline); sheet side padding 10 px, box 8 px (wider text).
- Read this aloud label: bright saffron pill, white text.
- rowFit() (called from pdFit after raFit): resets the box zoom, then shrinks Read aloud 6% at a time until it takes ≤4 rows (≤2 for one line), never below max(18 px, 4.6 vw); verse script set to the same size (×1.12 for Devanagari/Telugu so they look equal) and kept ≤4 rows. Long verses (e.g. 62, 88) still take 5 rows at 18 px; vFit may then zoom the box ~0.92.
- Read on my own: ✕ in the sticky bar; scrEx(k,n): 🔁 repeat tag for any piece in FCRPT, 💡 Tip (inline, SCRTP[n]) and 🪷 Meaning (mvopen; LPBACK='scr', ✕ on the meaning page returns to the same verse via SCRGO). Note: global SCRT already exists (a number), so the tip map is SCRTP.
- preview-dec10.html (not the app): Today's name A (Venu's strip refined, my pick) / B (badge on picture) / C (current card); practice in Parayanam style P1 + full screen P2.
- Verse 108: owner confirmed the extra ~4 s phrase belongs to verse 108; the raw take isn't in the repo or this session, so the swap waits for the file (or its location).
- Patch tools/patches/p573.py.

## Build 574 (10 Dec 2026, 4 pm) — Guru Dev. Practice/revision NOT touched (owner will pick a build to go back to: 567/570/571/572/573 screenshots sent)
- Read on my own › अ sheet: "READ ALOUD IN" = verse's own script (తెలుగు / हिन्दी / संस्कृत) | English | Hide. S.scrra='en' (own setting; Parayanam's S.rde untouched) via window.SCRDKO override in fcDK() while scrPage builds lines.
- Today's name: style to try in You › Language & display (S.tdnSty): Calm card (default) | Teal strip (tdnA: ‹ › = TDNOFF days ±30, dots = S.tdnL language EN/TE/HI) | On the picture (tdnB, absolute badge placed by tdnBPos() at the hero title .dh-t; covers the "81% · 1 a day" label, as expected for Venu's design B).
- Patch tools/patches/p574.py.

## Build 575 (10 Dec 2026, 4:10 pm) — Guru Dev. No double gold borders (owner's screenshot, Lotus practice style)
- The double frame was .g3-card.g4-book (Lotus style, S.gsty 'lotus'): 2 px gold border + inset pink line + gm-corner art + gm-vine ::before/::after, around the verse box's own border. <style id="b575"> removes all of it; only .rpverse's single 2 px gold border stays (other styles never had g4-book).
- explain-notifications.html: plain-words explainer (reminder / notification / database, lock-screen mock-ups, examples A–I, settings mock, website vs store app, first step).

## Build 576 (10 Dec 2026, evening) — Guru Dev. Owner's list after 575
- Read on my own: "Read aloud in" తెలుగు / हिन्दी / संस्कृत now really changes the dash lines. Cause: scrPage set SCRDKO=null for "own script", so fcDK() fell back to S.rde (read aloud in English) and Sanskrit fell to English. Now SCRDKO = 'en' or FCSC (sa → 'hi' = Devanagari dashes).
- Today's name · Teal strip (tdnA): ‹ › day arrows and language dots removed (they showed other days' names, "Coming name"). One name + meaning in the app language (S.lang), whole strip taps open the full sheet (tdnsh). TDNOFF forced 0.
- Practice / revision back to the 572 look (owner picked 572): removed from <style id="b573"> the teal ribbon, current-line rule, sheet/verse padding and bright Read aloud pill; rowFit() no longer called (verse and Read aloud not forced the same size). Kept: b573 single gold verse border, b575 (no Lotus double frame), Revise/Browse size changes, Read on my own extras.
- Highlight while listening (owner agreed with Claude's suggestion), <style id="b576">: Read aloud = only the word being said (.wd.now); no line box and no tint on words already heard (.wd.heard); verse script = faint tint (rgba(255,214,120,.2)) on the current line only.
- Full screen in practice (S.rpfs, ⛶ in the practice header of every style, ⤡ to go back; html[data-rpfs], <style id="b576fs">): hides the guru picture, ribbon, Tips/Meaning chips, hints, step strip and Last verse; phase banner becomes one slim line with the timer bar; Read aloud 1.22× bigger (raFit). Not applied to the done/saved/record sheets or the verse player.
- Looks to choose inside each screen (owner only): 🎨 round button bottom-right on Revise, Satsang, Learn, You, My journey and Swadhyayam (lkFab, LKO) opens a sheet. Satsang A–E (S.uiSat; D Peacock and E Simple list are skins on the C Weekly layout, html[data-sat]); My journey background Plain / A flute+feather / B Krishna sky (S.lkJ, html[data-lkj], .calc.jr2 and new .jrvg); Swadhyayam Now / Peacock / Simple list (S.lkS, html[data-lks], skins on .swn-*); Krishna look Soft / Rich / Off (S.lkK, html[data-lkk]; Off clears data-kt; Rich = kri.webp night-sky band on #app>.fth). Satsang chips row also has D and E. <style id="b576lk">.
- Today's name placement mock-ups (not built): preview-assets/todays-name-options-dec10.png — 1 ribbon on the picture, 2 in the right circle, 3 one line under the title (Claude's pick).
- Tests: node --check; smoke.py 13 screens no errors; Read on my own dash text checked for te/en/sa with S.rde=1; full screen listen + your turn at 393×852.

## Build 577 (10 Dec 2026, evening) — Guru Dev. Owner's follow-ups to 576 (screenshot of verse 91 tip screen)
- "Listen for" tip ⏸/▶ stayed wrong on iPhone (voice played, no onstart/onend). tipSay now also polls speechSynthesis.speaking every 250 ms (window.TIPW): speaking → tipst 1 (⏸); stopped for 0.75 s → tipst 2 + countdown. tipStop clears it.
- Double gold frame in the Parayanam practice style (S.gsty 'par'): .g3-card had its own gold border + inset line + corner art around the verse box. <style id="b577">: .rpsheet .g3-card has no border/shadow/background/padding in every style; one gold border (the verse box) remains.
- Empty band between the verse box and the buttons: the verse box (or .g3-card/.hidw) now flex-grows to the buttons; content centred. spFit() sets the spacer (.g2-sp / .tipsp) to the real fixed dock height + 10 px (it was a guessed 96–262 px per style).
- Full screen (⛶) also for the Parayanam style: hides .g3-day and .g3-path, slim .g3-st without picture; dock stays at the bottom. Checked at 430×932 and 375×667.
- Today's name: 3 new styles in You › Language & display › Today's name (S.tdnSty): r = ribbon on the picture (.tdnR inside .dh-c), o = in the right circle (tdnHero('o') replaces .scb.r; left circle says "learned · N%"), l = one line under the title (.tdnL). tdName() returns '' for these.
- Satsang D/E: hero smaller (countdown as small pills, buttons 8 px padding, title 1.25rem).
- Looks redone (owner: Rich too dark, Peacock/Simple and journey A/B not good, no 🎨 icon): chooser is now a slim dashed line at the end of each screen ("Only you see this · ✨ Looks for this screen ›", .lkbar). Krishna look: Soft / Dawn sky (light blue→cream band behind the page title, dark title) / Off. My journey: Plain / A Sky (light blue→cream card, small feather in the corner) / B Lotus (light pink→cream, small lotus). Swadhyayam: Now / A Calm blue / B Warm saffron (soft card colours). Old values p/l fall back to Now.
- Today › Swadhyayam row: "Swadhyayam" big (.swbig), the current class name under it (up to 2 lines, .swcls), then "N of 60 min today".
- Verse 108 new take swapped in (tools/aud108.py): audio/v2/v108.m4a + cls/v108.m4a; cuts4 11.62, pada4 {w:[3,2],t:[9.27,14.64]}, segends4 {c:11.5,p:[9.3,14.66]}, trim2 [0.5,18.08]; all108 and full3 rebuilt for 108 (full3 pieces after it shifted +2.17 s). Paths now n<=108 use audio/v2. The take starts with "Shree sarva praharanayudha om namah iti" (0.68–4.91 s); there is no text for it yet, so line-1 highlight starts at 5.7 s (HOFF in the 3 highlight builders).
- Tests: node --check; smoke.py 13 screens no errors; tip screen in 4 styles; full screen 2 sizes; verse 108 practice loads audio/v2/v108.m4a, first word at 5.70 s.

## Build 578 (10 Dec 2026, evening) — Guru Dev. Verse 108 opening phrase shown
- Owner: add "Shree sarva praharanayudha om namah iti" to verse 108. v0Pre(n) draws a small dashed box above the verse script (script by S.main: श्री सर्वप्रहरणायुध ॐ नम इति / శ్రీ సర్వప్రహరణాయుధ ఓం నమ ఇతి / English; read-aloud line by S.lang) in practice/revision (sheetVerse) and the verse player; fcLinesK gives v108:108 an `sp`, so Read on my own and the full chant show it as the small line above. Below the Tips/Meaning chips (.vacw~.v0pre). Not highlighted word by word.

## Build 579 (11 Dec 2026) — Guru Dev. Owner's 27-point list (tools/patches/p579.py + p579.js + p579.css)
- Empty dark line above the tab bar = #npbar shown with no content: npSync cleared innerHTML on hide but kept dataset.k, so the same key skipped redrawing. Hide now clears dataset.k.
- #npbar / #fcbar can be dragged up/down (pointer events, touch-action:none; S.npOff px above the default spot; a drag never counts as a tap). Grip line at the top.
- Parayanam leak of the next verse: 40 ms poller calls fcOneTick near a verse end (iOS timeupdate is 250–500 ms). Stop-after-each-verse (S.fcauto '0'), part end (S.fcsc 'p') and range repeat now decide at the current verse end (lookahead in fcOneTick).
- Verse 108 opening phrase once: practice segB starts at HOFF-0.45 s after round 1; Parayanam 2x repeat starts at FCRSK['v108:108']=4.9 s (line 1 at 5.2 s in full3).
- Practice highlight (hlBuild) anchored on trim2 speech start/end and pada4 half-line pauses (putP).
- Parayanam One verse: Dhyanam/Phala-sruti 4-line verses page one LINE at a time (data-hf = line index, FCHF = current line); CSS hides other lines for data-h 0–3; fcFitD then makes it big.
- Today's name: tdnLg() (S.lang te → Telugu, hi → Hindi, else S.main te → Telugu, else English). Calm card shows one row (class .one, no moving strip).
- Sankalpa: selected wide chip dark text in every style; Rādhā-Krishna (and others) dark band ::after now covers the whole picture (no hard edge); round icons 38 px.
- Practice: g3-par rpverse padding-top 4 px. Full screen: fsSub(t) adds "🪷 Vishnu Sahasranāmam · N of 108" under the title; dock padding-bottom 16 px + safe area.
- Language & display: .stn-bk small pill; page-look switch hidden inside sub pages (:has); .spk / .pv-pill smaller.
- One-line purpose under Satsang / Revise / Learn / You titles (TSUB en/te/hi, tabSub() after render).
- Microsoft: msLogin(mode) adds login_hint (last account) and skips the account picker; msExpMsg tries a silent sign-in (prompt=none) once per 20 min (localStorage sg_silt/sg_sil); failed silent sign-in shows a plain message. Root cause stays: SPA refresh tokens last 24 h. Real fix = token exchange on the Azure backend (web platform, 90-day refresh) or app-only access to the guru's folder.
- Theme "Black & pink" (kali) in THEMES (accents only).
- Owner only: You › "My vision for the app" (HMS 'vis', visPage(): the Nitya Sadhana circle, 9 areas with now/started/later).
- Audio (Guru Dev only): audio/full3.m4a levelled per piece (was −23.2…−14.9 dB, now −17.0…−16.7; tools/level-full3.py, timings unchanged, checked 0 ms lag); audio/v2/all108.m4a levelled the same way; audio/v2/v001–v108 levelled to the median (tools/level-v2.py).
- Pace check (syllables/s from trim2): median 2.50; faster than +8%: 7, 9, 10, 16, 29, 33, 55, 57, 72, 74, 94, 96, 101, 105; slower than −8%: 1, 2, 4, 5, 6, 24, 64, 66, 70. Not changed (needs owner's choice: re-record or gentle time-stretch).
- Mock-ups (not built): preview-assets/dec11-A_todays_name_parayanam.png (top pull-down name tab, right-side Parayanam tab, My names by day), dec11-C_readaloud_colours.png, dec11-D_swadhyayam_cards.png, dec11-E_black_pink.png.
- Tests: node --check; smoke.py 13 screens no errors; Sankalpa 19 styles; Dhyanam line paging; full screen 393×852.

## Build 580 (11 Dec 2026, afternoon) — Guru Dev. Owner's follow-ups to 579 (screenshots IMG_6572/6573) — tools/patches/p580.py + p580.js + p580.css
- Mini players: only one at a time. MPL = the player used last (sw/fc). When the whole chant is used while the Swadhyayam bar is paused, the Swadhyayam bar closes (NPX=1, like ✕); the whole-chant bar hides while the Swadhyayam bar shows and was used last. Frosted cream look (backdrop blur), teal ▶, gold progress. Swipe right on a bar → tucked to a 58 px tab on the right edge (S.mpTk); tap the tab to open. Setting in Language & display › Mini player.
- Swadhyayam icon (S.swi: lamp default, leaf, stand, om, mala) on the bar and the new Today card. SVGs in SWIC80 (SWIC already existed, don't reuse the name).
- Practice gap above Verse/Tips/Meaning: cause was .rpverse justify-content:center (b577 grows the box, then centred the content). Now flex-start in every style; spare room is at the bottom of the box.
- Read aloud size: raFit × raK() (S.rasz s .76 / m .86 default / l 1). At 393 px: 25.9 → 22.3 px. Full screen ×1.12 (was 1.22) → 25 px.
- Read-aloud colour S.rac a–f (html[data-rac]); default b (teal words + teal badge). a = as before (saffron badge).
- Full screen: ribbon "Vishnu Sahasranāmam · Verse N of 108" shown (scaled .9), small guru picture in the banner, "New verse 1 of 2" kept; fsst line hidden. Parayanam practice style has no ribbon in either mode (same as before).
- Today's name: style 't' Top tab (one-time S.b580 sets it). Sheet opens from the top, shows IAST (iastOf) and "📜 All my names (N)". My names page (#mnpg overlay): By day from S.tdnH (recorded from 11 Dec on, no back-filling) / By verse (all names of learned verses). Language tag (EN/తె/हि) removed from the calm card.
- Parayanam tab on the right edge (#partab) when the next parayanam is 0–2 days away and not live; satBanner returns '' then. Panel: title, time, where, minutes, countdown on the day, Booked, Details ›, Hide for today. Setting S.partab '0' = strip at top as before. Live parayanam still shows the big banner.
- Swadhyayam on Today: S.swc n (row in the card) / a teal lamp card / b cream class card (default) / c slim pill; card inserted after .tcard by swcSync (the swa row is removed from the card when not 'n').
- You › settings search (#ssbox): index from stnItems titles + <h2> headings in stnSub('1'/'2') + You pages (reminders, back up, start point, recordings, journey); synonyms (color/font/voice/...). Tap → opens Language & display (HMS='set', panel='set', SETSUB), scrolls to the heading and flashes it.
- Checks run: full3.json all 187 piece boundaries have 0.35 s of silence and no sound in the first 0.1 s after each end (so the b579 40 ms stop is enough). trim2/cuts4/pada4 present and in order for all 108 verses.
- Pace (syllables/s vs median 2.50): fast 74 +17%, 16 +15%, 55 +13%, 10 +12%, 101 +12%, 9 +11%, 7 +10%, 57 +10%; slow 4 −12%, 5 −12%, 64 −10%, 66 −10% (108 counts the opening phrase, ignore).
- Mock-ups (not built): preview-dec11b.html / preview-assets/dec11b-sankalpa-icons.png — Sankalpa A (one screen, my pick) / B; Swadhyayam icons.
- Tests: node --check; smoke.py 13 screens no errors; practice in old/new/mix/par/lotus/side/slim/gem, normal + full screen 393×852; Today tabs, My names, search, mini players.

## Build 581 (11 Dec 2026, evening) — Guru Dev. Owner's follow-ups to 580 — tools/patches/p581.py + p581.js + p581.css
- Satsang: no "online" wording. TSUB sat (en/te/hi) reworded; sOnl() returns ''; list rows show "📹 <where without 'Online ·'>" (satWh); detail icon 📹; Parayanam tab panel strips it too. satsang.json not changed (Prod reads it).
- Mini player: » handle at the right end (.mp-tk, data-b81 mptk) tucks the bar like a swipe. Tucked tab shows ‹ + the small icon (min-height 50 px).
- Today's name: round gold arrow on the top tab (.tdnT-ar). Sheet rebuilt (tdnSh81, .tdn81, max 72vh): name, read-aloud + IAST on one line, EN/తె/हि switch (TDNL, session only), name meaning, verse meaning card (M[n].v, 3 lines, "Read the whole meaning" TDNMORE + special benefit), ▶ Listen (JVV + jumpPlay), 📖 Each name › (mvopen), 📜 My names; Names from + Hide folded under ⚙ Options.
- Parayanam tab: S.ptpos r (default) / l / b; S.partab '0' = strip at top. Round gold arrow (.pt-ar, direction set in ptSync). Bottom = tab above the tab bar, panel opens upward. Bug fixed: Hide for today on the day itself fell back to the big satban strip (satBanner ignored S.satx when dd<=0); now hidden unless live. Language & display › Today's name area: "🪔 Show it again today" when hidden.
- Saṅkalpa: one-screen layout A (fcSankalpa wrapper, .skg) with looks S.sklk pal (default) / tul / vai / ter / pea / mar / cls (= old classic, follows Parayanam style). Lamp-mode starts (fcLampOn) unchanged. Seg: Carry on (if resume) · From the start · Choose a part (SKW). Live quote line "I chant this Sahasranāmam for …" (#skgq). Art from art/sty/bg + art/sty/sym. Setting row "🪔 Saṅkalpa look".
- Swadhyayam icon: owner's six Gemini pictures cropped to img/swi/g-{lamp,leaf,stand,feather,om,mala}.webp (256 px). S.swi glamp default (one-time S.b581 moves unset/'lamp'); old drawn lamp = 'lamp0'.
- Preview only: preview-dec11c.html / preview-assets/dec11c-part-bar.png — full chant 1–7 parts bar A now 86 px / B smaller 50 px (pick) / C slim line 46 px.
- Tests: node --check; smoke.py 13 screens no errors; screenshots 393×852 of Today, name sheet, tab r/l/b open+closed+hidden, Satsang, 6 Saṅkalpa looks, mini player open/tucked.

## Build 582 (11 Dec 2026, evening) — Guru Dev. tools/patches/p582.py + p582.js + p582.css
- Home progress circles (conch / chakra beside the picture): S.hcs n Large (before) / s Smaller (default, 62 px ring) / x Extra small (46 px), html[data-hcs]. Selectors need #app to beat the older #app .scb small rule.
- Full chant 1–7 parts bar: S.fcj a Large (before) / b Smaller (default, 21 px numbers, no sub-lines) / c Slim line (18 px numbers on a line, uppercase group names), html[data-fcj].
- Both rows in You › Language & display. Tests: node --check; smoke 13 clean; screenshots of the three sizes each.

## Build 583 (12 Dec 2026) — Guru Dev. Dec 12 ideas behind one switch — tools/patches/p583.py + p583.js + p583.css
- Safety: whole repo saved first as branch benchmark-3-build582 (commit 65725f0). Switch S.nf83 ('0' = off) in You › Language & display › ✨ New features (Dec 12). Off = build 582 behaviour exactly (old Verses a day sheet, no card, no arc, no lamp). Progress data is only read; writes are S.pace (as before), S.b83cel, S.nf83.
- Picker: any [data-act=popen] (Today glance sheet SDO, tiles) opens #b83pk (outside #app): 1/2/3/5, tap or swipe, finish estimate, Done sets S.pace.
- Today's circle: week strip (.wk6, layout D) header "Today: d of n steps · x of 7 days"; today's ring gets an orange arc (.b83arc) = done/total of tckRows (same count as the card's "d of n"). Full gold when S.doneDay is today (unchanged).
- Streak lamp #b83st: once a day (S.b83cel) when S.doneDay is today and you're on Today (not during practice/player). "N days in a row", week ticks from S.days, milestone lines 7/21/48/108, closes after 3.5 s or tap. No "streak lost" message anywhere.
- Day card #b83day: wraps home(), inserted after .tcard; b83Place() keeps it there after other cards move. Weekday Vishnu forms B83WD (DRAFT for Swamy: Sun Raṅganātha, Mon Rāma, Tue Lakṣmī Nṛsiṁha, Wed Kṛṣṇa, Thu Hayagrīva, Fri Mahālakṣmī/Tāyār, Sat Veṅkaṭeśa). Special days B83SK (Ekādaśī, Dvādaśī, Śravaṇam, Vaikuṇṭha Ekādaśī, Rāma Navamī, Śrī Jayantī, Nṛsiṁha Jayantī); dates list B83SP is EMPTY until Swamy gives his calendar. Owner preview chips (session only, B83PV). Button = 📿 Chant Sahasranāmam (lpopen fc).
- Tradition labels (hidden): TRAD {sv, adv, mad}, MTRAD='sv', tradOf(x) default 'sv'. App is Śrī Vaiṣṇava (Rāmānuja) first; room for Śaṅkara etc. later.
- Tests: node --check; smoke 13 screens clean; screenshots 393×852 on/off, picker, arc at 1 of 2, lamp, Ekādaśī preview, settings row.

## Build 584 (12 Dec 2026) — Guru Dev. Owner's "Few things" note — tools/patches/p584.py + p584.js + p584.css
- Same switch as 583 (S.nf83, You › Language & display › ✨ New features). Off = build 582.
- Today's name: sheet button now "Hide for today" (S.tdnOff=2, S.tdnOffD=today; cleared on the first render of a new day) + small "Turn off always" link (S.tdnOff=1). Both show an Undo message (#b84t, 6 s). Settings Show/Hide unchanged.
- Today's practice: order = Revise/New verse rows → Start → week strip (html.b84 #app .tcard order rules). Week strip header "This week · N of 7 days" (no step count; b83Ring redefined). Corner count "0 of 2 done". Orange arc on today's ring kept.
- Full chant progress: home circles (ribbon style 'sc' only) show learned across Opening prayers (open, dial, nyasa, dhy = 38) + 1000 names (108) = 146; % of that. My progress sheet card: "Full chant learned N of 146" with 3 rows (Opening, 1000 names, Closing prayers = coming soon, 42 pieces, not counted) → "See all parts ›" opens the parts library (LP slk).
- Tests: node --check; smoke.py 13 screens no errors; switch off gives old text; hide-for-today returns next day; undo works; 393×852 screenshots.

## Build 585 (12 Dec 2026, evening) — Guru Dev. Owner's 7-point list — tools/patches/p585.py + p585.js + p585.css, tools/make-pieces.py
- Home: owner-only "Look A/B" switches (Slim rows / Tiles under Today's practice, Circles / Lamps on My journey) removed from screens (uiAB returns ''). Both now in You › Language & display › "🎛️ Looks (owner only)".
- Day card: "More about Him ›" opens #b85sh sheet: picture, who He is, Did you know, His name in the Sahasranāmam + ▶ Verse N (JVV/jumpPlay), Prayer for today (Om … namaḥ + "Swamy's prayer will go here"), Chant button. Texts B85WD (by weekday), B85SK (special days). All DRAFT for Swamy.
- Learn: DAŚĀVATĀRA (B85DV, 10 cards, Śrī Vaiṣṇava list with Balarāma) and DEVOTEES & TEACHERS (B85AC: Nammāḻvār, Āṇḍāḷ, Rāmānuja, Parāśara Bhaṭṭar, Vedānta Deśika, Annamācārya) before GO DEEPER; tap = sheet with ‹ › to move. No book/source names. Today: "💡 Did you know?" line under the day card (B85DK, 12 lines, one per day of year).
- Hide: each section has Hide (+ Undo in the b84 message); You › Language & display › "🪔 Cards: Daśāvatāra & more" On/Off switches: S.b85dv, S.b85ac, S.b85dk, S.b85dd ('0' = hidden). All behind S.nf83 too.
- Bug fix: tapping EN/తె/हि in Today's name emptied the sheet. Cause: b581 declared `var TDNL` again; TDNL already held the list of all names (tdNameList). Setting it to a number broke tdnPick (L.filter is not a function). b581's variable renamed TDNLG (also in p581.js).
- My progress side window: .sdrw .dt had width:100% plus 8 px margins → 16 px cut on the right. Now width:auto, window 236 px, full-chant card without the left icon; rows wrap neatly.
- Read aloud: S.ral 'r' (default) = one half-line (pada) per row, nowrap, one size for the whole verse (fit to the longest half-line, floor 74% of the normal size ≈ 16.5 px); a half-line that still doesn't fit wraps balanced (16 verses, mostly 3-word half-lines). 'f' = old flow. Setting "📏 Read aloud lines". Measured all 108: median 17.4 px (was 22.3 px with 5–7 rows).
- Small pieces (steps 5–8): tools/make-pieces.py cuts each v2 verse into audio/v2/pc/vNNN{a,b,c,d}.m4a at the quietest 10 ms near the half-line pause (15 ms fade-in, 30 ms fade-out) + pieces.json. rpListen plays the piece file (RP.pcf) and moves on at its natural end, so the phone's late stop can no longer let the next word in. segBL() = [0,null] while RP.pcf; used by rpListen, hlBuild, g4L, rpTurn. clsPlay (class voice) keeps segB. Scan showed 30+ half-line cuts had no silence at all before the next sound (v84: next syllable 0.05 s after the cut).
- Tests: node --check; smoke 13 clean; 393×852 screenshots: Home, day sheet, Learn cards, card sheet, Hide/Undo, Today's name EN/తె/हि stays open, side window, verse 84 + verse 1 read aloud, settings; piece playback v84 a→turn, b, d, whole-file seg 0 unchanged.

## Build 586 (14 Dec 2026) — Guru Dev. Owner's Dec 14 list — tools/patches/p586.py + p586.js
- Parayanam One verse (not full screen): any 2-line verse that would shrink below 90% of the usual size now shows half a verse at a time (line 2 comes in while it is chanted), like Dhyanam and Phala-sruti. The question 7–22, Nyāsa 1, opening prayers and most of the 1000 names now show at the full size (dash ≈23 px, was 15–21 px). Setting "long verses: whole" (S.fclong) still shows the whole verse. FCLG is cleared when full screen is switched, so full screen shows whole verses again.
- One size rule everywhere, normal and full screen (owner): Read aloud is big but not too big, the verse readable but smaller. b86T() = 20–23 px by screen width (21.8 on a 393 px iPhone). Parayanam: CAP=b86T(), verse R = 0.9 (Devanagari/Telugu) / 0.85 (English letters). Practice/revision/verse player (b86Vs after raFit/pdFit): read-aloud half-lines at b86T(), 6% smaller if needed, then wrap at spaces; names never break (.wd nowrap); a single name wider than the row is shrunk on its own; verse script 1.0× (Devanagari/Telugu, that font draws small) / 0.85× (English), min 17 px. vFit zoom (0.83–0.93 in normal view) still applies on top. Read on my own: .scr-d 1.08em, .scr-t sa/te .97em, enb .85em.
- Revise: Today's revision (.rvxc) and Recent (.drec) show 3 verses + "+N more" (.b86more, B86EXP session flag, MutationObserver on #app). Today card already had +N.
- fcFitD wrapper: if the Tip/Meaning/अ chips would be cut at the card bottom (verse 107 with "Chant 2 times"), go half-at-a-time or shrink until they fit.
- App script choice (actions main, rdsel, lang) also sets the Parayanam script FCSC/S.fcscr (te→te, en→en, sa→sa, or hi when the app language is Hindi). The Parayanam अ button still changes only the Parayanam.
- Coming back after 10+ minutes away opens Today (HT today, OWNP/LP/HMS cleared) unless something is playing or a practice/verse screen is open. Message strip (#tmsg, e.g. "My slokas · due · Open ›") ignores taps for 0.8 s after it appears, so a tap meant for the Today card can't open My slokas.
- Tests: node --check; smoke 13 clean; all 185 Parayanam pieces measured normal + full screen (none cut, 85 half-at-a-time in normal view); screenshots 393×852.
- Review doc (not built): long read-aloud words that could be split, https://claude.ai/artifact/XNwLvtVz3rc4EJBf5sNSvU (109 words, 87 split / 22 keep). Owner said don't change yet.

## Build 587 (14 Dec 2026, afternoon) — Guru Dev. Owner's Dec 14 afternoon list — tools/patches/p587.py + p587.js
- Bug: the अ Language sheet in practice / revision / verse player (pl1LangSh) had "Read aloud in: English / Off" hard-coded (prshow only), so with a Telugu verse it said English but showed Telugu. Now b87RaSeg(cur): verse's own letters / English / Off (Telugu or Hindi verse), English / Off otherwise; action l1ra sets S.rde (same flag as the Parayanam sheet and Settings) and S.prshow/S.fcshow. Pill (pl1Pill) shows the real choice via dashL(). Checked: Parayanam sheet (fcRaO) and Settings (rde) were already right.
- Verse size (b87Vs after b86Vs): verse script starts at 88% of Read aloud (English letters 80%) and shrinks until each verse line is one row, floor 16 px; if a line still needs 2 rows it wraps balanced (text-wrap:balance). Rows counted by offsetHeight/lineHeight (scrollWidth is unreliable under the vFit zoom). Parayanam verse ratio 0.84 (was 0.9), English 0.8 (was 0.85). Read on my own .scr-t sa/te .9em.
- Streak lamp: 6 s (was 3.5 s), draining bar .b87bar, taps ignored in the first 1.5 s. Texts (incl. Mo–Su) translated for te/hi via UIT.
- Kaiṅkaryam (Well done) screen: rows in .svday show 3 chips + "+N more" (.b87more, B87EXP until Done for today). Words follow S.lang via UIT/UIP entries; the small "జై శ్రీమన్నారాయణ · जय श्रीमन्नारायण" line hides when the app is te/hi (html[data-b87ul]).
- Mini player tucked tab (#npbar/#fcbar .tk): drag anywhere (window-capture pointer handlers so the older up/down drag and swipe don't fire), S.mpXY fractions, class b87fr, clamped above the tab bar; tap still opens.
- Tests: node --check; smoke 13 clean; language sheet en/same/off on verse 90 (Telugu); verse sizes 393×852 normal + full screen; lamp 6 s + early tap ignored; kaiṅkaryam en/te + "+5 more"; tucked tab drag.

## Build 588 (14 Dec 2026, evening) — Guru Dev. Fix: practice screen shifted left (owner's verse 105 screenshots, full screen, Telugu read aloud)
- Cause: something on the practice screen was wider than the phone (the long read-aloud name యజ్-ఞ-గుహ్-య-మన్-న-మన్-నా-ద with the iPhone Telugu font, and the Listen-for tip pill), so iOS let the whole page slide sideways: Close and the card's left border went off the left edge.
- Fix (in p587.py/p587.js, applied as build 588): html, body and .rpsheet overflow-x:clip (the page can't slide sideways any more); b87Vs also shrinks any single read-aloud name wider than the read-aloud box, measured on screen (getBoundingClientRect, so the vFit zoom and full screen ×1.12 are included).
- Rebuilt from 586 + p587, APPV 588. Tests: node --check; smoke 13 clean; verse 105 normal + full screen scrollWidth = 393.

## Build 589 (14 Dec 2026, evening) — Guru Dev. God card option B (owner picked from preview-assets/dec14-god-card-options.png) — tools/patches/p589.py + p589.js
- #b83day (big teal day card) and #b85dk (Did you know line) are hidden (class b89h); #b89st slim strip (~66 px) sits next to #b83day under Today's practice: round picture (the card's .b83im), "Monday · Śrī Rāma" (card's small label, special days too), "His name <B85WD.nm> · verse <B85WD.v>" (weekday found by matching B83WD[].f in the label; special day → "A special day · tap to know more"), ›. Tap clicks the card's .b85more → same "More about Him" sheet (Did you know, ▶ verse, prayer, Chant).
- Built from the card's DOM after each render + MutationObserver, so B83PV preview chips, Hide and On/Off settings keep working (no card = no strip). S.b89day='big' brings the old big card back (no settings row).
- Tests: node --check; smoke 13 clean; strip text/height 66 px; tap opens sheet; tab switch keeps one strip.

## Build 590 (14 Dec 2026, late) — Guru Dev. Owner's late list — tools/patches/p590.py + p590.js + p590.css + p590tr.js
- Portrait: #b90rot "Please turn your phone upright" screen on phones in landscape (media orientation:landscape, max-height 500px, pointer:coarse); hidden while a class video is big (#swfl.full) or a video is fullscreen. manifest-dev.webmanifest orientation:portrait (Android only; iPhone ignores it). Test/Live manifests not changed.
- Text size: one "🔠 Verse text size" row in Language & display (replaces the old Read-aloud size S/M/L row, which no longer did anything after b586): Verse and Read aloud, A− / A+, 80–150% (S.b90v, S.b90r), live samples, Reset. b86T() × S.b90r (practice, revision, verse player, Parayanam card CAP); b87Vs rewritten with the verse factor (floor 16 px × factor); fcFitD wrapper scales the Parayanam card verse and shrinks back only if it overflows; b90Book() scales the Parayanam book/all-verses list (.fc2t, .fc2d); Read on my own via --b90v/--b90r CSS vars.
- Language: p590tr.js adds ~230 Telugu/Hindi entries + number patterns (Today, Revise, Satsang, Learn incl. Daśāvatāra/devotees, You, Language & display, Reminders, Back up, My journey, practice, Parayanam part names incl. "The question / Yudhiṣṭhira asks, Bhīṣma answers", Verse meanings, Stories, Read on my own, Quiet time). Left in English: dates/times, people's names typed by the owner, "Hey Siri" phrase. Drafts for review.
- Swadhyayam: Today row, home card (swHome, dhSw) and ▶ (swhplay) showed this week's class (S.swwk) even after another class/video was played. b90SwPick(): the LEC item with the newest .last wins (▶ only picks audio, not YouTube).
- Speaker lines (uvāca) .fnv-sp/.fc2sp: maroon ribbon (#8a2433→#6e1a27), gold border, cream-gold text, 🪷 on both sides.
- Today's name top tab (.tdnT): teal gradient with gold frame (Gemini teal strip look), lotus in a gold medallion, ❖ corners.
- Day strip (b89): no weekday name. "Śrī Rāma" + "Today's darśan · His name … · verse N" (translated). More about Him sheet: "Prayer for today" → "Nāma smaraṇam".
- Reminders checked: GitHub "Phone reminders" runs say "phones 1 sent 0" (sender works) but the 15-min schedule actually ran only ~1–2 times a day (Dec 9–14), so daily reminders will mostly be missed. Needs a reliable timer (proposed: Azure Logic App every 15 min → workflow_dispatch, or cron-job.org).
- Tests: node --check; smoke 13 clean; Telugu harvest of main screens 250 → 21 English strings (dates/times/names); sizes 1.0 → 1.3: practice read aloud 20.5 → 26.7 px, verse 19.2 → 25 px; Parayanam list 18.9 → 24.5 px; landscape overlay shows on a touch phone, hidden in portrait.

## Build 591 (14 Dec 2026, night) — Guru Dev. Owner's night list — tools/patches/p591.py + p591.js
- Day strip calendar: B91CAL rows [India date, Melbourne date, kind] (Vaikuṇṭha Ekādaśī 20 Dec 2026; Ekādaśī Jan–Jun 2027; Bhogi/Godā kalyāṇam 14 Jan 2027; Rāma Navamī 15 Apr 2027) + Dhanurmāsam/Mārgaḻi from 16 Dec 2026 (B91DHM, 30 days, kind 'dhm', n = day = Tiruppāvai pāśuram). Dvādaśī added automatically the day after each Ekādaśī. b91Fill() rebuilds B83SP; later rows win, so Ekādaśī beats Mārgaḻi day. S.b91cal 'mel'/'ind' (default from the phone's time zone: Australia/* → Melbourne). Setting row "📅 Special days calendar" in Language & display. All dates DRAFT for Swamy (public panchangs, Vaishnava day where they differ). Śravaṇam, Nṛsiṁha Jayantī, Śrī Jayantī not filled yet.
- Strip: Mārgaḻi shows "🪔 Mārgaḻi · day N" + "Tiruppāvai · pāśuram N"; Bhogi "Āṇḍāḷ’s wedding". Telugu/Hindi: form name in Telugu/Devanagari (B83WD te/dv) and His name via B91NM. (Fixed: wrapper must call _b91i, not _b89i.)
- Read aloud: no underline under names (.wd text-decoration none, padding 5px); html[data-b91ul] brings it back (no setting).
- Words: trS wrapper. Telugu ప్రాక్టీస్→సాధన, రివిజన్→మననం (మననానికి / మననంలో) unless S.b91w='0'. B91EN keeps Settings, Record, Play, Tips, On/Off… in English unless S.b91en='0' (setting row "🔤 Common words in English"). "Sloka Guru" never translated.
- Titles: html[data-b91l] = app language; Telugu .slk3-t b uses Noto Serif Telugu 19 px one line (was the Sanskrit font, so iPhone fell back to a mismatched Telugu font). Today's name tab margin-bottom −14 px.
- Not built (proposal): Daśāvatāra & devotees move from two Learn shelves into one GO DEEPER row → page with tabs, Stories look (preview-dec15-learn.html, preview-assets/dec15-dasavatara-plan.png).
- Tests: node --check; smoke 13 clean; strip te normal / Mārgaḻi day 3 / Ekādaśī; calendar switch ind↔mel; practice without underline.

## Build 592 (14 Dec 2026, late night) — Guru Dev. Owner's picture of the calm Today's name card + meaning page — tools/patches/p592.py + p592.js
- Today's name: one-time migration S.b592 → S.tdnSty 't' (top tab) becomes 'c' (calm cream card .tdn2, owner's picture). b92Tdn() after render: class b92sh (cream→gold gradient, soft white shine sweep every 7 s, off with reduced motion) and the existing hidden <i>EN</i> becomes a pill (data-b92="tl") that cycles EN/తె/हि (S.b92tl; tdnLg() returns it when set). Tab style still selectable in Today's name settings.
- Meaning page (meanVerse replaced): top row ‹ N−1 · Verse N · N+1 › · ✕; Verse box with "📜 Verse" label + "▶ Guru chants" (own Audio B92A, stops on leave/next/olhear); "🗣 Read aloud" label; read-aloud words wrapped in .b92w (nowrap) so a name is never split at its hyphens; "In one line" → "🪷 The heart of this verse"; "verse, then the line" hint removed; Full meaning / Each name with the same label pills; bottom ‹ › kept. Telugu/Hindi labels in UIT.
- Bug: "Hear the meaning" (rng 'one') played the guru's verse first; olVerse wrapper goes straight to olMean for rng 'one'. Listen-to-all (today/learned/all) still plays verse then line.
- Tests: node --check; smoke 13 clean; meaning 82 te/en; EN pill tap → తె without opening the sheet; Hear the meaning: no verse audio requested.

## Build 593 (15 Dec 2026, morning) — Guru Dev. Owner's morning list + mini player bug — tools/patches/p593.py + p593.js
- Today's name: one-time S.b593 sets S.tdnSty 't' (teal top tab) again; the calm cream card (with b592 shine + EN pill) stays in Today's name › Options › Calm card.
- Mini player bug (owner's iPhone screenshot: bar half off the right edge, drag made it big): b87Pos only cleared the tab's left/top when class b87fr was present, but npSync resets className to 'on' every 700 ms, so after opening the tab again the full bar kept left:323px. b87Pos replaced: clears left/top/right whenever not tucked (+ npSync/fcBarSync to restore bottom). MutationObserver on #npbar/#fcbar class (only changes classes when needed, no loop). New sideways swipe (window capture, horizontal only): bar follows the finger, slides off to that side, becomes the small tab on that edge (S.mpXY x 0/1). Leftover .drag class removed after any pointerup.
- Daśāvatāra & devotees: Learn shelves replaced (b85Lib) by one GO DEEPER row after Stories → LP 'b93dv': tabs 10 avatāras / Devotees & teachers (Stories-look rows, picture where one exists), tap → card page (big picture, text, "Why it matters" drafts B93DX/B93AX, His name ▶ verse via data-b85="verse", ‹ › nav, Full story row). Settings On/Off (S.b85dv/ac) still work.
- Why we chant: whyFull → simple page (S.b93why='0' = old): chips grown-ups / 🧒 children (S.b93kid), one-line lead, 🔊 Hear it (phone voice), 3 picture cards (dhyanam, shabari, gajendra), Read more › shows the old full page below. en/te/hi drafts.
- Verses for life's needs: A/B switch at top (S.b93nd, default 'a' = as before). B: "for His sake" framing + My prayer verse card (days S M T W T F S = S.b93pd, ▶ chant once, count S.b93pc, Remove) + "🙏 Make verse N my prayer verse" in each need. Today strip #b93ps under the darśan strip when B and a verse is chosen and today is a chosen day; ▶ plays the verse, count +1 at the end.
- Sign in to back up: You › Back up: new card on top. Microsoft sign-in (same app id) with scope Files.ReadWrite.AppFolder; file sloka-guru-progress.json in the app's own OneDrive folder. Token kept in sg_msbk (Swamy's-classes token sg_ms restored as it was). Back up now / Restore (uses the existing BKP confirm) / Back up by itself (once a day after practice when the app goes to the background) / Sign out. SPA refresh tokens last 24 h, so a fresh sign-in is asked about once a day. Startup line before msRedirect switches MSSC when sg_bk is set. NOT tested against real Microsoft yet.
- Today's name reminder: pshState st.tdn = today's + tomorrow's name (t/b text). Reminders card: "🪷 Today's name" switch (p.tdn, default off) + time (p.tn, default 12:00) + "🪷 Test Today's name" button (pshPost test kind 'tdn'). api push.js test op sends st.tdn[0] when kind=tdn; send.js rule 5 sends it in the 3-hour window from p.tn.
- Previews (not built): preview-dec15-meaning.html / preview-assets/dec15-meaning-ideas.png (heart of the verse as step 4, Chant with meaning in Parayanam, Understood + Sunday picture quiz, Satsang verse of the week). Screens of this build: preview-assets/dec15-build593.jpg.
- Tests: node --check; smoke 13 clean; push test.js ALL OK + decide() tdn case; mini player swipe → tab right edge, drag moves, tap opens full width at left 10 (was 323).

## Build 594 (15 Dec 2026, 6:50 am) — Guru Dev. Meaning step setting — tools/patches/p594.py + p594.js
- You › Language & display › "📖 Meaning step": Full meaning (default, as before) / Heart of the verse (new) = S.b94mean 'h'.
- 'h' replaces mCard (step 4 card after recording a new verse, inside mHL): OL one-line meaning, ▶ Hear it (phone voice, that line only), 📖 Full meaning (mopen), "🌸 One name to keep today" (first name of the verse), 🔁 Chant it once more (omw), ✓ Understood → S.b94u[n]=date and MSEEN. S.b94u is for the later "Understood" count + Sunday quiz (not shown anywhere yet).
- Tests: node --check; smoke 13 clean; card en, Understood click stores the date.

## Build 595 (15 Dec 2026, midday) — Guru Dev. Fixes from the user tests — tools/patches/p595.py + p595.js
- Tests: 7 test users (new adult, child with extra large text, Telugu grandparent, returning user after 3 missed days, Hindi on iPhone SE size, Swadhyayam listener, no mic / no sound) + 24 size/text/language variations (320/375/393/430 wide; text Small/Normal/Large/Extra large; verse size 80/100/150%; en/te/hi). Report: claude/user-test-2026-12-15.md in the project.
- gsw(): Practice style dropdown only when OWN (it squeezed the practice header for everyone). .gvt spans nowrap.
- qtSync wrapper: Quiet time tip waits until the verse tip (RP.phase 'tip') is over and is not shown on day one (no S.days, no S.learned). Telugu/Hindi text (B595QT).
- b595Wrap(): a verse line (.ln .pd.sl) still wider than its box after the size fitting gets pdw + b595w (wraps at a word, inline font-size removed). Runs after render (80/400 ms) and every 1 s.
- .dh-ess wraps (Home pills with big text). .lvch min-height 32px; Today's name EN/తె/हि pill min 30px.
- Hindi app + Sanskrit script: tapping the script chip deleted S.rd → read aloud in English letters. Now S.rd='hi' kept (and repaired once on load, S.b595rd).
- On your own header (own2): uses sessPos(), so it says "Revision 1 of 7" like the guided header (was "1 of 8" counting the new verse).
- tdnPick wrapper: Today's name chosen once a day (S.b595tn {d,k,x}); learning a verse no longer changes it mid-day.
- b89Info wrapper: weekday day strip drops "His name … · verse N" (Today's name already shows a name). Special days unchanged. S.b595nm='1' brings it back.
- npSync wrapper: ended class says Finished (te/hi too).
- Microphone error: no technical name; NotAllowedError says how to allow it in Settings › Safari › Microphone.
- Telugu/Hindi: ~35 more UIT/UIP texts (Today's name sheet, tip screen buttons, revision "How did it go?", auto-start screen, Welcome back, Finish by … at N a day). Today's name card/sheet are .notr, so trRun wrapper translates their labels separately (names untouched).
- Not changed (content, needs Swamy): per-verse pronunciation tips (v.tip) are English only.
- Tests: node --check; smoke 13 clean; 24 variations: no cut text, nothing off the right edge, no sideways scroll, no script errors.

## Build 596 (15 Dec 2026, afternoon) — Guru Dev. Owner's iPhone screenshots — tools/patches/p596.py + p596.js
- Read aloud (practice, revision, recording, verse player): was one name per row at big sizes (b86Vs only let it shrink 6%, then each half-line wrapped). Now b86Vs lo = b596Lo() = 16 px, so each half-line stays on one row (verse = 4 rows); the Verse text size % is the biggest it will be. Half-line still too long at 16 px → its line gets .ln.b596i (both halves inline, names fill rows, text-wrap:wrap instead of b85w balance) and the read aloud may go to 15 px if still more than 4 rows. b596Vc() keeps the verse script ≤ read aloud ×1.12 (Telugu/Devanagari, min 16) or ×0.92 (English letters). Read-aloud names 3 px side padding (was 5, also on .wd.now so the current-word pill doesn't reflow).
- Setting (You › Language & display › Verse text size): "Read aloud rows: 2 names a row ★ / Keep my size" (S.b596ra 'big' = old rule).
- Home pills (Listen · Chant · Know the meaning): b595 let them wrap → "Know the meaning" dropped to a 2nd row on the owner's phone. b596Ess(): one row, shrink up to 78% to fit; wrap only if still too wide (320 px wide + Large text).
- Today's name card "more stylish like the Gemini photo": that photo is not in the repo or project — asked owner to resend. Not changed.
- Tests: node --check; smoke 13 clean; 108 verses at 393×852 (revision, new style, read aloud 130%): 103 verses 4 rows, 5 verses 5 rows (17, 19, 36, 67, 105) at 15 px; min 15 px; verse never bigger than read aloud ×1.13. Record verse 84 / revision 82 at 375/393/430: 4 rows. Home pills one row at 375/393 for Normal/Large/Extra large.

## Build 597 (15 Dec 2026, evening) — Guru Dev + server. Reminders timer, backup on our own server — tools/patches/p597.py + p597.js
- Reminders: the sender now lives in the app's server. api/src/remind.js (decide, satsangs, runAll — moved out of tools/push/send.js, which now just calls it as a GitHub backup / dry run). New POST /api/push/run (api/src/functions/push.js): needs header x-run-key = app setting PUSH_RUN_KEY (timing-safe compare), reads satsang.json from the site, ?dry=1 prints only. azure/push-timer.sh (Cloud Shell, once): sets PUSH_RUN_KEY and creates Logic App la-sahasranama-reminders (Consumption, australiaeast, tagged) that POSTs every 15 min, then a dry run. After it runs green for a day: remove the schedule from .github/workflows/push-reminders.yml (keep workflow_dispatch).
- Backup: api/src/functions/progress.js GET/PUT/DELETE /api/progress, user = x-ms-client-principal (SWA built-in sign-in /.auth/login/aad, any Microsoft account, all plans). Table "progress" in the reminders storage account (PUSH_TABLE_CONN), one row per userId, JSON split in 30 000-char parts (max 900 KB), must be a Sloka Guru backup (app + S). staticwebapp.config.json: /api/progress allowedRoles authenticated (+ no-store); /.auth/login/github blocked (404).
- App (Guru Dev): on Azure (pshApi() not empty) the "Back up with your Microsoft account" card uses /.auth/me + /api/progress (b97Card/b97Save/b97Load; b93Save/b93Load/b93T wrapped so the daily auto backup works). Sign in = redirect to /.auth/login/aad and back (sg_bk97 remembers save/load), Sign out = /.auth/logout. Restore uses the existing BKP confirm. github.io keeps the OneDrive card. S.b597bk='od' = OneDrive on Azure too.
- sw-proto.js: api/ and .auth/ requests always go to the network (before, GET /api/... from Test/Live pages fell to "saved copy first").
- Tests: node --check all; push unit tests ALL OK; mocked handlers: run key 401 without/wrong key, runAll sends 'day' at 07:10 and marks sent; progress 401/404/400/PUT 100 KB in 4 parts/GET equal/DELETE. App against a mock server: signed-out card, signed-in card, Back up now, Restore → confirm screen, expired session → "sign in again"; smoke 13 clean.
- Not yet tested on real Azure: sign-in round trip on iPhone (Home Screen app opens the Microsoft page in the app), session length of the built-in sign-in.

## Build 598 (15 Dec 2026, night) — Guru Dev. Owner's list after 597 — tools/patches/p598.py + p598.js, tools/make-pieces2.py
- Meaning: g4MOk() = verse has a meaning (all 108 do, and all have a tip). New verses show 🪷 Meaning too (was only after recording, b457).
- Verse 105 looked small: b596Lo back to a 16 px floor (no 15 px step), verse script never below 18.5 px. 15 verses at 393 px now take 5 rows (8, 15, 17, 19, 24, 27, 30, 36, 47, 62, 63, 67, 90, 91, 105) instead of shrinking.
- Small pieces: audio/v2/pc2 (make-pieces2.py): same cut points as pc, + 0.12 s silence before / 0.25 s after every piece (iPhone can swallow the start or drop the end of a short file), and soft 90/60 ms fades at the 21 cuts in 20 verses where the voice has NO gap at the "|" (8, 14, 18, 19, 20, 23, 24, 29, 36, 40, 43, 46, 49, 60, 62, 66, 72, 79, 91, 92 — already the quietest point within ±0.3 s; only a new take with a breath there fixes those fully). pieces.json has _pad [0.12,0.25] and _soft; hlBuild put() skips the padding (b98Pad). Old pc/ stays for Test/Live.
- Bug: Revise › Browse all 108 verses stayed open while the verse played: jumpPlay/rvFree set RVM.br=false.
- Verse player (plsh, lines without .pd half-lines): b98Pl fits each line to ≤ 2 rows (down to 16 px, 16 px spare for the moving highlight, rows balanced), runs after b86Vs and on fonts loaded.
- Read on my own: speed pill drag up/down (S.b98y), swipe sideways or › to tuck to the edge (⇅ tab, tap to bring back); | gold, || maroon (b98Dandas); Settings › Verse text size: "📖 Read on my own A−/A+" (S.scrfs, same 5 steps) and "🔊 Hear the meaning: Heart only ★ / Heart + each name" (S.b98mn; names: romanised for en/te, Devanagari for hi).
- Tests: node --check; smoke 13 clean; 108-verse sweep (4–5 rows, min 16 px); verse player v12 at 130%: 2+2 rows; browse → play closes the list; pill tuck/untuck; dandas; meaning text with names.

## Build 599 (15 Dec 2026, night) — Guru Dev — tools/patches/p599.py + p599.js, azure/push-alerts.sh
- Owner's dry run: {"ok":true,"phones":1,"sent":0} (timer working, his phone registered).
- 5-row verses: b596Vc rewritten. Only when a verse needs more than 4 Read aloud rows: font down to 15 px in 0.25 px steps; still more → .prb.b99t (names 1 px side padding, -0.2 px letters) from the start size again; still more → back to normal size (no point shrinking). Verse script stays ≥ 18.5 px. Result at 393 px: 8, 15, 24, 27, 30, 47, 62, 63, 90, 91 now 4 rows at 15–15.5 px; 17, 19, 36, 67, 105 keep 16 px and 5 rows.
- azure/push-alerts.sh (Cloud Shell): action group ag-sahasranama-alerts (email, default pranavazurelab@gmail.com) + 2 metric alerts on la-sahasranama-reminders: RunsFailed > 0 in 1 h; RunsSucceeded < 3 in 1 h (eval every 15 min). Tagged. Covered by the RG allowedLocations exemption (global resources).
- Tests: node --check, smoke 13 clean, 108 sweep, bash -n.

## Build 603 (16 Dec 2026)
- You › Language & display › Look & more › "Home top design" (S.hds, hdsSet/hdsDeco, block b603 at the end of the script).
  '' = as now; pk/ck/lt = Gemini's pictures exactly (img/gem); pk2/ck2/lt2 = same pictures with a live progress ring painted over the picture's own ring (HDSRG) and new backgrounds (peacock / sandal rays / night sky);
  sun / mala / arch = Claude's own (sunrise rays + ring, 108-bead japa mala that fills, temple arch with toran and diyas). Numbers = full-chant learned, %, verses a day.
  Decoration is added after each render (html[data-hds], html[data-hdf] g|o). Preview: preview-assets/dec16-home-designs.png.

## Build 604 (16 Dec 2026) — Guru Dev. Home top designs from the owner's 16 Dec Gemini pictures — block b604 at the end of the script (same code as tools/gem/gem2.js)
- You › Language & display › Look & more › Home top design › new group "Gemini, 16 Dec (exactly as given)": S.hds = gxD … gxL.
  - D Peacock + gold circle, E Peacock + lotus mandala: Gemini's parts cut out (img/gem2/art-d/e, card-a 9-slice card, ribbon, barplaque-d, bar-e, plaque-e); live slim bar (%, learned / total, pace).
  - F Lotus pond, G Lakṣmī-Nārāyaṇa with Garuḍa: band-f / band-g pictures, card-f, plaque-f; F live slim bar, G live jewel bar (ring + track).
  - H Lake at dusk, I Petals + teal bar, J Sunrise + jewel bar, K Sunrise + lotus bar, L Scroll + ruby bar: "scene" designs = the whole Gemini top picture (img/gem2/hero-h…l, texts/chip/icons/numbers painted out by tools/gem/heroes.py), the app's own Today's name, chip, icons, % and numbers placed on top at the picture's positions (SCN table, % of width). Plaque for I–L is a separate image under the picture.
  - Known: in H–L the bar fill is the picture's own (about 78%); numbers are live. To be made live when one is picked.
  - Everything below the picture (Learning now, practice, week, day strip) unchanged. Switching back to "As now" restores the old top exactly (only properties set by b604 are removed: data-gxp).
- Preview: preview-assets/dec16-home-designs-gemini.png. Tests: node --check; smoke 13 clean; en 393 + te 375; cycle through designs back to As now.

## Build 605 (16 Dec 2026) — Guru Dev — tools/patches/p605.py + p605.js (block b605 at the end of the script)
- Gemini designs (data-gx D–L) and picture designs (data-hds): progress badge (.rb2, .scb, kr-*) hidden — the design shows progress.
- One name plate for all Gemini designs: img/gem2/barplaque-d.webp ("Sloka Guru" big) with a slim live line inside (.gx5: %, lotus marker, learned / total · pace). Old plaques/bars (gx-bp, gx-b9, gx-pl, gx-fb, gx-jb, gx-splq, gx-sp/sn) removed after b604 deco.
- Scene designs H–L: picture cropped (CROP top/bottom share) just above Gemini's drawn bar (its fill was fake ~78%), bottom fades to cream, plate overlaps the fade. D/E art 37vw/148px. Start today's practice bottom at 393×852: As now 695, D 762, E 757, F 745, G 739, H 766, I/J/K 754, L 766 (tabs start at 781). 430×932 all fit; SE 375×667 none fit (As now neither).
- Progress badge: RIBST + ['off','🚫 Off (no badge)'] (You › Language & display › Look & more › More looks); dhRib returns '' when off.
- Parayanam tab (#partab, right/left): 46 px wide, words straight (🪔, day, time), "Parayanam" word hidden; bottom position unchanged.
- Whole-chant bar (#fcbar) and class bar (#npbar): short pills on the right (Part N · vN, ⏸, ✕; class title ellipsis), 34/36 px buttons.
- Section names (S.secLbl='1'; toggle at the top of Look & more, or the 🏷 Hide names button): #seclbl overlay with codes (T Today, R Revise, S Satsang, L Learn, Y You auto-numbered, B bars, P practice screen). Map in claude/app-map.md (project).
- Tests: node --check; smoke 13 clean; 10 designs at 393/375/430; badge Off; tab open; pills.

## Build 606 (16 Dec 2026, afternoon) — Guru Dev — tools/patches/p606.py + p606.js (block b606 replaces b605)
- Owner: on-screen section labels were disturbing → removed. Instead You › Language & display › Look & more › 🏷 Find a section: list of fixed codes (T1–T13 Today, B1–B4 bars, R1–R4 Revise, S1–S4 Satsang, L1–L4 Learn); Show = goes to the tab, scrolls, gold glow + code for ~3 s.
- Parayanam tab on the side: S.ptsz '' Big (as before, default) / 's' Small (46 px, straight words). Opened window smaller (236 px) in both.
- Whole-chant bar: S.fcsz '' Full (as before, default) / 's' Short pill.
- Gemini designs D–L: S.gxm '' Clean (default) / 'given' (exactly b604, this morning). Clean = Home stays "As now" (owner's Today's name card, icons row, Sloka Guru 29.6 px as before); after b604 deco it is undone (unsp, data-gx removed, data-gc=V) and only .dh-c becomes a 158-px framed picture (PIC table; D/E peacock-bg + art), slim progress line (.g6-pl) under the name, no badge. Start button bottom at 393×852: As now 695, all Clean 726; 430×932: 682 / 731.
- Badge "🚫 Off" kept. "As now" in Home top design = Home before the designs.

## Build 607 (16 Dec 2026, evening) — Guru Dev — tools/patches/p607.py + p607.js (block b607 replaces b606)
- Owner: Gemini designs keep their own look (606's framed picture dropped). S.gxm '' Neat (default) / 'given' (604).
  Neat = 605-style (plate barplaque-d with slim live line, H–L cropped above Gemini's bar) with: plate min(64%,252px); Today's name card narrower: D–G tdnT width 80%; H–L the baked frame is shown as a 78% copy (.g7-cd, masked soft edges) on a blurred band of the same picture (.g7-bb), words (tdnT, rib) moved/scaled onto it (FR table = frame box in image px). No badge (data-gn).
- Parayanam side tab: S.ptsz '' Neat (default: 50×118 tab, 🪔 · day · time; window 218×118, same height, ✕ in corner, Details) / 'b' Big (as before).
- Today's practice: S.tpc '' Compact (default: Normal + count on the title line, rows one line, sub-line small) / 'o' As before (data-tpc on html).
- Kept: Find a section (data-b607), whole-chant bar Full/Short, badge Off.
- Start button bottom at 393×852: As now 674, D 726, E 721, F 718, G 710, H 721, I 710, J 713, K 720, L 718.

## Build 608 (17 Dec 2026, morning) — Guru Dev — tools/patches/p608.py + p608.js (block b608 replaces b607)
- Gemini designs (Neat): the Sloka Guru plate line shows the pace too: "27% ━ 40/146 | 2 a day" (te రోజుకు 2, hi रोज़ 2).
- Today's name card in ONE line (S.tn8 '' One line ★ / 'o' As before): cream pill with gold edge, lotus, "TODAY'S NAME" in bold teal, the name in bold red-maroon, ▾ as a saffron button with glow (pulse until opened once, as b602). Width fits the words (max 86% / 330 px, words shrink if longer). D–G in flow; H–L placed on a short blurred band (40 px card, band 56 px) instead of the 78% frame copy (g7-cd hidden).
- Learning now box (Gemini designs): min(84%,330px) wide, smaller lotus/title, ~67 px high (was 86).
- Less space above Today's practice on every design: #app>.dh+.dh-panel margin-top -10px (#app is flex with a 14 px gap).
- Start today's practice bottom at 393×852: As now 646, D 677, F 671, H 647, J 642 (was 674 / 726 / 718 / 721 / 713).
- Bug: Parayanam tab hidden with ✕ ("Hide for today", S.satx) could not be brought back from the new "Parayanam tab on the side" chips. Now: Neat/Big chips and the Right/Left/Bottom/Strip chips also clear S.satx; when hidden, a gold "🪔 You hid it for today · Show it again" button sits under that heading (toast after).
- Tests: node --check; smoke 13 clean; widths 320/375/393/430 in en/te/hi; hide → Show it again / Neat chip / Right edge chip all bring the tab back; One line / As before / As given / As now switch cleanly.
- Picture: preview-assets/dec17-b608-home.png.

## Build 609 (17 Dec 2026) — Guru Dev — tools/patches/p609.py + p609.js (head script + block b609 after b608)
- Android finding (owner's mother, Galaxy A15 in dark mode): the app followed the phone's dark mode — navy pages, and titles on cream cards went faint (light text on cream). Now a head script sets html[data-theme=light] and makes matchMedia('(prefers-color-scheme: dark)') report false, plus <meta name="color-scheme" content="light">. Setting: Look & more › 🎨 Colours: Always light ★ / Follow my phone (localStorage sg_dark='1', reloads).
- Parayanam side tab: S.ptsz '' = Short ★ (new, data-s9: 46×84, 🪔 · day · time, no › button), 'n' Neat (b607), 'b' Big. Drag the tab up/down and across to the other side (pointer events on document; S.pty = top as share of screen height, S.ptpos l/r); tap still opens. "↺ Put it back in its place" clears S.pty. Old b607 Parayanam chips removed from Look & more (the "Show it again" button kept).
- Today's name: one-line card 46 px high, name 1.68em weight 900 #9c1414; As now banner: name 1.32em solid gold #ffe08a with dark shadow (no gradient text).
- Other designs (pk ck lt pk2 ck2 lt2 sun mala arch): S.h9 '' Neat ★ / 'o' As before. Neat = html[data-h9] + data-gn + data-tn8=c: one-line Today's name, Sloka Guru plate (barplaque-d, live %/learned/pace) instead of the big title + flute/feather, picture's own numbers/pill hidden, smaller picture.
- Icons clear of the Lord's picture: D/E art 124 px starting below the icons, F 76% wide, G background moved down 34 px, H–L soft band grows by 40 px to hold the icons and the picture starts below them.
- sw-proto.js: notifications silent:false + vibrate [200,100,200].
- Start today's practice bottom at 384×832 (Galaxy A15): As now 599, D 633, G 611, H 634, L 625, pk 643, ck2 647, sun 647, mala 655, arch 661 (tab bar at 761).
- Tests: node --check; smoke 13 clean; dark-mode phone renders light; drag right→left, tap opens, position kept after render.

## Build 610 (17 Dec 2026) — Guru Dev — tools/patches/p610.py + p610.js (block b610 after b609; p609.js icClear also changed: band now fits the taller name card + icons)
- Revise › Listen to all (data-act plstart intercepted): sheet "My learned verses / All 108 / Chant along with the book". Learned verses = PL with all:true, lrn:true on audio/v2/all108.m4a (sm path); lrnGap() (timeupdate + 150 ms) seeks over verses not learned and stops after the last; S.pl108 (All-108 resume) kept. Keeps playing with the screen locked and when changing tabs.
- Chant along with the book: sheet (S.cab {w 'n'|'all', f, t, n 1/3/5/11}); cabGo() opens Parayanam (paray, sankalpa skipped, S.fcdv='book') then fcRdStart(a,{a,b,n,i:0}) — the existing range-repeat (fcRngNext). Entry points: Learn row (after Parayanam), Revise listen sheet, Today first-time card "How would you like to learn?" (S.lway s/b; 'b' shows a Chant-along card with ▶ on Today), Settings › Look & more › "How I like to learn".
- Parayanam player: verse block / line backgrounds removed (.fc2v.cur, .fc2on, .lnon) — only the word lights up; thin gold bar on the left of the current verse.
- Stotras & books: content/stotras/tiruppavai.json (3 taniyans + 30 pāśurams, Telugu script with ఴ/ఱ, typed from owner's booklet + OCR) and narayana-kavacham.json (Bhāgavatam 6.8.1–42 + dhyānam, from owner's PDF via Telugu OCR). Reader overlay #b10rd: Telugu / Devanagari (code-point shift) / English letters (teLat), A−/A+ (S.rdfs), Tiruppāvai jump 1–30 and today's Mārgaḻi pāśuram (16 Dec–14 Jan). Learn › STOTRAS & BOOKS rows; Books shelf: books/sripati-sthuthi-mala.pdf (owner's PDF, 497 pages).
- Copy my look: Look & more › 📲 Copy my look — share link (?look=code) or copy code; other phone pastes code or opens link → confirm → applies scalar S settings except progress/language/level/pace (LKNO) + sg_dark.
- Today's name one-line card 52 px, label .8em, name 1.42em; Neat designs: card 8 px from the top (was 28), less padding; gapFix keeps ≥6 px between the card and the icons row.
- Start today's practice bottom at 384×760: As now 603, pk 617-ish, D 617, G 595, H 637, K 630 (tab bar ~690).
- Tests: node --check; smoke 13 clean; learned [1,3] skip test (seeks 14.2 → 30.6, stops at end, done); chant-along 5–6 ×3 (range repeats); reader in 3 scripts.

## Build 611 (17 Dec 2026, afternoon) — Guru Dev — tools/patches/p611.py + p611.js (edits inside b610 + block b611 after b610)
- Owner's iPhone (design G) showed a plain teal strip with a hard line above the picture: b609's `background-position:center 34px` for G. Fix: .dh::before (G only, isolation:isolate on .dh, z-index -1, !important because another rule hid .dh::before) = the picture's own top 34 px (+ safe-area) flipped (scaleY(-1)), so the picture runs to the top with no seam; icons still off the Lord. Picture band-g.webp is only 684 px wide (soft on iPhone); owner to send the full-size Gemini original.
- Today's name one-line card: name weight 700 (was 900), only the light shadow.
- Parayanam All verses + Book (.fnp.v-list / .fnp.v-book): script line .fc2t>div.lnon gets a soft --hl band again, read-aloud line .fc2dl:has(.fwon) a lighter band, word .fwon as before. One verse unchanged. (b610 had made .lnon transparent everywhere.)
- Mārgaḻi (b83Today().sp.k==='dhm'): tap on the Today day strip #b89st opens the Tiruppāvai reader at today's pāśuram (window capture click → hidden data-b10="rdo" tp button). Special day sheet (b85DaySheet wrapped) gets "📖 Read today's pāśuram N ›" (.b11-tp).
- Śrī Lakṣmī Aṣṭottaraśatanāma Stotram: content/stotras/lakshmi-ashtottaram.json (Opening dialogue, Dhyānam, 14 verses, Prayer, Phala-śruti), typed from owner's Śrīpati Stuti Mālā printed pp. 110–112 = PDF pp. 123–125. STX lk, shelf row and Learn STOTRAS & BOOKS row (p611.py edits b610). Owner OK'd sharing the book PDF.
- Copy my look: LKNO now includes hds, so the Home design stays on each phone. Default Home design is still "As now".
- Learn: rows "Chant along with the book" and "The full chant" (fcread2) removed by a render hook; Parayanam card subtitle "Guru chants · each word lights up", links "🔢 Verses & times" (the cab sheet) · "📖 Book" · "⬇ PDF". Revise › Listen to all sheet: Chant-along option hidden (CSS). Read on my own and Meanings unchanged. Today "How would you like to learn?" card unchanged.
- Mini players #npbar/#fcbar (open and tucked): maroon gradient #7a1f2b→#5a1520, gold edge #d9a62e, white text, gold play button.
- Tests: node --check; smoke 13 clean; G top seamless at 320/393/430; As now unchanged; line+word bands in All/Book; strip tap opens reader at pāśuram 2; sheet button works; Lakṣmī reader in 3 scripts; mini bar open + tucked.

## Build 612 (17 Dec 2026, 4–5 pm) — Guru Dev — tools/patches/p612.py + p612.js (edits in b609/b610/b611 + block b612)
- Owner: strip still there, Gemini pictures small / gaps / bands, black bit between streak and read icon (Petals) → wants this morning's look. Compared every Gemini design with build 608 (d27831b) side by side.
  Undone: b609 icClear (now returns at once), b609 "Gemini D–G: picture starts below the icons" rules (D/E 124 px art, F 76%, G background 34 px down, G aspect), b610 card nudge (margin-top −14) now only for html[data-h9]; b611 G mirror removed. Result: D–L match 608 (Today's name card keeps b610 size, so ~8–12 px lower).
  Other picture designs (A–C, A2–C2, Sunrise, Japa mala, Temple): default back to the morning look; chips "As this morning ★" (S.h9 '') / "Neat, like the 16 Dec designs" (S.h9 'n'). h9on() = S.h9==='n'. "As now" untouched (checked pixel-for-pixel).
- Today's name card on picture designs (html[data-gn]): lotus img/gem2/lotus-pink.webp; ▾ maroon radial + gold ring + gold arrow, soft gold glow (b12glow).
- Language & display preview: starts folded as the "👁 Preview" pill every time the page opens; any S change opens it for 7 s then folds; tapping the pill pins it open (until ✕). Uses PVO/PVK/pvTick from b561.
- Mārgaḻi: day strip opens the Special day sheet again (b611 direct-open removed). Sheet: picture of today's pāśuram + one-line explanation (.b12-mg) before Did you know, then "📖 Read today's pāśuram N ›" button (before Nāma smaraṇam).
- Tiruppāvai pictures: owner's booklet (Tiruppavai-Telugu PDF, pages 5–8, 150 ppi). Cut by colour mask per pāśuram section (blue "పాశురము – N" headings found per column), text around them removed, saved img/tp/p1–p30.webp (~150–270 px, small: the booklet pictures are small). Taniyan: Śrī Āṇḍāḷ with parrot and temple from the cover, img/tp/taniyan.webp (Swamiji photo and moon portrait left out). b12Pic() in rdHtml: float right beside each pāśuram, full width above the first taniyan.
- Reader (all stotras): sticky top bar (fix: .b10-rd align-self:flex-start so it grows with content), "uvāca" lines as maroon ribbon, verse numbers ॥ N ॥ as a gold-ringed badge, । gold / ॥ maroon (b12Ln in the line render), big maroon Close at the bottom, ▶ Auto-scroll pill (Slow 7 / Normal 12 / Fast 20 px/s, S.b12sp; touch or wheel on the page pauses; stops at the end).
- Learn: b611 merge undone — "Chant along with the book" and "The full chant" rows back, Parayanam card links back to "Read the book · PDF"; Revise › Listen to all shows the Chant-along option again.
- Tests: node --check; smoke 13 clean; D–L vs 608 screenshots; As now identical; strip → sheet → reader at pāśuram 2 with top bar; auto-scroll moves and pauses; preview pill → open on change → folds after 7 s → pinned stays open; Lakṣmī reader in Devanagari.

## Build 613 (17 Dec 2026, evening) — Guru Dev — tools/patches/p613.py + p613.js (block b613 after b612)
- Owner's iPhone (H Lake at dusk, J Sunrise): an orange/red band behind Today's name (b608 blurred band .g7-bb; iOS Safari drew the blur over the card) and icons touching the Lord's crowns/faces.
- H–L: .g7-bb removed after g7(); new pictures img/gem2/hero-{h..l}-c.webp = Gemini picture with its baked frame painted out (OpenCV inpaint, blurred, feathered), so the picture's own sky runs behind the card. b13Scene() places the picture so the crown tip (SCN table, image px) is 10 px below the icons row (delta clamped ≤ 0, never a gap at the top). Start button same as 612 (H 646).
- D–G (data-tn8=c): card and icons row translate −12 px; F picture margin −10 px (was −34); G uses img/gem2/band-g-x.webp (top 170 rows stretched to 196, old boxy light patch blurred away), so crowns sit below the icons with no strip. Start: D 642, F 660, G 628.
- Learn: one line "👤 For …" (en/te/hi) under Parayanam, Chant along with the book, The full chant, Read on my own, Meanings (.b13who).
- Tests: node syntax check; smoke 13 clean; As now pixel-identical to 612; D–L at 393×852; Learn en 393 / te 360.

## Build 614 (18 Dec 2026) — Guru Dev — tools/patches/p614.py + p614.js (block b614 after b613; small edits in b604/b607/b610/b612/b613 and the player)
- "As now" home: not touched (pixel-identical to 613).
- Settings keep their place: render(1) inside a settings page no longer scrolls to the top; You/⚙ reopens the last settings page at the last tapped option (localStorage sg_setpos, 12 h; "Back" to the list clears it; tapping You again shows the list).
- b91Ch chips now carry aria-pressed (Meaning step etc. did save, but never showed as chosen).
- Revisions left: rvInfo(n) from S.rev[n].stage; pill in practice (.b14rv), dots on Revise chips (.b14dt).
- Verse box: raFill() after b86Vs (S.b14ra '' Fill ★ / 'o' As before): centred, biggest size at which each half-line keeps to one row (33 px phone, 44 px big screens; ≥560 px wide = one whole line per row), box reaches the buttons. Pārāyaṇam style: empty bands above the box and the cut-off title sliver removed. Sheet 860 px wide from 700 px. b86T bigger from 700 px (Parayanam, player).
- "Listen for" tip: S.tipm '' Off ★ / 'show' / 'say'. Off = verse starts in the tap. Watchdog (400 ms) restarts a stuck tip / tipgap / silent first listen (iPhone speechSynthesis sometimes never reports the end).
- Sound after each verse in Parayanam: S.vbell ('' off, ghanta, temple, talam, shankh, veena, chime) = audio/bell/*.m4a, made by tools/make-bells.py (synthesised, no recordings). HTML audio only; unlocked with a silent clip in a tap; fcGap() holds the chant while it rings; nothing when the phone is locked.
- Home designs except As now: live progress strip .p14 + name plate .pl14 (S.pb14 'o' = small line as before); Learning now and strip share the edges of Today's practice; side tab rests beside the picture unless dragged; F/G arrow back inside the Today's name card, long names shrink (arFit). J, K redrawn from the owner's 1728 px picture; M, N, O new from his 3-in-1 sheet (each phone there only 602 px, enlarged ×2 — full-size originals still wanted). Scene table SC in p614.js; pictures img/gem2/hero-{k,m,n,o}14.webp with Gemini's own card emptied, live words .n14 on top.
- Nārāyaṇa Kavacham / Lakṣmī Aṣṭottaram: b14Tx() one numbered card per verse, stFit() one letter size so a line keeps to one row.
- Books: in-app viewer b14Pdf() (lib/pdfjs 3.11.174 legacy, Apache-2.0, our own copy): Close, page box, A−/A+, remembers the page (S.bkpg). Cause of the Microsoft error page: azure/build-site.sh did not copy books/. Now copies books and lib; 404.html + responseOverrides give a way back. Site folder is now 233 MB of the 250 MB Free limit.
- Devices that never chose a practice style now use Pārāyaṇam (S.gstyD=1 keeps the app colours as they were); before, Old. Emoji missing on Windows 10 (🪷 …) are replaced in appSet when the computer lacks them.
- Tests: node --check; smoke 13 clean; home at 360/393/430/1366; practice at 375/393/820/1366 in te/en/sa; arrow test over all names at 320/375/430; tip off/show/speak/stuck voice; sound gap at verse 81→82; book page 123; settings return. Not tested on a real iPhone.

## Build 615 (18 Dec 2026, afternoon) — Guru Dev — tools/patches/p615.py + p615.js (edits in b614's scene table, block b615 after b614)
- Owner sent 15 Gemini pictures. G and F now use his larger originals (same designs, in Gemini's own card); new Home top designs P Lotus lake, Q Palm-leaf scroll, R Garuḍa on the right, S Temple arch, T Peacock circle, U Temple tower, V Lotus and feathers. Pictures img/gem2/hero-{f,g,p..v}15.webp: text, chips and DEV tag painted out; F, P–U enlarged ×2 (sources 600–700 px wide), G and V from 1728 px originals.
- Scene table SC: bt = y where Gemini's bar starts (our strip sits exactly on it and covers it), l = words from the left, m = Gemini's own lotus and arrow stay. Picture height capped (328 px to the bar on screens under 900 px high, else 400) so Start today's practice stays on the first screen (bottom 713–766 at 393×852, tabs at 781).
- Not used: the sheet of three 300-px phones (too small) and repeats of D, E, K, M–O.
- Learn regrouped by a render hook grp(): CHANT WITH THE GURU (Parayanam, Chant along with the book) · READ BY MYSELF (Read on my own, The full chant) · Meanings first under GO DEEPER. No row removed.
- As now: pixel-identical to 614.
- Tests: node --check; smoke 13 clean; 393×852, 430×932, 1366×690; names fit at 320 and 375 px in Telugu and English; Learn after repeated renders, en and te.

## Build 616 (18 Dec 2026, evening) — Guru Dev — tools/patches/p616.py + p616.js (block b616 after b615; edits in b607/b608/b609/b614)
- Big progress strip (.p14) and separate plate (.pl14) gone from every picture design; back to the 17 Dec plate .gx5 (bar inside the Sloka Guru plate), 75% / max 296 px (was 252). Setting pb14 removed.
- Today's name: 42 px, one line. Card style html[data-c16] f framed (F G J R V) / p pill (D E H I K L); setting S.tn16 '' own / f / p. N keeps Gemini's peacock frame (two lines; it is part of the picture). S.tn8 'o' (two lines) removed.
- F G J K R V drawn by b16Home(): pictures hero-{f,g,k,r,v}16.webp = the *15/14 pictures with Gemini's big card painted out (tools/gem/paint616.py). J and K share one picture; only the card differs.
- D, E picture 138 → 184 px wide (less on short phones). 16 designs removed from the list (A B C A2 B2 C2 Sunrise Japa mala Temple M O P Q S T U); a phone that used one goes to As now. Picture files kept.
- Practice / revision: Read aloud starts from the left, always 4 rows (raFill: long verses get narrower gaps + smaller letters instead of wrapping; class b16n).
- Tests: node --check; smoke 13 clean; As now pixel-identical; all 108 verses en/te/hi at 360/375/393 = 4 rows, nothing cut (smallest 13.9 px at 393, 12.6 at 360: v35, 19, 67, 36); home 360/393/430.
- Waiting for owner: Gemini "one box" idea (Sloka Guru + ring + Learning now), picture preview-assets/dec18-gemini-box-idea.jpg. Not built.

## Build 617 (18 Dec 2026, night) — Guru Dev — tools/patches/p617.py + p617.js (block b617 after b616; raFill() now hands over to b17Fill())
- One box like Gemini (S.bx17 'b', chips "Sloka Guru and progress", only on H K L N R V; default = name plate): .bx17 joined to .dh-slk3; Change moves up into the box.
- Practice / revision verse box (b17Fill): verse and Read aloud from the left; the box ends where the words end (no stretching); row gap capped (--g17); lotus + label + first row close together; label at the left; Verse only = 2 rows per line, up to 32 px; Read aloud about 8% bigger, always 4 rows.
- Guru & śiṣya picture above the strip (.g3-pic2: Lotus on tall phones, Guru picture, Gemini green) hidden in practice / revision; the small round face in the strip stays.
- Fixed a 614 bug: on "Your turn" the text said Hidden but was not blurred.
- Tests: node --check; smoke 13 clean; 108 verses × en/te/English × both/Read aloud/Verse at 393×852, 360×740 (only te v108 both is 26 px too tall) and 430×932 (Lotus); 1366×800; As now same as 616 (only the arrow's glow animates).
- As now since 608: 609 made the name on the green card bolder and the Parayanam side tab shorter; nothing else.

## RULE (owner, 18 Dec 2026): STANDARD STYLES ARE FROZEN
- The 13 Home top designs of build 617 (As now, D E F G H I J K L N R V) and the "one box" choice on H K L N R V are perfect and are the foundation. Never edit them.
- A change he asks for on any of them = a NEW design next to it, with its own letter or name (copy first, then change the copy).
- Frozen copy: branch standard-styles-b617 (commit f1d4ce1). Before every push run `python3 tools/check-standard.py`; all 19 lines must say "same".
- The font, size and layout of the practice / revision verse box (b17Fill) are also approved.

## Build 618 (18 Dec 2026, evening) — Guru Dev — tools/patches/p618.py + p618.js
- Owner: verses opened from Revise (Revise today, Coming back, Kaṇṭhastham, Browse all) were not laid out like practice from Home. Cause: ▶ Play and Listen to all draw their own verse (plSheet) without the half-line rows, so each name fell on its own row and the end was cut off (since 614).
- Now plSheet makes the same .pd rows (pdD / scrW) and b17Fill sizes them; same width, Meaning in the corner; with the Pārāyaṇam style the strip and play button are red as in practice.
- Settings: "Picture designs" heading is now "⭐ Standard styles".
- Tests: node --check; smoke 13 clean; check-standard 19 same; ▶ Play for 108 verses en/te at 393×852 and 360×740 in 4 rows (only te v108 is 17 px too tall on 360×740).
- Next: when the owner says it is fine → benchmark (branch benchmark-…, index copy, claude/benchmarks.md).

## Build 619 (18 Dec 2026, evening) — Guru Dev — tools/patches/p619.py + p619.js + sw-proto.js
- Owner: app froze (had to be killed) when he changed language / read aloud / show while a verse from Coming back was playing. Reproduced in WebKitGTK 2.44 (Safari 17): 618 locks up at "VERSE IN Telugu" while playing. Cause (since 614, in the verse player since 618): raFill() / b17Fill() did `if(fonts.status!=='loaded') fonts.ready.then(delete cache; fill again)`. Older Safari never renews `document.fonts.ready`, so it is already "done" while a new language font is loading → endless microtask loop, the font can never arrive. Newer WebKit (2.52) and Chrome renew it, so it never showed there.
- RULE: never loop on document.fonts.ready. Use b19Font(key, fn): timers, at most 10 s, one at a time.
- Owner: screen jumped to build 551 by itself; after a kill it was 618. Guru Dev was not handled by sw-proto.js, so when iOS reloads a page by itself (for example after a hang or low memory) it could show an old saved copy. Probable cause, not seen on his phone. Now sw-proto.js answers index-dev.html page loads with cache:'no-cache' (saved copy only when offline), and the page remembers the newest build it has seen (sg_build) and reloads once if it is older. Guru Test and live pages: not changed (same small risk with fetch(req); do the same when they are next released).
- Tests: node --check; WebKit 2.44: his steps + 1000 random taps (play / revision, en te hi, two styles) no freeze; old-copy test 551 → 619 in Chrome, offline still opens; smoke 13 clean; check-standard 19 same.
- To test on an old Safari engine: apt install webkit2gtk 2.44.0-2 (Ubuntu noble) + python3.12 gi, xvfb-run.

## Build 620 (18 Dec 2026, night) — Guru Dev — tools/patches/p620.py + p620.js (block b620 after b619)
- New Tiruppāvai reader #b20tp (replaces the old one wherever [data-b10=rdo][data-v=tp] is clicked): Read / Chant along / All 30, 🙏 taniyan + 1–30, te / Devanagari / English letters, A−/A+, swipe and arrow keys. Opens at today's Mārgaḻi pāśuram. The old one-page reader is under All 30 › "Read all on one page" (data-old).
- Pictures img/tp2/p1–p30.webp: cut from the owner's 3 Gemini sheets (762×303). TMP={4,24} shows the small booklet picture instead until the owner sends corrected ones (4: trident in the Lord's hand; 24: a demon kicks the wheel). Then replace the files and remove the number from TMP.
- Meanings content/stotras/tiruppavai-meanings.json: all 30, en + te, own words, drafts for guru review. Hindi shows English.
- Sound: none yet. To add one: audio/tp/pNN.m4a + "N":[8 line starts in seconds] in content/stotras/tiruppavai-audio.json. Listen then appears by itself and lines light up. Plain <audio>, no Web Audio. Until then Chant along moves the lines on a timer (S.sp20 slow/normal/fast).
- Home not changed. Setting "Mārgaḻi on Home": Small row (as now, default) / Picture card (S.mg20 'p').
- Tests: node --check; smoke; check-standard 19 same; all 31 pages at 360 px; sound and line timing with a test file.

## Benchmark 4 (19 Dec 2026) = build 619, commit 29f4f96, branch benchmark-4-build619 (owner asked). 620 and later (Tiruppāvai reader) are not in it.

## Build 621 (19 Dec 2026) — Guru Dev — tools/patches/p621.py
- Pictures: img/tp3 (img/tp2 removed). Chosen one by one against the meaning from the owner's 18 and 19 Dec Gemini sheets. From 18 Dec: 3, 10, 13, 14, 15, 16, 20, 21, 25. All others from 19 Dec. p0 = taniyan (Gemini, blue). TMP list removed. ChatGPT sheets not used (small, general scenes). To improve: 12 (cows, must be buffaloes), 17 (Kṛṣṇa seems to appear twice); nice to have: 4 (add conch), 24 (shows the hill only).
- Meanings rewritten, content/stotras/tiruppavai-meanings.json: per pāśuram c/ct one line, en/te meaning, i/it "What it is really saying"; about = the whole story, groups = 5 parts (shown on All 30). Own words, drafts for guru review. Fixed 22: śāpam is "curse", Telugu said sins. Hindi still shows English.
- Verse meaning page: Read aloud follows the language tapped on that page (dashL overridden only while meanVerse draws; practice unchanged).
- SUGGESTED, not built (preview-assets/dec19-suggest-lang-easy.jpg): small EN·తె·हि switch by the close button instead of the three big buttons; Easy reading (split syllables) with a ▶ per line in Tiruppāvai. Needs the owner's yes and recordings.
- Tests: node --check; smoke 13 clean; check-standard 19 same; 30 pāśurams en/te at 360, 393, 1100.

## Build 622 (19 Dec 2026) — Guru Dev — tools/patches/p622.py
- Verse meaning page: small EN·తె·हि switch (.b22lg) beside the close button; the three big buttons and the note under them are gone on this page.
- Tiruppāvai: Text / Easy (S.ez22 '1') on every pāśuram and the taniyan, also in Chant along. syl() splits the Telugu text into syllables; ezW() writes them in Telugu, Devanagari or simple English letters (aa ee oo ae oh long, L ళ, N ణ, zh ఴ, ఱ్ఱ tr, న్ఱ ndr). Machine-made: draft for guru review.
- ▶ on each line (data-t20=ln, playLn) shows only for a pāśuram that has times in content/stotras/tiruppavai-audio.json and audio/tp/pNN.m4a. Plays that line only. No recording yet, so no ▶ is visible.
- Pictures 12 (buffaloes) and 17 (the family) from the owner, p12b / p17b (new names so old copies don't stay), shown taller (1200×696).
- Idea waiting: upload a recording from the app. Suggested: (1) keep it on this phone only, (2) later "Share with everyone" for owner and guru, checked first, needs storage on the server.
- Online recordings: never in the public app without the singer's permission.
- Tests: node --check; smoke 13 clean; check-standard 19 same; 31 pages × 3 scripts at 320/360/393; line play with a test sound in Chromium (not on an iPhone).

## Build 623 (19 Dec 2026, afternoon) — Guru Dev — tools/patches/p623.py + p623.js (edits in b608/b610/b612/b620, block b623 at the end)
- Tiruppāvai › Read: folded card "How to read this pāśuram" (how(), S.hr23 '1' = open). Special letters found in that pāśuram (ఴ zh, ఱ్ఱ tr, న్ఱ ndr, ఱ r; ళ L only for en/hi) with words from it, and which lines go together. While open, the lines show numbers and ‿ where a line runs on. RULE used: a line that does not end in , . ! ? ; in the booklet runs on (t23J). This is the booklet's punctuation, not a chanting tradition: the guru must confirm.
- Pictures 12 and 17 (taller) were trimmed in All 30 and on the Home picture card: now shown whole. All others were already whole; people touching the edge are like that in the original Gemini sheets.
- Icons for Tiruppāvai, Nārāyaṇa Kavacham, Lakṣmī Aṣṭottaram: img/ico/andal|narayana|lakshmi.webp (cut from the owner's own pictures).
- .hh and .rlh headings: gold band, teal edge, maroon text. "Go deeper" is now "Meanings & stories".
- Mārgaḻi strip: follows the app language (it did already); now Dhanurmāsam in Telugu and Hindi. New setting under "Mārgaḻi on Home": Language of this card (S.mgl '' / en / te / hi). b23Mg(n) gives both lines. Its sheet says what the word means and uses the new picture.

## Build 624 (19 Dec 2026, afternoon) — Guru Dev — tools/patches/p624.py (edits inside block b620)
- The Tiruppāvai reader (#b20tp) now also serves Nārāyaṇa Kavacham: C = 'tp' | 'nk', DS[id] holds each one's data, mx() = 30 | 42. nkD() turns the 5-part text file into one part per verse (0 = dhyānam); '@' lines (who speaks, chapter opening and closing) show as a soft label. Last verse read is remembered (S.nk24). mgT() = real Mārgaḻi day; mg() is 0 inside nk.
- Pictures img/nk/v0–v42.webp (1000 px, about 100 KB each, 4.6 MB in all): the painting cut out of the owner's 50 Gemini posters with tools/nk-crop.py (title, frame and scroll text left out, because the app shows the words itself). From his laptop, not GitHub: the picture-inbox branch is not needed.
- Not used: 4 part-posters (1–11, 20–22, 23–30, 31–42), the overview poster, first versions of 12 and 13.
- Meanings content/stotras/narayana-kavacham-meanings.json: en + te, guided by the posters' English, checked against the Sanskrit text. Drafts for guru review. 22: the poster gives Dāmodara the twilight and Viśveśvara sunrise; we follow the usual reading (Dāmodara daybreak, Viśveśvara every sandhyā). Guru to confirm.
- Pictures to remake: 1 (Indra looks like Viṣṇu and holds a trident), 5 (trident in the Lord's hand), 7 (wrong letters on the fingers), 30 (misspelt word కునస్సు), 33 (an elephant-headed figure among the avatāras).
- Sound: audio/nk/pNN.m4a + line times in narayana-kavacham-audio.json, same as Tiruppāvai.
- PICTURE RULE for the whole app (owner, 19 Dec): every picture is shrunk before it goes in: webp, about 1000–1200 px wide, about 100 KB, loaded only when needed. Never commit originals. img + art = 18 MB for 320+ files.

## Build 625 (19 Dec 2026) — Guru Dev — tools/patches/p625.py
- Owner's corrected pictures for Nārāyaṇa Kavacham 1, 5, 7, 30, 33 (img/nk/vNb.webp, NKB; tools/nk-crop2.py). All five mistakes listed under 624 are gone. 7 shows Om na mo bha ga va te vā su de vā ya across both hands: guru to confirm which finger holds which letter.

## Build 626 (20 Dec 2026) — Guru Dev + server — tools/patches/p626.py + p626.js (edits in b620, clsPlay, b590, Parayanam cards; block b626 at the end)
- Special days: D26 table (rank r: festival 1, Gītā Jayantī 1.5, Ekādaśī 2, Śravaṇam 3, Mārgaḻi 4, Dvādaśī 5). b26Days(off) = list for a day, best first. Strip: main day + "Also …"; the day before a festival "Tomorrow: …". Sheet: at most 3 short cards with one button each (chant / today's pāśuram / one Gītā śloka 9.22). One fading message per day (tmPick, key d26). Phone reminder: pshState st.fes (7 days) + rule 6 in api/src/remind.js (pref fes, on by default, practice time). Not added to the 🔔 list (would change the frozen Home count).
- BUG found: tdy() has no leading zeros, the calendar has: no special day would have shown 1–9 January. Compared padded now. mgT() no longer depends on the main day (pāśuram 5 opened as 1 or the last one on Vaikuṇṭha Ekādaśī).
- Group chanting: the 2nd time was lost when the iPhone reported the old position after the jump back (any verse, by chance; reproduced by delaying currentTime by 700 ms). clsPlay now waits until the sound is really inside the part (seen), jumps again if not, and the turn stays open until the class has finished. All 108 verses × 2 lines tested with the delay. Words light up on your turn (b26Cls: class file runs ~0.12 s behind); not when the text is hidden, not when Class is off.
- "My slokas due" message called its action when it appeared (opened My slokas by itself); now only on a tap.
- Parayanam Book / All verses: with a bigger verse text size (S.b90v/r) b90Book set fixed px, so fcFitCur could not shrink and only the last lines were on screen. Now calc(px * var(--fzc)); fcFitCur wrapper fits the verse from its real top; bottom fade off while playing. b26Rp(k): "🔁 Chant 3 times ●●○ 2/3" in One verse, All, Book.
- Readers: b26About(id, first) "Before you begin" (content/stotras/intro.json; S.ab26 seen), b26Full() full screen (html[data-f26]), gist line above the text (m.c/ct/ch), Hindi meanings (hi, ch, ih), Nārāyaṇa Kavacham half-lines pada() (8+8, 11+11, 11+12 at a word end; ‿ = word runs on), speaker ribbons also in Chant along, "Next: śrīśuka uvāca ›" at the end of 2, 3, 40. Tiruppāvai opens in Easy until the reader chooses (ezo()). Hanuman Chalisa = id hc in b620 (text from content/hanuman-chalisa.json in Devanagari, teOf() for Telugu/English letters), no pictures yet: put them in img/hc/ and return them from pic().
- Content is built by tools/content626/build.py from nk.txt, tp.txt, hc.txt. Drafts for guru review.
- Refresh: sessionStorage sg_at (snap/back in p626.js) brings back tab, page, scroll, readers, book, Parayanam (paused), today's practice (restarts the same verse). New page globals must be added to GV/gv().
- Tests: node --check; smoke 13 clean; check-standard: all same except the words in the day strip on As now (asked for); refresh on 14 places; push test ALL OK. Not tested on an iPhone.

## Build 627 (21 Dec 2026) — Guru Dev + server — tools/patches/p627.py + p627.js (block b627 at the end; edits in b620, b626 abDraw, tck rows, satHero, meView)
- Owner's list of 21 Dec. Built: 2 progress line under "Sloka Guru" on As now only (.pl27 after h1.dh-t, re-added after each render; setting Look & more › "Progress under the name" S.pl27 on/off; off = Standard style exactly; check-standard run with S.pl27='off': all same). 3 Today's practice: sloka picture before the name (.tck-im27), no more right-hand picture over the verse chips. 5 Satsang: satAB3 returns '' and S.uiSat forced to 'e' (old looks still in code; pictures in the Time capsule). 6 hero: "🙏 I'll join" (data-act rsvp27) sets S.rsvp[id]={r:'yes'} in one tap → "✓ You're joining ›" (opens details); whole card tappable (data-e27; live → join/text); order line ord27(e) from sOrd. 10 "Before you begin": ✕ in the header (sticky), Start button sticky. 11 auto-scroll #as27 for #b20tp and #b10rd: tap = on (S.as27 speed 1–3, default Medium), tap again faster, after Fast off; touch pauses 2.5 s; at the end of a verse in Read it presses Next after 2.4 s; wake lock. 12 Hanuman Chalisa: content t = Telugu lines from the owner's posters (Downloads/HAnuman Chalisa Images, 54 Gemini posters; small AI spelling slips fixed to the usual Telugu print), teOf() → hcT27() lookup, English letters made from the Telugu; ph = picture height; pictures img/hc/<k>.webp (900 px, painting only, text cut off; 42 parts, D2 has no poster); hcTxt uses t too. 15 taniyan p0b.webp (whole poster painting, from Downloads/Gemini_Generated_Image_750a7a0cb5d7a5ca.jpeg); reader pictures open full screen #zv27 (double-tap zoom). Time capsule: content/time-capsule.json + img/tc/*.webp, page #tc27 from You (row added after "How the app works", tcRow()).
- Server api/src/remind.js: morning message words change by day; fewer messages when away: daily (0–2 days), every 2nd day (3–13), weekly (14–59), monthly (60+); sent.nd kept; today's name added when the separate name reminder is off. tools/push/test.js ALL OK + /tmp scenarios.
- Poster readings that differ from the Devanagari (guru to choose): c28 తాసు (Devanagari सोइ), c38 యహ శత వార (जो सत बार), c34 రఘుపతి (रघुबर), c5 జనేవూ.
- Azure site size after this build: about 241 of 250 MiB. Audio is 172 MB of it.
- Tests: node --check; smoke 13 clean; check-standard all same (pl27 off); phone shots of Today, Satsang, Chalisa reader (te/en), taniyan, zoom, time capsule.

## Build 628 (21 Dec 2026) — Guru Dev — tools/patches/p628.py + p628.js (block b628)
- Owner said yes to the 21 Dec previews. Built: Learn tiles "Stotras · Slokas · Pāśurams" (lg28 after .ltoday; each tile clicks the old hidden row, so all old actions keep working; old LEARN BY HEART and STOTRAS & BOOKS lists hidden with CSS :has rules; "Continue where you left off" from S.last28, set when a stotra opens, 14 days); Hanuman Chalisa tile has a "Learn by heart" button. Reader (b620): Aa button in the top bar; old A−/A+/ⓘ/⛶, script chips, number strip, Text/Easy and meaning-language chips are hidden and pressed by the Aa sheet (#aa28); bottom bar "n / max ▾" (Chalisa "Verse 2 ▾") opens a verse picker. b627 auto-scroll now has W.as27set/as27get.
- Today's practice (multi-stotra rows): Revise and New on one line, 2 numbers then +N (tckChips(L,2)); each row shows done / all (.tck-cnt). check-standard: only As now changes, in the Today's practice row (y 1507–1562), as asked.
- RSVP: rsvpsend opens WhatsApp through waOpen28 (whatsapp:// first, then wa.me after 1.4 s if the app didn't open); the details card says "Saved on this phone · 💬 Tell the organiser on WhatsApp" (it used to say "Reply sent" even when WhatsApp didn't open); hero shows "🙇 Not coming · Change ›" / "🤔 Maybe · Change ›".
- Held for the owner's choice: 16 big text and 17 verse flow, because the new "picture + verse + meaning on one screen" options A–D (same canvas) decide that layout.
- Tests: node --check; smoke clean; phone shots of Learn, Today, reader + Aa sheet + picker, Satsang can't-come.

## Build 629 (21 Dec 2026) — Guru Dev — tools/patches/p629.py + p629.js (block b629)
- Stotra reader Read view (b620 body) now returns lay28(n,pic,gist,verse,how,mean,ME[n],lg()): layouts S.ly28 a/b/c/d (default d), chosen in Aa › Layout. A picture strip on top; B verse on the picture (picture as background, dark band); C picture beside the meaning; D picture and meaning as one card, then How to read chip, then the verse. Old mean() is kept in a hidden div so Aa › Meaning in still works. Long meanings fold to 3 lines (2 for verses over 4 lines), tap to open. Verses over 4 lines (Tiruppāvai) get a shorter picture.
- 16: fit28() after each draw (S.fit28, on by default; Aa › Verse size: Fit to screen / Fixed size) finds the biggest verse size (0.85×–1.6× of the chosen size, 16–40 px) that fits without scrolling; re-runs when a picture loads and on resize. 17: How to read is a chip right above the verse.
- Result on a 393×852 phone: Hanuman Chalisa and Nārāyaṇa Kavacham fit with no scrolling; 8-line Tiruppāvai pāśurams need a short scroll.
- Taniyan without a meaning shows the picture alone.

## Build 630 (21 Dec 2026) — Guru Dev — tools/patches/p630.py + p630.js (block b630) + sw-proto.js
- Bug: after choosing a layout the stotra could not be closed: the b629 layout sat over the reader's top bar, so a finger tap on ✕ hit the layout (a script click still worked, so tests missed it). Fixed: top bar sticky with z-index 20; checked with elementFromPoint.
- Owner did not like A–D. New One screen layout (W.lay28 / W.fit28 replaced): picture (takes the room left, hidden if under ~0 px), verse (biggest size 14–30 px that fits), meaning 2 lines (tap = whole meaning in a sheet with language buttons), How to read chip in the verse header (opens a sheet). Space is found by trying heights until the page does not scroll. Aa › Layout: One screen ★ / Long page (S.ly28='old' = before 629). On 393×852: Chalisa 30 px, Kavacham 30 px, Tiruppāvai 6 in Easy 14 px, taniyan without picture — no scrolling in any.
- Learn tiles (b628 lg28) switched off (S.lg28on would bring them back); old Learn lists visible again. Time capsule entry added with a picture of the tiles and layout D.
- Offline: sw-proto.js now treats index-dev.html and index-pre.html as app pages, so their text, pictures and audio are saved like the live app's; the page sends 'pre' with all content/*.json (20 files, ~0.6 MB) every 6 h, so every stotra can be read offline. Pictures are saved when seen; guide audio as before.

## Build 631 (22 Dec 2026) — Guru Dev — tools/patches/p631.py + p631b.py + p631.js (block b631; edits in b620, Revise, tracks, offline) + sw-proto.js
- Stotra reader: pictures always whole (contain, 30vh), lines no longer cut on the left (.ly30 had lost its padding but kept text-indent). "Reading page" = picture, name + How to read, one-line meaning, verse, full meaning; default for Tiruppāvai, the others keep One screen; per stotra in Aa › Layout (S.ly31[id]). Row tb31() on every page: letters, Easy, Scroll, Full screen. Chant along: small whole picture, words wrap.
- All › One page (op31, S.op31[id]): choose text / read aloud / one-line meaning / full meaning / pictures, and all / today's / from–to / picked.
- Revise: "Change your verses" button; choosing several shows a slim bar (n chosen · Next ›) and the choices open only after Next (RVM.nx), so no number is covered.
- STOTRA ENGINE: ST31 table in block b631. Each stotra is a track (see build 338): trkO/trkBuild/trkCount look there first (st31O, st31Build). Progress in S.trk[id], recordings base b (never reuse). Numbers 1–40 = chaupāīs, 41–43 = dohās (shown as D1, D2, D3 through fix() in appSet). No recording: st31Wav() silent clip, screens say "No recording yet · read along". Recording added: audio/<id>/pNN.m4a + line starts in content/stotras/<file>-audio.json; nothing else changes.
  Start-up: if S.trkCur is a stotra whose text is not loaded, st31Park() puts the Sahasranamam progress back first, then the stotra is opened again. Never remove this: it stops progress from being mixed.
  Old S.hc test progress is moved once into S.trk.hc (mig31). Home names, circles and Learn rows follow st31On().
- Offline: You › Use without internet: two packs from content/offline.json (tools/make-offline.py; run again after adding pictures or sound). COPEN = the un-prefixed cache open. The old "saved verses" count was always 0 in Dev/Test (prefixed cache name, old file path): fixed. sw-proto.js answers full3/all108 from the saved copy for index-dev.html only.
- Tests: node --check; smoke 13 clean; check-standard 19 same (S.pl27='off'); 5,134 reading lines at 360 and 393 px, none cut; a whole Chalisa day (revision + new + finish) with Sahasranamam progress unchanged; offline reload with network off; push tests ALL OK. Not tested on an iPhone.

## Build 632 (22 Dec 2026, afternoon) — Guru Dev — tools/patches/p632.py + p632-table.js + p632.js (block b632; edits in b620, b628 Aa sheet, b631 engine, pdD, b17Fill) + tools/content632
- Reader (b620): all stotras open as the Reading page and in Easy (S.ly31 cleared once, S.m632). Lakṣmī Aṣṭottaram now opens here too (lk(): content/stotras/lakshmi-verses.json, 30 parts with chips O1–7, D1–2, 1–14, P1–2, F1–5; cp() = stotras whose parts have their own chip). Meanings lakshmi-verses-meanings.json: new, drafts. One picture for all of it: img/lk/v0.webp (cut from hero-n14).
- Header: title + ⛶ + Aa; Read / Chant along / All; letters · Easy · Scroll, all edge to edge. "In short" label (sh32) + "Full meaning ↓" button (data-m32). Easy words in 4 colours (class cw32, S.cw32 '0' = off, Aa › Easy words). Tall pictures sit on a blurred wide frame (pf32). Taniyan uses the wide p0.webp; tap opens the tall p0b.webp (data-zv).
- Chant along goes on to the last one (on32, S.co32 '1' = stop after this one), wake lock while it runs; with recordings the same Audio element is reused so iPhone allows it.
- Learning: ST31 has hc 6000, tp 7000, nk 8000, lk 9000 (next free base 10000). Text files *-learn.json; mk = number used by the reader's meanings, pictures and recordings, so one recording (audio/<id>/pNN) serves both. Lines longer than 2: v.lw = first word of each text line; pdD gives one row per text line, names become "Lines 1–2" (ln32). Over 4 lines: learned in four pieces; script shows the half being chanted. For recordings of these, PADA comes only from silent timing now: build it from the line starts when audio arrives.
- Today with a stotra: its picture replaces the Lord's picture in every Home design (.dh-c var --h32, .h32h over the hero art). Standard styles unchanged when the Sahasranamam is being learned (check-standard: 19 same with S.pl27='off').
- Not done, waiting for owner: Today's name card for a stotra (suggested: "Today's verse").
- Tests: node --check; smoke 13 clean; reader 360 px in 3 languages, nothing cut; practice boxes of all Tiruppāvai, Kavacham (every 3rd) and Lakṣmī parts in English and Telugu; Sahasranamam progress unchanged. Not tested on an iPhone.

## Build 633 (23 Dec 2026) — Guru Dev — tools/patches/p633.py + p633.js (edits in b620, Revise legend, Aa sheet; block b633) + tools/nk-strips.py
- Owner's list of 23 Dec, stotra reader. Pictures: Hanuman Chalisa, Nārāyaṇa Kavacham, Lakṣmī fill the width at 16:9 (w33(), object-position from FY33, chosen picture by picture); tap = the whole painting (data-zv). Kavacham 17, 20, 21, 22 (several small paintings) are wide strips img/nk/vNw.webp. No blurred frame any more. To add a new wide picture: replace the file and set FY33 to 50, or give it its own ratio in w33.
- Lines: every line has a number (.n33) and its end mark (.e33: । or ॥ 6 ॥, end33()); one text colour by default (S.cw32 '1' = colours, reset once by S.m633). Same in Read, Chant along and All › One page. The mark is put inside the last word (in33) so it never stands alone.
- Chant along: whole verse on the screen, only classes change per line (mk33), the page is not drawn again; "Line 2 of 4"; tap a line = go there (kl); ⏮ From the start (st0); heading glows on a new verse; fit33() makes picture and letters smaller until it fits, else follows the line (see33).
- Nārāyaṇa Kavacham: page order is ps() = 0 (dhyānam), 43 (opening, "atha…"), 1–42, 44 (closing, "iti…" + sarvaṁ śrīkṛṣṇārpaṇamastu). Always move with mv(±1), never n+1. who33() = who is speaking when the ribbon is on an earlier page. Learning (ST31) unchanged: opening and closing are read, not learned.
- Revise legend is one short line.
- Tests: node --check; smoke 13 clean; check-standard 19 same (S.pl27='off'); 1,788 reader pages at 360 px in 3 scripts, Easy and Text, nothing cut. Not tested on an iPhone.
- audio/v2/pc (15 MB, old small pieces) is not played by any copy since build 598 (pc2 is used); only pieces.json is still fetched.

## Build 634 (23 Dec 2026) — Guru Dev — tools/patches/p634.py + p634.js, tools/make-privacy.py
- Easy return (S.er {n steps done, d start, l last done day, o real dates}): last practice 3+ days ago → days 1 and 2 one known verse, day 3 up to 3 revisions, then normal. mkList is wrapped (LST.er=1 → S.pos does not move). Overdue revisions are spread (2 on days 1–2, then 3 a day; other stotras from day 4); erFull() ("Do my full practice") puts the real dates back. Other stotras are hidden on Today during the plan.
- My stotras (S.my34, 1–3): only these are in Today's practice. Chooser my34Open(); a 4th asks which one to rest; progress always kept. Replaces S.off31. A new stotra must be in ST31 only.
- Privacy: content/privacy.json is the one source → You › Privacy (pv34) and privacy.html (run tools/make-privacy.py; copied by build-site.sh). RULE: change it whenever the app keeps or sends something new. "Delete my online backup" = DELETE /api/progress, shown only when signed in on Azure; not tested against the real server.
- Removed audio/v2/pc/*.m4a (15 MB, unused since 598); pieces.json stays for tools/make-pieces2.py. Azure site now about 228 MiB.
- Tests: node --check; smoke 13 clean; check-standard 19 same (S.pl27='off'); five simulated days of the easy return; chooser and privacy in en/te. Not tested on an iPhone.

## Build 635 (24 Dec 2026) — Guru Dev — tools/patches/p635.py + p635.js (edits in b620, settings page, day sheet; block b635), tools/content635, tools/make-stotra-pdfs.py
- Owner's list of 24 Dec. His points 2, 3, 5, 7-11 were questions: previews and advice only, nothing built.
- Stotra pictures: pic(n) = the whole painting in a wide frame (.f35; tall ones .sq get soft sides from the same painting), class t35-i (not t20-i, so old picture CSS does not touch it). src35(n) = file, file to open, ratio. Label under each picture (p/pt/ph or the title c/ct/ch in *-meanings.json); names on the figures from f; wide strips (fw) have the names under the panels. Kavacham 20-22 also show the time word of the verse (doṣe = nightfall). FY33 / w33 are no longer used by the reader.
- 22: panel 3 is labelled anusandhyam = Viśveśvara and panel 4 prabhāte = Dāmodara, as in our meaning text. For the guru.
- "In short" = new field g/gt/gh (full sentence). c/ct/ch stay as headings.
- Everything on the verse (name, speaker, labels, line count) uses TS() = the letters chosen; tapping తె · हि · En also sets the meaning language (S.mn20). It can still be changed alone with EN · తె · हि.
- Lines: no numbers; .n33 is an empty gold bar from the start to the end of the line.
- Chant along: In short above the verse, Full meaning folded below (st.fm), whole story on the last page (ws35, also in Read). A picture, 📖 or meaning opened while it runs makes it wait: W.zv35(1) wait, (0) go on, (2) stop.
- Buttons: ✕ title 📖 Aa · Read/Chant/All · letters Easy Scroll ⛶. Bottom: ⏮ Back n/max Next ⏭ (Read); Back Start Next + four even buttons (Chant along, with the verse picker). How to read = 📖 for every stotra (how35()).
- All: Pictures · One page · PDF; the five "what to show" buttons always in view. PDFs: docs/pdf/stotras/<stotra>-<en|te|hi>.pdf (3.6 MB in all), made from One page. Run make-stotra-pdfs.py after a text or meaning changes.
- IAST: ē/ō of the Telugu converter are shown as e/o except in Tiruppāvai (Tamil).
- Language & display: only Compact (S.setlk ignored). Day card: dhm35() Dhanurmāsam with both names and what people do.
- Tests: node --check; smoke 13 clean; 894 reader pages at 360 px in 3 letters, Read and Chant along, nothing cut; all 118 pictures shown whole; check-standard 18 same, As now differs only in the words of the day strip (asked for). Not tested on an iPhone.

## Build 636 (24 Dec 2026, evening) — Guru Dev — tools/patches/p636.py + p636.js, tools/content635/line.txt
- Home and Learn styles to choose from, switched by the Test bar above the tabs (✕ hides it; You › Try the new Home and Learn). S.nh36 '' / a lamps / c all; S.nl36 '' / a doors / b shelf / c I want. The old pages are untouched and hidden while a new one shows; copied rows keep their data-act. When he picks: make it the default, remove #try36 and the others, add a Time capsule entry.
- Lamps: Learn = S.doneDay, Chant and Reflect = S.nh36d (a tap; not counted in the streak), Swadhyayam (owner and students) = minutes goal.
- sp36(id): one page for every stotra: learn, chant, read with meaning, revise, one page/PDF.
- Line above the verse: field s/st/sh (tools/content635/line.txt), else the title c; one line, 15px down to 13px (W.one36). The fuller sentence (g) opens the Full meaning.
- PDF: made on the phone (W.mk36: canvas pages as JPEG in a small PDF writer, because the phone joins Telugu and Hindi letters itself). Choose verse, read aloud, short line, full meaning, pictures; letters; all / this one / from-to; then Open, Share, Download. The ready-made PDFs of 635 were removed (docs/pdf/stotras). Text in the PDF is a picture: it cannot be searched or copied.
- Tests: 447 reader pages at 360 px in 3 letters: the line always fits; every new button; PDF with and without pictures; smoke; check-standard. Not tested on an iPhone (Share sheet, PDF speed).

## Build 638 and 639 (24 Dec 2026, night) — Guru Dev — tools/patches/p638.py + p638.js
- Reader page, all stotras: order is picture, name, one line, verse, in Read and Chant along. W.fit38 sets it on every draw and on resize: letters first (18 to 14.5 px, moved by Aa) so that a line takes at most 2 even rows; then the picture takes the space left above the verse (at least 84 px, 64 in Chant along).
- Lines with two halves (Kavacham, Lakṣmī, Tiruppāvai taniyan): one half per row; if too long, each half gets its own bar (pd38). ti38 = tighter rows for the eight-line pāśurams.
- The maroon band on the picture is gone: the label shows when the picture is opened (data-cap, cap38). Names on figures stay, in quiet colours; hidden when the picture is under 185 px.
- Calm colours: no coloured boxes, highlight in Chant along is pale green.
- Known: on phones 700 px high or less, Tiruppāvai (8 lines) still needs a short scroll; so does its taniyan on every phone.

## Benchmark 5 (24 Dec 2026) = build 639, commit bf966b2, branch benchmark-5-build639 (owner asked, before the trials of 640).

## Build 640 (24 Dec 2026, late) — Guru Dev — tools/patches/p640.py + p640.js (hooks in b636, block b640)
- Fixes for all: Tiruppāvai taniyan picture = whole painting, page width (fit38 wrapper). Full screen (data-f26) keeps the Back / Next bar in Read. Opened picture (#zv27) has Back / Next and swipe; the page underneath moves along (zn()).
- Test list #tl40 (🧪 List in the Test bar, row in You): every trial with switch, Try it, Keep / Change / Drop (S.a40), Copy my answers, Switch all trials off. #bk40 = way back to the list.
- Trials (S.t40): gp Godā wakes the ten friends, pāśurams 6-15 ('a' 🌸 chip, 'b' chip + her words; texts GP in p640.js); day Home A follows the hour (h = pretend time); wk My week (S.wk40, default Tue/Sat hc, Fri lk); st seven steps on the stotra page (S.sp40); who '' / new / stu (Kavacham hidden and found by search / first under "Swamy asked us to do daily"); now Kavacham 20-22 by the clock (NW, hours approximate).
- First opening #fo40 is a trial only: it stores just S.mt40 (minutes), which decides the lamps on Home A. Progress, language and verses are not touched. It is not shown to real new users yet.
- Not built: dharma sandehalu, Swamy's short talks, "Questions people ask" (need Swamy's words); "Today's verse" on Today's name card.
- Tests: node --check; smoke 13 clean; check-standard: 19 same as 639 (As now differs from 617 only in the day strip, as before); every trial tapped through; pāśurams 6-15 and Kavacham 20-22 in en/te/hi at 360, 375, 430 px, nothing cut. Not tested on an iPhone.

## Build 641 (25 Dec 2026) — Guru Dev — tools/patches/p641.py
- Parayanam "From here to the end" (and "Carry on: … to the end" after one part): the tap was caught by the single-verse branch of b431 (fcRdStart with a part name) and failed. Now only keys with ':' go there. Before a chant starts, part 1 also shows its two buttons.
- Chant along without a recording: time of a line = its beats (bt41: short 1, long 2) × 340 / 225 / 125 ms, gap between verses 1.7 / 1 / 0.5 s (before: fixed 7.5 / 5.5 / 3.8 s a line). A change of speed acts at once. The button shows minutes for the whole stotra. Chālīsā: 10 / 6.4 / 3.5 min.
- Stotra pictures (class fl41): the square paintings fill the wide frame, not stretched, same size as before; FY41 = middle of what matters in %; 0 = stays whole (Kavacham 7, 9, 10, 16, 18, 30, 33: diagrams and many figures). Tap = whole painting. Names move up into the frame, hidden when their figure is outside.
- Tests: every part to the end in a browser with real sound (parts 1→7, 108 twice then Blessings), smoke 13 clean, no page errors. Not tested on an iPhone.

## Build 642 (25 Dec 2026) — Guru Dev — tools/patches/p642.py
- Test list: link at the top to the six clickable app designs (private Claude page, opens only for the owner). Nothing in the app itself uses them yet.

## Build 643 (25 Dec 2026) — Guru Dev — tools/patches/p643.py + p643.js + p643.css + p643-feel.json
- The six new Homes on real progress (S.nh36 = d1 … d6; '' = as now, untouched). Bar above the tabs: Now, 1 to 6. They only replace Home; every button opens an existing section (start, paray, sp36, reader, ownp sw, ht sat, lpopen sto). They work for the stotra being learned (fam34) and in en/te/hi.
- Main button follows the day: practice, then chant, then Feel (S.nh36d, S.doneDay). Streak and revision rules are not touched.
- Feel this verse (#fl43): ten verses have written scenes in English (p643-feel.json, drafts); the rest and te/hi use the one-line meaning and the names. For other stotras Feel opens the reading page.
- html attribute is data-hm43, NOT data-h43: buttons use data-h43 and closest() would find the html element.
- Fix for Home A and C too: My progress and For today sheets were hidden with the old page.
- Not built: new verse, Parayanam and controls screens of the previews. Tests: every button of the six tapped, smoke 13 clean, en/te/hi at 390 px. Not tested on an iPhone.

## Build 644 (25 Dec 2026) — Guru Dev — tools/patches/p644.py + p644.js + p644.css (run on build 642; they contain all of 643)
- Style 1: plan line under the button (Revise 36, 39 · New 40, 41 · Change = popen), Swadhyayam right below it.
- Style 7 (S.nh36 = d7): the owner's own Home, tidied, as a copy: Today's name card (the real .tdnT), verse picture, one progress line, practice card with verse numbers, Swadhyayam, parayanam, other rows. "Now" is not touched.
- Today's name sheet (.l1sh) opens over the new Homes.
- check-standard: 18 the same. As now differs by a small strip (227,1507,527,1535); the same difference is there with build 640, so it is older than today's builds. Not looked into.

## Build 645 (25 Dec 2026) — Guru Dev — tools/patches/p645.py + p645.js + p645.css (run on build 642; they contain all of 643 and 644)
- Style 7 removed (owner did not like the stacked cards); a phone that had 7 opens 8.
- Style 8 (S.nh36 = d8), for nitya sadhana: 1 one picture card for NOW (now45: satsang from 45 min before to 1 h after, else learn, chant, Swadhyayam, then Feel), 2 "My sadhana today" circles (IT45, chosen in S.sad45 with Change), 3 six doors (Stotras, Parayanam, Swadhyayam or Revise, Satsang, Read, My progress).
- A new area = a door, plus an entry in IT45 / all45 if it can be a daily item. "Daily life" (prayers, japa, seva) is not shown until there is content from Swamy.
- Swadhyayam shows only when it shows in the app now (X.sw()).
- Seen in a test: "Continue" on the streak screen (#b83st) did not close it when tapped early; it closed by itself. Same on the old Home. Not looked into.
- Tests: all 14 buttons, Read and Change sheets, chant-only choice, en/te/hi, smoke 13 clean. Not tested on an iPhone.

## Build 646 (25 Dec 2026) — Guru Dev — tools/patches/p646.py + p646.js + p646.css (run on build 642; they contain all of 643 to 645)
- Style 9 (S.nh36 = d9): one steady picture (icon-512.png, the Vishnu of the owner's Home) in a circle, ring = verses learned; under it the "now" text and button (now45), then the same circles and doors as 8 (low46, shared), in quiet colours. 8 is kept to compare.
- Tests: 15 buttons, en and te at 390 × 844 (all on one screen without the test bar), smoke 13 clean. Not tested on an iPhone.

## Build 647 (25 Dec 2026) — Guru Dev — tools/patches/p647.py + p647.js + p647.css (run on build 642; they contain all of 643 to 646)
- Owner: Home top design did nothing. Cause: styles 1 to 9 hide the old top (.hasrib, .tdnT). Now style 9 shows the real ones when S.hds is set (html[data-top47]); only .dh-slk3 and .dh-ess are hidden. S.hds '' = the plain circle of 646.
- Styles 1 to 8 keep their own top; a new choice in Home top design opens style 9 (S.hd47 = last choice seen).
- When the top becomes visible the app renders once more, because the designs measure themselves.
- How to read sheet (.rdbg, .rdsh) opens over the new Homes.
- Tests: all 12 designs after a reload and after switching away and back; top buttons; smoke 13 clean. The standard designs' own code is not touched. Not tested on an iPhone.

## Build 648 (25 Dec 2026) — Guru Dev — tools/patches/p648.py + p648.js + p648.css (run on build 642; they contain all of 643 to 647)
- Owner: style 9 does not need Sloka Guru and the progress bar; say Nitya Sadhana; space it properly.
- Style 9 only: the name plate (.gx5) shows the words Nitya Sadhana (en, te, hi) in place of the plate picture and bar. Tapping it still opens My progress. The plain circle has a plain gold ring, no progress.
- Design N: the words sit below the picture. Spacing evened out in all 12.
- The old Home and styles 1 to 8 are unchanged. Tests: all 12 plus the circle looked at, G also in Telugu; smoke 13. Not tested on an iPhone.

## Build 649 (25 Dec 2026) — Guru Dev — tools/patches/p649.py + p649.js + p649.css (run on build 642; they contain all of 643 to 648)
- Owner: the verse name looked as big as Nitya Sadhana. Style 9: the verse name is now 18px, the lines around it 14px.
- Fixed from 648: the title stayed in English in Telugu and Hindi (html lang is not set by the app; now html[data-l49]).
- Tests: all 12 tops and the circle looked at, G in te and hi; smoke 13. Not tested on an iPhone.

## Build 650 (25 Dec 2026) — Guru Dev — tools/patches/p650.py + p650.js + p650.css (run on build 642; they contain all of 643 to 649)
- Owner: two names on Home (Today's name and the verse's name) confuse. Style 9 now shows the verse by its opening words: open50(n), up to 3 words / 30 letters of the first line, in the app language, all stotras. When the day is finished: opening words + the one-line meaning.
- Styles 1 to 8 still show the verse's name.
- Tests: all 108 verses and the 4 other stotras' first verse in en/te/hi (a few very long words take two lines); finished day; smoke 13. Not tested on an iPhone.

## Build 651 (25 Dec 2026) — Guru Dev — tools/patches/p651.py + p651.js + p651.css (run on build 642; they contain all of 643 to 650)
- Owner: after the day is done there was no way to go on (the new Homes hid the old "next verse" button). Styles 9 to 13: when the chosen sadhana is done the main button is Learn more (act start = the next new verses); while chanting is pending there is a chip "+ New verses". more51(), now51().
- Four new styles, picture on top and boxes below: d10 gold drawings, d11 pictures, d12 all on one screen, d13 peacock night. They use data-hm43=d9 (shared look) + data-s51. d10 and d11 have the Home top design; d12 and d13 have their own picture (ban51; d12 follows F, I, V = lotus pond, else Lakshmi Narayana).
- One list of boxes: BX(). A new section = one line there; it appears in all four. Swadhyayam and Revise only for students (X.sw()).
- Daily prayers opens what exists (opening prayers, today's name, verses for needs); morning, food and bedtime prayers wait for the guru.
- Tests: every button of d10 and d12 tapped, day open and day done; Learn more opens the next verse; en, te, hi; widths 320, 375, 390; all 108 learned; smoke 13. Not tested on an iPhone.

## Build 652 (25 Dec 2026) — Guru Dev — tools/patches/p652.py + p652.js + p652.css + p652-reader.css (run on build 651)
- Stotra reader, all stotras: every painting is shown whole in a frame of its own shape, in the middle, as in Tiruppāvai (no crop of figures, no blurred sides). CR52 = the part kept, top % to bottom %, set by eye per painting; FY41 is gone. The strips of Kavacham 17, 20-22 use the full width. Full screen: picture up to 46% of the height. A square painting cannot fill a wide frame without cutting: for that a wide (16:9 or 5:2) painting is needed.
- Gold frames for picture and verse, colours for the names (t52-0..3) and the hours (h52 dawn … mid), speaker chip with the face from v3.webp (av52), lotus card for the short line, warm gold highlight in Chant along.
- Pace without a recording: 290 / 190 / 105 ms a beat (was 340 / 225 / 125), shorter gaps.
- Homes d14 to d17 begin with one question (S.wy52, in the order tapped; ask()). IT = the purposes: l c p r g s. s (Swadhyayam) only when X.sw(). Without l the Revise tab is hidden (data-nl52). S.vw52='any' = test switch to see it as a non-student. S.op52 = prayers / reading opened today. Not shown to real new users yet; progress, streak and revision are not touched.
- Tests: 298 reader pages at 360 and 390 px in en/te/hi (Read and Chant along): whole picture, nothing cut; question, every purpose in the four Homes, reload, Everything sheet; smoke 13. Not tested on an iPhone.

## Build 653 (25 Dec 2026) — Guru Dev — tools/patches/p653.py + p653.js + p653.css (run on build 652)
- Homes d18 to d22: every section of BX() is always on screen; the welcome choice (S.wy52) only sets the order and a gold edge; practice is one slim line "For you today" (line()), which is the next chosen thing. d18 Boxes, d19 Temple doors, d20 Big list, d21 Full lotus, d22 Picture wall.
- Skipping the question in these five stores S.wy52=['n']: normal order, and the line offers today's name. The Revise tab is never hidden here. W.x52 = what p652 lends to later blocks.
- Tests: every section tapped in all five, as Anyone and as Student; 320, 360 and 430 px in en/te/hi; question, skip, reload; progress unchanged; smoke clean. check-standard: "As now" differs by one line of text, the same in build 651. Not tested on an iPhone.

## Build 654 (26 Dec 2026) — Guru Dev — tools/patches/p654.py + p654.js + p654.css (run on build 653)
- Homes d23 ivory boxes, d24 painting boxes, d25 jewel boxes, d26 gold circles: big boxes, no practice card; the line under each name says what is on today. Sections in SX(): Stotras, Daily prayers, Swadhyayam (students), Satsang, Dharma Sandehalu, Books, Stories, Seva, My journey.
- Section pages in PG (SEC = the open one), tiles or list (S.lt54). Stotras: Learn / Chant / Meaning / Revise first, then the stotra. Learn opens the standard Today screen unchanged (PRC, html[data-p54]) under a fixed back bar (#bk54, on body so that the standard layout is not touched).
- Tabs in these four only (hsTabs is wrapped): Home, Practice, Satsang, You. Learn and Revise are reached from the section pages and the back bar. A gold dot on Practice = not done today.
- Dharma Sandehalu: 12 questions without answers (they wait for the guru), S.dq54 = marked, S.sq54 = own question, sent with the phone's share sheet. Seva: S.sv54 = days. Progress, streak and revision are not touched.
- The 3-stotra limit (my34Add) still applies when a fourth is chosen in Learn.
- Tests: every item of every section tapped; 320, 360, 390, 430 px in en/te/hi, Anyone and Student; smoke clean; check-standard: all same, "As now" differs by the one known line. Not tested on an iPhone.

## Build 655 (26 Dec 2026) — Guru Dev — tools/patches/p655.py + p655.js + p655.css + p655-dd.json (run on build 654), tools/narayana-hero.py, tools/box-pics.py
- Stotra reader, all stotras. Speeds: Slow, Normal, Bit faster (S.sp20='b', 145 ms a beat), Fast. Pictures are as wide as the page, up to 27% of the screen height in Chant along and 36% in Read (nothing cut). see33(): the page follows the line and keeps the next one in view, any letter size, with or without full screen. wd55(): the word being chanted lights up in the practice colour (#f8d377), its time = its share of the line.
- Screen lock: the reader now uses the full chant's keeper (rd55 in wkWant; asked for again every second; the silent video always runs in the iPhone Home Screen app). After a lock or another app, Chant along goes on by itself from the same line.
- Homes d27 (9+), d28 (23+), d29 (26+): copies; 9, 23 and 26 are unchanged. img/home/nar-*.webp = Narayana of Kavacham verse 31 without the seated person and galaxies (legs and lotus from hero-v16). img/home/b-*.webp = box pictures from the app's own paintings.
- Arrange my boxes: S.ly55[place] {o order, h hidden, c 2-4 in a row, s shape, t top picture, p practice card/line/off, m my sadhana}. Works on Home and in every section page (tiles view). Drag = pointer events, arrow keys too.
- New sections, only in these three: pa Parayanam, ts 5 minutes a day (S.ts55), dd Divya Deshams (S.dd55 visited; names only, draft for the guru), jo My journey as a page (days, Swadhyayam minutes, verses). Someone who has not started anything sees the four small steps in place of My sadhana.
- Tests: node --check; smoke 13 clean; check-standard: all same, "As now" differs by the one known line; big letters in 3 stotras, 16 s each: the line was always in view; drag, hide, reset; 320 and 390 px, en and te. Not tested on an iPhone: screen lock, drag by finger.

## Build 656 (26 Dec 2026) — Guru Dev — tools/patches/p656.py + p656.js + p656.css + p656-dd.json (run on build 655), tools/narayana-galaxy.py, content/videos.json
- Only Homes d27, d28, d29 (9+, 23+, 26+). d23 to d26 and all others keep their pages (def() falls back to the old PG entry).
- Fixed: with 3 stotras chosen (S.my34) a fourth could not be opened from Learn or Revise; it stayed on the Sahasranamam. go56() opens any stotra and leaves S.my34 as it was. Fixed for every style: the full meaning page of other stotras showed the Sahasranamam one-line meaning with the same number (olOne, mCard).
- Stotras: stotra first (page sk), then Learn, Chant, Read by myself, Meaning, Revise. Chant (page ch): along, by myself, some verses, parayanam. fv = favourites (S.fv56, the item's own attribute as key).
- Home: galaxy top (nar-galaxy.webp, default of 9+; the 3 others stay in Arrange my boxes), rings = parayanam (or the sankalpa) and verses learned, arrow on Today's name, ♡, Learning now ▾ and Change = one sheet (stotra, verses a day, verses to revise), numbers on one line (+N), status under each sadhana, ? = what is my sadhana, week in one line, Margali strip only on its 30 days. Streak opens My journey (page jo: month calendar, day details, verse table from hist / dayv / rev of every stotra).
- Seva box is hidden once by default (S.se56); ＋ in Arrange my boxes brings it back.
- Parayanam: S.sk56 {k,t,d}; the Sahasranamam ticks itself when S.parc grows (S.pc56).
- Satsang tab and box open one page (sa); the old dates page is behind "Next satsang". Videos: one line each in content/videos.json (k talk | kids | q, q = question key); they play inside the app.
- #mc56 = short meaning card for every mvopen in these Homes; "Hear it, story and more" opens the old page.
- Drafts for Swamy: 6 daily prayers (PR), 33 temple lines (p656-dd.json; 75 left), small acts (AC). Temple pictures: put img/dd/N.webp (N = 1..108) and they show by themselves.
- No regex lookbehind anywhere: iPhones before iOS 16.4 would not start the app.
- Tests: 25 stotra routes with 3 chosen, all new buttons, 320 / 360 / 390 / 430 px, en te hi, smoke 13 clean, check-standard same (As now: the one known line). Not tested on an iPhone. Videos not tested (no links yet).

## Build 657 (26 Dec 2026, evening) — Guru Dev — tools/patches/p657.py + p657.js + p657.css (run on build 656), tools/box-pics.py, content/dharma.json, content/stotras/par-*.json
- Only Homes d27, d28, d29 (9+, 23+, 26+). check-standard: 18 same, As now = the one known line.
- Path of six steps for each stotra (steps(k)): listen or read, learn, meaning, revise, chant the whole, parayanam. Stotra page = the path; Home card = its last line. Nothing is locked. Data S.pt57[k] {h, m, c, p}.
- Home: peacock learning card (W.pr56 replaced), my sadhana in one panel with the week (W.sp57), Margali band with a quick card (mb57, mq), title with lotus, boxes as cards, a lone last box becomes a wide row. "Explore" is now "Sadhana and knowledge". Box pictures recut: st, pa, dd, bk.
- Arrange my boxes: Progress = two rings or sliding cards (S.ly55.home.r), Line on top = Srimate Ramanujaya (default), Asmad gurubhyo, Sri gurubhyo (S.ly55.home.g).
- Practice tab = page pm (only learning). The earlier screen: "Open the earlier practice screen" (OLD flag). Learn from a stotra page also comes here.
- Parayanam: by myself / with a group. New texts in rd57 (three scripts, letter size, moves line by line without sound, place kept in S.rp57): sr Sankshepa Ramayanam 100 verses (two digital texts compared), gi Gita 15 (two compared), la Lalitha 4 + 183 (one text only, not compared). Not in ST31: no verse-by-verse learning yet. Missing: Lakshmi Sahasranamam, Stotra Ratnam (no reliable text found; ask owner for a book).
- Satsang: what you can do, how it goes, Swamy's whole channel as one list (videos.json channel = UU… uploads list, 8 videos on 26 Dec). Playback not tested here: YouTube is blocked in this workspace.
- Dharma Sandehalu: 26 questions with short DRAFT answers in 3 languages; a video with k:q and q:<key> in videos.json replaces the "will come here" box.

## Build 658 (26 Dec 2026, night) — Guru Dev — tools/patches/p658.py + p658.js + p658.css (run on build 657), tools/narayana-galaxy.py
- Homes d27, d28, d29 only. After the owner's three Gemini pictures (maroon, saffron, night): a tighter Home and four colours. Old Homes: 18 same, As now = the one known line.
- S.ly55.home.c8 = maroon (default of 9+), saffron, peacock (default of 23+ and 26+), night. html[data-c58] = colour, html[data-n58] = night on Home only; section pages stay light. Colours are CSS variables --c1 --c2 --c3 --ti.
- Skies: nar-galaxy-maroon / -saffron / -night.webp, only the sky is tinted; the Lord is the same painting. Night always uses the galaxy top.
- Palette button under the streak = "Look" sheet: colours, two rings or sliding cards, full or small learning card, Arrange my boxes.
- Heights at 390 px: title 117 to 82, learning card 235 to 199, my sadhana 209 to 167, Margali 150 to 118, boxes 172 to 140. The bar in My sadhana is now "✓ 0 / 2" beside Change.
- Not tested on an iPhone.

## Build 659 (26 Dec 2026) · Guru Dev only · Homes 9+, 23+, 26+
- Colours: six light Vedic ones (haldi, chandan, kesari, padma, tulasi, neela) with light skies `img/home/nar-sky-*.webp` (`tools/narayana-light.py`). Defaults: 9+ haldi, 23+ tulasi, 26+ padma. The four deep ones stay in Look. A colour picked in 658 is cleared once (`S.c59`).
- Side tabs (`sd59`): Parayanam on the left, verses learned (green) on the right. Tap or swipe opens; drag up or down, place kept in `S.ly55.home.yl / yr`. Look › My progress: Side tabs (default), Two rings, Sliding cards.
- Chant along stopping on one verse: `S.co32='1'` stayed saved after one tap of "This one only". It is now cleared each time Chant along opens (all styles, it is a bug fix), and the button says "Goes on ✓" or "Stops here".
- Stotra reader fits the screen (`f59`, new Homes only): one header row less, picture takes the space left, letters never under 14.5 px. Too long to fit: Tiruppavai opening verse (taniyan), and long pasurams on very small phones (360 x 640); these scroll with the line.
- Page "Remember it" (`s:rm`, from Practice): one verse hides its words in four steps, joins to the next verse, the guru's way in 7 steps. Texts are drafts for guru review.
- Checked in Chrome at phone sizes, not on an iPhone.

## Build 660 (26 Dec 2026) · Guru Dev only · Homes 9+, 23+, 26+
- Night: the lower half was a brighter purple than the picture. Now one star sky runs behind the whole Home (`--sk`, img/home/sky-*.webp, tiles top to bottom) and the picture melts into it (mask); cards are smoky glass (`--g1 --g2 --gb`).
- Two more night looks: Milky Way and Nebula (`c8` milky, nebula; `data-g60`). Skies are drawn by code, no photographs: `tools/deep-sky.c`, then `tools/narayana-deep.py` puts the Lord in. Commands are at the top of each file (hero 1200x1070, seeds 5 and 11, tile 0; page 780x1950, seed 21, tile 1).
- Side tabs are tall again like build 609: Parayanam maroon on the left (shows the coming parayanam's day and time, else the count), Learned green on the right with a progress line. `S.c60` clears the places saved in 659 once.
- Fixed: with a satsang in the next 2 days "My sadhana" had 3 boxes in one row and the words broke letter by letter.
- The phone's top strip (theme-color) follows the picture on these Homes.
- Checked in Chrome at phone sizes, not on an iPhone.

## Build 661 (27 Dec 2026) · Guru Dev only · Homes 9+, 23+, 26+
- Five looks from the hymns, all drafts for guru review: Wheel of time (Rig Veda 1.155.6), Supreme abode (Rig Veda 1.22.20), Sun beyond darkness (Purusha Suktam), Dark blue cloud with lightning (Narayana Suktam), Milk ocean (the dhyana sloka, not the Vedas). Sources are kept out of the app.
- Pictures: `tools/deep-sky.c` (modes wheel, padam, aditya, megha, ksheera, seeds 7 and 9; calm-*, seed 23), then `tools/narayana-vedic.py`. The wheel is two layers: `gal-wheel.webp` turns (CSS, 5 minutes a turn, still when the phone asks for less motion) behind `nar-deep-wheel.webp`.
- Look sheet: hymns, night skies, colours, My progress, learning card.
- Side tabs take the colour of the look. New second style "Two cards" (`tw61`) under the title. `side(MODE)` makes both.
- Parayanam shows the next one on any date (`satEv`), or "No date yet". Learned shows the number a day, verses to revise, the date all will be learned at this pace, and Change (same sheet as the learning card).
- Checked in Chrome at phone sizes, not on an iPhone.

## Build 662 (27 Dec 2026) · Guru Dev only — tools/patches/p662.py + p662.js + p662.css (run on build 661)
- Fixes, every style: Begin (first tap of the day) opened the prayer screen behind the new Homes: h36 is now empty while PR is on. `st62go` / `fix()`: if the next verses are already learned, S.pos moves to the first one not learned (before: the day was marked done without practice); if all are learned, a sheet offers the whole chant.
- Parayanam repeats (107, 108, phala 27, 32): counted per verse in `FCA.rd62`; `FCA.j62` waits for a jump to land (iPhone seeks late) and asks again up to 3 times. Reproduced on 661 with currentTime delayed 2.2 s: endless 107; on 662: 1/2, 2/2, then 108 1/2, 2/2. Manual next / previous clears the counts in fcOnePlay.
- `bit62`: in All verses, Book, or One verse when the letters would get small, only the line being chanted is shown. S.fclong 'whole' switches it off. Checked for all 188 keys in te / sa / en at 700 px.
- Defaults set once (S.def62): Parayanam Krishna blue, full screen, one verse; reader speed Normal.
- Hanuman Chalisa reader: page 44 = jayakara (HCEND62). Verses to learn stay 43.
- Homes 9+, 23+, 26+, Simple: reader opens in Chant along and full screen (S.rf62 = 0 once the person leaves full screen), top bar #fx62; `big()` keeps pictures at least 43% of the height or the full width and shows the role under each name when it fits (sh62). Practice header readable on light colours.
- New Home d30 "★ Simple" next to Now in the test bar. S.ly55.home is swapped with home62 (`swap()`), so the other Homes keep their own look. Default colour chandan, progress 'one' (one line; also a new choice in Look). st62 = steps as icons. bx62 = four boxes, the rest under More.
- Daily chanting: page `dc`, S.dq62 {l, i, d, f}; hooks last62 / end62 in the reader and rd57; Sahasranamam always waits for a tap (sound on iPhone needs one).
- Lists in Simple: boxes / big pictures / list (S.lt54 '' | b | l), Parayanam page too.
- Tests: node --check; smoke 13 clean; check-standard 18 same, As now = the one known line; every button on 8 pages tapped; Begin on 13 Homes; 320 to 393 px, en te hi. Not tested on an iPhone.

## Build 663 (27 Dec 2026) · Guru Dev only — tools/patches/p663.py + p663.js + p663.css (run on build 662)
- Owner: the six-step path was too much. In ★ Simple (d30) only, every stotra page (PG.sk) now has three plain choices: Learn (one Begin button, "N to revise today" under it when due), Chant the whole (opens page `ch`: listen, read, some verses, parayanam) and Meaning; "Remember it easily" is a small link. No ticks, line or "You are here".
- W.st62 returns '' : no step icons on the learning card. Homes 9+, 23+, 26+ keep the path. Nothing saved changes (S.pt57 still counts).
- Begin starts practice for the stotra being learned; for another stotra it first switches to it and shows its Practice page.
- Tests: node --check; smoke 13 clean; check-standard 18 same, As now = the one known line; all buttons; five stotras in en te hi at 320, 360, 393 px. Not tested on an iPhone.

## Build 664 (27 Dec 2026) · Guru Dev only — tools/patches/p664.py + p664.js + p664.css (run on build 663)
- ★ Simple (d30) only. The Practice tab opens the earlier Revise page (HT 'prac'), unchanged, and is called Revise; dot = a revision is due today. Page `pm` is no longer reached from Simple (W.pm57 wrapped); 9+, 23+, 26+ keep it.
- Main button (W.lbl64): Start today's practice · N min; when done, "Practice done today" and an outlined "Tomorrow's verse N · learn early"; Continue N if the extra verse was started; Practise again if nothing is left.
- Another stotra's page says "Learn this now": it switches and stays on that page, where Start today's practice is ready (sound on iPhone needs its own tap).
- Tests: node --check; smoke 13 clean; check-standard 18 same, As now = the one known line; en 393, te 320, hi 360, day open and done. Not tested on an iPhone.

## Build 665 (28 Dec 2026) · Guru Dev only — tools/patches/p665.py + p665.js + p665.css (run on build 664)
- Stotra reader, every style: `W.f65` runs last. The verse is fitted first; the picture gets the space that is left. Order: smaller picture (92 px at least), tighter lines, letters down to 14.5 / 15.5 px, one-line plate; an eight-line pāśuram on a short screen gets a small picture beside the title (class n65). The cause of the first page being cut: #fx62 (top bar in full screen) moved the page down 26 px after the fit; it now fits again.
- Measured at 393 x 852 / 745 / 660 and 360 x 640, en and te, all pages of nk, hc, tp, lk: in full screen only the Tiruppāvai opening verse (short screens) and the Kavacham strips 20 and 22 at 360 x 640 still scroll. Older Homes without full screen have a taller header: more pages scroll on short screens.
- The full chant page (.fcs-a): framed centred verses, picture on top (#hb65). Same data and buttons.
- Four new Homes: S.hs65 = 1 Pearl, 2 Moonlight, 3 Lotus, 4 Srirangam night, always with S.nh36 = 'd30', so all rules of Simple apply. html[data-h65] on Home only. swap() in b662 now has three slots (S.ly55.hs65; S.l62 = 0 others, 1 Simple, 2 these four).
- Home order: night picture, My sadhana (1 and 3 rows, 2 and 4 tiles; third item = Swadhyayam for students, else Parayanam), Today cards (special day or Dhanurmāsam, Gita verse, story), Explore. The big button follows the day: practice, chanting, Swadhyayam, then tomorrow's verse. Add a section = one line in apps(). S.vw65 = i | p | l.
- New sections: jp Japam (S.jp65, phone only), gp Guru parampara (10 names to Śrī Rāmānuja, draft for Swamy). Gita opens rd57('gi').
- Muthyala Harathi: docs/pdf/muthyala-harathi-te.pdf (tools/harathi), typed from the owner's photos; opens from Daily prayers and the bookshelf.
- Tests: node --check; smoke 13 clean; check-standard 18 same, As now = the one known line; all 27 buttons of the new Home tapped; 393 and 320 px, en and te, day open and done. Not tested on an iPhone.

## Build 666 (28 Dec 2026) · Guru Dev only — tools/patches/p666.py + p666.js + p666.css (run on build 665)
- Colour engine `W.paint66`: in the four new Homes (hs65 1..4) every colour rule of all stylesheets is rewritten with that style's palette `PL[n]` into `<style id="g66">`, active under `html[data-g65]` on every page. `KEEP` = selectors that keep their own colours. Older Homes are untouched.
- Reader fit `W.f65` (every style): verse first, picture full width with the frame cut to the room left (`--fr` ratio, `--fy` focus: .32 square, .42 wide). Extra buttons fold behind "⋯" only when needed.
- Stotra pages: Learn starts in one tap (`lrn:k`), revise card, coloured tiles, picture button; PDF sheet; sankalpa `S.sk56` + reminder time `S.sr66` (.ics file, Home strip `W.san66`; no push).
- Tabs: Home, Practice (was Revise), Satsang, You. My sadhana `S.ms65` = r (rows) | c (circles), switch in the test bar.
- Known: Tiruppavai opening verse still scrolls on short screens. Not tested on an iPhone.

## Build 667 (28 Dec 2026) · Guru Dev only — tools/patches/p667.py + p667a..e.js + p667.css (run on build 666)
- Only the four new styles (hs65 1..4), except the "App style: Earlier / New" switch (You tab and test bar), which is in every style. S.old67 = the style to go back to, S.lp67 = last colour. S.lay67 't' = Home with three tabs (My sadhana, Today, Grow).
- Hooks in older code: t34 → W.tx67 (word Sankalpam); W.hm67 (Home sheet), W.ap67 (sections), W.x62 (daily chanting: DQ, run, card…), W.fc67 (top of the full chant), W.ce67 (buttons after Skip). `IN` in p667a = the short guide of every page.
- New pages: sn sankalpam, pt parts of any stotra (PT), sf my shelf (S.sh67; files in IndexedDB sg_u67), md my discipline (owner only, S.md67), mh Muthyala Harathi (content/stotras/muthyala-harathi.json; PDF te2). Own items in the daily list have the key u:<id>.
- S.dm67 = d (private pages hidden) | n (as a new person). S.lg67 = day log for My journey. S.po67 = 0 turns the 5-minute window off. S.lt54 = one view for all lists ('' tiles, b big, l list).
- pickGo(): chosen verses; a due one counts as revision, the others run with rt 'free' and change nothing.
- --gb clash fixed: the night Home (b660) also uses --gb; sheets and windows set it back.
- Tests: node --check; smoke 13 clean; check-standard 18 same, As now = the one known line; 221 buttons tapped on 22 pages; en 393, te 320, hi 360; all four colours; 3 views. Not tested on an iPhone; YouTube playback and Microsoft sign-in could not be tested here.

## Build 668 (28 Dec 2026) · Guru Dev only — tools/patches/p668.py + p668a..c.js + p668.css (run on build 667)
- Only the four new styles (hs65 1..4).
- Back: `W.navA68` (the very first click listener, in p668.py) + `step()` in p668a keep a stack of places {view, HT, HMS, OWNP, LP, section, stotra, scroll}. Back and Close return to the previous place; a bottom tab starts a new stack. `W.nav68()` resets it (used by tools/crawl-back.py).
- One screen for each thing: `remap()` sends HT 'sat' to section sa, the organise form to section so, HMS 'jr' to section jo. `Q.set(sec)` sets the section without drawing.
- Home: tabs `W.tb68`, three tabs became the default once (S.nv68); favourites only behind the heart; title design S.tt68 = '' silk | g garland | p plain.
- Practice: `W.pr68` draws the whole page; the old blocks are hidden (html[data-pr68]); "Mark many" still opens the old panel (RVM.br). mark() changes S.learned / S.rev as the old sheet did.
- You: `W.yo68`. Old rows stay hidden in the page and are clicked through (OR[]), so a new old-style row appears by itself in "For me" or "Help".
- Satsang: join(), talkP(), holy() in p668c. Talks come from content/videos.json (g = g|s|k|f topic, min) plus S.vd67; watched S.wv68. Holy days = satsang.json days + the app's calendar for 120 days, .ics per day.
- Header: --sky without white haze, --hd68 per style.
- Tests: node --check; smoke 13 clean; check-standard; crawl-back on 27 pages: only practice left, where ✕ first pauses and the second ✕ leaves; en 393, te 320, hi 360; all four colours. Not tested on an iPhone; YouTube and calendar files not tested on a phone.

## Build 669 (28 Dec 2026) · Guru Dev only — tools/patches/p669.py + p669a, b, d, c.js (in that order) + p669.css (run on build 668)
- Readers, every style: easy / as written per stotra (`S.ezs`, `b20Ezo(v,all)`); the settings sheet shows the real state (before, it looked for a button that does not exist in Chant along); scroll stops at the end of the page (`S.ae69` '1' = go on); chosen language and options clearly coloured; short meaning joined to the picture (`plate()`, `S.mp69`), never cut.
- Whole meaning `wm(k)` (#wm69) for vsn, tp, nk, hc, lk, gi, sr, la, mh: content/whole.json (new, drafts), content/oneline.json, the *-meanings.json files. Offered on the last page, after chanting ends, in All, on the stotra page, Parayanam and after the full parayanam.
- Japam (`PG.jp` in p669b): I tap / App says it / It hears me. One mala is made as one WAV file (`track()`), so it goes on with the phone locked; names are recorded once (IndexedDB sg_j69). Voice counting = sound then 0.35 s silence. iPhone vibration = hidden switch, may not work.
- My sadhana (`W.sa69`): plan S.sp69, page pl; morning and evening tabs (default for the owner, one list for others); page mn (word for morning and night, thankful line, weekly calendar file); page hf (plays today's verses, the Sahasranamam and japam with the phone locked; #listen opens it).
- My own sankalpams (p669d, owner only): S.mk69. The words are pasted on the phone. They must never be put in the repo, it is public.
- Tests: tools/check-options.py (new) 246 choices, 0 wrong; Back check; smoke 13 clean; check-standard as before; microphone test with a made sound 12 of 12; one mala counted 108; short meaning checked at 4 heights in 3 languages. Not tested on an iPhone: locked phone, vibration, microphone, calendar files.

## Build 670 (29 Dec 2026) · Guru Dev only — tools/patches/p670.py + p670a, b.js + p670.css (run on build 669)
- Auto, every style: `scrStep` / `scrOnScroll` stopped when HT was not 'lib' (all new styles). Other stotras: "Read by myself" now opens one long page (`W.pg70(k,n,go)`) with a pill `#au70` (Auto, Pause, − speed +; S.au70). A finger on the page holds it, it goes on after 2 seconds. Also in the whole meaning. Not in #rd57, which has its own.
- Four new styles only, from here. Bell = own sheet `bellS()`: to do, coming up, messages (content/notices.json, added by hand; id, from, until, t, s, go), take care (S.bk70 = last saved copy), reminders, what to show (S.bl70), hidden lines (S.bs70). Red number = to do + messages + care + events today or tomorrow.
- Favourites: heart in every top band (`.hh70`): the page, or pick one thing on it (`pickable()`, `selOf()`), kept in S.fx70 {a: 'section|selector' or vs: go: yt: word:, t, i, s, g}. Whole stotras and pages stay in S.fv56. The heart on a verse, a meaning, a talk and the word of the day.
- Home: `W.st70` time a day for a new person (S.sp69.pl; S.np70 while shown as a new person), `W.hc70` hands-free card, `W.pt70` lotus petals instead of the temples (styles 2, 4), S.tc70 title colour, S.cs70 card size, You › Look › My saved look.
- Top band on iPhone starts at the very top; the notch space was counted twice.
- Tests: tools/check-stotras.py (new: taps every feature of the 5 stotras, 119 things), check-options 257 and 0 wrong, smoke 13 clean, check-standard as before, notch imitated in Chrome. Not tested on an iPhone.
- Branch `pearl-tabs-b670` keeps this build.

## Build 671 (29 Dec 2026) · Guru Dev only — tools/patches/p671.py + p671a, b.js + p671.css (run on build 670)
- Faded headings: an older saved look (S.lkK 'r', html[data-lkk=r]) painted the band pale while the title stayed cream. The new styles now win over every older look and data-lkk is held at 's'.
- Practice: `W.bn71` gives the banner two lines only: who chants, and "1 of 3 · Whole verse". Steps, path and "Revision 1 of 3, 2 more times" are gone from the screen (new styles). `#hp71` = His picture in the empty space (S.hm71), no words of meaning.
- Daily chanting: `W.fn71` marks the day only when nothing was skipped; `W.en71` asks when the end came before 30% of the usual time; closing with ✕ asks (`askS`). S.dq62.el = seconds per stotra.
- My sadhana: `tkS()` ticks what was done without the app (S.sd69); it never changes learned verses. Sankalpam moves to Done today.
- Home test bar is off; styles are a list in You (`W.sty71`), in every style. The Learn test bar stays.
- Tradition S.tr71 vai | gen: greeting on Home, pranam screen, opening of the full chant, S.fctrad.
- Japam: settings in a sheet (`jsS`), tanpura audio/bell/tanpura.m4a (made by us, 16 s loop from 1 s to 17 s), Web Audio only on the Japam page and only in "I tap"; mixed into the WAV in "App says it".
- Hands-free: audio of My shelf (S.hf69['x_'+id]), See the words, Check later (S.ck71).
- New person: `W.st70` first glance (S.gl71); invitations `inv()` after 7, 21 and 40 days of practice, one a week, never twice, counted on the phone, never for students.
- content/deep.json (15 longer Dharma answers), content/kids.json (17 story questions, 3 acharya stories). Drafts for Swamy.
- Reminders: One, Two or My own; the calendar way is folded.
- Tests: tools/check-headings.py (new) 276 pages in 6 set-ups, 0 wrong; 34 flows; check-stotras 119; check-options 214 (2 expected); smoke 13 clean; check-standard 18 same + the known line; crawl-back as build 670. Chrome only, not an iPhone.

## Build 672 (29 Dec 2026) · Guru Dev only — tools/patches/p672.py (run on build 671)
- Pranav's picture of Sri Ramanuja on his story (img/story/ramanuja.jpg). Swamy to check the picture (shikha, beads).
- HOSTING LIMIT: the Azure build is about 237 MB and the Free plan stops at 250 MB. Before adding more audio or pictures, take out files no page uses (check index.html, index-proto.html and index-dev.html first; audio/lesson1.m4a and the old full*.m4a are the first to look at).

## Build 673 (30 Dec 2026) · Guru Dev only — tools/patches/p673.py + p673a, b.js + p673.css (run on build 672)
- Owner's eighth list (31 points) and "a quick glance for the day". Only the four new styles, except the saving of a finished verse (every style).
- Verse repeating: a verse chanted to the end but closed on the last screen (app closed, phone locked) was not saved, so it came again. `S.rp73` is set at 'revdone' / 'done', removed in goNext / stopSave, and `settle()` applies it on the next Home. This is the likely cause of the owner's "verse 82 repeats"; it was not reproduced on his phone.
- Hands-free: order (`S.hf69.or`), pace (`sp`), Dhyanam (`d`), go on where it stopped (`S.hr73`), and at the end one question "did you chant along" (`S.hh73`). Yes = parayanam and due revisions counted. A new verse is never learned by listening.
- My list (`edS`): tick, add, remove, move, rename. Morning lines still open move to the evening (`co73`). A stotra of the daily list chanted from its own page counts (`sg73`).
- Japam: page put together again in p673b (name, way, mala, count, four tools); own text up to 700 letters; a long unit makes a shorter file (`UC` names per file) to save memory.
- New pages: qt Nārāyaṇa time, ac How our ācāryas lived (drafts for Swamy). Today = one card (`today()`). Rolling line `#gl73`, off with S.gl73 = 0. Home movement S.mv73.
- Bell: the red number counts only new messages, near dates and backup; it goes when opened (`S.bl73`).
- Settings: "See it on Home" and "Back to settings" (`#bs73`); the You tab opens where it was left for 30 minutes.
- The Parayanam side tab (#partab) is off in the new styles.
- Tests: node --check; own flow test of saving, hands-free, list, evening, settings, find; smoke 13 clean; check-headings 276, 0 wrong; check-options 218 (2 expected); check-stotras 119, 0 wrong; check-standard same + the known line; en 393, te 320, hi 360. Chrome only, not an iPhone.

## Build 674 (30 Dec 2026) · Guru Dev only — tools/patches/p674.py + p674a, b, c, d.js + p674.css (run on build 673)
- WRONG TICKS, fixed: (1) the day now runs until 03:00 everywhere: `now3()` is used by tdy, addDays, streak, dday; before, what was done at 00:30 was saved as the evening of the new day. (2) `W.dn74`: a line planned for the evening needs the evening. (3) one stotra marks only itself (`W.one74`, S.cd73); the Chant line needs the whole daily list. (4) a second tap within 1.1 s is ignored, Undo pill `#un74`, study is asked first. (5) japam in minutes kept apart for each part of the day. (6) a YouTube video in My shelf counts only while it plays. S.wy74 = when and how each line was marked; ✓ n on Home shows it, with "Not done". (1) and (5's storage) touch every style; the rest only the four new ones.
- Plan (d.js): S.sp69.af 1 = three parts; w = 'm' 'a' 'e' 'b' or letters ('ma','ae','mae'); lines `c_<stotra>` for any stotra; `W.hs74`, `W.sls74`, `W.slh74`. ✎ Edit opens the plan page; the old edS sheet is not reached any more. Learn in two parts: the second time repeats the same verses (`W.pg674`).
- Hands-free (c.js): player with previous, pause, next, list to jump, time left, end sheet; three ready ways; S.hl74 when it was played. `W.hq74()` gives the queue of b669.
- Home: day strip `.dy74`, short cards, sankalpam once, line under the title without a box, lamps, turning galaxies (`.gw74`). Page rh = my day, week, month.
- Today `W.td74`; Japam `W.md74` (rings), Narayana time `W.q74` (four ways, camera on the picture, flowers, voice, audio/bell/tanpura-soft.m4a); stotra page path, flow, verses a day; Find by section `W.fc74`.
- One picture of the Lord in the new styles: `W.im74` changes dhyanam.jpg and b-vs.webp to img/story/nar(-s).webp when a page is drawn. New: art/sty/sym/mal.webp (drawn by tools/art674.py).
- Tests: check-ticks.py (24, simulated clock), check-plan.py (21), check-handsfree.py, check-stotras 116 and 0 wrong (now waits for the page), check-headings 294 and 0, check-options 223 (the two known, plus the three ready ways of hands-free, where none is chosen until tapped), smoke 13 clean, check-standard 18 same + the known line. Chrome only, not an iPhone.

## Build 676 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p676.py + p676a/b/c.js + p676.css, on build 675. Test: tools/check-676.py (270 checks).
- Colour per section: html[data-pg76] (b blue learn, p purple chant, g green japam, s saffron prayers, t teal Swadhyayam/hands-free, r rose satsang, o red stories, k peacock temples/gurus, y gold books/journey, i indigo). S.hd75.col turns it off.
- Learn boxes: S.lh76 hidden, S.lx76 own boxes, content/boxes.json {who:{box:all|guru|me|off}} for all phones, S.lv76 the owner's draft. It hides a box, it does not protect a page.
- Narayana time: S.q73.n 0|1|'k'|'v'; eyes closed = a queue of sounds (W.qo76), hands-free choices are given back. Way 'd' Walk to Srirangam. Words are drafts for Swamy.
- Japam: .jp76 page; W.jw76 = japam in the Narayana view; W.vg76 silence needed for one count (long mantra needs more); small player W.mb76 (S.dk76 side).
- Praise: W.pr76, shown once (S.ms76). News line: W.nw76. Petals .fs76.
- check-standard.py shows changes between midnight and 03:00 because the app keeps the old day until 03:00. Compare with the build before.

## Build 675 (30 Dec 2026) · Guru Dev only — tools/patches/p675.py + p675.js + p675.css (run on build 674)
- His Home uses CIRCLES (S.ms65 'c'); build 674 was tried only in rows, so Sankalpam was there twice. Test both (check-675.py does).
- Home: `.dy75` parts of the day with bars; `.it75` one tile for each line, done or not, circle to tick; a done tile opens "when and how" (`wy:`), with Not done. In rows the done ones are small tiles below; no "show more". `merge()`: an own line with the name of a line of the app (his "Japam") is joined with it, ticks kept.
- Show or hide: S.hd75 {part:1}, S.hp75 '' | 's' | 'n' (picture), html[data-hd75], html[data-hp75].
- `band()` after each drawing: language and ? go to the top band, the description is one line (`.ds75`, short texts in SH), title and line shrink to fit.
- Hands-free: hf().mx = 'p' plan, 'm','e','w' ready, or id in S.mx75 (own mixes); new part 'q' quiet time (bell, tanpura-soft, bell). Chant lines and Swadhyayam are not in it: no recordings of those stotras exist.
- Satsang: `.sf75` flow, `.fg75` folds. You: search on top, S.fd68.o75 = the open group; "look" is split into lg, hm, lk. The DEV badge and "Looks for this screen" are hidden in the four new styles.
- Tests: check-675 134 right, check-ticks 24, check-plan 21, check-stotras 118 and 0 wrong, check-headings 294 and 0, check-options 186 (one known: no ready way chosen until tapped), smoke 13, check-standard 18 same + the known line. Chrome only, not an iPhone.

## Build 677 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p677.py + p677a/b.js + p677.css, on build 676. Pictures: tools/art677.py (jmal, gad, nan, sar). Test: tools/check-677.py (405 checks, 3 languages, 393 and 320 px).
- Morning and evening switch: S.ds77 '' sun and moon | 'm' temple band | 'b' as in 676 (`html[data-ds77]`). Done boxes: cream and gold with a green tick; no green backgrounds in the four new styles.
- The sky on Home: `W.fl77`, one blessing about every 95 s (13 s long): flowers, five ayudhas (with the Alvar of each), avatars, acharya. S.sh77 {h:'n'|'o'|'0', x:{kind off}}. Galaxies turn in 70 to 110 s.
- Who sees each part of Home: same store as Learn boxes, keys 'h_'+part (S.lv76 draft, content/boxes.json who). `W.hk77` gives the hidden list. It hides, it does not lock.
- Today: special day first, S.td77 {d,k} what was read. Words page `mn`: `.g77`.
- Practice: `.dt77` = tick for each finished time, number for the one now (bn71). My verses folded: S.mv77.
- Japam "It hears me": rewritten. New AudioContext for each start (the shared one is only the second try), autoGainControl on, threshold follows the voice (`W.hr77`), length of one name learned from the first three (S.jm69.pl). Made-sound test: 12/12, very quiet 12/12, noisy 12/12, slow 8/8, long mantra with a breath 4/4, no pause at all 11/14, room noise only 0. NOT tested on an iPhone.
- Narayana time: 'n' meaning of the name, 'p' five forms, 't' twelve names. One touch button `.nt77` on the picture. Drafts for Swamy.


## Build 678 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p678.py + p678.js + p678.css, on build 677. Test: tools/check-678.py (106 checks, 3 languages, 393 and 320 px).
- Today: Dhanurmasam and Our acharyas = big heading, smaller text. Offered act: tap opens it, folds after 9 s (`data-m78="of"`). Name question: small pills; after an answer it shows the result for 8 s and folds to one line (`.f78`, `data-m78="qo"`). What is open is not saved.
- My sadhana: `.ds77` shows a thin bar and "6/7" instead of ticks in dots; boxes about 50 px picture, 20 px tick, touch area still 44 px. The 'b' (as before) look is not changed.
- Pictures: img/story/r-*.webp (200 px, cut on the face) for the sky on Home. Before, the round picture was the middle of a wide one, so Vamana showed King Bali. A CSS rule keeps Vamana and Parashurama in the frame wherever the wide picture is cropped.

## Build 679 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p679.py + p679.js + p679.css, on build 678. Test: tools/check-679.py (270 checks, 3 languages, 393 and 320 px, owner and general user, two and three parts of the day).
- My sadhana: `.ds77` in the default look ('' = data-ds77 p) is now two or three separate cards (gold, sky blue, night) with one bar `.b79`. 'm' and 'b' looks keep their marks. At most 6 boxes (5 rows in the rows view, 3 when all are done), what is left comes first; the rest under `.mo79` (not saved). Title fits one line (late73).
- The eye (`data-m75=hs`) shows only for the owner (`html[data-own79]`). Someone who already hid a part keeps the row in You (`data-hid79`).
- "All of it is His. Rest now." and the other lines (`.bl76`) are gone; when every part of the day is done: Narayanayeti samarpayami (`.sm79`).
- One stotra (all): `.ok67` one line, `.pc74.p79` one row of round numbers, `.t66` tiles in one low row.
- The line under Nitya Sadhana: `#gl73` looks like a button; opens `.g79` (the line shown first with a picture, then the others). Texts in SB.
- Words: a line read alone names Narayana or Sri Krishna; He / His only after the name. Learn tab icon: gra.webp (palm-leaf book). My discipline page uses the blue of the app.
- Known: check-standard shows the old line "CHANGED As now", same as before.

## Build 680 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p680.py + p680.js + p680.css, on build 679. Test: tools/check-680.py (104 checks, English 393 px and Telugu 320 px).
- Auto (`#au70`): `box()` now also knows the PDF reader (`#b14pd .pd-s`, k 'pdf') and pages that scroll the window (`W.bx80`: full chant page, Dhyanam read all, full text of 108). Not shown while the guide's voice plays there. Works in every style. A− A+ on the button for one page of a stotra. "Move with me" in Ramayanam, Gita, Lalitha is now called Auto too.
- One page of a stotra: choices folded under `.sh80` (What to show), so the verses are on top. PDF sheets: `.rs80` "Read on the screen" first.
- Sankalpam: `.sk80`, a card of its own under My sadhana, only while one is running. My discipline: `.md80` on You, owner only; 'disc' is gone from Show or hide. `.xr74` is no longer used in the four new styles.
- `#gl73`: no box, a small arrow only (owner's wish).
- check-stotras stops at Tiruppavai: its home() step jumps from page to page through x56.sk in a way no tap does. It failed before this build too. By tapping it opens correctly.

## Build 681 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p681.py + p681.js, on build 680. Test: tools/check-681.py (72 checks, 3 languages, 393 and 320 px). Four new styles only.
- Books (`bk`) = longer texts: Sankshepa Ramayanam, Gita 15, meaning of the whole Sahasranamam, Sahasranamam PDFs, books by others, My shelf, How to read, and a line to Stotras (`.to81`). The five stotras are no longer there.
- Page of each stotra (`sk`): Read first (opens the long page with Auto), then Chant, Meaning, Part by part, Choose verses (only the one being learned), PDF.

## Build 682 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p682.py + p682.js + p682.css, on build 681. Test: tools/check-682.py (36 checks). Four new styles only.
- Today: a folded line has a small heading (Today's small act / Know a name of Narayana). Our acharyas shows the lesson (`em`, was hidden since 674).
- Practice: `.jy82` on top, learn, revise, by heart, with counts (by heart = learned and not in S.rev). Opens the lh67 sheet, now with three parts. The line "Revise first, then learn a little more" is hidden there.

## Build 683 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p683.py + p683.js + p683.css, on build 682. Test: tools/check-683.py (44 checks). Four new styles only.
- One list `W.gu83.GU`: 14 kalyana gunas [name, few words, thought, how to carry it, where to look], en/te/hi, one a day by date. Drafts for Swamy.
- Used in: Today (`.gu83`, after Krishna says; part 'gu' in Show or hide), Narayana time way 'g' (`WY74.g`, steps made each time, starts with today's; opened from Today it skips "Sit easily"), one of the lines under Nitya Sadhana (`W.sb83` gives its text in the sheet).
- Known line in check-standard ("As now") is the same as before.

## Build 684 (31 Dec 2026, Guru Dev only)
Patch: tools/patches/p684.py + p684.js + p684.css, on build 683. New files: audio/bell/{veena,flute,dawn}-soft.m4a (tools/make-sounds684.py), img/lock/{morning,evening}.jpg.
- Every style: a play() wrapper keeps hands-free and any other sound apart; `MediaMetadata` wrapper gives every player the lock screen picture (`W.aw84`: 3 am to 3 pm orange, else blue); full screen practice sets a floor for the verse size (`fs()` after `b17Fill`).
- Four new styles: Narayana time ways 'a' (seva, steps in `SV`, drawings in `art()`, flower and naivedyam by weekday in `FL`, `NV`) and 'v' (avataras); painted tabs (S.tb84), morning and evening colours (S.mc84), done boxes in one line (`W.dl84`, called from b679), one button for the whole plan (`RN`: hands-free first, then each open item with its own card), seek bar in hands-free (not in japam), You groups as tiles, Aa in full screen readers (data-f84).

## Build 685 (1 Jan 2027, Guru Dev only)
Patch: tools/patches/p685.py. The owner did not like the painted tabs of 684: My sadhana, Today and Learn are as in build 683 again, and the setting is gone. Do not put pictures in these tabs.

## Build 687 (1 Jan 2027, Guru Dev only)
Patch: tools/patches/p687.py, on build 686. Home picture "As in Narayana time" (`.nv86 .nr`) no longer uses a percent translate inside an animation (Safari placed it to the right); whole figure shown; sky ends above the gold border. Hands-free player buttons follow a language change (in `ln86`).

## Build 688 (1 Jan 2027, Guru Dev only)
Patch: tools/patches/p688/ (build.py starts from build 687 in git; a.js, c.css). Check: tools/check-688.py (server on port 8765). Only the four new styles.
- `S.v88` = {top, sv, tv, lt, cw, ra, nw}, defaults in `DEF`; every one has its old look as a choice ("As before", "All big", "Whole verse"). `S.rd88` = boxes read in Today.
- Home top: search row replaced by `.fd88` (corner), heart hidden (Favourites stay in You), language inside Find. Daily sadhana: `box()` builds `.sd88` from `b669.view69`; the old parts are removed after they are made.
- A tap on a picture not done yet opens a small sheet (Start, done already, open). Press and hold on Home, or ⋯, opens the choices of that part (`W.pk88`, uses `pick` of b686).
- Player: `data-cw`, `data-ra` on #pl86; `W.cw88` is called from `up()` and says when to fit the size again.

## Build 689 (2 Jan 2027, Guru Dev only)
Patch: tools/patches/p689/ (starts from build 687 in git and holds all of 688 too, so p688 is history only). Check: tools/check-689.py.
- Daily sadhana anew: `box()` makes `.g89` (S.v88.ds = gar garlands | line names | old). The owner did not like the boxes, nor Pictures / List / One line of 688; those are gone. Morning is a dawn, evening a night sky; `.gw89` glows with --k (part done). `LAST` lets only a newly finished picture receive its garland with movement. Hands-free is the round headphones button; the list, Day week month and plan are behind ⋯.

## Build 690 (2 Jan 2027, Guru Dev only)
Patch: tools/patches/p690/ (from build 687 in git; holds 688 and 689 too). Check: tools/check-690.py.
- Home picture 43vh (was 35vh), smaller title band, heading "Daily sadhana" back, Begin and Start all as two named buttons, "+ Add" circle (`data-m74="pa:<part>"`), "Take it off my list" in the picture sheet.
- Plan (S.sp69) and hands-free list (S.hl86) are kept alike: `join90()` once for the owner (morning list into the plan; old plan kept in S.mg90), `sync90()` on every draw (S.sy90 = last seen). Taking something out of the hands-free list does not take it out of the plan. Swadhyayam, own items and the Chant group have no hands-free kind.
- Evening: what was left from the morning is a small row of its own (`.ca90`). Sankalpam and My discipline are two quiet lines (`ex90()`), hidden with hid77 'sank' / 'disc'.

## Build 691 (2 Jan 2027, Guru Dev only)
Patch: tools/patches/p691/ (from build 687 in git; holds 688 to 690 too). Checks: tools/check-691.py, tools/check-690.py.
- S.v88.ds = gar | list | thumb | line | old; S.v88.sh = few | all. With "few", a long list shows what was just done, what is next and the way to the rest (`fo:` opens it until the app closes).
- Start all is peacock green and says hands-free. Sankalpam, My discipline and the week stand on a maroon (evening: indigo) foot, `.ft91`.
- iPhone fixes from his screenshot: pictures in one straight row (align to the top), no drop-shadow filter on the frames (it drew pale squares), small lines may wrap.

## Build 692 (2 Jan 2027, Guru Dev only)
Patch: tools/patches/p692/ (from build 687 in git; holds 688 to 691 too). Check: tools/check-692.py.
- Player: S.v88.cw line | whole | para | only, S.v88.wd b (verse and read-aloud) | v | r, S.v88.mn 1 | 0. `para()` draws the flowing page (.pa92) from `W.nb86(from,to)`, the verses around the one that plays (added inside b686 by build.py). Only the Lord: a touch shows the words for 12 s (`PK`).
- Choices in every "Change this part" sheet are drawn (`MI`), or a list (S.v88.op).
- Home: tabs without the gold line, pointer on the open one; Morning / Evening as one filled switch; finished = tulasi green ring, tick, "✓ offered".
- Start all: what is ticked in the plan is left out (`dn` in b686); when nothing is left it says Hear again. Week lotus lights on any day with something offered (S.sd69).

## Build 693 (Guru Dev only, 2 Jan 2027)
- "Previous Daily sadhana" is an on / off switch (S.v88.ds 'old' = on; S.v88.dp keeps the look to go back to). Off by default.
- Found in: ⋯ on the Daily sadhana box (the old box has its own ⋯ now), Show or hide, You > Home screen, and Find ("previous").
- Only the look changes; plan, ticks and counts stay. The "As before" picture choice is gone, the switch replaces it.
- Build: python3 tools/patches/p693/build.py. Check: tools/check-693.py.

## Build 694 (Guru Dev only, 2 Jan 2027): the first screen
- New people only (no setup, no verses, no days, not the owner): "What brings you here?" with language on top. One touch: read | learn | daily | child | look (S.fq94). It replaces the old language page and setup form, and turns on the new Home (S.nh36 d30, S.hs65 1, S.lay67 t), which new people did not get before.
- read opens the existing Chant page (x56.sec 'ch'); nothing in the reader was changed. Home then has a Chant along card.
- child: story (10 stories, the next one after each lotus day), today's verse (act start), lotus (S.lt94 days, S.ld94 story heard).
- "Also here for you" and "Change what opens first" under Home, only when S.fq94 is set.
- Trial for people with data: Find > "First screen", or index-dev.html?first. S.tr94 holds dm67, fq94, gl71, np70, hl86, sy90, lt94, ld94 and "Back to mine" puts them back. Lessons done and language changed during a trial are real.
- Letters follow the language: te Telugu, hi Devanagari, en English. 5-minute pop-up is off for new people (S.po67 0).
- Code: tools/patches/p694/f.js and the end of c.css. Build: python3 tools/patches/p694/build.py. Check: tools/check-694.py.

## Build 695 (Guru Dev only, 2 Jan 2027): light first screen, settings in place, simple You
- First screen: ivory and gold (nar-ivory). After Learn, My daily sadhana, For my child, Look around comes one short page with everything already chosen (`rdy(k)` in f.js): verses a day 1 | 2 | 3 and pace; what to do each day (japam, Sahasranamam, Narayana time ticked); story and verse or only a story (S.ks95 0); eight doors. Chant goes straight to the Chant page. The trial also puts back S.pace, S.level, S.ks95.
- g.js: `A8.st(k)` opens the settings of home | sad | today | chant | learn | lang | col | safe | help | own | page. home, sad, today, col keep the page in view above (html.lv95on, #sh56.lv95). Rows are taken from the old yo68(), sorted by RX, so nothing is lost. Done goes back to where it was opened; a row that opens another page leaves "Back to settings" (#bk95). Listeners are on window, because the older handlers stop the event there.
- You: Mine | Settings (YT). fd75() and the old "All settings of …" links open the same sheets.
- One settings button (.gr95) in page headers, on Today (new heading "Today with Him", the old line at the bottom is hidden) and on Daily sadhana. It replaces EN and the view button in page headers; both are inside it.
- Chant: "Where to chant" replaces the old start page (fcds map): parts, every verse, go on | stop after this part | repeat 3, 5, 11, until stopped. Before, the part being chanted had no buttons.
- Daily sadhana, next few: what is left comes first, finished ones sit in one round (✓6 offered).
- Pranam page is light, with Śrī Rāmānuja. The phone's top strip is no longer teal in the new styles.
- All settings list: headings were wrong since 690 (entries added in front); fixed.
- tools/rserve.py: test server with Range, needed to test jumps in the sound. Check: tools/check-695.py [en|te|hi] [width].


## Build 696 (Guru Dev only, 2 Jan 2027)
- First screen: the whole picture shows, with the halo (`.him` keeps the shape of the picture, soft edges).
- Language button (EN / తె / हि, `.ln96`) on the Daily sadhana box and on Today; opens the Language sheet. 695 had hidden it in the settings.
- Small player (#fcbar, #npbar): a thin light strip that sits on the tabs (`--nv96`); no drag up, still swipes to the side.
- My daily sadhana on the first screen: every stotra in `x62.all`, with search in all three languages. A new stotra appears there once its id is in ALLK and MN (b620 block) and in ST of b674 d.
- Chant along card: two buttons (Read by myself, Other stotras). "Also here for you" is boxes with one line each. The second "Today 0 of 1" strip is hidden on these Homes.
- Build: python3 tools/patches/p696/build.py (from 695 in git). Check: tools/check-696.py [en|te|hi] [width] [height].
- tools/check-standard.py now closes the first screen before it compares (since 694 it was comparing that screen). "As now" differs from b617 only in the day line, same as 695.


## Build 697 (Guru Dev only, 2 Jan 2027): how much, which stotra, seen on Home
- i.js, `W.A97`: S.am97 = {v:{p:'dhy'} | {a,b}, c_<id>:{a,b,c}}, nothing = whole. Set on the first screen ("Whole ⌄" beside a ticked stotra), from the picture sheet on Home (How much), and in Chant > Change. Begin, Start all and the hands-free list all follow it. `b686.play1(list)` plays one item; kind 'y' = one verse file of the whole chant (fcAu). Reaching the end counts it as offered.
- Learn: stotra (from ST31, with search), verses a day; More choices = guide, first verse (S.startV, only when nothing is learned yet). Revision 1, 3, 7 days and line 1, line 2, whole are only explained.
- `.ln97` on Home: what is chosen and Change (`A8.cg97(k)` opens the same page with Done, `sv97` saves). Only when S.fq94 is set. S.ch97 = stotra of the Chant card.
- Look around: a touch opens; the heart keeps it on Home (S.kp97), shown in place of "Also here for you".
- Trial also puts back am97, ch97, kp97, my34 and the stotra being learned.
- Player: a long word no longer runs past the edge (fit() measures the text, and again when the font arrives).
- Console notes "b636 TypeError W.sc71 / sd71 / did76" while loading were there in 696 too; the page draws again after.
- Build: python3 tools/patches/p697/build.py (from 696 in git). Check: tools/check-697.py [en|te|hi] [width] [height].


## Build 698 (Guru Dev only, 2 Jan 2027): less on Home, begin again, Hear it
- The "Change" line no longer has its own box. Learn and Daily: in place of the small verse in the Daily sadhana box (`W.ln98`); Chant: inside the Chant card; Child: last line of the card.
- Morning | Evening sits in the top row of the Daily sadhana box, where the title was (title kept for screen readers). Only people who use both times see it.
- Offered things: garland and tick only, no "✓ offered" under each name.
- You > Settings > For testing (Dev and Test only, `ENVP`): Look as a new person; Begin again (`A8.rs98`, keeps the first copy in sg_bak98, a second reset never replaces it); Bring back what I had (`A8.bk98`), also on the first screen. Recordings (IndexedDB) are never touched. The live app's data has other names and is never changed.
- Hear it with no Telugu/Hindi voice on the phone: a card with Hear it in English and how to add the voice. Messages (.g4toast) are no longer an oval.
- Build: python3 tools/patches/p698/build.py (from 697 in git). Check: tools/check-698.py [en|te|hi] [width] [height].


## Build 699 (Guru Dev only, 2 Jan 2027): Pranav's list after testing 698
- First screen: "How would you like to begin?", one or more choices (S.fs99), Know added, one page "A few choices" when more than one. Daily takes in Chant and Learn. S.fq94 stays the main one; S.kid99 = child's card above the others. `plan(on,first)` puts only what was chosen in the day; before, Look around and Learn got things nobody chose.
- Letters: a new person gets S.main te and S.rde 1 (Hindi app: sa); "Verses in" on the first screen changes it (S.sc99). Nobody else's letters change.
- Look as a new person / ?first is now a real new start: same copy as Begin again (sg_bak98, `A8.tr99`), "Back to mine" puts all back. The old S.tr94 way is only kept to bring back a trial already running. Cause of: Narayana Kavacham, "Go on Hanuman Chalisa", "today's verse is complete" on new Homes.
- `nkOk`, `nkAr`, `nkSync` (first script): Narayana Kavacham only for OWN, S.swinv, or who already began it. Use nkOk in every new list of stotras.
- Parayanam page: Sahasranamam, Lalitha, Sankshepa Ramayanam, Gita 15. Tiruppavai, Kavacham, Ashtottaram: text as written first (op31, pd36, player `short9`).
- Defaults: sound behind = tanpura, soft, normal, in both places (S.bg86.d9; who still had the old default is moved once). Sankalpam 48 days, 18:00, alone, His joy; `tm` may hold more than one time, comma between ("06:00,18:00"), calendar file has one event for each.
- Daily sadhana: one box only (the Chant card is gone), small when there are 1 to 3 things (`.few99`), Sankalpam only on its foot. `W.mr99` = more after today is done; `av99` = any verse, with the guide; `nx99` = next part of the chant. Hands-free list and plan are one list also with one time of the day (`sync1`).
- Only the Lord: words stand under Him and stay until touched again (data-pk). Bell: one Close; lines have no cross. Pencil in My list no longer covers the cross.
- Today: "Change the look" in the heading. You (owner only): Show the app as Earlier | New (`.st99`). Title colours k (galaxy) and h (sandal and gold), not the default.
- Build: python3 tools/patches/p699/build.py (from 698 in git). Check: tools/check-699.py (7 screen sizes, 12 kinds of person, 3 languages, 1164 screens, 0 notes). Same pages opened in WebKitGTK (Safari's engine), 114 screens, but sound did not play there. Not on an iPhone.


## Build 700 (Guru Dev only, 2 Jan 2027): title designs, people on one phone, more for children
- t.js: title below the Lord. S.tt68 = '' silk (as before) | g | p | lo lotus petals | ks milk ocean | ma mandapam | pl gold plaque | op open | sl slim; S.tc70 = 18 colours. `art(k,w,h,c)` draws one SVG in --t1 --t2 --t3 (`.art100`); light colours put data-tl100 on html (dark words). Chooser: `A8.ti100('')`, You > Settings > Home > Title, or index-dev.html?title. The default is not changed.
- People (p.js, and WHO in the first script): raw keys `<env>who100` and `<env>people100`; everyone after the first has the prefix `<env>u_<id>~` for localStorage and IndexedDB, set before anything is read, so no other code needs to know. ENVP = prefix of the person, ENVE = prefix of the environment (empty in live). Begin again / Bring back never touch other people. The owner's rights and class sign-in belong to one person. Cache of sounds is shared.
- Children (k.js): picture question and did-you-know for the 10 stories (`Q`), S.ld94.q; garland of 21 from S.lt94; bhajans in IndexedDB `<env>songs100`, shared by the family, never uploaded.
- Azure: build-site.sh leaves out audio/full.m4a and img/preview and stops with a clear message when over 262144000 bytes. Upload works again. When Test moves past 620, audio/full2.m4a (20 MB) can go too.
- Checks: tools/check-wide.py (was check-699), tools/check-devices.py (named phones and tablets), tools/check-browsers.py firefox | webkit. Sound runs in Chrome and Firefox; in WebKitGTK here the sound does not play at all, so sound in Safari needs an iPhone.
- Build: python3 tools/patches/p700/build.py (from 699 in git).


## Build 701 (Guru Dev only, 3 Jan 2027): 13 pictures, flowers, leela, choose first, calm colours
- s.js `W.sc101`: pictures and skies, S.bg101 = {h,q,f:{p,s}} (Home, Narayana time, hands-free), 'now' = as before. Files img/bhag/<p>.webp (figure cut out), <p>-p (whole painting), <p>-s (small); box/*.json = place of the figure in the painting. Sky 'own' draws the painting, turning galaxies over it, then the figure on top, so nothing covers Him. `cam101` zooms to face, chest, feet for each picture. Picker `A8.bo101(place)`.
- Cut-outs: union of two rembg models (isnet-general-use, isnet-anime). Check every new one: hands, chakra, lotus.
- Player: with Only the Lord, words go down when the buttons rest (.q); pace button K9.hf().sp, now also japam; Narayana time lines S.q73.pc. Quick button `.qk101` on Home (S.qk101 0 = hidden).
- j.js: flowers stay at the feet (`W.fl101`), 108 flowers `A8.of101` (S.of101), to Him, Her or both. Only "Srimate Narayanaya namah" and "Sriyai namah" are said; a full namavali needs the guru's text. Japam: slider, `jr101` start again, `jc101` complete.
- h.js: S.pk101 chosen verse, S.bf101 what goes first; `W.nx101` is asked by box() in b688. Palettes S.v88.bx (sand default, lotus, tul, sky, lav, pearl, old). Reading page: `W.sh101` holds the scroll only while a finger pulls or a sheet is open; same idea in b670 (AG).
- l.js: leela. WebGL with a depth picture (img/lila/<k>-d.webp from MiDaS small), steps in SC[k].b. One audio element only (iPhone). Words are drafts for the guru.
- ti.js: six title designs (to kl pa mo nm pe) inside the b700 title module.
- PDFs of the whole chant: new look in docs/pdf/v2 (Dev only, the live app keeps docs/pdf).
- Room left on the Azure free plan: 5 MB. Sounds to Blob storage is the next step, waiting for the owner's yes.
- tools/check-standard.py says CHANGED for build 700 as well (the old reference differs by the day); against build 700 all 19 designs are the same. check-wide: 1164 screens, 0 notes. Not tried on an iPhone.
- Build: python3 tools/patches/p701/build.py (from 700 in git).
