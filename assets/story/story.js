/* Monster Girls Mayhem: Story mode script, "The Wish Gem".
   Edit the lines here; the game reads this file at start.

   A line is [who, text, mood].
     who:  'ember' 'volt' 'luna' 'ivy' 'aqua' 'shade' 'frost' (a girl), 'shadow' (the shadow copy
           of the girl you play) or 'n' (narration, no name plate).
     mood: optional. 'atk' (attack pose), 'hurt' (hurt pose), 'happy'. Leave it out for
           the normal portrait.
   The girl you play stands on the left; whoever else speaks stands on the right.
   stages[girl you play][rival] holds the scene before that fight, listed Ember, Volt, Luna,
   Ivy, Aqua, Shade. Each new run meets the first five in a shuffled order (index.html,
   storyBoss), so write those scenes to work at any stage. Shade is always Stage 6, the host.
   When the rival is your own girl, you fight a shadow copy of yourself (never at Stage 1).
   Frost (playable once unlocked) has her own route: none of the six is hers, so she meets
   six real opponents and has no secret fight. */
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

    // stages[girl you play][rival 0..5]: Ember, Volt, Luna, Ivy, Aqua, Shade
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
  // Bond scenes: four per girl, opened by her heart meter (see BOND_AT in index.html) and watched
  // in Collection > BONDS. Same line format as above; 'n' is narration and "you" is the player.
  // Scenes 1 and 2 flirt, scene 3 is a date, scene 4 is her confession.
  window.MGM_STORY.bonds = {
    ember: [
      { title: 'Victory Snack', lines: [
        [N, 'After the match, Ember grabs your sleeve and drags you out of the arcade.'],
        ['ember', 'You saw that chain, right? RIGHT?', 'happy'],
        ['ember', 'Winners eat first. That\'s the rule. I made it up just now.'],
        [N, 'She stops at a takoyaki stand and orders twelve.'],
        ['ember', 'Six for me, six for you. ...Okay, eight for me.'],
        ['ember', 'You know, you\'re kind of cute when you concentrate.', 'happy'],
        ['ember', '...On the board! I meant you\'re cute on the board. That\'s a normal thing to say.', 'hurt'],
        ['ember', 'Same time tomorrow? Don\'t be late. I get grumpy when I\'m hungry.']] },
      { title: 'Chain Lesson', lines: [
        [N, 'Ember pulls you over to the practice cabinet and stands right behind you.'],
        ['ember', 'Okay, student. Today I teach you the Ember Special.'],
        [N, 'She reaches around and puts her hands over yours on the controls.'],
        ['ember', 'Step one: line up three. Step two: line up three MORE. Step three: yell really loud.'],
        ['ember', 'KEEP IT BURNIIING!', 'atk'],
        [N, 'The cabinet smells a little like smoke.'],
        ['ember', '...That was a sneeze. Don\'t tell Ivy.', 'hurt'],
        ['ember', 'My cheeks are warm because of the fire, by the way. Only the fire. Stop smiling at me like that.', 'happy']] },
      { title: 'Fireworks Date', lines: [
        [N, 'Ember is waiting outside your door in a red dress, holding two tickets and looking very proud of herself.'],
        ['ember', 'Surprise! I took the night off from the takoyaki stand, and I\'m taking you to the fireworks festival. This is a date. I\'m saying it out loud so you can\'t miss it.'],
        [N, 'She buys you candied apples, wins you a goldfish, and loses at every single ring toss.'],
        ['ember', 'These games are rigged. ...Okay, I\'m just bad at them.', 'hurt'],
        [N, 'At the top of the hill, she sits so close that her tail wraps around your waist.'],
        ['ember', 'Watch this part. I asked the festival crew for a favor.'],
        [N, 'The last firework bursts across the sky. It spells your name.'],
        ['ember', 'Too much? ...No. It\'s not too much. You deserve the whole sky.', 'happy']] },
      { title: 'Quiet Fire', lines: [
        [N, 'The arcade is closed. Ember sits on the curb, quiet for once.'],
        ['ember', 'Can I tell you something? You can\'t laugh.'],
        ['ember', 'I\'m loud because I\'m scared that if I\'m quiet, everyone forgets I\'m here.'],
        ['ember', 'But you never forget. Every time the character screen comes up, there I am. Picked.'],
        [N, 'You sit down beside her. Her tail curls around your shoulders, warm as a blanket.'],
        ['ember', 'So here it is, really quietly. I\'m in love with you.'],
        [N, 'She leans in and kisses your cheek, then turns as red as her hair.'],
        ['ember', '...Okay, quiet is WAY scarier! Race you to the takoyaki stand! Loser has to say it back!', 'happy']] }
    ],
    volt: [
      { title: 'High Score', lines: [
        [N, 'Volt glares at the high score board. Your initials sit in first place.'],
        ['volt', 'Explain. Right now. How did you beat MY score?', 'hurt'],
        ['volt', 'I held that spot for three hundred and twelve days.'],
        ['volt', 'Here\'s the deal. Rematch, best of nine. If I win, I get my spot back.'],
        ['volt', 'If you win... you can call me "kitty." Once.', 'happy'],
        [N, 'She wins five out of nine. Barely.'],
        ['volt', 'Good games. You\'re fast. And kind of cute. ...Forget the second part.', 'happy']] },
      { title: 'Token Jar', lines: [
        [N, 'Volt drags a huge glass jar out from under the counter she runs. It\'s full of arcade tokens.'],
        ['volt', 'This is my treasure. Ten thousand four hundred tokens. Three years of working this counter, and I\'ve never shared a single one.'],
        ['volt', 'Hold out your hand.'],
        [N, 'She drops one token in your palm. Then, after a long pause, two more.'],
        ['volt', 'Don\'t look at me like that! Three is a LOT.', 'hurt'],
        [N, 'Scratched onto the last token is a phone number.'],
        ['volt', 'That one\'s not for the machines. That\'s my number. ...Use it, or I\'m taking the token back.', 'happy']] },
      { title: 'Rainy Date', lines: [
        [N, 'Volt asked you out: ramen and the retro arcade across town. On the walk home, the rain starts.'],
        ['volt', 'Don\'t. Say. Anything. Water and me don\'t mix, okay?', 'hurt'],
        [N, 'You open your umbrella and hold it over her.'],
        ['volt', '...Oh. Okay. That\'s actually really sweet.'],
        ['volt', 'We have to walk super close, though. For science. So I stay dry.'],
        [N, 'She hooks her arm through yours and walks so close that her ears tickle your cheek.'],
        ['volt', 'Your heartbeat\'s kind of fast. I can hear it, you know. Cat ears.', 'happy'],
        ['volt', 'Mine? Mine is totally normal. ...Okay, it isn\'t. Best date ever. Don\'t tell anyone I said "date."', 'happy']] },
      { title: 'Player Two', lines: [
        [N, 'After closing time, Volt waits at a two-player cabinet. She hands you the controller marked P1.'],
        ['volt', 'I\'ve always played Player One. Every game. My whole life.'],
        ['volt', 'But lately the best part of my day is when YOU pick me.'],
        ['volt', 'So tonight you\'re Player One. And I want to be your Player Two. For good.'],
        ['volt', 'That\'s my gamer way of saying I love you. ...Did that land? Blink twice if it landed.', 'hurt'],
        [N, 'You blink twice. She pulls you in by the collar and kisses you, quick as a spark.'],
        ['volt', 'Ha! Faster than you, as always.', 'happy'],
        ['volt', 'Now press start. That means you\'re mine.', 'happy']] }
    ],
    luna: [
      { title: 'Nap Break', lines: [
        [N, 'Between matches, Luna sits down next to you on the arcade bench.'],
        ['luna', '*yawn* ...Good match. You play so calmly. It\'s nice.'],
        ['luna', 'Can I rest my eyes for one minute? Just one.'],
        [N, 'Her head tips onto your shoulder. Her ears flop over your arm.'],
        ['luna', '...Zzz...'],
        [N, 'Twenty minutes later, she wakes up.'],
        ['luna', 'Oh! That was way more than one minute... You didn\'t move at all?', 'hurt'],
        ['luna', 'You make a really good pillow. ...Can I book you again tomorrow?', 'happy']] },
      { title: 'Moon Watching', lines: [
        [N, 'Luna leads you up a ladder to a quiet rooftop. The moon is huge tonight.'],
        ['luna', 'This is my favorite spot. I\'ve never brought anyone here.'],
        ['luna', 'When I was little, I thought the moon was a rabbit too. Looking down. Waving.'],
        [N, 'You wave at the moon.'],
        ['luna', 'You waved back! For me?', 'happy'],
        [N, 'She takes your hand. "So you don\'t fall," she says, even though you\'re sitting down.'],
        ['luna', 'Okay. Now it\'s our moon. That\'s the rule.', 'happy']] },
      { title: 'Moonlight Picnic', lines: [
        [N, 'Luna took the night off from her job at the observatory. She\'s set up a picnic in your rooftop spot.'],
        ['luna', 'I made carrot cake. And more carrot cake. I wasn\'t sure what you liked, so... cake.', 'happy'],
        ['luna', 'This is a date, by the way. I practiced saying that. Did it sound natural?'],
        [N, 'It did not. It was adorable.'],
        [N, 'She lies back on the blanket and points out the stars she watches at work.'],
        ['luna', 'That one\'s my favorite. It\'s small, but it never stops shining. Kind of like you.'],
        [N, 'She stays wide awake the whole night. She doesn\'t yawn once.'],
        ['luna', 'I can\'t be sleepy tonight. I don\'t want to miss a second of this.', 'happy']] },
      { title: 'New Moon', lines: [
        [N, 'Tonight there\'s no moon at all, just stars. Luna is sitting in your rooftop spot.'],
        ['luna', 'I used to hate the new moon. I always wished for a full moon, every single night.'],
        ['luna', 'But tonight I\'m not sad. Isn\'t that strange?'],
        ['luna', 'I think it\'s because I don\'t need the moon to feel bright anymore.'],
        [N, 'She shifts closer and takes your hand.'],
        ['luna', 'I love you. You\'re my full moon. ...Oh no. That sounded so cheesy.', 'hurt'],
        [N, 'She rests her forehead against yours, and her ears fold down shyly.'],
        ['luna', 'Please don\'t forget I said that. Remember it every night.', 'happy']] }
    ],
    ivy: [
      { title: 'Sprout Buddy', lines: [
        [N, 'Ivy runs up holding a tiny flowerpot with one green sprout in it.'],
        ['ivy', 'Look! I planted a brand new seed at the shop this morning!', 'happy'],
        ['ivy', 'Every sprout needs a name. I named this one after you!'],
        ['ivy', 'It\'s small and stubborn and it keeps coming back. Just like you at the arcade!'],
        ['ivy', 'And it\'s really cute. ...Also like you. Did I say that out loud?', 'hurt'],
        [N, 'She puts the pot in your hands.'],
        ['ivy', 'Water it every day, okay? Talk to it, too. Plants like that. ...So do I.', 'happy']] },
      { title: 'Weed Patrol', lines: [
        [N, 'The garden behind Ivy\'s flower shop is full of weeds. She hands you tiny gloves with flowers on them.'],
        ['ivy', 'Weed patrol! Pull the scratchy ones, leave the pretty ones.'],
        [N, 'You pull a weed. It\'s one of the pretty ones.'],
        ['ivy', 'AAAH! That\'s a moonflower! Luna\'s favorite!', 'hurt'],
        ['ivy', 'It\'s okay, it\'s okay. Roots go deep. I can save it.'],
        [N, 'She plants it back. A soft green glow, and it stands up straight.'],
        ['ivy', 'See? Everybody gets a second chance in my garden. Even you, weed puller!', 'happy'],
        ['ivy', '...Also, you look super cute in the flower gloves. Keep them. Wear them on purpose.']] },
      { title: 'Rooftop Dinner', lines: [
        [N, 'Ivy closed her shop early. The arcade roof is covered in flowers, with a little table for two in the middle.'],
        ['ivy', 'Remember my wish? A flower on every rooftop in town? I started with this one, because this is where we met.'],
        ['ivy', 'And tonight it\'s a dinner date! I grew everything on the plate myself!', 'happy'],
        ['ivy', 'Every flower up here is a match we played together. That one\'s your 5 chain!'],
        ['ivy', 'And that one\'s when you lost to Volt and pouted. It\'s a grumpy flower.', 'happy'],
        [N, 'Fireflies drift up out of the flowers. She can\'t stop smiling at you across the table.'],
        ['ivy', 'Is this okay? Is it too much? I\'ve never planned a date before. ...You like it? You like it!', 'happy']] },
      { title: 'First Bloom', lines: [
        [N, 'Ivy calls you over, bouncing on her toes. She\'s holding the flowerpot from the first day.'],
        ['ivy', 'It bloomed! Your sprout bloomed! Look, look!', 'happy'],
        [N, 'The flower is bright pink, with a little heart shape in the middle.'],
        ['ivy', 'I didn\'t do anything special. Flowers just grow when they\'re happy.'],
        ['ivy', 'So... I think it means I\'m happy. With you. I love you. There, I said it!'],
        ['ivy', 'Ugh, my face is turning red. Is it? It\'s red. I\'m a tomato plant now.', 'hurt'],
        [N, 'She tucks the flower behind your ear and gives you a quick kiss.'],
        ['ivy', 'Let\'s plant the next one together. Same pot. Two seeds. Forever, okay?', 'happy']] }
    ],
    aqua: [
      { title: 'Midnight Pier', lines: [
        [N, 'Aqua sits at the end of the neon pier, feet in the water. She pats the spot next to her.'],
        ['aqua', 'Hey. Nice game earlier. Sit with me a sec.'],
        ['aqua', 'This is the best part of the night. No buzzers. No combos. Just waves.'],
        [N, 'You sit. The water is cool and quiet.'],
        ['aqua', 'You\'re easy to be around, you know that? Easy on the eyes, too. Ha.', 'happy'],
        ['aqua', '...Okay. Shh. Waves. Stop looking at me and look at the waves.']] },
      { title: 'Swim Lesson', lines: [
        [N, 'Aqua finds out you can\'t float. She looks delighted.'],
        ['aqua', 'Wait, really? Okay, lesson time. I\'m a lifeguard, I\'ve got you.'],
        ['aqua', 'Lie back. Relax. Trust the water. Trust me.'],
        [N, 'Her hand stays under your back the whole time. You float.'],
        ['aqua', 'See? You\'re doing it! Go with the flow!', 'happy'],
        [N, 'Then she lets go and splashes you right in the face.'],
        ['aqua', 'Lesson two: always watch out for splashes. Ha!', 'atk'],
        ['aqua', '...You\'re smiling, though. You\'ve got a really nice smile. Worth it.']] },
      { title: 'Beach Date', lines: [
        [N, 'Aqua finally gets her beach day, and she spends it with you. She calls it a date before you can.'],
        ['aqua', 'My wish was a beach day that never ends. So let\'s make this one count.'],
        [N, 'You build a sandcastle together. Then Ember walks by, and the air gets very warm.'],
        ['ember', 'Ooh, a castle! Can I help?', 'happy'],
        ['aqua', 'Hands off, hot stuff. You\'ll turn it into glass. Also, I\'m on a date.', 'atk'],
        ['ember', 'A DATE?! Okay, okay, I\'m going! Have fun, you two!', 'happy'],
        [N, 'At sunset, Aqua pokes two little flags into the castle and leans her head on your shoulder.'],
        ['aqua', 'One for me, one for you. ...Yeah. Best beach day I\'ve ever had.', 'happy']] },
      { title: 'Low Tide', lines: [
        [N, 'The tide is out. Aqua walks the wet sand alone. She doesn\'t look chill tonight.'],
        ['aqua', 'Hey. You found me. ...Okay, confession time.'],
        ['aqua', 'I act all calm because I go with the flow. But sometimes the flow pulls people away from me.'],
        ['aqua', 'I was scared you\'d drift off too. Pick someone else. Get bored.'],
        [N, 'You don\'t drift. You walk next to her all the way down the shore.'],
        ['aqua', '...Yeah. You keep coming back. Like the tide.'],
        ['aqua', 'Okay, real talk. I love you. No jokes, no splashing.'],
        [N, 'She kisses you, soft and salty, as the waves roll back in.'],
        ['aqua', 'Now I\'m the one who can\'t stop smiling. Gross. Don\'t look.', 'happy']] }
    ],
    shade: [
      { title: 'Guest List', lines: [
        [N, 'Shade watches you from the darkest corner of the arcade.'],
        ['shade', 'You came back. Again.'],
        ['shade', 'Most people play me once and go back to the bright girls.'],
        ['shade', '...I\'m not complaining. I\'m just noticing.'],
        ['shade', 'I keep a guest list. You\'re on it now. In pen. Top of the page.'],
        ['shade', 'Don\'t make it weird.'],
        [N, 'She almost smiles. Almost.']] },
      { title: 'Mushroom Tour', lines: [
        [N, 'Shade leads you down a dark hallway lit only by glowing mushrooms.'],
        ['shade', 'My collection. Don\'t touch them.'],
        ['shade', 'That one\'s Gerald. That one is also Gerald. They\'re a family.'],
        [N, 'One little mushroom leans toward your hand all on its own.'],
        ['shade', '...Gerald likes you. Gerald doesn\'t like anyone.', 'hurt'],
        ['shade', 'Fine. You can touch that one. Gerald has good taste. ...So do I.'],
        ['shade', 'You\'re the first person I\'ve shown the Geralds. Don\'t tell Ivy. She\'ll hug them.', 'happy']] },
      { title: 'Dinner for Two', lines: [
        [N, 'Shade invited you over for dinner. Just you. The table has one candle, because more would be "too bright."'],
        ['shade', 'This is a date. Don\'t make it weird. ...I\'m making it weird.'],
        ['shade', 'I cooked. It\'s supposed to be black. It\'s a style.', 'hurt'],
        [N, 'You eat it. It crunches. You eat all of it anyway.'],
        ['shade', '...Why would you do that.'],
        ['shade', 'Nobody\'s ever eaten my cooking on purpose.', 'happy'],
        [N, 'Under the table, her hand finds yours and stays there.'],
        ['shade', 'Next time we cook together. You do the stove. I\'ll do the mood lighting.']] },
      { title: 'Lights On', lines: [
        [N, 'You get to the arcade late. Every light is off except one, by the door.'],
        ['shade', 'I left a light on. For you. I don\'t even like lights.'],
        ['shade', 'Before you came, the dark was really quiet. I told myself I liked it that way.'],
        ['shade', 'Now when you\'re gone, the quiet is too loud. It\'s annoying.', 'hurt'],
        [N, 'She holds out a small key on a mushroom keychain.'],
        ['shade', 'Spare key. To my place. You\'re not a guest anymore.'],
        ['shade', '...I love you. I wanted to say it in the light, so you could see I mean it.'],
        [N, 'She kisses you, then hides her face in your shoulder.'],
        ['shade', 'Don\'t smile like that. It makes my face do it too.', 'happy']] }
    ],
    frost: [
      { title: 'Ice Pop', lines: [
        [N, 'Frost waddles over with two ice pops. One blue. The other one also blue.'],
        ['frost', 'Snack time. One\'s for you. Don\'t tell anyone, they\'re my favorites.'],
        ['frost', 'Snacks taste better shared. Especially with you.'],
        [N, 'You bite yours. Instant brain freeze.'],
        ['frost', 'Ha! Brain freeze! Your face is so funny!', 'happy'],
        ['frost', 'Funny and cute. Don\'t worry, it goes away. The brain freeze, I mean. Not the cute.']] },
      { title: 'Snowball Fight', lines: [
        [N, 'The first snow of the year falls outside the arcade. Frost gets excited, so now it\'s snowing a lot more.'],
        ['frost', 'Snowball fight! You and me! Go!', 'atk'],
        [N, 'You throw one. It hits her right on the nose.'],
        ['frost', 'Eep! My fur! ...Oh, it\'s ON.', 'hurt'],
        [N, 'Ten minutes later, you\'re buried up to your neck in snow.'],
        ['frost', 'I win! ...Wait, are you cold? I forget humans get cold.', 'hurt'],
        [N, 'She digs you out and wraps you in a big bear hug. It\'s surprisingly warm.'],
        ['frost', 'Better? You can stay in the hug a little longer. For warmth. Only for warmth.', 'happy']] },
      { title: 'Star Peak', lines: [
        [N, 'Frost asked you on a date: a night hike up the mountain to the cave where she used to live.'],
        ['frost', 'I packed hot cocoa for you and ice pops for me. A date needs snacks.'],
        ['frost', 'Up here the stars feel really close. But it used to be really, really quiet.'],
        ['frost', 'I used to talk to the snowmen. They\'re bad listeners.', 'hurt'],
        [N, 'You build a snowman together. Then a second one right next to it, holding its hand.'],
        ['frost', 'That\'s us. Now they\'ll keep each other company, even after we go back down.', 'happy'],
        [N, 'She wraps her big scarf around you both, and you watch the stars until the cocoa is gone.']] },
      { title: 'A Shiny Snowball', lines: [
        [N, 'Frost hands you something wrapped in her scarf. It\'s ice cold.'],
        ['frost', 'Open it. Carefully.'],
        [N, 'Inside is a snowball. It sparkles like it\'s full of tiny stars.'],
        ['frost', 'I lost my shiny snowball once. It melted. I thought I\'d never find another one.'],
        ['frost', 'So I made a new one. For you. Keep it in the freezer, and it never melts. Like how I feel about you.'],
        ['frost', 'I love you. That\'s what I\'m trying to say. Bears aren\'t good with words.'],
        [N, 'She gives you a big, gentle bear hug and a kiss on the nose.'],
        ['frost', 'That was a lot of feelings. I need a nap. And a snack. ...Will you stay?', 'happy']] }
    ]
  };
})();
