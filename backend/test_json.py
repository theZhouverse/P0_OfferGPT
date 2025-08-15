import json

try:
    with open('data/projects/bigdata-engineer.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    print('JSON文件语法正确')
except json.JSONDecodeError as e:
    print(f'JSON语法错误: 行{e.lineno}, 列{e.colno}: {e.msg}')
except Exception as e:
    print(f'其他错误: {e}')