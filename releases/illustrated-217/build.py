"""Rebuild the lecture and 56 illustrations into a separate output directory."""
from pathlib import Path
import subprocess
import sys
import tempfile
import shutil
import xml.etree.ElementTree as ET
import fitz

release = Path(__file__).resolve().parent
figures = release.parents[1] / 'figures' / 'glossary'
out = Path(sys.argv[1]).resolve()
out.mkdir(parents=True, exist_ok=True)
names = 'domain-range line-test motion-signs sign-chart sigma integral-parts'.split()


def compile_tex(source, runs):
    for _ in range(runs):
        subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error',
                        source.name], cwd=source.parent, check=True)
    return source.with_suffix('.pdf')


with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    shutil.copyfile(release / 'common.tex', root / 'common.tex')
    shutil.copytree(release / 'LE027', root / 'LE027')
    slides = compile_tex(root / 'LE027/MATH110-LE027.tex', 2)
    with fitz.open(slides) as pdf:
        if len(pdf) != 66 or 'particle speed up' not in pdf[29].get_text():
            raise ValueError('Check the lecture page count and motion table')
    tex = root / 'calculus-diagrams.tex'
    shutil.copyfile(figures / tex.name, tex)
    images = root / 'glossary'
    images.mkdir()
    subprocess.run([sys.executable, str(figures / 'draw.py'), str(images)], check=True)
    with fitz.open(compile_tex(tex, 1)) as pdf:
        if len(pdf) != len(names):
            raise ValueError('Update the TikZ page map')
        for page, name in zip(pdf, names):
            (images / (name + '.svg')).write_text(page.get_svg_image(), encoding='utf-8')
    if len(list(images.glob('*.svg'))) != 56:
        raise ValueError('Missing glossary figures')
    for svg in images.glob('*.svg'):
        ET.parse(svg)
        shutil.copyfile(svg, out / svg.name)
    shutil.copyfile(slides, out / slides.name)
