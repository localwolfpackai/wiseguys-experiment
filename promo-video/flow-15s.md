# Wise Guys: "Wednesday Night" (15-second flow)

**TLDR:** The site's intro already works like a drummer counting in: Pool, Shuffleboard, Coffee, Wednesday. Each object gets one beat and one sound, then the band kicks in when the dice land. Next comes a sped-up practice night, then the whole band stops so the only thing you hear is the PAY OUT stamp. It ends on the book and the dedication.

- **Format:** 9:16 vertical (1080×1920). That's the right size for the group text and Reels, and the site was built for phones first anyway.
- **Tempo:** 120 BPM, so one beat is 0.5s and one bar is 2s. Every cut lands on a beat.
- **Length:** 15s (7½ bars). There's a 20s version at the bottom.
- **Storyboard:** `storyboard.png`, made from real frames of the live site.

---

## The beat sheet

| # | Time | On screen | Sound | Music |
|---|---|---|---|---|
| 1 | 0:00–0:02 | **The count-in.** "Pool." → "Shuffleboard." → "Coffee." → "WEDNESDAY 18" calendar. One hard cut per beat. | Cue-ball crack · puck slide · spoon clink · calendar flip | None. The objects are the drums. |
| 2 | 0:02–0:04 | **The drop.** Three dice fall through the smoke and land L · C · R. WISE GUYS rises. | Three dice clacks + a smoke whoosh | **The band comes in** right on the first die |
| 3 | 0:04–0:06 | **The table.** Slow push across the felt to Wayne's $423 tower. "Three singles a chair." | Riffle of singles | Walking bass, brushes |
| 4 | 0:06–0:10 | **A night, at 4×.** One roll at normal speed so people get the game, then Speed 4×. Singles fly from seat to seat and seats go dark. | The site's own dice rattle and paper flicks | Builds to a drum fill |
| 5 | 0:10–0:11 | **Last man holding.** Dice rest, one seat glows, and the middle sweeps over to him. | The site's rising "win" ticks | Big held horn chord |
| 6 | 0:11–0:12 | **Stamp it.** The pink slip. Thumb hits PAY OUT. | **Half a beat of silence, then THUNK.** | **Full stop** |
| 7 | 0:12–0:13 | **Takes the middle.** "TAKES THE MIDDLE · [NAME] · $30" over the felt as the bills land on his stack. | Paper flicks | Band slams back in |
| 8 | 0:13–0:14 | **The book.** The paid-out total ticks up from $2,224, and the leader shows in red. | Adding-machine ticks | Groove |
| 9 | 0:14–0:15 | **Every Wednesday.** Dice settle. "For Rick Lupo and the Wise Guys." URL small. | One last dice click | Band button + cymbal choke |

**Make your dad win.** The practice night picks a random winner. Keep running nights until **Rick L** is the last man holding, so beat 7 reads "TAKES THE MIDDLE · RICK L" and the dedication at the end lands. Backup joke: if Wayne wins, it's "Wayne. Again." He's already #1 with 14 wins.

---

## Music (ready to paste)

Back-room swing in the Rat Pack lounge style. It's warm and sly, more of a wink than a mob movie.

```text
Instrumental only, no vocals. Create a 15-second track at 120 BPM in F major. Swinging small-combo lounge jazz with Rat Pack back-room swagger: sly, warm, playful, a wink, never menacing. Upright bass, brushed snare and ride cymbal, piano, muted trumpet and baritone sax stabs. Dry, close-mic small-room sound, like a wood-paneled back room, vintage 1960s character with a clean modern mix.

[0:00 - 0:02] Almost silent: four soft finger snaps, one per beat, leaving room for sound effects. Intensity 1/10.
[0:02 - 0:06] The full band hits a punchy horn-and-piano stab right at 0:02, then the upright bass walks and the brushes swing. Intensity 6/10.
[0:06 - 0:10] The groove builds: busier piano comping, short horn riffs, a snare fill rising into 0:10. Intensity 8/10.
[0:10 - 0:12] A big held horn chord on the downbeat at 0:10, cut off dead into one full beat of total silence just before 0:12.
[0:12 - 0:14] The band crashes back in on the downbeat at 0:12, swinging hard with a confident horn riff. Intensity 8/10.
[0:14 - 0:15] One tight full-band button stab with a cymbal choke at 0:14, then a short ring-out to silence. Intensity 2/10.
```

Music models won't hit those timestamps exactly. When the hits drift, move the picture to match the music, not the other way around. A few frames of nudging is all it takes.

**Two other directions if swing feels off:**
- **Hammond organ shuffle** (the "Green Onions" feel): organ plus a twangy guitar at about 116 BPM. It sounds like the VFW hall.
- **Tarantella wink:** mandolin and accordion, playing on the "Wise Guys" name. It's funnier but cheesier, so it depends on the crowd.

---

## Sound effects

The site makes its own sounds in the browser: dice rattle, paper-bill flick, stamp, and win ticks. A screen recording with sound on gives you those for free, and they're the real sounds of the thing. **Only the count-in and a few extra details need to be added.** These prompts work in ElevenLabs Sound Effects:

| When | Prompt |
|---|---|
| 0:00 | Single sharp pool break: cue tip tap then the cue ball cracking into the rack, close, small room, half a second |
| 0:00.5 | Shuffleboard puck sliding fast on a waxed wood table, short hiss ending in a wooden knock, half a second |
| 0:01 | Metal teaspoon clinking twice on a ceramic coffee mug, close-mic, short |
| 0:01.5 | Paper wall calendar page flipped and snapping flat, crisp, short |
| 0:02 | Three dice dropped one after another onto a felt card table, soft thuds and a short tumble |
| 0:02 | Soft airy whoosh of smoke billowing outward, under one second |
| 0:04 | Thumb riffling a thick stack of paper dollar bills, short |
| 0:13 | Vintage mechanical adding machine keys clacking and a crank pull, about one second |

Mixing rule: during the count-in, the sound effects are the loudest thing. Once the band is in, keep them just loud enough to hear over it. At 0:11.5 the stamp plays alone.

---

## Shoot it yourself (iPhone, about 3 minutes)

1. **Turn the silent switch off.** Safari's browser audio follows it. Also turn on Do Not Disturb.
2. **Use your own phone in a Private tab**, not the phone the guys keep score on. Stamping a practice night writes it into that phone's book. (If it ends up there anyway, *Undo last* takes it back out.)
3. Start the screen recording (mic off). Open **wise-guys-experiment.vercel.app** and let the intro play without touching it. Tap **Come on in**.
4. Tap **Run a night**. After the first roll, tap **Speed 4×** and let it finish. If it isn't Rick L, tap **Clear the table** and go again.
5. Scroll to the slip, tap **PAY OUT**, then scroll to the book.
6. In the edit, trim each intro scene down to half a second and cut everything to the music hits.

---

## Stretching it to 20 seconds

That's 10 bars at 120 BPM. Keep everything above and add:

- **+2s after the stamp: the book reshuffle.** When Dad's win stamps, his row slides up the rankings (the site animates this).
- **+2s: the inside joke.** Hold on "Fattest middle: $60, Sperm." The guys will love it.
- **+1s: a longer end card.** Give "For Rick Lupo and the Wise Guys" room to land.

For the music, change the prompt to 20 seconds and add one more groove section before the button ending.

---

**Bonus idea for the site itself:** the intro is silent right now. The same four count-in sounds (crack, slide, clink, flip) could play in the actual intro, and they'd be synthesized just like the dice, so there's still nothing to download.
