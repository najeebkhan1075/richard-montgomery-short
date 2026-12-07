# Sultana Steamboat - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 2,721,516 samples = 56.698 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 1.9 LU, max momentary -8.4 LUFS, max short-term -12.4 LUFS
- Stems: voice -13.8 LUFS, music -24.6 LUFS, sfx -28.2 LUFS (voice gain +6.07 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 4.59 dB, active (>0.1 dB) on 19.22 % of samples, >0.5 dB on 9.03 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         1.9 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.1 LUFS
    LRA high:  -13.2 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-7.40 | -13.1 | -22.6 | -42.9 | -22.6 | 9.5 | 11.9 | 5.6 |
| setting | 7.40-16.70 | -13.9 | -24.4 | -31.0 | -23.7 | 9.8 | 9.5 | 4.0 |
| action | 16.70-24.87 | -13.7 | -25.2 | -38.9 | -25.4 | 11.7 | 15.2 | 6.9 |
| burst (dropout) | 24.87-32.14 | -13.8 | -23.5 | -26.7 | -23.6 | 9.8 | 9.8 | 2.3 |
| return | 32.14-38.25 | -13.9 | -25.9 | -29.4 | -24.9 | 11.0 | 11.2 | 5.2 |
| bowl | 38.25-44.33 | -14.7 | -26.2 | -29.4 | -25.2 | 10.5 | 10.6 | 6.5 |
| consequence | 44.33-52.34 | -13.9 | -24.4 | -42.6 | -24.4 | 10.4 | 10.6 | 5.0 |
| callback | 52.34-56.70 | -14.2 | -25.2 | -37.7 | -25.0 | 10.8 | 10.1 | 6.6 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -11.0, setting -9.0, action -6.2, return -8.9, bowl -10.3, consequence -7.7, callback -10.6, dropout -6.2.

Rides (music only, dB): 5.90-6.50 s -3.0, 23.70-24.30 s -4.0, 58.20-59.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.8 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | Bombay harbour air: water, breeze, dock sounds (hook-setting) | -29 | -29.0 | -42.8 | +0.00 |
| 2 | 7.401 | 222.0 | family_murmur | dock crowd murmur | -10 | -16.0 | -29.9 | +0.00 |
| 3 | 16.704 | 501.1 | warning_clank | waiting ship: metal clank on dock | -7 | -13.0 | -26.8 | +0.00 |
| 4 | 24.870 | 746.1 | fall_whistle | smoke/fire whoosh below deck | -6 | -12.0 | -25.8 | +0.00 |
| 5 | 24.870 | 746.1 | impact_boom | EXPLOSION: deep boom, then quiet | -4 | -10.0 | -23.8 | +0.00 |
| 6 | 24.870 | 746.1 | release_clank | first explosion: heavy boom + debris | -3 | -9.0 | -22.8 | +0.00 |
| 7 | 24.871 | 746.1 | amb_blast (bed, integrated) | explosion rumble bed through blast and wreckage | -18 | -18.0 | -31.8 | +0.00 |
| 8 | 24.871 | 746.1 | doors_smash | firefighters water rush | -5 | -11.0 | -24.8 | +0.00 |
| 9 | 25.600 | 768.0 | exploded_hit | second blast debris thud | -6 | -12.0 | -25.8 | +0.00 |
| 10 | 32.140 | 964.2 | amb_farm2 (bed, integrated) | quiet harbour returns (deadpan-analogy-callback) | -30 | -30.0 | -43.8 | +0.00 |
| 11 | 32.140 | 964.2 | cat_bell | gold recovered: soft metal clink | -16 | -22.0 | -35.8 | +0.20 |
| 12 | 35.167 | 1055.0 | chickens_gone | hushed dock murmur | -13 | -19.0 | -33.1 | +0.00 |
| 13 | 35.367 | 1061.0 | groans | quiet groans on 'Unluckily...' | -14 | -20.0 | -34.1 | +0.00 |
| 14 | 36.200 | 1086.0 | house_wreck | debris rain across docks | -5 | -11.0 | -24.8 | +0.00 |
| 15 | 38.247 | 1147.4 | empty_swell | smoulder swelling | -10 | -16.0 | -29.8 | +0.00 |
| 16 | 38.247 | 1147.4 | hands_strain | smouldering bale strain whoosh | -10 | -16.0 | -29.8 | +0.00 |
| 17 | 38.247 | 1147.4 | squeeze_creak | cotton bales creak beside matches | -9 | -15.0 | -28.8 | +0.00 |
| 18 | 41.620 | 1248.6 | empty_pop | match catches: soft pop + thump | -5 | -11.0 | -24.8 | +0.00 |
| 19 | 44.327 | 1329.8 | survived_clank | clearing debris clanks | -11 | -17.0 | -30.8 | +0.00 |
| 20 | 52.335 | 1570.0 | crater_steps | dredger footsteps by harbour | -16 | -22.0 | -35.8 | +0.00 |
| 21 | 53.135 | 1594.0 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.8 | +0.20 |
| 22 | 53.935 | 1618.1 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.8 | +0.00 |
| 23 | 55.798 | 1673.9 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.8 | +0.30 |
