from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import json
import os

app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 设置 JSON 编码，确保中文字符正确显示
app.config['JSON_AS_ASCII'] = False

# 从JSON文件加载项目数据
def load_projects_from_json():
    projects_data = {}
    projects_dir = os.path.join(os.path.dirname(__file__), 'data', 'projects')
    
    if os.path.exists(projects_dir):
        for filename in os.listdir(projects_dir):
            if filename.endswith('.json'):
                project_id = filename[:-5]  # 移除.json扩展名
                file_path = os.path.join(projects_dir, filename)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        project_data = json.load(f)
                        projects_data[project_id] = project_data
                except Exception as e:
                    print(f"Error loading project {filename}: {e}")
    
    return projects_data

# 从JSON文件加载thesis项目数据
def load_thesis_projects_from_json():
    thesis_projects_data = {}
    thesis_projects_dir = os.path.join(os.path.dirname(__file__), 'data', 'thesis_projects')
    
    if os.path.exists(thesis_projects_dir):
        for filename in os.listdir(thesis_projects_dir):
            if filename.endswith('.json'):
                project_id = filename[:-5]  # 移除.json扩展名
                file_path = os.path.join(thesis_projects_dir, filename)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        project_data = json.load(f)
                        thesis_projects_data[project_id] = project_data
                except Exception as e:
                    print(f"Error loading thesis project {filename}: {e}")
    
    return thesis_projects_data

# 从JSON文件加载文章数据
def load_articles_from_json():
    articles_data = {}
    articles_dir = os.path.join(os.path.dirname(__file__), 'data', 'articles')
    
    if os.path.exists(articles_dir):
        for filename in os.listdir(articles_dir):
            if filename.endswith('.json'):
                file_path = os.path.join(articles_dir, filename)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        article_data = json.load(f)
                        article_id = article_data.get('id')
                        if article_id:
                            articles_data[article_id] = article_data
                except Exception as e:
                    print(f"Error loading article {filename}: {e}")
    
    return articles_data

# 加载项目数据
projects_data = load_projects_from_json()
thesis_projects_data_json = load_thesis_projects_from_json()
articles_data_json = load_articles_from_json()

# 模拟数据库数据
from data.users import users_data
from data.career_test import career_test_data
from data.resume_templates import resume_templates_data
from data.thesis_projects import thesis_projects_data
from data.job_navigation import job_navigation_data
from data.practice_environments import practice_environments_data
from data.personal_center import personal_center_data
from data.interview import interview_data
from data.career_assistant import career_assistant_data
from data.resume_analysis import resume_analysis_data
from data.thesis_data import thesis_data
# 导入其他数据模块
from data.writing_styles import writing_styles_data, content_generation_templates, style_analysis_templates
from data.project_recommendations import project_recommendations_data, project_type_labels, project_type_colors
from data.interview_data import interview_questions_data, mock_interview_sessions, interview_categories, interview_tips
from data.resume_data import base_resume_content, resume_versions, optimization_suggestions, ai_chat_initialization, resume_templates, optimization_versions, resume_optimization_suggestions, base_resume_template
from data.career_assistant_data import career_options_data, hr_insights_data, resume_analysis_data as career_resume_analysis, market_trends_data, career_development_paths



# 项目相关API
@app.route('/api/projects', methods=['GET'])
def get_projects():
    category = request.args.get('category')
    if category and category != 'all':
        filtered_projects = {k: v for k, v in projects_data.items() if v.get('category') == category}
        return jsonify(filtered_projects)
    return jsonify(projects_data)

@app.route('/api/projects/<project_id>', methods=['GET'])
def get_project(project_id):
    project = projects_data.get(project_id)
    if project:
        return jsonify(project)
    return jsonify({'error': 'Project not found'}), 404

# 职业测试API
@app.route('/api/career-test/questions', methods=['GET'])
def get_career_test_questions():
    from flask import Response
    return Response(
        json.dumps(career_test_data['questions'], ensure_ascii=False, indent=2),
        mimetype='application/json; charset=utf-8'
    )

@app.route('/api/career-test/categories', methods=['GET'])
def get_career_test_categories():
    from flask import Response
    return Response(
        json.dumps(career_test_data['categories'], ensure_ascii=False, indent=2),
        mimetype='application/json; charset=utf-8'
    )



# 简历模板API
@app.route('/api/resume/templates', methods=['GET'])
def get_resume_templates():
    return jsonify(resume_templates_data)



# 毕设灵感API
@app.route('/api/thesis/projects', methods=['GET'])
def get_thesis_projects():
    category = request.args.get('category', 'all')
    tab = request.args.get('tab', 'overview')
    
    # 只使用JSON文件数据，不使用模拟数据作为后备方案
    if not thesis_projects_data_json:
        return jsonify({'error': 'Thesis projects data not available'}), 500
    
    if tab == 'free':
        free_projects = {k: v for k, v in thesis_projects_data_json.items() if not v.get('isPremium', False)}
        return jsonify(free_projects)
    elif tab == 'premium':
        premium_projects = {k: v for k, v in thesis_projects_data_json.items() if v.get('isPremium', False)}
        return jsonify(premium_projects)
    
    if category != 'all':
        filtered_projects = {k: v for k, v in thesis_projects_data_json.items() if v.get('category') == category}
        return jsonify(filtered_projects)
    
    return jsonify(thesis_projects_data_json)

@app.route('/api/thesis/projects/<project_id>', methods=['GET'])
def get_thesis_project(project_id):
    # 只使用JSON文件数据，不使用模拟数据作为后备方案
    if not thesis_projects_data_json:
        return jsonify({'error': 'Thesis projects data not available'}), 500
    
    project = thesis_projects_data_json.get(project_id)
    if project:
        return jsonify(project)
    return jsonify({'error': 'Thesis project not found'}), 404





# 实践环境API

# 获取所有可用的练习项目列表
@app.route('/api/practice/projects', methods=['GET'])
def get_practice_projects():
    # 返回所有项目的完整信息
    project_list = []
    for project_id, project_data in projects_data.items():
        project_list.append(project_data)
    return jsonify(project_list)

# 练习项目详情API
@app.route('/api/practice/detail/<project_id>', methods=['GET'])
def get_practice_detail(project_id):
    # 从projects_data中获取项目详情
    project = projects_data.get(project_id)
    if project:
        return jsonify(project)
    return jsonify({'error': 'Practice project not found'}), 404

# 获取所有可用的项目分类
@app.route('/api/practice/categories', methods=['GET'])
def get_practice_categories():
    # 从projects_data中提取所有唯一的category
    categories = set()
    for project_data in projects_data.values():
        if 'category' in project_data:
            categories.add(project_data['category'])
    
    # 转换为列表并排序
    category_list = sorted(list(categories))
    
    return jsonify({
        'categories': category_list,
        'total': len(category_list)
    })

# 个人中心API
@app.route('/api/personal-center/tasks', methods=['GET'])
def get_personal_center_tasks():
    return jsonify(personal_center_data)

@app.route('/api/personal-center/stats', methods=['GET'])
def get_personal_center_stats():
    return jsonify(personal_center_data)

@app.route('/api/personal-center/ranking', methods=['GET'])
def get_personal_center_ranking():
    return jsonify(personal_center_data)





# 面试准备API
@app.route('/api/interview/questions', methods=['GET'])
def get_interview_questions():
    category = request.args.get('category')
    if category:
        questions = interview_questions_data.get(category, [])
        return jsonify({'questions': questions})
    return jsonify(interview_questions_data)

@app.route('/api/interview/mock-sessions', methods=['GET'])
def get_mock_sessions():
    return jsonify({'sessions': mock_interview_sessions})

@app.route('/api/interview/categories', methods=['GET'])
def get_interview_categories():
    return jsonify(interview_categories)





# 简历分析相关API
@app.route('/api/resume/analysis', methods=['POST'])
def get_resume_analysis():
    # 这里可以根据上传的简历内容进行分析，目前返回默认分析结果
    return jsonify(resume_analysis_data['default_analysis'])

@app.route('/api/resume/versions', methods=['GET'])
def get_resume_versions():
    return jsonify(resume_versions)

@app.route('/api/resume/optimization', methods=['GET'])
def get_optimization_suggestions():
    return jsonify(optimization_suggestions)

# 新增简历编辑器相关API接口
@app.route('/api/resume/optimization-versions', methods=['GET'])
def get_optimization_versions():
    """获取简历优化版本列表"""
    return jsonify(optimization_versions)

@app.route('/api/resume/optimization-suggestions', methods=['GET'])
def get_resume_optimization_suggestions():
    """获取简历优化建议"""
    return jsonify(resume_optimization_suggestions)

@app.route('/api/resume/base-template', methods=['GET'])
def get_base_resume_template():
    """获取基础简历模板"""
    return jsonify(base_resume_template)

@app.route('/api/resume/generate-content', methods=['POST'])
def generate_resume_content():
    """根据用户信息生成简历内容"""
    data = request.json
    user_info = data.get('userInfo', {})
    
    # 基于用户信息生成个性化简历内容
    personalized_content = {
        'personalInfo': {
            'name': user_info.get('name', ''),
            'phone': user_info.get('phone', ''),
            'email': user_info.get('email', ''),
            'university': user_info.get('university', '清华大学'),
            'major': user_info.get('major', '计算机科学与技术'),
            'graduationDate': '2024年6月'
        },
        'education': f"{user_info.get('university', '清华大学')} | {user_info.get('major', '计算机科学与技术')} | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 主修课程：数据结构、算法设计、软件工程",
        'experience': '暂无实习经历，建议完成相关实践项目',
        'projects': '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n基于微信小程序开发，实现物品发布、搜索、认领功能',
        'skills': 'JavaScript, HTML/CSS, 微信小程序, Git',
        'awards': '校级三好学生、程序设计竞赛参与奖'
    }
    
    return jsonify(personalized_content)



# AI写作实验室API
@app.route('/api/writing/styles', methods=['GET'])
def get_writing_styles():
    return jsonify(writing_styles_data)

@app.route('/api/writing/generate', methods=['POST'])
def generate_content():
    data = request.json
    style = data.get('style')
    prompt = data.get('prompt', '')
    
    if style in content_generation_templates:
        template = content_generation_templates[style]
        # 模拟内容生成
        generated_content = template.format(prompt=prompt)
        return jsonify({
            'content': generated_content,
            'style': style,
            'analysis': style_analysis_templates.get(style, [])
        })
    
    return jsonify({'error': 'Style not found'}), 404



# 文章相关API
@app.route('/api/articles', methods=['GET'])
def get_articles():
    """获取文章列表"""
    category = request.args.get('category')
    
    # 动态生成分类信息
    hr_insights = {k: v for k, v in articles_data_json.items() if v.get('category') in ['独家', '热门']}
    resume_tips = {k: v for k, v in articles_data_json.items() if v.get('category') in ['必看', '热门'] and 'resume' in k}
    
    categories = {
        'hr_insights': {
            'name': 'HR洞察',
            'description': '来自一线HR的独家分享',
            'articles': list(hr_insights.keys())
        },
        'resume_tips': {
            'name': '简历避雷',
            'description': '简历优化实用技巧',
            'articles': list(resume_tips.keys())
        }
    }
    
    if category and category in categories:
        # 返回特定分类的文章
        article_ids = categories[category]['articles']
        filtered_articles = {aid: articles_data_json[aid] for aid in article_ids if aid in articles_data_json}
        return jsonify({
            'articles': filtered_articles,
            'category_info': categories[category]
        })
    elif category == 'all' or not category:
        # 返回所有文章
        return jsonify({
            'articles': articles_data_json,
            'categories': categories
        })
    else:
        return jsonify({'error': 'Category not found'}), 404

@app.route('/api/articles/<article_id>', methods=['GET'])
def get_article(article_id):
    """获取单篇文章详情"""
    article = articles_data_json.get(article_id)
    if article:
        return jsonify(article)
    return jsonify({'error': 'Article not found'}), 404

@app.route('/api/articles/categories', methods=['GET'])
def get_article_categories():
    """获取文章分类"""
    # 动态生成分类信息
    hr_insights = {k: v for k, v in articles_data_json.items() if v.get('category') in ['独家', '热门'] and 'hr_insights' in k}
    resume_tips = {k: v for k, v in articles_data_json.items() if v.get('category') in ['必看', '热门'] and 'resume_tips' in k}
    
    categories = {
        'hr_insights': {
            'name': 'HR洞察',
            'description': '来自一线HR的独家分享',
            'articles': list(hr_insights.keys())
        },
        'resume_tips': {
            'name': '简历避雷',
            'description': '简历优化实用技巧',
            'articles': list(resume_tips.keys())
        }
    }
    
    return jsonify(categories)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)