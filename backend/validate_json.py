import json
import os

def validate_json_file(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            json.load(f)
        print(f"✓ {file_path} - JSON格式正确")
        return True
    except json.JSONDecodeError as e:
        print(f"✗ {file_path} - JSON错误: {e}")
        return False
    except Exception as e:
        print(f"✗ {file_path} - 文件错误: {e}")
        return False

if __name__ == "__main__":
    project_dir = "data/projects"
    json_files = [
        "bigdata-engineer.json",
        "cto.json", 
        "data-analyst.json",
        "tech-manager.json"
    ]
    
    all_valid = True
    for filename in json_files:
        file_path = os.path.join(project_dir, filename)
        if os.path.exists(file_path):
            if not validate_json_file(file_path):
                all_valid = False
        else:
            print(f"✗ {file_path} - 文件不存在")
            all_valid = False
    
    if all_valid:
        print("\n所有JSON文件格式正确！")
    else:
        print("\n存在JSON格式错误，需要修复。")
        exit(1)