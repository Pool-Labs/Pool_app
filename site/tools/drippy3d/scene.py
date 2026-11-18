import bpy, math, sys, json
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
cfg = json.loads(argv[0]) if argv else {}
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
def srgb(h): c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]; return [((x + .055) / 1.055) ** 2.4 if x > .04045 else x / 12.92 for x in c]
bpy.ops.wm.obj_import(filepath='/home/claude/drippy/body.obj', forward_axis='Y', up_axis='Z')
body = bpy.context.selected_objects[0]; body.name = 'body'
for p in body.data.polygons: p.use_smooth = True
dc = body.modifiers.new('dc', 'DECIMATE'); dc.ratio = cfg.get('dec', .4)
cs = body.modifiers.new('cs', 'CORRECTIVE_SMOOTH'); cs.iterations = 6; cs.smooth_type = 'LENGTH_WEIGHTED'; cs.use_only_smooth = True
if cfg.get('lap', 0):
    lp = body.modifiers.new('lp', 'LAPLACIANSMOOTH'); lp.iterations = cfg['lap']; lp.lambda_factor = 1.0; lp.use_volume_preserve = True; lp.use_normalized = True
m = bpy.data.materials.new('vinyl'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links
bsdf = N['Principled BSDF']
bsdf.inputs['Roughness'].default_value = cfg.get('rough', .42); bsdf.inputs['Coat Weight'].default_value = cfg.get('coat', .15); bsdf.inputs['Coat Roughness'].default_value = .18
bsdf.inputs['Subsurface Weight'].default_value = .04
geo = N.new('ShaderNodeNewGeometry'); dot = N.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'
dvec = cfg.get('dir', [0, .5, .866]); dot.inputs[1].default_value = Vector(dvec).normalized()
L.new(geo.outputs['Normal'], dot.inputs[0])
ca = N.new('ShaderNodeVertexColor'); sep = N.new('ShaderNodeSeparateColor'); L.new(ca.outputs['Color'], sep.inputs['Color'])
mr = N.new('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'; t = cfg.get('t', .62)
mr.inputs['From Min'].default_value = t; mr.inputs['From Max'].default_value = t + .04
st = N.new('ShaderNodeTexImage'); st.image = bpy.data.images.load('/home/claude/drippy/stripe.png'); st.image.colorspace_settings.name = 'Non-Color'; st.extension = 'CLIP'
tcoord = N.new('ShaderNodeTexCoord'); oxyz = N.new('ShaderNodeSeparateXYZ'); L.new(tcoord.outputs['Object'], oxyz.inputs[0])
K = 340 / 1254
pu = N.new('ShaderNodeMath'); pu.operation = 'MULTIPLY_ADD'; pu.inputs[1].default_value = K; pu.inputs[2].default_value = .5; L.new(oxyz.outputs['X'], pu.inputs[0])
pv = N.new('ShaderNodeMath'); pv.operation = 'MULTIPLY_ADD'; pv.inputs[1].default_value = K; pv.inputs[2].default_value = .5; L.new(oxyz.outputs['Z'], pv.inputs[0])
proj = N.new('ShaderNodeCombineXYZ'); L.new(pu.outputs[0], proj.inputs['X']); L.new(pv.outputs[0], proj.inputs['Y'])
L.new(proj.outputs[0], st.inputs['Vector']); L.new(st.outputs['Color'], mr.inputs['Value'])
mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
mix.inputs[6].default_value = (*srgb(cfg.get('body', '1F2E77')), 1); mix.inputs[7].default_value = (*srgb(cfg.get('stripe', 'FB4BBB')), 1)
L.new(mr.outputs['Result'], mix.inputs[0]); L.new(mix.outputs[2], bsdf.inputs['Base Color'])
face = cfg.get('face')
if face:
    tc = N.new('ShaderNodeTexImage'); tc.image = bpy.data.images.load(f'/home/claude/drippy/face_{face}.png'); tc.extension = 'CLIP'
    th = N.new('ShaderNodeTexImage'); th.image = bpy.data.images.load(f'/home/claude/drippy/face_{face}_h.png'); th.image.colorspace_settings.name = 'Non-Color'; th.extension = 'CLIP'
    L.new(proj.outputs[0], tc.inputs['Vector']); L.new(proj.outputs[0], th.inputs['Vector'])
    fm = N.new('ShaderNodeMapRange'); fm.inputs['From Min'].default_value = -.15; fm.inputs['From Max'].default_value = -.35; L.new(oxyz.outputs['Y'], fm.inputs['Value'])
    fa = N.new('ShaderNodeMath'); fa.operation = 'MULTIPLY'; L.new(tc.outputs['Alpha'], fa.inputs[0]); L.new(fm.outputs['Result'], fa.inputs[1])
    mx2 = N.new('ShaderNodeMix'); mx2.data_type = 'RGBA'
    L.new(mix.outputs[2], mx2.inputs[6]); L.new(tc.outputs['Color'], mx2.inputs[7]); L.new(fa.outputs[0], mx2.inputs[0])
    L.new(mx2.outputs[2], bsdf.inputs['Base Color'])
    inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1; L.new(fa.outputs[0], inv.inputs[1])
    cw = N.new('ShaderNodeMath'); cw.operation = 'MULTIPLY'; cw.inputs[1].default_value = cfg.get('coat', .15); L.new(inv.outputs[0], cw.inputs[0]); L.new(cw.outputs[0], bsdf.inputs['Coat Weight'])
    rg = N.new('ShaderNodeMath'); rg.operation = 'MULTIPLY_ADD'; rg.inputs[1].default_value = .25; rg.inputs[2].default_value = cfg.get('rough', .42); L.new(fa.outputs[0], rg.inputs[0]); L.new(rg.outputs[0], bsdf.inputs['Roughness'])
    bump = N.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = cfg.get('bump', .9); bump.inputs['Distance'].default_value = cfg.get('bdist', .035)
    sub = N.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = .502
    L.new(th.outputs['Color'], sub.inputs[0]); L.new(sub.outputs[0], bump.inputs['Height']); L.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
body.data.materials.append(m)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
view = cfg.get('view', 'front')
if view == 'front':
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = 3.75; cam.location = (-.08, -12, .02); cam.rotation_euler = (math.radians(90), 0, 0)
else:
    ang = math.radians(cfg.get('yaw', 30)); r = 13
    cam.data.lens = 105; cam.location = (math.sin(ang) * r - .08, -math.cos(ang) * r, .9); cam.rotation_euler = (math.radians(86), 0, ang)
def area(loc, e, size, color=(1, 1, 1)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; l.color = color; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc
    d = Vector((0, 0, 0)) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
area(tuple(cfg.get('kpos', (4, -5, 5))), cfg.get('key', 900), cfg.get('ksize', 8))                 # key, top right
area((-6, -4, 1), cfg.get('fill', 160), 6, (.85, .9, 1))
area((0, -9, 1), cfg.get('front', 0), 10, (.9, .92, 1))   # soft fill, left
area((0, 6, 4), cfg.get('rim', 500), 4, (1, .85, .95))    # rim from behind
area((0, -3, -6), 60, 6)                 # bounce from below
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (.85, .9, 1, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = cfg.get('world', .25)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = cfg.get('samples', 32); sc.cycles.use_denoising = True
sc.render.resolution_x = sc.render.resolution_y = cfg.get('res', 600); sc.render.film_transparent = True
sc.view_settings.view_transform = cfg.get('vt', 'Standard')
sc.render.filepath = cfg.get('out', '/home/claude/drippy/r.png'); bpy.ops.render.render(write_still=True); print('ok')
