import json
import traceback

def check_json_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            json.load(f)
        print(f"✓ {filepath} - JSON语法正确")
        return True
    except json.JSONDecodeError as e:
        print(f"✗ {filepath} - JSON语法错误:")
        print(f"  行 {e.lineno}, 列 {e.colno}: {e.msg}")
        print(f"  错误位置附近的内容: {e.doc[max(0, e.pos-50):e.pos+50]}")
        return False
    except FileNotFoundError:
        print(f"✗ {filepath} - 文件未找到")
        return False
    except Exception as e:
        print(f"✗ {filepath} - 其他错误: {e}")
        traceback.print_exc()
        return False

if __name__ == "__main__":
    files = [
        'data/projects/bigdata-engineer.json'
    ]
    
    for file in files:
        print(f"\n检查文件: {file}")
        check_json_file(file)