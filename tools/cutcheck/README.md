Cut points for practice (Line 1 / Line 2 / half-lines), build 507.
- measure.py: finds the real pause at every boundary (level below -34 dB for 50 ms+) and suggests stop = min(pause start + 0.10, next sound - 0.14), start = next sound - 0.08.
- check.py 2: checks audio/cuts2.json + pada2.json + segends2.json: the stop point (plus 0.1 s phone delay) must not reach the next part's sound, and the start must not be inside sound.
- Hand-set: 19 line-2 halves 8.68/8.69, 36 line-2 halves 8.83/8.84, 92 line-1 halves 3.16/3.17 (no pause: sound runs on through sandhi); 21 line pause kept.
- Run from the repo root. Re-run after re-recording any verse.
