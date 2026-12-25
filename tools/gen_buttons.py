#!/usr/bin/env python3
"""Writes the menu button art in assets/ui:
  btn_peek_<girl>.svg     a cat-blob peeking over a button's top edge (happy, eyes closed)
  btn_peek_<girl>_hi.svg  the same cat-blob, eyes open and sparkly (hover / focus)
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


def peek(body, line, ear, light, hi):
    # viewBox 64 x 44: the head pokes up, the two paws grip the edge at y ~ 38
    eyes = (
        # open, sparkly
        '<ellipse cx="24" cy="25" rx="3.6" ry="4.4" fill="#1c1030"/>'
        '<ellipse cx="40" cy="25" rx="3.6" ry="4.4" fill="#1c1030"/>'
        '<circle cx="22.8" cy="23.4" r="1.5" fill="#fff"/><circle cx="38.8" cy="23.4" r="1.5" fill="#fff"/>'
        '<circle cx="25.2" cy="27" r=".7" fill="#fff"/><circle cx="41.2" cy="27" r=".7" fill="#fff"/>'
        '<path d="M53 8 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" fill="#fff6cf"/>'
        '<path d="M8 12 l.8 2 2 .8 -2 .8 -.8 2 -.8 -2 -2 -.8 2 -.8 Z" fill="#fff6cf"/>'
        if hi else
        # closed, happy  ^ ^
        f'<path d="M20.5 26 Q24 21.5 27.5 26" fill="none" stroke="{line}" stroke-width="2.6" stroke-linecap="round"/>'
        f'<path d="M36.5 26 Q40 21.5 43.5 26" fill="none" stroke="{line}" stroke-width="2.6" stroke-linecap="round"/>'
    )
    mouth = (f'<path d="M29 30.5 Q32 35.5 35 30.5 Z" fill="#7a1530" stroke="{line}" stroke-width="1.4" stroke-linejoin="round"/>'
             if hi else
             f'<path d="M28.6 30.6 Q30.3 32.8 32 30.6 Q33.7 32.8 35.4 30.6" fill="none" stroke="{line}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
    head = ('M7 44 C5.5 33 9 25 15 21 L15.5 7 Q16.5 2.5 20.5 5 L27.5 12.5 '
            'C30.5 11.7 33.5 11.7 36.5 12.5 L43.5 5 Q47.5 2.5 48.5 7 L49 21 '
            'C55 25 58.5 33 57 44 Z')
    paw = lambda x: (f'<ellipse cx="{x}" cy="39.5" rx="6.4" ry="4.6" fill="{body}" stroke="{line}" stroke-width="2.2"/>'
                     f'<path d="M{x - 2} 37.5 v3.2 M{x + 2} 37.5 v3.2" stroke="{line}" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>')
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="44" viewBox="0 0 64 44">'
        f'<path d="{head}" fill="{body}" stroke="{line}" stroke-width="3" stroke-linejoin="round"/>'
        f'<path d="M19 9 L26 15 L19.5 19 Z" fill="{ear}" opacity=".8"/>'
        f'<path d="M45 9 L38 15 L44.5 19 Z" fill="{ear}" opacity=".8"/>'
        '<path d="M17 30 C17 22 24 17 31 17 C25 20 20 25 20 33 Z" fill="#fff" opacity=".35"/>'
        f'<path d="M22 44 C24 37 40 37 42 44 Z" fill="{light}" opacity=".55"/>'
        f'{eyes}{mouth}'
        f'<ellipse cx="18.5" cy="31" rx="3.6" ry="2.2" fill="{ear}" opacity=".7"/>'
        f'<ellipse cx="45.5" cy="31" rx="3.6" ry="2.2" fill="{ear}" opacity=".7"/>'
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
        for hi in (False, True):
            fn = f'btn_peek_{name}{"_hi" if hi else ""}.svg'
            with open(os.path.join(OUT, fn), 'w') as f:
                f.write(peek(b, l, e, li, hi))
    with open(os.path.join(OUT, 'btn_stud.svg'), 'w') as f:
        f.write(STUD)
    with open(os.path.join(OUT, 'btn_back.svg'), 'w') as f:
        f.write(BACK)


if __name__ == '__main__':
    main()
