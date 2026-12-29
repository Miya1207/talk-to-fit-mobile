"""Packs the models as zip files, to be shared where this site loads slowly. People take them in with “导入模型包”."""
import json, os, sys, zipfile
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else '.'
files = json.load(open(f'{root}/docs/d/files.json'))
note = '''3D 健身计划 · 模型包（{who}）

1. 把这个 zip 文件存到手机，不用解压。
2. 用 Safari（苹果）或 Chrome（安卓）打开：
   https://miya1207.github.io/talk-to-fit-mobile/
3. 到“说明”页最下面的“没有网络能用吗，下载慢怎么办”，点“导入模型包”，选这个文件。

如果已经把网页添加到主屏幕，请从主屏幕图标打开后再导入。
导入后可以删掉这个 zip。

非官方作品。3D 动作来自开源项目 TalktoFit 3D Exercises（MIT）和 gym3d（MIT），完整许可证见 licenses.txt。
'''
for sex, who in (('male', '男模型'), ('female', '女模型')):
    path = f'{out}/3D健身模型包_{who}.zip'
    # The models are squeezed already.
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_STORED) as z:
        z.writestr('使用说明.txt', note.format(who=who))
        z.write(f'{root}/licenses.txt', 'licenses.txt')
        for name, *_ in files['common'] + files[sex]:
            z.write(f'{root}/docs/d/{name}', name)
    print(path, os.path.getsize(path) // 10**6, 'MB')
