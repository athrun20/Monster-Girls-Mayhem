"""Generates the six glossy cut-jewel gems as SVG (assets/ui/gem_*.svg)."""
import math, sys, os

def lerp(a, b, t): return a + (b - a) * t
def hex2rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def rgb2hex(c): return '#%02x%02x%02x' % tuple(max(0, min(255, int(round(v)))) for v in c)
def mix(a, b, t): A, B = hex2rgb(a), hex2rgb(b); return rgb2hex([lerp(A[i], B[i], t) for i in range(3)])

def bez(p0, p1, p2, p3, n):
    out = []
    for i in range(n):
        t = i / n
        u = 1 - t
        out.append((u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0],
                    u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1]))
    return out

def drop(tipy, cy, r, bulge, n_arc=14, n_side=4):
    # tip at (50, tipy), round bottom centred at (50, cy) radius r; sides bulge outward by `bulge`
    d = cy - tipy
    a = math.asin(r / d)
    # tangent point on right side
    phi = -(math.pi / 2 - a)  # angle from +x, y down is positive
    tx, ty = 50 + r * math.cos(phi + 0) , cy + r * math.sin(phi)
    # correct: tangent point direction is perpendicular to the tip->point line
    tx, ty = 50 + r * math.cos(a), cy - r * math.sin(a)
    pts = []
    # right side tip -> tangent point (quadratic-ish bulge via cubic)
    c1 = (50 + (tx - 50) * 0.35 + bulge, tipy + (ty - tipy) * 0.35)
    c2 = (50 + (tx - 50) * 0.75 + bulge, tipy + (ty - tipy) * 0.75)
    pts += bez((50, tipy), c1, c2, (tx, ty), n_side)
    # arc from -a (upper right) clockwise down round to the left tangent point
    a0 = -a
    a1 = math.pi + a
    for i in range(n_arc):
        t = a0 + (a1 - a0) * i / n_arc
        pts.append((50 + r * math.cos(t), cy - r * math.sin(-t) if False else cy + r * math.sin(t)))
    lx, ly = 100 - tx, ty
    c1 = (50 - (tx - 50) * 0.75 - bulge, tipy + (ty - tipy) * 0.75)
    c2 = (50 - (tx - 50) * 0.35 - bulge, tipy + (ty - tipy) * 0.35)
    pts += bez((lx, ly), c1, c2, (50, tipy), n_side)
    return pts

def regular(n, cx, cy, r, sy=1.0, rot=-math.pi / 2):
    return [(cx + r * math.cos(rot + i * 2 * math.pi / n), cy + r * sy * math.sin(rot + i * 2 * math.pi / n)) for i in range(n)]

def heart():
    pts = []
    pts += bez((50, 92), (40, 84), (9, 66), (9, 41), 6)
    pts += bez((9, 41), (9, 18), (40, 12), (50, 30), 7)
    pts += bez((50, 30), (60, 12), (91, 18), (91, 41), 7)
    pts += bez((91, 41), (91, 66), (60, 84), (50, 92), 6)
    return pts

def path_d(pts):
    return 'M' + ' L'.join('%.2f %.2f' % p for p in pts) + ' Z'

def centroid(pts):
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return ((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2)

def scale_pts(pts, c, k, ky=None):
    ky = k if ky is None else ky
    return [(c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * ky) for p in pts]

LIGHT = (-0.55, -0.83)

def facet_shade(p0, p1, c):
    # outward normal of edge p0->p1 relative to centre c
    ex, ey = p1[0] - p0[0], p1[1] - p0[1]
    nx, ny = ey, -ex
    mx, my = (p0[0] + p1[0]) / 2 - c[0], (p0[1] + p1[1]) / 2 - c[1]
    if nx * mx + ny * my < 0: nx, ny = -nx, -ny
    L = math.hypot(nx, ny) or 1
    return (nx / L) * LIGHT[0] + (ny / L) * LIGHT[1]  # -1 .. 1

# ---------- symbols ----------
def sym_flame(cx, cy, s):
    def P(x, y): return '%.2f %.2f' % (cx + x * s, cy + y * s)
    outer = ('M' + P(0, -1.0) + ' C' + P(0.18, -0.62) + ' ' + P(0.34, -0.55) + ' ' + P(0.36, -0.82)
             + ' C' + P(0.62, -0.48) + ' ' + P(0.78, -0.08) + ' ' + P(0.66, 0.36)
             + ' C' + P(0.56, 0.76) + ' ' + P(0.26, 0.92) + ' ' + P(0, 0.92)
             + ' C' + P(-0.26, 0.92) + ' ' + P(-0.56, 0.76) + ' ' + P(-0.66, 0.36)
             + ' C' + P(-0.76, -0.02) + ' ' + P(-0.58, -0.32) + ' ' + P(-0.42, -0.5)
             + ' C' + P(-0.4, -0.28) + ' ' + P(-0.3, -0.2) + ' ' + P(-0.22, -0.26)
             + ' C' + P(-0.22, -0.58) + ' ' + P(-0.1, -0.78) + ' ' + P(0, -1.0) + ' Z')
    mid = ('M' + P(0.04, -0.42) + ' C' + P(0.3, -0.16) + ' ' + P(0.46, 0.1) + ' ' + P(0.4, 0.42)
           + ' C' + P(0.34, 0.72) + ' ' + P(0.14, 0.8) + ' ' + P(0, 0.8)
           + ' C' + P(-0.16, 0.8) + ' ' + P(-0.38, 0.7) + ' ' + P(-0.42, 0.42)
           + ' C' + P(-0.46, 0.14) + ' ' + P(-0.3, -0.02) + ' ' + P(-0.2, -0.1)
           + ' C' + P(-0.16, 0.06) + ' ' + P(-0.06, 0.1) + ' ' + P(0, 0.04)
           + ' C' + P(-0.02, -0.16) + ' ' + P(0.0, -0.3) + ' ' + P(0.04, -0.42) + ' Z')
    core = ('M' + P(0, 0.08) + ' C' + P(0.2, 0.28) + ' ' + P(0.24, 0.48) + ' ' + P(0.18, 0.62)
            + ' C' + P(0.12, 0.74) + ' ' + P(-0.12, 0.74) + ' ' + P(-0.18, 0.62)
            + ' C' + P(-0.24, 0.48) + ' ' + P(-0.16, 0.3) + ' ' + P(0, 0.08) + ' Z')
    return [
        ('glow', outer),
        ('<path d="%s" fill="url(#symA)" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (outer, s * 0.07)),
        ('<path d="%s" fill="url(#symB)"/>' % mid),
        ('<path d="%s" fill="#fffbe6" opacity=".95"/>' % core),
    ]

def sym_drop(cx, cy, s):
    pts = drop(cy - s * 0.95, cy + s * 0.32, s * 0.6, s * 0.04, 16, 5)
    d = path_d([(cx + (x - 50), y) for x, y in pts])
    hl = ('<ellipse cx="%.2f" cy="%.2f" rx="%.2f" ry="%.2f" transform="rotate(-24 %.2f %.2f)" fill="#ffffff" opacity=".95"/>'
          % (cx - s * 0.26, cy + s * 0.22, s * 0.11, s * 0.24, cx - s * 0.26, cy + s * 0.22))
    hl2 = '<circle cx="%.2f" cy="%.2f" r="%.2f" fill="#ffffff" opacity=".8"/>' % (cx - s * 0.12, cy - s * 0.1, s * 0.06)
    return [('glow', d),
            '<path d="%s" fill="url(#symA)" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (d, s * 0.07),
            hl, hl2]

def sym_sprout(cx, cy, s):
    def P(x, y): return '%.2f %.2f' % (cx + x * s, cy + y * s)
    centre = ('M' + P(0, -0.96) + ' C' + P(0.36, -0.66) + ' ' + P(0.36, -0.12) + ' ' + P(0, 0.2)
              + ' C' + P(-0.36, -0.12) + ' ' + P(-0.36, -0.66) + ' ' + P(0, -0.96) + ' Z')
    right = ('M' + P(0.06, 0.5) + ' C' + P(0.12, 0.02) + ' ' + P(0.46, -0.3) + ' ' + P(0.9, -0.28)
             + ' C' + P(0.84, 0.16) + ' ' + P(0.5, 0.5) + ' ' + P(0.06, 0.5) + ' Z')
    left = ('M' + P(-0.06, 0.5) + ' C' + P(-0.12, 0.02) + ' ' + P(-0.46, -0.3) + ' ' + P(-0.9, -0.28)
            + ' C' + P(-0.84, 0.16) + ' ' + P(-0.5, 0.5) + ' ' + P(-0.06, 0.5) + ' Z')
    stem = 'M' + P(0, -0.6) + ' L' + P(0, 0.92)
    veins = ('M' + P(0.08, 0.44) + ' Q' + P(0.4, 0.04) + ' ' + P(0.78, -0.2)
             + ' M' + P(-0.08, 0.44) + ' Q' + P(-0.4, 0.04) + ' ' + P(-0.78, -0.2))
    union = centre + ' ' + right + ' ' + left
    out = [('glow', union)]
    for d, g in ((left, 'symB'), (right, 'symB'), (centre, 'symA')):
        out.append('<path d="%s" fill="url(#%s)" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (d, g, s * 0.07))
    out.append('<path d="%s" fill="none" stroke="{edge}" stroke-width="%.2f" stroke-linecap="round" opacity=".85"/>' % (stem, s * 0.08))
    out.append('<path d="%s" fill="none" stroke="{edge}" stroke-width="%.2f" stroke-linecap="round" opacity=".55"/>' % (veins, s * 0.05))
    out.append('<path d="M%s Q%s %s" fill="none" stroke="#ffffff" stroke-width="%.2f" stroke-linecap="round" opacity=".7"/>'
               % (P(-0.1, -0.7), P(-0.2, -0.45), P(-0.1, -0.2), s * 0.06))
    return out

def sym_star(cx, cy, s):
    ro, ri = s * 0.98, s * 0.42
    pts = []
    for i in range(10):
        r = ro if i % 2 == 0 else ri
        a = -math.pi / 2 + i * math.pi / 5
        pts.append((cx + r * math.cos(a), cy + s * 0.06 + r * math.sin(a)))
    d = path_d(pts)
    c = (cx, cy + s * 0.06)
    out = [('glow', d), '<path d="%s" fill="url(#symA)"/>' % d]
    # bevel: each arm split into a lit half and a shaded half
    for i in range(10):
        p0, p1 = pts[i], pts[(i + 1) % 10]
        sh = facet_shade(p0, p1, c)
        if sh > 0:
            col, op = '#ffffff', 0.18 + 0.4 * sh
        else:
            col, op = '{deep}', 0.12 - 0.35 * sh
        out.append('<path d="%s" fill="%s" opacity="%.2f"/>' % (path_d([c, p0, p1]), col, op))
    out.append('<path d="%s" fill="none" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (d, s * 0.07))
    return out

def sym_moon(cx, cy, s):
    # crescent: outer circle minus offset circle, built as a single path with two arcs
    R, r2, off = s * 0.9, s * 0.74, (s * 0.42, -s * 0.3)
    # intersection points of the two circles
    dx, dy = off
    d = math.hypot(dx, dy)
    a = (R * R - r2 * r2 + d * d) / (2 * d)
    h = math.sqrt(max(0, R * R - a * a))
    mx, my = cx + a * dx / d, cy + a * dy / d
    p1 = (mx + h * dy / d, my - h * dx / d)
    p2 = (mx - h * dy / d, my + h * dx / d)
    path = ('M%.2f %.2f A%.2f %.2f 0 1 0 %.2f %.2f A%.2f %.2f 0 0 1 %.2f %.2f Z'
            % (p1[0], p1[1], R, R, p2[0], p2[1], r2, r2, p1[0], p1[1]))
    # make sure the large arc is the outer one going the long way round the left
    return [('glow', path),
            '<path d="%s" fill="url(#symA)" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (path, s * 0.07),
            '<circle cx="%.2f" cy="%.2f" r="%.2f" fill="#ffffff" opacity=".9"/>' % (cx - s * 0.52, cy + s * 0.02, s * 0.07),
            '<circle cx="%.2f" cy="%.2f" r="%.2f" fill="#ffffff" opacity=".6"/>' % (cx - s * 0.3, cy + s * 0.5, s * 0.05)]

def sym_heart(cx, cy, s):
    pts = heart()
    pts = [(cx + (x - 50) / 42 * s * 0.92, cy + (y - 52) / 42 * s * 0.92) for x, y in pts]
    d = path_d(pts)
    return [('glow', d),
            '<path d="%s" fill="url(#symA)" stroke="{edge}" stroke-width="%.2f" stroke-linejoin="round"/>' % (d, s * 0.07),
            '<ellipse cx="%.2f" cy="%.2f" rx="%.2f" ry="%.2f" transform="rotate(-35 %.2f %.2f)" fill="#ffffff" opacity=".85"/>'
            % (cx - s * 0.4, cy - s * 0.28, s * 0.2, s * 0.1, cx - s * 0.4, cy - s * 0.28)]

GEMS = {
    # name: outline points, colours, symbol, symbol centre offset/scale
    'flame': dict(pts=drop(7, 60, 34, 5, 16, 5), base='#e5221a', light='#ff9a6a', dark='#6e0805', edge='#2c0201',
                  table_hi='#ffcf9a', table_lo='#c41608', glow='#ff3a1a',
                  symA=('#fff3b0', '#ffb020', '#ff4a00'), symB=('#fff8d0', '#ffd860'), sym=sym_flame, sdy=4, ss=21,
                  symedge='#8a1800', deep='#7a1500'),
    'water': dict(pts=drop(6, 63, 30, 0, 16, 5), base='#1a78e6', light='#8fdcff', dark='#06235c', edge='#020b26',
                  table_hi='#bff0ff', table_lo='#0f5cc4', glow='#25a8ff',
                  symA=('#ffffff', '#9fe6ff', '#2a9cff'), symB=('#ffffff', '#bdf0ff'), sym=sym_drop, sdy=6, ss=21,
                  symedge='#063a8a', deep='#063a8a'),
    'leaf': dict(pts=[(50, 6), (87, 27), (87, 69), (50, 94), (13, 69), (13, 27)], base='#26a23a', light='#a6f27c', dark='#083814', edge='#021507',
                 table_hi='#c8ff9e', table_lo='#16801e', glow='#4be06a',
                 symA=('#f2ffd8', '#a6ec5a', '#3fae22'), symB=('#e0ffb8', '#7ad13a'), sym=sym_sprout, sdy=2, ss=24,
                 symedge='#0f4a0c', deep='#0f4a0c'),
    'star': dict(pts=regular(5, 50, 54, 46, 0.97), base='#f2a900', light='#fff09a', dark='#6e3a00', edge='#2a1400',
                 table_hi='#fff6c4', table_lo='#d98a00', glow='#ffc81e',
                 symA=('#fffbe0', '#ffe066', '#f59e0b'), symB=('#ffffff', '#ffe98a'), sym=sym_star, sdy=1, ss=22,
                 symedge='#8a4a00', deep='#8a4a00'),
    'moon': dict(pts=regular(20, 50, 51, 43), base='#8434ea', light='#d9b8ff', dark='#2a0866', edge='#0e0228',
                 table_hi='#e4ccff', table_lo='#6a1fd0', glow='#b06bff',
                 symA=('#ffffff', '#efe2ff', '#b98cff'), symB=('#ffffff', '#efe2ff'), sym=sym_moon, sdy=0, ss=24,
                 symedge='#3d0f8a', deep='#3d0f8a'),
    'heart': dict(pts=heart(), base='#e8389a', light='#ffb8de', dark='#5e0838', edge='#260212',
                  table_hi='#ffd2ea', table_lo='#c41c78', glow='#ff5fb8',
                  symA=('#ffe8f4', '#ff9fd0', '#ef4ea2'), symB=('#ffffff', '#ffc8e4'), sym=sym_heart, sdy=0, ss=19,
                  symedge='#8a1050', deep='#8a1050'),
}

def make(name, G):
    pts = G['pts']
    c = centroid(pts)
    if name == 'heart': c = (50, 52)
    if name in ('flame', 'water'): c = (50, c[1] + 6)
    k = 0.72
    inner = scale_pts(pts, c, k)
    n = len(pts)
    out = ['<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">', '<defs>']
    out.append('<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="%s" stop-opacity="0.6"/>'
               '<stop offset="0.6" stop-color="%s" stop-opacity="0.22"/><stop offset="1" stop-color="%s" stop-opacity="0"/></radialGradient>'
               % (G['glow'], G['glow'], G['glow']))
    out.append('<radialGradient id="body" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="%s"/><stop offset="0.5" stop-color="%s"/>'
               '<stop offset="1" stop-color="%s"/></radialGradient>' % (G['light'], G['base'], G['dark']))
    out.append('<radialGradient id="table" cx="0.5" cy="0.55" r="0.62"><stop offset="0" stop-color="%s"/><stop offset="0.55" stop-color="%s"/>'
               '<stop offset="1" stop-color="%s"/></radialGradient>' % (mix(G['base'], G['table_hi'], 0.55), mix(G['base'], G['table_lo'], 0.35), mix(G['table_lo'], G['dark'], 0.45)))
    a = G['symA']
    out.append('<linearGradient id="symA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%s"/><stop offset="0.5" stop-color="%s"/>'
               '<stop offset="1" stop-color="%s"/></linearGradient>' % a)
    b = G['symB']
    out.append('<linearGradient id="symB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>' % b)
    out.append('<radialGradient id="sglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>'
               '<stop offset="0.45" stop-color="%s" stop-opacity="0.45"/><stop offset="1" stop-color="%s" stop-opacity="0"/></radialGradient>'
               % (G['table_hi'], G['table_hi']))
    out.append('<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.75"/>'
               '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>')
    out.append('<clipPath id="clipT"><path d="%s"/></clipPath>' % path_d(inner))
    out.append('<clipPath id="clipO"><path d="%s"/></clipPath>' % path_d(pts))
    out.append('</defs>')
    # halo and drop shadow
    out.append('<ellipse cx="50" cy="52" rx="50" ry="50" fill="url(#halo)"/>')
    out.append('<path d="%s" fill="#000" opacity=".5" transform="translate(0 2.6)"/>' % path_d(pts))
    # body
    out.append('<path d="%s" fill="url(#body)"/>' % path_d(pts))
    # rim facets
    for i in range(n):
        o0, o1 = pts[i], pts[(i + 1) % n]
        i0, i1 = inner[i], inner[(i + 1) % n]
        sh = facet_shade(o0, o1, c)
        if sh >= 0:
            col = mix(G['base'], G['light'], min(1, sh * 1.05))
            col = mix(col, '#ffffff', max(0, sh - 0.7) * 1.2)
        else:
            col = mix(G['base'], G['dark'], min(1, -sh * 0.95))
        out.append('<path d="%s" fill="%s" stroke="%s" stroke-width="0.5" stroke-opacity=".35"/>'
                   % (path_d([o0, o1, i1, i0]), col, G['dark']))
    # thin bright line along the lit side of the rim
    lit = []
    for i in range(n):
        o0, o1 = pts[i], pts[(i + 1) % n]
        if facet_shade(o0, o1, c) > 0.35:
            lit.append('M%.2f %.2f L%.2f %.2f' % (o0[0], o0[1], o1[0], o1[1]))
    if lit:
        out.append('<g clip-path="url(#clipO)"><path d="%s" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></g>' % ' '.join(lit))
    # table
    out.append('<path d="%s" fill="url(#table)"/>' % path_d(inner))
    # table pavilion facets (subtle star cut)
    tc = (c[0], c[1] + 1)
    for i in range(n):
        i0, i1 = inner[i], inner[(i + 1) % n]
        sh = facet_shade(i0, i1, tc)
        # inside facing: lit from the opposite side
        op = 0.10 + 0.08 * abs(sh)
        col = '#ffffff' if sh < 0 else G['deep']
        out.append('<path d="%s" fill="%s" opacity="%.2f"/>' % (path_d([tc, i0, i1]), col, op))
    # inner edge: dark groove on the top, light on the bottom (recessed table)
    out.append('<path d="%s" fill="none" stroke="%s" stroke-width="1.6" stroke-linejoin="round" opacity=".7"/>' % (path_d(inner), G['dark']))
    out.append('<path d="%s" fill="none" stroke="#ffffff" stroke-width="0.8" stroke-linejoin="round" opacity=".35" transform="translate(0 0.9)"/>' % path_d(inner))
    # symbol with glow
    scx, scy = c[0], c[1] + G['sdy'] - (6 if name in ('flame', 'water') else 0)
    ss = G['ss'] * 1.14
    parts = G['sym'](scx, scy, ss)
    out.append('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="url(#sglow)"/>' % (scx, scy, ss * 1.25))
    for p in parts:
        if isinstance(p, tuple):
            out.append('<path d="%s" fill="none" stroke="#ffffff" stroke-width="%.2f" stroke-linejoin="round" opacity=".35"/>' % (p[1], ss * 0.28))
            continue
        out.append(p.replace('{edge}', G['symedge']).replace('{deep}', G['deep']))
    # gloss on the upper-left of the stone
    gx, gy = c[0] - 13, c[1] - 26 if name not in ('flame', 'water') else c[1] - 30
    out.append('<g clip-path="url(#clipO)"><ellipse cx="%.2f" cy="%.2f" rx="24" ry="11" transform="rotate(-28 %.2f %.2f)" fill="url(#gloss)" opacity=".55"/></g>' % (gx, gy, gx, gy))
    # crisp outline: dark outer + light inner hairline
    out.append('<path d="%s" fill="none" stroke="%s" stroke-width="3.2" stroke-linejoin="round"/>' % (path_d(pts), G['edge']))
    inset = scale_pts(pts, c, 0.955)
    out.append('<path d="%s" fill="none" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round" opacity=".45"/>' % path_d(inset))
    # sparkle
    sx, sy = pts[0][0] - 0, pts[0][1]
    lx = min(p[0] for p in pts) + 12; ly = min(p[1] for p in pts) + 12
    if name in ('flame', 'water'): lx, ly = 31, 33
    if name == 'heart': lx, ly = 24, 26
    def sparkle(x, y, r, op):
        return ('<path d="M%.2f %.2f Q%.2f %.2f %.2f %.2f Q%.2f %.2f %.2f %.2f Q%.2f %.2f %.2f %.2f Q%.2f %.2f %.2f %.2f Z" fill="#ffffff" opacity="%.2f"/>'
                % (x, y - r, x + r * .14, y - r * .14, x + r, y, x + r * .14, y + r * .14, x, y + r,
                   x - r * .14, y + r * .14, x - r, y, x - r * .14, y - r * .14, x, y - r, op))
    out.append('<circle cx="%.2f" cy="%.2f" r="3.2" fill="#ffffff" opacity=".55"/>' % (lx, ly))
    out.append(sparkle(lx, ly, 7.5, 0.95))
    out.append('</svg>')
    return ''.join(out)

if __name__ == '__main__':
    dest = sys.argv[1]
    for name, G in GEMS.items():
        with open(os.path.join(dest, 'gem_%s.svg' % name), 'w') as f:
            f.write(make(name, G))
    print('ok')
