"""Create silent web copies and real frame posters; leave source media untouched.

Usage: python scripts/prepare-portfolio.py --ffmpeg C:/path/to/ffmpeg.exe
Requires FFmpeg with libx264. No Python third-party packages are required.
The editorial JSON manifest is shared with Astro; see README for adding films
without modifying original recordings. Prepared outputs are committed so the
normal site build does not require FFmpeg or the source recordings.
"""
import argparse
import concurrent.futures
import json
import pathlib
import re
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument('--ffmpeg', default='ffmpeg')
parser.add_argument('--entries', default='src/data/portfolio-entries.json')
args = parser.parse_args()
entries = json.loads(pathlib.Path(args.entries).read_text(encoding='utf8'))
target = pathlib.Path('public/media/portfolio')
target.mkdir(parents=True, exist_ok=True)


def prepare(entry):
    source = pathlib.Path('media') / entry['source']
    destination = target / (entry['id'] + '.mp4')
    subprocess.run([
        args.ffmpeg, '-v', 'error', '-y', '-i', str(source), '-map', '0:v:0',
        '-an', '-map_metadata', '-1', '-vf', 'fps=30', '-c:v', 'libx264',
        '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p',
        '-threads', '2', '-movflags', '+faststart', str(destination),
    ], check=True)
    # Noisy footage can grow under quality-based encoding. Keep its existing
    # video stream in that case, omitting audio and moving the MP4 index first.
    if destination.stat().st_size > source.stat().st_size * 0.95:
        subprocess.run([
            args.ffmpeg, '-v', 'error', '-y', '-i', str(source),
            '-map', '0:v:0', '-c:v', 'copy', '-an', '-map_metadata', '-1',
            '-movflags', '+faststart', str(destination),
        ], check=True)
    poster = target / (entry['id'] + '.webp')
    subprocess.run([
        args.ffmpeg, '-v', 'error', '-y', '-ss', str(entry['posterAt']),
        '-i', str(source), '-frames:v', '1', '-c:v', 'libwebp',
        '-quality', '82', str(poster),
    ], check=True)
    probe = subprocess.run([
        args.ffmpeg, '-hide_banner', '-i', str(destination),
    ], capture_output=True, text=True, encoding='utf8', errors='replace').stderr
    duration_parts = re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', probe).groups()
    seconds = sum(float(value) * weight for value, weight in zip(duration_parts, [3600, 60, 1]))
    dimensions = re.search(r'Video:.*?, (\d+)x(\d+)', probe)
    width, height = map(int, dimensions.groups())
    assert 'Audio:' not in probe, 'Viewing copies must be silent'
    metadata = {
        'src': '/media/portfolio/' + destination.name,
        'poster': '/media/portfolio/' + poster.name,
        'width': width, 'height': height,
        'seconds': round(seconds, 2),
        'duration': f'{int(seconds) // 60}:{int(seconds) % 60:02}',
        'bytes': destination.stat().st_size,
    }
    print(f"Prepared {entry['id']}: {metadata['duration']} / {metadata['bytes'] / 1e6:.1f} MB", flush=True)
    return entry['id'], metadata


with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
    result = dict(pool.map(prepare, entries))
pathlib.Path('src/data/portfolio-media.json').write_text(
    json.dumps(result, indent=2) + '\n', encoding='utf8'
)
