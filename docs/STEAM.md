# Steam basics

The game keeps three Steam-style features in `index.html` (the block marked `STEAM BASICS`). Each one works in a browser today and has a hook for a desktop wrapper. The Steam desktop app in `apps/` fills in both hooks; see [PACKAGING.md](PACKAGING.md).

## Achievements

- 37 achievements, saved on the device in `localStorage` under `mgm_achievements`. Resetting records keeps them.
- They're checked against what the game already saves, so an older save gets credit for what it has done (one banner says how many).
- Main menu > **ACHIEVEMENTS** (the 🏆 button on phones) lists them with progress bars. A banner appears when one is earned, after the fight ends.
- To add one, add a row to `ACH_LIST`: `[group, id, name, how to earn it, icon, progress () => [have, need], hidden]`. The Steam API name is `ACH_` + id.

### Hooking up Steamworks

Define this before the page loads (for example from the wrapper's preload script):

```js
window.mgmSteam = { unlock: function (apiName) { /* e.g. steamworks.js: client.achievement.activate(apiName) */ } };
```

`unlock` is called once for each achievement as it's earned, and again for every earned achievement each time the game starts, so Steam catches up on any it missed. The game also fires a `mgm-achievement` event on `window` with `{ id, api, name }` in `detail`.

Steam needs each achievement set up in the Steamworks partner site with the same API names, plus a 64×64 icon in colour and in grey. The list:

| API name | Name | How to earn it | Group | Hidden |
|---|---|---|---|---|
| `ACH_FIRST_STEPS` | First Steps | Finish the tutorial with Ember | Getting started |  |
| `ACH_FIRST_WIN` | First Victory | Win a match in Story or VS CPU | Getting started |  |
| `ACH_WINS_25` | Rising Star | Win 25 matches in Story or VS CPU | Getting started |  |
| `ACH_WINS_100` | Champion | Win 100 matches in Story or VS CPU | Getting started |  |
| `ACH_LEVEL_10` | Regular | Reach player level 10 | Getting started |  |
| `ACH_LEVEL_25` | Veteran | Reach player level 25 | Getting started |  |
| `ACH_STORY_CLEAR` | The Wish Gem | Clear Story mode | Story |  |
| `ACH_ROUTE_EMBER` | Ember’s Wish | Clear Story as Ember | Story |  |
| `ACH_ROUTE_VOLT` | Volt’s Wish | Clear Story as Volt | Story |  |
| `ACH_ROUTE_LUNA` | Luna’s Wish | Clear Story as Luna | Story |  |
| `ACH_ROUTE_IVY` | Ivy’s Wish | Clear Story as Ivy | Story |  |
| `ACH_ROUTE_AQUA` | Aqua’s Wish | Clear Story as Aqua | Story |  |
| `ACH_ROUTE_SHADE` | Shade’s Wish | Clear Story as Shade | Story |  |
| `ACH_STORY_ALL` | Every Wish Granted | Clear Story with all six girls | Story |  |
| `ACH_STORY_MAYHEM` | Pure Mayhem | Clear Story on MAYHEM | Story |  |
| `ACH_FROST_BEAT` | Thin Ice | Beat the secret boss | Story | yes |
| `ACH_CHAIN_4` | Chain Reaction | Make a 4 chain | Battle |  |
| `ACH_CHAIN_6` | Unstoppable | Make a 6 chain | Battle |  |
| `ACH_COMBO_5` | Big Combo | Clear 5 gems at once | Battle |  |
| `ACH_PERFECT` | Untouchable | Win a match in Story or VS CPU without losing any HP | Battle |  |
| `ACH_SPEED_WIN` | Blitz | Win a match in Story or VS CPU in under a minute | Battle |  |
| `ACH_HARD_WIN` | Tough Cookie | Win a match on Hard or MAYHEM | Battle |  |
| `ACH_SPECIALS_50` | Showstopper | Use 50 specials | Battle |  |
| `ACH_GEMS_10K` | Gem Hoarder | Clear 10,000 gems | Battle |  |
| `ACH_TAG_WIN` | Tag, You’re It | Win a Tag Team match | Modes |  |
| `ACH_DUO_PLAY` | Couch Rivals | Finish a 2 Players match | Modes |  |
| `ACH_LADDER_CLEAR` | Top of the Ladder | Win all six Ladder fights | Modes |  |
| `ACH_LADDER_STARS` | Ladder Legend | Earn every Ladder star | Modes |  |
| `ACH_PUZZLE_ALL` | Puzzle Solver | Solve all 12 puzzles | Modes |  |
| `ACH_PUZZLE_STARS` | Puzzle Master | Earn 3 stars on every puzzle | Modes |  |
| `ACH_DAILY_PUZZLE` | Daily Habit | Solve a daily puzzle | Modes |  |
| `ACH_TIME_ATTACK` | Beat the Clock | Finish a Time Attack run | Modes |  |
| `ACH_ENDLESS_5` | Still Standing | Reach level 5 in Endless | Modes |  |
| `ACH_BOND_FIRST` | Getting Closer | Open a bond scene with any girl | Bonds and collection |  |
| `ACH_BOND_MAX` | Heart to Heart | Open every bond scene with one girl | Bonds and collection |  |
| `ACH_BOND_ALL` | Friends with Everyone | Open a bond scene with all six girls | Bonds and collection |  |
| `ACH_UNLOCK_ALL` | Collector | Earn every unlock in Records | Bonds and collection |  |

## Keyboard keys

- Options > **KEYBOARD**: tabs for 1 player, 2 Players P1 and 2 Players P2. Each action takes up to three keys; pick a box and press a key. Backspace clears a box, Esc cancels, **RESET** puts the defaults back.
- Keys are saved by their place on the keyboard (`KeyboardEvent.code`) under `mgm_keys`, so they stay put on any layout. Chrome and Edge show the layout's own letters.
- A key already used by another action on the same keyboard moves over, and that action takes the replaced key.
- Menus always answer the arrows, Enter, Space and Esc, and Esc always pauses. Esc, Tab, Alt and the browser's keys (F5, F11, F12) can't be bound.
- Controllers are unchanged: the pad presses keys in code, and those always read the default keys, so rebinding the keyboard never moves a controller button.

## Display

- Options > **DISPLAY**: Fullscreen on or off (Alt+Enter also switches it), and a window size (1280×720, 1600×900, 1920×1080, 2560×1440), saved under `mgm_display`.
- In a browser, fullscreen uses the Fullscreen API and comes back on the first click or key of the next visit. A browser won't let a page resize its own tab, so **Game window > OPEN** opens the game in its own window at the chosen size.
- A desktop wrapper takes over both by defining:

```js
window.mgmDesktop = {
  setFullscreen: function (on) {},     // e.g. Electron: win.setFullScreen(on)
  isFullscreen: function () { return false; },
  setWindowSize: function (w, h) {},   // e.g. win.setContentSize(w, h)
  savePicture: function (name, bytes) { return Promise.resolve({ ok: true }); }   // optional
};
```

`savePicture` is optional: SAVE WALLPAPER in the bond picture viewer hands it each JPEG it made (a file name and a `Uint8Array`), and the Electron app writes it to the player's Pictures folder under *Monster Girls Mayhem*. Without it the game downloads the files instead.

The game calls `setWindowSize` and `setFullscreen` with the saved choices when it starts, and again when the player changes them. With the wrapper in place, F11 switches fullscreen as well.
