/* Music for Monster Girls Mayhem.
   Put a track in this folder and list it below by its slot name, then the file name.
   Any format the browser plays works (mp3, ogg, m4a). A slot with no file plays silence.

   Slots the game uses:
     menu     title, mode, difficulty and character screens (loops)
     battle   during a match (loops)
     danger   during a match while your stack is near the top (loops, falls back to battle)
     victory  when you win a match (plays once, in place of the coded win sound)
     defeat   when you lose a match (plays once, in place of the coded lose sound)
     ending   the Story ending scene, Frost's last scene and the Credits screen (loops; falls back to menu)
     stage_<girl>  a stage's own match track, in place of battle (loops). The stage is the one
              picked in Options, or else the rival's world. Girls: ember, volt, luna, ivy, aqua,
              shade, frost. A stage with no track plays battle; danger still takes over near the top.
     extra_<name>  a bonus song that only plays in COLLECTION > MUSIC (extra_ember_festival sits with Ember's songs).
   COLLECTION > MUSIC plays every slot listed here. The main theme, battle, danger, victory and defeat are open
   from the start; the ending song opens with the first Story clear, and each girl's songs when you clear
   Story as her.

   To change whether a track loops, write it as { file: 'name.mp3', loop: false }.
   Music turns off with MUSIC on the pause menu; SOUND or the M key silences everything. */
window.MGM_MUSIC_FILES = {
  menu: 'menu.mp3',       // Tokimeki Step, sung city pop menu theme (ElevenLabs, Dec 26)
  battle: 'battle.mp3',   // Tokyo Battle Rush, future funk battle theme (Dec 26)
  danger: 'danger.mp3',   // Future funk danger theme (ElevenLabs, Dec 26)
  victory: 'victory.mp3', // Victory Chime
  defeat: 'defeat.mp3',   // Defeat jingle, short descending sting (ElevenLabs, Dec 27)
  ending: 'ending.mp3',   // Ending song: sung city pop ballad reprise of the main theme, "Tokimeki, step by step" hook (ElevenLabs, Dec 31)
  stage_ember: 'stage_ember.mp3',  // Ember: fiery city pop with slap bass, synth brass, shamisen and taiko, 138 BPM (ElevenLabs, Jan 1)
                                   // For her festival rock track (150 BPM) instead, write 'stage_ember_festival.mp3' here.
  extra_ember_festival: 'stage_ember_festival.mp3',  // Ember's festival rock, 150 BPM: a bonus song in COLLECTION > MUSIC only (ElevenLabs, Jan 1)
  stage_volt: 'stage_volt.mp3',    // Volt: catchy city pop with a hooky synth lead, slap bass, brass stabs and arcade blips, 140 BPM (ElevenLabs, Dec 31)
  stage_luna: 'stage_luna.mp3',    // Luna: dreamy night city pop with soft bells, 120 BPM (ElevenLabs, Dec 30)
  stage_ivy: 'stage_ivy.mp3',      // Ivy: tropical house with plucked marimba synths, pan flute and kalimba, 118 BPM (ElevenLabs, Dec 31)
  stage_aqua: 'stage_aqua.mp3',    // Aqua: dreamy synthwave with lush pads, a soft arpeggio and a glassy lead, 115 BPM (ElevenLabs, Dec 31)
  stage_shade: 'stage_shade.mp3',  // Shade: moody late-night city pop with sax, 118 BPM (ElevenLabs, Dec 30)
  stage_frost: 'stage_frost.mp3',  // Frost: winter city pop with crystal chimes, 130 BPM (ElevenLabs, Dec 30)
};

/* Music volume, from 0 to 1. Sound effects play at about 0.55, so keep this below that. */
window.MGM_MUSIC_VOLUME = 0.32;
