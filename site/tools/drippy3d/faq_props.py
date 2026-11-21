"""Glossy 3D props for the FAQ cards, lit like Drippy (same key, fill, rim and bounce lights, same vinyl finish).
Run: bvenv/bin/python objs.py -- '{"which":"toggle","out":"/home/claude/obj3d/toggle.png"}'"""
import bpy, bmesh, math, sys, json
from mathutils import Vector, Matrix
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
cfg = json.loads(argv[0]) if argv else {}
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
FONT = '/tmp/fnt/TitanOne.ttf'

def srgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [((x + .055) / 1.055) ** 2.4 if x > .04045 else x / 12.92 for x in c]

def mat(name, hexc, rough=.36, coat=.25, metal=0.0, sss=.03):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*srgb(hexc), 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12
    b.inputs['Metallic'].default_value = metal; b.inputs['Subsurface Weight'].default_value = sss
    return m

def link(o, m=None):
    if o.name not in sc.collection.objects: sc.collection.objects.link(o)
    if m is not None: o.data.materials.append(m)
    return o

def rrect(w, h, r, n=10):
    """points of a rounded rectangle centred on 0, counter-clockwise"""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for k in range(n + 1):
            a = math.radians(a0 + 90 * k / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts

def slab(name, pts, depth, bevel, m, holes=()):
    """a flat shape from a 2D outline (x, z plane, facing -Y), extruded to depth with soft edges"""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = depth / 2; cu.bevel_depth = bevel; cu.bevel_resolution = 6; cu.resolution_u = 12
    for poly in (pts, *holes):
        sp = cu.splines.new('POLY'); sp.points.add(len(poly) - 1)
        for p, (x, y) in zip(sp.points, poly): p.co = (x, y, 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new(name, cu); link(o, m); o.rotation_euler = (math.radians(90), 0, 0)
    return o

def text(s, size, m, depth=.012, align='LEFT'):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.font = bpy.data.fonts.load(FONT); cu.size = size; cu.extrude = depth
    cu.bevel_depth = depth * .4; cu.align_x = align; cu.align_y = 'CENTER'
    o = bpy.data.objects.new('t', cu); link(o, m); o.rotation_euler = (math.radians(90), 0, 0)
    return o

def drop_mesh(name, m, H=1.55, seg=48, rings=40):
    """a teardrop: a sphere at the bottom that narrows smoothly to a point at the top"""
    me = bpy.data.meshes.new(name); bm = bmesh.new(); prof = []
    for i in range(rings + 1):
        t = i / rings; z = -1 + t * (1 + H)
        r = math.sqrt(max(0, 1 - z * z)) if z <= 0 else math.cos(math.pi / 2 * z / H) ** 1.7
        prof.append((r, z))
    verts = []
    for r, z in prof:
        ring = [bm.verts.new((r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z)) for k in range(seg)]
        verts.append(ring)
    for a, b in zip(verts, verts[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); link(o, m)
    return o

def group(objs, rot, loc=(0, 0, 0)):
    e = bpy.data.objects.new('g', None); link(e)
    for o in objs: o.parent = e
    e.rotation_euler = tuple(math.radians(a) for a in rot); e.location = loc
    return e

W = cfg.get('which', 'toggle'); objs = []
if W == 'toggle':
    tr = slab('track', rrect(2.7, 1.2, .6, 14), .55, .14, mat('lime', 'BDF23C', .34, .3)); objs.append(tr)
    knob = bpy.data.objects.new('knob', bpy.data.meshes.new('k')); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=32, radius=.5); bm.to_mesh(knob.data); bm.free()
    for p in knob.data.polygons: p.use_smooth = True
    link(knob, mat('white', 'F6F8FF', .3, .3)); knob.location = (.72, -.32, 0); knob.scale = (1, .82, 1); objs.append(knob)
    g = group(objs, cfg.get('rot', (14, 0, -24)))
elif W == 'lock':
    body = slab('body', rrect(2.0, 1.6, .38, 10), .9, .14, mat('lime', 'BDF23C', .34, .3)); objs.append(body)
    sh = mat('white', 'F6F8FF', .3, .3)
    tor = bpy.data.objects.new('sh', bpy.data.meshes.new('sh')); bm = bmesh.new()
    bmesh.ops.create_circle(bm, cap_ends=False, radius=.62, segments=64)
    bm.to_mesh(tor.data); bm.free()
    # shackle: a tube swept along an upside-down U
    cu = bpy.data.curves.new('u', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .15; cu.bevel_resolution = 8; cu.resolution_u = 24
    sp = cu.splines.new('POLY'); P = [(-.62, 0, .3)] + [(-.62 * math.cos(math.pi * k / 24), 0, .95 + .62 * math.sin(math.pi * k / 24)) for k in range(25)] + [(.62, 0, .3)]
    sp.points.add(len(P) - 1)
    for p, c in zip(sp.points, P): p.co = (*c, 1)
    so = bpy.data.objects.new('shackle', cu); link(so, sh); objs.append(so)
    ink = mat('ink', '172B47', .5, .1)
    kh = bpy.data.objects.new('kh', bpy.data.meshes.new('kh')); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=.17, radius2=.17, depth=.06)
    bm.to_mesh(kh.data); bm.free(); link(kh, ink); kh.rotation_euler = (math.radians(90), 0, 0); kh.location = (0, -.6, .1); objs.append(kh)
    ks = slab('ks', [(-.07, .05), (.07, .05), (.11, -.38), (-.11, -.38)], .06, .01, ink); ks.location = (0, -.6, -.04); objs.append(ks)
    g = group(objs, cfg.get('rot', (10, 0, -22)))
elif W == 'drops':
    blue = mat('blue', cfg.get('col', '2F9FEA'), .22, .55, sss=.08)
    for s, loc, rz in ((1, (0, 0, 0), 0), (.55, (-1.35, .6, .9), 14), (.38, (1.15, -.4, -.65), -12)):
        d = drop_mesh('d', blue); d.scale = (s, s, s); d.location = loc; d.rotation_euler = (0, math.radians(rz), 0)
        sub = d.modifiers.new('s', 'SUBSURF'); sub.levels = sub.render_levels = 1; objs.append(d)
    g = group(objs, cfg.get('rot', (0, 0, 0)))
elif W == 'card':
    red = mat('red', cfg.get('cardcol', '22325C'), .26, .6)
    c = slab('card', rrect(3.37, 2.125, .2, 10), .05, .018, red); objs.append(c)
    gold = mat('gold', 'E6C15A', .3, .3, metal=.75)
    chip = slab('chip', rrect(.5, .38, .07, 6), .03, .008, gold); chip.location = (-1.15, -.035, -.05); objs.append(chip)
    white = mat('w', 'FFFFFF', .35, .2)
    t = text('Pool', .42, white); t.location = (-1.4, -.055, .62); objs.append(t)
    d = text('•• 4821', .2, white, depth=.008); d.location = (-1.4, -.05, -.72); objs.append(d)
    g = group(objs, cfg.get('rot', (-12, 18, -22)))
elif W == 'ticket':
    yel = mat('yel', 'FFD83A', .32, .35)
    w, h, r, nr = 3.1, 1.5, .16, .26
    pts = []
    def arc(cx, cy, rad, a0, a1, n=10):
        return [(cx + rad * math.cos(math.radians(a0 + (a1 - a0) * k / n)), cy + rad * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + 1)]
    pts += arc(w / 2 - r, h / 2 - r, r, 0, 90)[1:]             # top right corner
    pts += arc(-w / 2 + r, h / 2 - r, r, 90, 180)               # top left corner
    pts += arc(-w / 2, 0, nr, 90, -90, 14)                      # left notch, cut inward
    pts += arc(-w / 2 + r, -h / 2 + r, r, 180, 270)             # bottom left corner
    pts += arc(w / 2 - r, -h / 2 + r, r, 270, 360)              # bottom right corner
    pts += arc(w / 2, 0, nr, 270, 90, 14)                       # right notch, cut inward
    tk = slab('ticket', pts, .1, .022, yel); objs.append(tk)
    dark = mat('perf', 'D9A714', .45, .1)
    for k in range(8):
        z = -h / 2 + .24 + k * (h - .48) / 7
        dot = bpy.data.objects.new('p', bpy.data.meshes.new('p')); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=.045, radius2=.045, depth=.02)
        bm.to_mesh(dot.data); bm.free(); link(dot, dark); dot.rotation_euler = (math.radians(90), 0, 0); dot.location = (.72, -.075, z); objs.append(dot)
    ink = mat('ink', '172B47', .45, .15)
    t = text('Pool', .62, ink, depth=.02, align='CENTER'); t.location = (-.42, -.08, .02); objs.append(t)
    pink = mat('pink', 'E8318F', .3, .45)
    dr = drop_mesh('dr', pink); dr.scale = (.2, .06, .2); dr.location = (1.15, -.09, -.03); objs.append(dr)
    g = group(objs, cfg.get('rot', (-8, 14, 18)))

# frame the camera on the props
bpy.context.view_layer.update()
pts = []
for o in sc.objects:
    if o.type in ('MESH', 'CURVE', 'FONT') and not o.hide_render:
        pts += [o.matrix_world @ Vector(c) for c in o.bound_box]
ctr = sum(pts, Vector()) / len(pts); R = max((p - ctr).length for p in pts)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); link(cam); sc.camera = cam
cam.data.lens = 85; d = R / math.tan(math.atan(18 / 85)) * 1.08
cam.location = ctr + Vector((0, -d, d * .08)); cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z', 'Y').to_euler()

def area(loc, e, size, color=(1, 1, 1)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; l.color = color; o = bpy.data.objects.new('a', l); link(o)
    o.location = Vector(loc) + ctr; dd = ctr - o.location; o.rotation_euler = dd.to_track_quat('-Z', 'Y').to_euler()
k = cfg.get('k', 1.0)
area((4, -5, 5), 900 * k, 8); area((-6, -4, 1), 160 * k, 6, (.85, .9, 1)); area((0, 6, 4), 500 * k, 4, (1, .85, .95)); area((0, -3, -6), 60 * k, 6)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (.85, .9, 1, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = cfg.get('world', .3)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = cfg.get('samples', 48); sc.cycles.use_denoising = True
sc.render.resolution_x = sc.render.resolution_y = cfg.get('res', 700); sc.render.film_transparent = True
sc.view_settings.view_transform = 'Standard'
sc.render.filepath = cfg.get('out', '/home/claude/obj3d/out.png'); bpy.ops.render.render(write_still=True); print('ok', W)
