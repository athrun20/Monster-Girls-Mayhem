/* Recorded sound effects for Monster Girls Mayhem.
   Every sound already has a version made in code. To swap one for a recorded file,
   put the file in this folder and add a line below: the sound's name, then the file name.
   Any format the browser plays works (mp3, ogg, wav). Names the game uses:

   click, back, select, fight, pause, move, swap, blocked, match, match_big, chain,
   mayhem, incoming, garb_land, garb_break, rise, attack, bolt, bolt_big, hit,
   sp_ready, special, danger, win, lose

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
  // win: 'win.mp3',
};
