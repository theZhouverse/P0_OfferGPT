import json
import os

print(f'Current directory: {os.getcwd()}')

files = [
    'data/projects/bigdata-engineer.json',
    'data/projects/cto.json', 
    'data/projects/data-analyst.json'
]

for filename in files:
    try:
        print(f'Checking {filename}...')
        with open(filename, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print(f'✓ {filename} is valid JSON')
    except json.JSONDecodeError as e:
        print(f'✗ {filename} has JSON syntax error:')
        print(f'  Line {e.lineno}, Column {e.colno}: {e.msg}')
        break
    except FileNotFoundError:
        print(f'✗ {filename} not found')
        break
    except Exception as e:
        print(f'✗ {filename} error: {e}')
        break
else:
    print('All JSON files are valid!')