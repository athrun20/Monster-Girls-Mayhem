#!/usr/bin/env python3
"""Writes the menu button art in assets/ui:
  btn_peek_<girl>.svg       a cat-blob peeking over a button's top edge: calm eyes that blink, tail swishing,
                            and her element's accessory (Ember flame, Volt bolt clip, Ivy sprout, Aqua fin,
                            Shade horns, Luna crescent), each with its own small animation
  btn_peek_<girl>_hi.svg    the same cat-blob excited: sparkly eyes, open mouth, fast tail (hover / focus)
  btn_peek_<girl>_down.svg  squeezed shut  >  <  while the button is pressed
  btn_stud.svg            a small gold-set gem stud for the ends of wide buttons
  btn_back.svg            a gold arrow for BACK buttons
Colours match the garbage cat-blobs (garb_<girl>.svg).
Run from the repo root: python3 tools/gen_buttons.py
"""
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'ui')

# body, outline, inner ear, belly light
CATS = {
    'ember': ('#ff5b3d', '#a61f12', '#ff9a86', '#ffc0ad'),
    'volt':  ('#ffc533', '#9c6200', '#ff9f6b', '#fff2b0'),
    'ivy':   ('#4dcc5e', '#1c6e2a', '#ff9fae', '#ccf7c0'),
    'aqua':  ('#3eaaff', '#13509c', '#ff9fc6', '#c9ebff'),
    'shade': ('#6a55b0', '#170d30', '#b07ad0', '#a898e0'),
    'luna':  ('#a77bff', '#4c2598', '#f0a0e0', '#e6d8ff'),
}


# element accessories, drawn in the 64 x 54 box (y from -10); each has its own little animation
ACC = {
    # a flame on the head that flickers
    'ember': ('<g class="acc fl"><path d="M32 -8 C38 -1 39 4 36.5 8.5 C35 11.5 29 11.5 27.5 8.5 C25 4 27.5 -1 32 -8 Z" fill="#ffb02e" stroke="#a61f12" stroke-width="1.8" stroke-linejoin="round"/>'
              '<path d="M32 -1 C34.6 2.6 35 5.4 33.6 7.6 C32.8 9 31.2 9 30.4 7.6 C29 5.4 29.6 2.6 32 -1 Z" fill="#fff3a0"/></g>',
              '.fl{transform-origin:32px 10px;animation:fl .9s ease-in-out infinite alternate}'
              '@keyframes fl{from{transform:scale(1,1) rotate(-4deg)}to{transform:scale(.92,1.12) rotate(4deg)}}'),
    # a lightning clip on the right ear and a plaster on the cheek, with a spark
    'volt': ('<path d="M45.5 3.5 L41.5 10 L44.5 10 L42 15.5 L48 8.2 L45 8.2 L47.2 3.5 Z" fill="#fff36a" stroke="#5a3000" stroke-width="1.2" stroke-linejoin="round"/>'
             '<g transform="rotate(-18 19 31)"><rect x="15" y="29" width="8" height="4" rx="1.4" fill="#f6d9b0" stroke="#9c6200" stroke-width=".9"/>'
             '<path d="M18 29.6 v2.8 M20 29.6 v2.8" stroke="#9c6200" stroke-width=".7"/></g>'
             '<path class="acc sp" d="M55 -2 l2 4 -3 0 2 5" fill="none" stroke="#fff36a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
             '.sp{animation:sp 1.6s steps(1) infinite}@keyframes sp{0%,60%{opacity:0}61%,72%{opacity:1}73%,84%{opacity:0}85%,92%{opacity:1}93%{opacity:0}}'),
    # a sprout that sways and a flower on the left ear
    'ivy': ('<g class="acc sw"><path d="M32 12 C32 6 32.5 2 33 -1" fill="none" stroke="#1c6e2a" stroke-width="2" stroke-linecap="round"/>'
            '<path d="M33 1 C37 -4 42 -3 43 -1 C40 2 36 3 33 1 Z" fill="#7be06a" stroke="#1c6e2a" stroke-width="1.4" stroke-linejoin="round"/>'
            '<path d="M32.4 4 C28.5 -0.5 24 0 23 2 C26 5 29.5 5.6 32.4 4 Z" fill="#7be06a" stroke="#1c6e2a" stroke-width="1.4" stroke-linejoin="round"/></g>'
            '<g transform="translate(17 8)"><circle cx="0" cy="-3" r="2.4" fill="#ffb3c4"/><circle cx="2.9" cy="-.9" r="2.4" fill="#ffb3c4"/>'
            '<circle cx="1.8" cy="2.4" r="2.4" fill="#ffb3c4"/><circle cx="-1.8" cy="2.4" r="2.4" fill="#ffb3c4"/><circle cx="-2.9" cy="-.9" r="2.4" fill="#ffb3c4"/>'
            '<circle cx="0" cy="0" r="1.6" fill="#ffe066"/></g>',
            '.sw{transform-origin:32px 12px;animation:sw 2.4s ease-in-out infinite alternate}@keyframes sw{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}'),
    # a fin on top and a bubble that floats up
    'aqua': ('<path d="M24 12 C26 3 33 -2 40 -3 C37 2 37 7 40 12 Z" fill="#8fd8ff" stroke="#13509c" stroke-width="1.6" stroke-linejoin="round"/>'
             '<path d="M30 9 C31 5 34 2 37 1 M33.5 10.5 C34 7 36 4.5 38.5 3.5" fill="none" stroke="#13509c" stroke-width="1" opacity=".6"/>'
             '<circle class="acc bu" cx="55" cy="14" r="3" fill="#dff6ff" fill-opacity=".35" stroke="#e8fbff" stroke-width="1.2"/>',
             '.bu{animation:bu 2.6s ease-in infinite}@keyframes bu{0%{transform:translate(0,6px);opacity:0}20%{opacity:1}100%{transform:translate(3px,-14px);opacity:0}}'),
    # little horns and a purple wisp
    'shade': ('<path d="M24.5 13 C22.5 7 23 2 26 -1 C26.5 4 28 8 29.5 11.5 Z" fill="#2a1450" stroke="#0c0620" stroke-width="1.4" stroke-linejoin="round"/>'
              '<path d="M39.5 13 C41.5 7 41 2 38 -1 C37.5 4 36 8 34.5 11.5 Z" fill="#2a1450" stroke="#0c0620" stroke-width="1.4" stroke-linejoin="round"/>'
              '<path d="M25.5 3 C26 6 27 8 28 10 M38.5 3 C38 6 37 8 36 10" stroke="#8a6ad8" stroke-width=".9" fill="none" opacity=".8"/>'
              '<path class="acc wi" d="M8 6 C5 2 9 -2 7 -6 C11 -3 12 2 8 6 Z" fill="#c07aff" opacity=".85"/>',
              '.wi{transform-origin:8px 6px;animation:wi 1.8s ease-in-out infinite alternate}@keyframes wi{from{transform:scale(.8) rotate(-8deg);opacity:.5}to{transform:scale(1.1) rotate(8deg);opacity:1}}'),
    # a crescent clip on the left ear and a twinkling star
    'luna': ('<path d="M19.5 1.5 A6 6 0 1 0 22 12.5 A4.6 4.6 0 1 1 19.5 1.5 Z" fill="#fff3b8" stroke="#8a6a10" stroke-width="1.1" stroke-linejoin="round"/>'
             '<path class="acc tw" d="M52 -2 l1.3 3.3 3.3 1.3 -3.3 1.3 -1.3 3.3 -1.3 -3.3 -3.3 -1.3 3.3 -1.3 Z" fill="#fff6cf"/>',
             '.tw{transform-origin:52px 2.6px;animation:tw 2s ease-in-out infinite}@keyframes tw{0%,100%{transform:scale(.4);opacity:.3}50%{transform:scale(1.15);opacity:1}}'),
}


def peek(name, body, line, ear, light, state):
    """state: 'idle' (calm eyes that blink, tail swishing), 'hi' (sparkly eyes, open mouth, hopping),
    'down' (squeezed shut >< when the button is pressed). viewBox 64 x 54, paws grip the edge at y ~ 38."""
    acc, acc_css = ACC[name]
    if state == 'hi':
        eyes = ('<ellipse cx="24" cy="25" rx="3.9" ry="4.7" fill="#1c1030"/><ellipse cx="40" cy="25" rx="3.9" ry="4.7" fill="#1c1030"/>'
                '<circle cx="22.7" cy="23.2" r="1.7" fill="#fff"/><circle cx="38.7" cy="23.2" r="1.7" fill="#fff"/>'
                '<circle cx="25.3" cy="27" r=".8" fill="#fff"/><circle cx="41.3" cy="27" r=".8" fill="#fff"/>'
                '<path class="st" d="M56 12 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" fill="#fff6cf"/>'
                '<path class="st s2" d="M6 16 l.9 2.2 2.2 .9 -2.2 .9 -.9 2.2 -.9 -2.2 -2.2 -.9 2.2 -.9 Z" fill="#fff6cf"/>')
        mouth = (f'<path d="M28.6 30.4 Q32 37 35.4 30.4 Z" fill="#7a1530" stroke="{line}" stroke-width="1.4" stroke-linejoin="round"/>'
                 '<path d="M30.4 33.4 Q32 35.6 33.6 33.4" fill="#ff7aa0"/>')
        blush = .95
        css = '.st{transform-box:fill-box;transform-origin:center;animation:st .7s ease-in-out infinite alternate}.s2{animation-delay:.35s}' \
              '@keyframes st{from{transform:scale(.5);opacity:.4}to{transform:scale(1.2);opacity:1}}'
    elif state == 'down':
        eyes = (f'<path d="M20.5 22.5 L26.5 25.5 L20.5 28.5" fill="none" stroke="{line}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
                f'<path d="M43.5 22.5 L37.5 25.5 L43.5 28.5" fill="none" stroke="{line}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>')
        mouth = f'<ellipse cx="32" cy="32.2" rx="2" ry="1.8" fill="#7a1530" stroke="{line}" stroke-width="1.2"/>'
        blush = 1
        css = ''
    else:
        eyes = ('<g class="bl"><ellipse cx="24" cy="25.5" rx="3" ry="3.6" fill="#1c1030"/><ellipse cx="40" cy="25.5" rx="3" ry="3.6" fill="#1c1030"/>'
                '<circle cx="23" cy="24.2" r="1.2" fill="#fff"/><circle cx="39" cy="24.2" r="1.2" fill="#fff"/></g>')
        mouth = (f'<path d="M28.6 30.6 Q30.3 32.8 32 30.6 Q33.7 32.8 35.4 30.6" fill="none" stroke="{line}" stroke-width="1.8" '
                 'stroke-linecap="round" stroke-linejoin="round"/>')
        blush = .7
        css = '.bl{transform-origin:32px 25.5px;animation:bl 4.2s infinite}' \
              '@keyframes bl{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
    head = ('M7 44 C5.5 33 9 25 15 21 L15.5 7 Q16.5 2.5 20.5 5 L27.5 12.5 '
            'C30.5 11.7 33.5 11.7 36.5 12.5 L43.5 5 Q47.5 2.5 48.5 7 L49 21 '
            'C55 25 58.5 33 57 44 Z')
    py = 40.5 if state == 'down' else 39.5
    paw = lambda x: (f'<ellipse cx="{x}" cy="{py}" rx="6.4" ry="4.6" fill="{body}" stroke="{line}" stroke-width="2.2"/>'
                     f'<path d="M{x - 2} {py - 2} v3.2 M{x + 2} {py - 2} v3.2" stroke="{line}" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>')
    tail = (f'<path class="tl" d="M52 40 C60 37 63 30 59 24 C57.5 21.5 60 19 62 21" fill="none" stroke="{line}" stroke-width="6.4" stroke-linecap="round"/>'
            f'<path class="tl" d="M52 40 C60 37 63 30 59 24 C57.5 21.5 60 19 62 21" fill="none" stroke="{body}" stroke-width="3.6" stroke-linecap="round"/>')
    tail_css = ('.tl{transform-origin:52px 40px;animation:tl ' + ('.45s' if state == 'hi' else '1.6s') +
                ' ease-in-out infinite alternate}@keyframes tl{from{transform:rotate(-12deg)}to{transform:rotate(10deg)}}')
    if state == 'down':
        tail_css = ''
    still = '@media (prefers-reduced-motion: reduce){*{animation:none!important}}'
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="54" viewBox="0 -10 64 54">'
        f'<style>{acc_css}{css}{tail_css}{still}</style>'
        f'{tail}'
        f'<path d="{head}" fill="{body}" stroke="{line}" stroke-width="3" stroke-linejoin="round"/>'
        f'<path d="M19 9 L26 15 L19.5 19 Z" fill="{ear}" opacity=".8"/>'
        f'<path d="M45 9 L38 15 L44.5 19 Z" fill="{ear}" opacity=".8"/>'
        '<path d="M17 30 C17 22 24 17 31 17 C25 20 20 25 20 33 Z" fill="#fff" opacity=".35"/>'
        f'<path d="M22 44 C24 37 40 37 42 44 Z" fill="{light}" opacity=".55"/>'
        f'{acc}{eyes}{mouth}'
        f'<ellipse cx="18.5" cy="31" rx="3.6" ry="2.2" fill="{ear}" opacity="{blush}"/>'
        f'<ellipse cx="45.5" cy="31" rx="3.6" ry="2.2" fill="{ear}" opacity="{blush}"/>'
        f'{paw(15)}{paw(49)}'
        '</svg>'
    )


GOLD = ('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/>'
        '<stop offset="0.25" stop-color="#f6d77e"/><stop offset="0.5" stop-color="#c08a2c"/>'
        '<stop offset="0.7" stop-color="#8a5a16"/><stop offset="0.85" stop-color="#f2cf78"/>'
        '<stop offset="1" stop-color="#6e430e"/></linearGradient>')

STUD = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><defs>' + GOLD +
    '<radialGradient id="j" cx="0.38" cy="0.3" r="0.75"><stop offset="0" stop-color="#ffffff"/>'
    '<stop offset="0.3" stop-color="#ffd2f0"/><stop offset="0.7" stop-color="#e0249a"/><stop offset="1" stop-color="#5a0a3e"/></radialGradient>'
    '</defs>'
    '<path d="M12 1 L23 12 L12 23 L1 12 Z" fill="url(#g)" stroke="#1e0f03" stroke-width="1.4" stroke-linejoin="round"/>'
    '<path d="M12 5 L19 12 L12 19 L5 12 Z" fill="url(#j)" stroke="#2a0620" stroke-width=".8"/>'
    '<path d="M12 5 L19 12 L12 12 Z" fill="#fff" opacity=".28"/>'
    '<circle cx="10" cy="9.5" r="1.3" fill="#fff" opacity=".9"/>'
    '</svg>'
)

BACK = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><defs>' + GOLD + '</defs>'
    '<path d="M14.5 3 L4 12 L14.5 21 L14.5 15.5 L21 15.5 L21 8.5 L14.5 8.5 Z" fill="url(#g)" stroke="#1e0f03" '
    'stroke-width="1.6" stroke-linejoin="round"/>'
    '<path d="M13 6.5 L6.6 12 L13 12 Z" fill="#fff" opacity=".35"/>'
    '</svg>'
)


def main():
    for name, (b, l, e, li) in CATS.items():
        for state, suffix in (('idle', ''), ('hi', '_hi'), ('down', '_down')):
            with open(os.path.join(OUT, f'btn_peek_{name}{suffix}.svg'), 'w') as f:
                f.write(peek(name, b, l, e, li, state))
    with open(os.path.join(OUT, 'btn_stud.svg'), 'w') as f:
        f.write(STUD)
    with open(os.path.join(OUT, 'btn_back.svg'), 'w') as f:
        f.write(BACK)


if __name__ == '__main__':
    main()
