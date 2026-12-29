/* Monster Girls Mayhem: Story mode script, "The Wish Gem".
   Edit the lines here; the game reads this file at start.

   A line is [who, text, mood].
     who:  'ember' 'volt' 'luna' 'ivy' 'aqua' 'shade' 'frost' (a girl), 'shadow' (the shadow copy
           of the girl you play) or 'n' (narration, no name plate).
     mood: optional. 'atk' (attack pose), 'hurt' (hurt pose), 'happy'. Leave it out for
           the normal portrait.
   The girl you play stands on the left; whoever else speaks stands on the right.
   Stages run Ember, Volt, Luna, Ivy, Aqua, Shade. When the stage is your own girl,
   you fight a shadow copy of yourself. Frost (playable once unlocked) has her own route:
   none of the six stages is hers, so she meets six real opponents and has no secret fight. */
(function () {
  'use strict';
  const N = 'n';
  const INVITE = [
    [N, 'On the longest night of the year, a glowing invitation slips under six doors.'],
    [N, '"WIN THE MAYHEM CUP. THE WISH GEM IS YOURS." It isn\'t signed.']
  ];
  function mirror(me, reply) {
    return [
      ['shadow', 'Hello, me. The shadows made a copy, just for you.'],
      [me, reply, 'atk'],
      ['shadow', 'Beat yourself, and the dark lets you through.', 'atk']
    ];
  }
  function ending(me, react, wish) {
    return [
      ['shade', 'You win. Here. The Wish Gem.', 'hurt'],
      ['shade', '...It\'s a painted marble. There is no Wish Gem.'],
      [me, react, 'hurt'],
      ['shade', 'I sent the invitations. I just... wanted someone to play with.'],
      ['shade', 'The dark gets really quiet, you know.'],
      [me, wish, 'happy'],
      [N, 'The marble starts to glow, warm and bright.'],
      ['shade', '...It\'s warm. I think it worked.', 'happy'],
      [N, 'Now the Mayhem Cup runs every Friday night. Shade brings the snacks.']
    ];
  }

  // Secret boss: Frost, the snow bear. She shows up after the ending when Story is cleared
  // on Hard or MAYHEM (lost matches along the way are fine).
  function frostIntro(me, react) {
    return [
      [N, 'The arcade doors blow open. Snow swirls in from nowhere.'],
      ['frost', 'That\'s MY Wish Gem! I lost it in a snowstorm!', 'atk'],
      [me, react],
      ['frost', '...Okay, you can share it. If you can beat me!', 'happy']
    ];
  }
  function frostOutro(me, reply) {
    return [
      ['frost', 'Brrr... you\'re really strong.', 'hurt'],
      [me, reply, 'happy'],
      ['frost', 'Then I\'m staying! Somebody get me a snack. A cold one.', 'happy'],
      [N, 'And so the Mayhem Cup got its seventh fighter.']
    ];
  }

  window.MGM_STORY = {
    prologue: {
      ember: INVITE.concat([['ember', 'A wish? Fireworks that spell my name across the whole sky!', 'happy']]),
      volt: INVITE.concat([['volt', 'Infinite arcade tokens. Forever. Don\'t even try to stop me.', 'happy']]),
      luna: INVITE.concat([['luna', 'A full moon every single night... that would be so nice.', 'happy']]),
      ivy: INVITE.concat([['ivy', 'A flower on every rooftop in town! Let\'s grow!', 'happy']]),
      aqua: INVITE.concat([['aqua', 'A beach day that never ends. Yeah, I\'m in.', 'happy']]),
      frost: [
        [N, 'On the longest night of the year, a snowstorm carries one invitation far up the mountain.'],
        [N, 'It lands in a cave where a snow bear is napping. On it is a picture of a glowing gem.'],
        ['frost', '*yawn* ...Wait. That\'s MY Wish Gem! The one I lost in the storm!', 'atk'],
        ['frost', 'Somebody\'s giving it away? Not without a fight. ...After my snack.', 'happy']
      ],
      shade: [
        [N, 'On the longest night of the year, six invitations go out. Shade wrote every one.'],
        ['shade', 'Win the Mayhem Cup, the Wish Gem is yours. ...It\'s a marble. Close enough.'],
        ['shade', 'If nobody comes, that\'s fine. I\'m used to it.'],
        [N, 'Knock, knock.']
      ]
    },

    // stages[girl you play][stage 0..5]
    stages: {
      ember: [
        mirror('ember', 'There\'s only room for ONE fox on fire!'),
        [['volt', 'Fox girl! I already counted the tokens I\'m wishing for. Move.'],
         ['ember', 'Tokens? I\'m wishing for fireworks with my NAME on them!'],
         ['volt', 'Cute. Try to keep up, then.', 'atk']],
        [['luna', 'Shh... the moon is sleeping. And you\'re so loud.'],
         ['ember', 'Loud is my best feature!', 'happy'],
         ['luna', 'Then I\'ll tuck you in early.', 'atk']],
        [['ivy', 'Ember! Last time you sneezed, my tulips caught fire!', 'hurt'],
         ['ember', 'That was ONE time! ...Okay, three times.', 'hurt'],
         ['ivy', 'Today the garden gets payback!', 'atk']],
        [['aqua', 'Hey, hot stuff. Want to cool off?'],
         ['ember', 'Fire beats water. I read it somewhere!', 'atk'],
         ['aqua', 'Pretty sure it\'s the other way around.', 'atk']],
        [['shade', 'You came. The gem is right here, if you can take it.'],
         ['ember', 'Wait, YOU sent the invitations? Spooky.', 'hurt'],
         ['shade', '...Just fight me, fox.', 'atk']]
      ],
      volt: [
        [['ember', 'Out of my way, kitty. That wish is mine!', 'atk'],
         ['volt', 'Your fire\'s slow. My sparks are already there.'],
         ['ember', 'Slow?! Oh, now it\'s personal!', 'atk']],
        mirror('volt', 'A copy? Bet I\'m still faster.'),
        [['luna', 'Your buzzing woke up the whole moon...', 'hurt'],
         ['volt', 'Sorry, not sorry! Gotta go fast!', 'happy'],
         ['luna', 'Then let\'s see how fast you fall asleep.', 'atk']],
        [['ivy', 'Careful! Sparks and leaves don\'t mix!', 'hurt'],
         ['volt', 'Relax, I\'ll only zap the weeds.'],
         ['ivy', 'Everything is a weed to you!', 'atk']],
        [['aqua', 'Electric and water... this could get shocking.'],
         ['volt', 'Don\'t splash me and nobody gets hurt!', 'hurt'],
         ['aqua', 'No promises, sparky.', 'atk']],
        [['shade', 'Fast feet. But can you see in the dark?'],
         ['volt', 'Night vision, duh. I\'m a cat!', 'happy'],
         ['shade', '...Fair. Fight me anyway.', 'atk']]
      ],
      luna: [
        [['ember', 'Moon bunny! Bedtime\'s over, it\'s fight time!', 'atk'],
         ['luna', 'I only want every night to be a full moon...'],
         ['ember', 'Then win it! If you can!', 'atk']],
        [['volt', 'Bunny! Bet I clear the board before you yawn.'],
         ['luna', '*yawn* ...Oh. Did we start?'],
         ['volt', 'Hey! Don\'t nap on me!', 'atk']],
        mirror('luna', 'You look sleepy. ...Wait, so do I.'),
        [['ivy', 'Luna! My moonflowers only bloom when you visit!', 'happy'],
         ['luna', 'Then I\'ll win, and visit every night.', 'happy'],
         ['ivy', 'Aww. Still not letting you win!', 'atk']],
        [['aqua', 'The moon pulls the tide, you know. Kind of rude.'],
         ['luna', 'Sorry. I don\'t know how to stop.', 'hurt'],
         ['aqua', 'Then let\'s see who pulls harder.', 'atk']],
        [['shade', 'Luna. We both like the night, don\'t we?'],
         ['luna', 'Yes. But you look a little lonely in it.'],
         ['shade', '...Fight me before I change my mind.', 'atk']]
      ],
      ivy: [
        [['ember', 'Leaf girl! Stand back, things are getting toasty!', 'atk'],
         ['ivy', 'Not near my sprouts, you don\'t!', 'hurt'],
         ['ember', 'Then put me out. If you can!', 'atk']],
        [['volt', 'Plants? In a fight? Adorable.'],
         ['ivy', 'Roots go deep, sparky. Watch your step!', 'atk'],
         ['volt', 'My steps are too fast to trip!', 'atk']],
        [['luna', 'Your flowers are so pretty... sorry I have to win.'],
         ['ivy', 'Win? I want a flower on every roof in town!', 'happy'],
         ['luna', 'That does sound nice. Still no.', 'atk']],
        mirror('ivy', 'A copy of me? At least you\'re cute!'),
        [['aqua', 'Ivy! I watered your garden this morning.', 'happy'],
         ['ivy', 'Thank you! ...I still have to beat you.'],
         ['aqua', 'Ha! Go with the flow, friend.', 'atk']],
        [['shade', 'Nothing grows in the dark, little sprout.'],
         ['ivy', 'Mushrooms do! And they\'re adorable!', 'happy'],
         ['shade', '...I hate that you\'re right.', 'hurt']]
      ],
      aqua: [
        [['ember', 'You! Water girl! Stay away from my flames!', 'hurt'],
         ['aqua', 'Chill. I just want a beach day that never ends.'],
         ['ember', 'Not if I win first!', 'atk']],
        [['volt', 'No splashing! You know what water does to me!', 'hurt'],
         ['aqua', 'Then don\'t stand in a puddle, sparky.', 'happy'],
         ['volt', 'Ugh. Fine. Keep it dry!', 'atk']],
        [['luna', 'The tide always comes back to me...'],
         ['aqua', 'Only because you keep tugging on it!'],
         ['luna', 'Tonight, I tug for real.', 'atk']],
        [['ivy', 'Aqua! You\'re my favorite rain cloud!', 'happy'],
         ['aqua', 'Aww. This is gonna be awkward.', 'hurt'],
         ['ivy', 'Nope! Friends fight hardest!', 'atk']],
        mirror('aqua', 'Whoa. Like looking in a puddle.'),
        [['shade', 'Water reflects everything. Even shadows.'],
         ['aqua', 'Then I can see you\'re kind of nervous.'],
         ['shade', 'I am not. ...Fight me.', 'atk']]
      ],
      shade: [
        [['ember', 'Hey, spooky! Are you guarding the Wish Gem?'],
         ['shade', 'Something like that. Prove you want it.'],
         ['ember', 'Oh, I REALLY want it!', 'atk']],
        [['volt', 'Found you! My whiskers never lie.', 'happy'],
         ['shade', 'Nobody finds me unless I let them.'],
         ['volt', 'So you wanted me here? Weird. Cool!', 'atk']],
        [['luna', 'Shade? Out here all alone again?'],
         ['shade', 'Not tonight. Tonight I have guests.'],
         ['luna', 'Then I\'ll be a good guest. Mostly.', 'atk']],
        [['ivy', 'Hi! Do you have plants in here? It\'s so dark!', 'happy'],
         ['shade', 'Mushrooms. Don\'t touch them.'],
         ['ivy', 'I\'m touching ALL of them after I win!', 'atk']],
        [['aqua', 'Neon pier, midnight, mystery host. Very dramatic.'],
         ['shade', 'I like dramatic. Do you like losing?', 'atk'],
         ['aqua', 'Ooh, burn. Wait, wrong element.', 'hurt']],
        [['shadow', 'Send them home. It\'s quieter alone.'],
         ['shade', 'Quiet was boring. I invited them.', 'atk'],
         ['shadow', 'Then show me you mean it.', 'atk']]
      ],
      frost: [
        [['ember', 'Whoa, a snow bear in the city? You\'re gonna melt out here!'],
         ['frost', 'That gem is mine. I can stay frosty long enough to take it.', 'atk'],
         ['ember', 'Fire beats ice, fuzzy. That one I\'m SURE about!', 'atk']],
        [['volt', 'Big paws, slow swaps. This\'ll be quick.'],
         ['frost', 'Bears look sleepy. Right up until we pounce.', 'atk'],
         ['volt', '...Okay, that was a little scary. Bring it!', 'atk']],
        [['luna', '*yawn* ...A snow bear? Are you sleepy too?'],
         ['frost', 'Always. But the gem comes first. Then a big nap.'],
         ['luna', 'Then whoever wins gets the comfy spot.', 'atk']],
        [['ivy', 'Snow?! My poor flowers! Please don\'t frost the garden!', 'hurt'],
         ['frost', 'Sorry. It snows when I get excited.', 'hurt'],
         ['ivy', 'Then I\'ll beat you before you get too excited!', 'atk']],
        [['aqua', 'Water girl meets ice girl. Family reunion?', 'happy'],
         ['frost', 'Then you\'ll share the gem with family, right?', 'happy'],
         ['aqua', 'Cute try. Let\'s see who freezes first.', 'atk']],
        [['shade', 'Another guest? I only sent six invitations.'],
         ['frost', 'The wind brought me one. And that gem is MINE.', 'atk'],
         ['shade', '...Then come and take it, snow bear.', 'atk']]
      ]
    },

    ending: {
      ember: ending('ember', 'A MARBLE?! I trained all week!', 'Forget fireworks. Let\'s light up this arcade. Together.'),
      volt: ending('volt', 'Wait. No tokens? None?', 'New wish: rematch, every night. You\'re buying the tokens.'),
      luna: ending('luna', 'Oh... that\'s okay. The moon was full tonight anyway.', 'Then my wish is that you\'re never lonely on a full moon again.'),
      ivy: ending('ivy', 'Aww, it\'s still so shiny though!', 'I\'m planting a garden in here. Glowing mushrooms only!'),
      aqua: ending('aqua', 'Ha! You got me good.', 'Beach day\'s cancelled. Arcade night is forever.'),
      frost: [
        ['shade', 'You win. Here. The Wish Gem.', 'hurt'],
        ['shade', '...It\'s a painted marble. There is no Wish Gem.'],
        ['frost', '...Oh. Mine wasn\'t a gem either. It was a snowball. A really shiny one. It melted.', 'hurt'],
        ['shade', 'I sent the invitations. I just... wanted someone to play with.'],
        ['frost', 'Me too. It gets lonely up on the mountain.'],
        ['frost', 'New wish: friends to share snacks with. Cold ones.', 'happy'],
        [N, 'The marble starts to glow, and snow drifts down inside the arcade.'],
        ['shade', '...It\'s cold. I think it worked.', 'happy'],
        [N, 'Now the Mayhem Cup runs every Friday night. Frost brings the ice pops.']
      ],
      shade: [
        ['ember', 'So YOU sent the invitations?!', 'hurt'],
        ['shade', '...Yes. The gem is fake. I just wanted company.', 'hurt'],
        ['luna', 'You could have just asked, you know.', 'happy'],
        ['ivy', 'We\'ll come back every week!', 'happy'],
        [N, 'In Shade\'s hand, the marble starts to glow.'],
        ['shade', 'Huh. It works after all.', 'happy'],
        [N, 'Shade\'s wish came true. The arcade is never quiet again.']
      ]
    },

    frostIntro: {
      ember: frostIntro('ember', 'A snow bear?! Don\'t worry, I\'ll warm you right up!'),
      volt: frostIntro('volt', 'Whoa, a real snow bear? That\'s so cool. Literally.'),
      luna: frostIntro('luna', 'Your ears are so fluffy... can I pet them after?'),
      ivy: frostIntro('ivy', 'Snow? My poor flowers! ...But you\'re so cute!'),
      aqua: frostIntro('aqua', 'Whoa, ice? We\'re basically cousins!'),
      shade: frostIntro('shade', 'Another guest? I didn\'t invite you.')
    },
    frostOutro: {
      ember: frostOutro('ember', 'Stay! You can be my ice pack after fights.'),
      volt: frostOutro('volt', 'Rematch tomorrow? I want to beat you faster.'),
      luna: frostOutro('luna', 'The moon looks so pretty on snow. Please stay.'),
      ivy: frostOutro('ivy', 'Stay! My garden could use a little winter.'),
      aqua: frostOutro('aqua', 'Water and ice. We should be a team!'),
      shade: frostOutro('shade', '...Fine. There\'s room in the dark for one more.')
    }
  };
})();
