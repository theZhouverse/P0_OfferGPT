import json
import os
import traceback

def test_json_loading():
    projects_dir = os.path.join(os.path.dirname(__file__), 'data', 'projects')
    print(f"Projects directory: {projects_dir}")
    print(f"Directory exists: {os.path.exists(projects_dir)}")
    
    if os.path.exists(projects_dir):
        files = os.listdir(projects_dir)
        print(f"Files in directory: {files}")
        
        for filename in files:
            if filename.endswith('.json'):
                file_path = os.path.join(projects_dir, filename)
                print(f"\nTesting {filename}...")
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        data = json.load(f)
                    print(f"✓ {filename} - JSON valid")
                except Exception as e:
                    print(f"✗ {filename} - Error: {e}")
                    traceback.print_exc()

if __name__ == "__main__":
    test_json_loading()