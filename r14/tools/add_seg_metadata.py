import sys, types
stub = types.ModuleType('_pywrap_metadata_version')
stub.GetMinimumMetadataParserVersion = lambda *a, **k: '1.0.0'
for n in ['mediapipe.tasks.cc', 'mediapipe.tasks.cc.metadata', 'mediapipe.tasks.cc.metadata.python']:
    sys.modules[n] = types.ModuleType(n)
sys.modules['mediapipe.tasks.cc.metadata.python']._pywrap_metadata_version = stub
sys.modules['mediapipe.tasks.cc.metadata.python._pywrap_metadata_version'] = stub
from mediapipe.tasks.python.metadata.metadata_writers import image_segmenter, metadata_writer
src, out = sys.argv[1], sys.argv[2]
buf = open(src, 'rb').read()
w = image_segmenter.MetadataWriter.create(buf, [0.0], [255.0], labels=metadata_writer.Labels().add(['person']), activation=image_segmenter.Activation.NONE)
model, js = w.populate()
open(out, 'wb').write(model)
print(js[:1200])
