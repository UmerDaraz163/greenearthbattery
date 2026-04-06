from pathlib import Path

path = Path('pnpm-lock.yaml')
text = path.read_text(encoding='utf-8')
lines = text.splitlines()
out = []
skip_indent = None
for line in lines:
    stripped = line.lstrip(' ')
    indent = len(line) - len(stripped)
    if skip_indent is not None:
        if stripped == '' or indent > skip_indent:
            continue
        else:
            skip_indent = None
    if '@supabase' in stripped:
        if ':' in stripped and (stripped.startswith("'@supabase") or stripped.startswith('@supabase')):
            skip_indent = indent
            continue
        continue
    out.append(line)
path.write_text('\n'.join(out) + '\n', encoding='utf-8')
