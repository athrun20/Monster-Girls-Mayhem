/* Recorded sound effects for Monster Girls Mayhem.
   Every sound already has a version made in code. To swap one for a recorded file,
   put the file in this folder and add a line below: the sound's name, then the file name.
   Any format the browser plays works (mp3, ogg, wav). Names the game uses:

   click, back, select, fight, pause, move, swap, blocked, match, match_big, chain,
   mayhem, incoming, garb_land, garb_break, rise, attack, bolt, bolt_big, hit,
   sp_ready, special, danger, win, lose, garb_thud, garb_pop, counter, stop,
   cd_tick, cd_go, cd_shout

   "chain" is sped up a little for each step of a chain, so one file covers them all. */
window.MGM_SFX_FILES = {
  swap: 'swap.mp3',            // Crystal Cascade (ElevenLabs), trimmed to 0.3 s
  match: 'match.mp3',          // Crystal Cascade match (ElevenLabs), trimmed to 0.5 s
  match_big: 'match_big.mp3',  // Match Big (ElevenLabs), trimmed to 0.8 s; plays for 4 or more gems
  chain: 'chain.mp3',          // Power Up Spark (ElevenLabs), trimmed to 0.7 s; rises in pitch per chain step
  attack: 'attack.mp3',        // Magical Spark Attack (ElevenLabs), trimmed to 0.6 s
  garb_land: 'garb_land.mp3',  // The Great Jelly Drop (ElevenLabs), first landing only, 0.45 s
  special: 'special.mp3',      // Starlight Catalyst (ElevenLabs), last burst and boom, 1.5 s
  danger: 'danger.mp3',        // Tense Warning Beeps (ElevenLabs), first 1 s
  hit: 'hit.mp3',              // Hit (ElevenLabs), trimmed to 0.5 s
  // Made by Claude with ElevenLabs Sound Effects v3, trimmed and matched in loudness to the coded versions
  click: 'click.mp3',            // tiny glassy tick, 0.15 s
  back: 'back.mp3',              // soft descending blip, 0.12 s
  select: 'select.mp3',          // two rising bell chimes, 0.5 s
  fight: 'fight.mp3',            // rising magic whoosh that stops sharp, 0.75 s
  pause: 'pause.mp3',            // two soft tones stepping down, 0.35 s
  move: 'move.mp3',              // very quiet tick, 0.08 s
  blocked: 'blocked.mp3',        // low bubbly bonk, 0.3 s
  mayhem: 'mayhem.mp3',          // big sparkly power surge, 1 s
  incoming: 'incoming.mp3',      // two descending alert tones, 0.6 s
  garb_break: 'garb_break.mp3',  // crystal jelly cracking into sparkles, 0.6 s
  rise: 'rise.mp3',              // soft upward shimmer, 0.35 s
  bolt: 'bolt.mp3',              // small sparkly zap, 0.45 s
  bolt_big: 'bolt_big.mp3',      // big crackling zap, 0.6 s; plays for power 3 and up
  sp_ready: 'sp_ready.mp3',      // rising sparkle chimes when the special meter fills, 1 s
  lose: 'lose.mp3',              // sad descending jingle, 2.5 s
  // "Time out!" when your clock stops. ElevenLabs eleven_v4, voice "Ayla" (library, Ember's voice), 1.1 s.
  // It plays as a voice line, so VOICES OFF on the pause menu silences it too.
  stop: 'stop.mp3',
  // The countdown before each match. cd_tick is Jimmy's pick of the ElevenLabs Sound Effects v3 beeps, trimmed to 0.4 s;
  // it plays on 3, 2 and 1, a step higher each time. cd_go is Jimmy's pick of the round start impacts, on MAYHEM!, 1.6 s.
  cd_tick: 'cd_tick.mp3',
  cd_go: 'cd_go.mp3',
  // "Mayhem!" on go: Jimmy's pick (ElevenLabs eleven_v4, voice "Aerisita", Ivy's voice), 1.2 s. Plays as a voice line,
  // so VOICES OFF on the pause menu silences it too.
  cd_shout: 'mayhem_shout.mp3',
  // win: the victory music chime plays instead; the coded win sound is only heard with music off
};
