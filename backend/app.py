from flask import Flask, jsonify, request
from flask_cors import CORS
from pathlib import Path
import json

app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 设置 JSON 编码，确保中文字符正确显示
app.json.ensure_ascii = False

def load_json_catalog(directory, *, use_record_id=False):
    records = {}
    if not directory.is_dir():
        return records

    for path in directory.iterdir():
        if path.suffix != '.json':
            continue
        try:
            with path.open(encoding='utf-8') as file:
                record = json.load(file)
        except (OSError, ValueError) as error:
            app.logger.warning('Error loading %s: %s', path, error)
            continue

        if not isinstance(record, dict):
            app.logger.warning('Expected a JSON object in %s', path)
            continue

        record_id = record.get('id') if use_record_id else path.stem
        if not isinstance(record_id, str) or not record_id:
            app.logger.warning('Missing or invalid record ID in %s', path)
            continue

        records[record_id] = record

    return records


data_dir = Path(__file__).parent / 'data'
projects_data = load_json_catalog(data_dir / 'projects')
thesis_projects_data_json = load_json_catalog(data_dir / 'thesis_projects')
articles_data_json = load_json_catalog(data_dir / 'articles', use_record_id=True)

# 详情兼容卡片使用的数据 ID，并优先保留旧的文件名 ID。
projects_by_detail_id = {
    project['id']: project
    for project in projects_data.values()
    if isinstance(project.get('id'), str)
}
projects_by_detail_id.update(projects_data)

article_category_definitions = {
    'hr_insights': ('HR真话', 'HR洞察', '来自一线HR的独家分享'),
    'resume_tips': ('简历避雷', '简历避雷', '简历优化实用技巧'),
    'ai_impact': ('AI变局', 'AI变局', 'AI对职业发展的影响'),
}
article_categories = {
    category_id: {
        'name': name,
        'description': description,
        'articles': [
            article_id
            for article_id, article in articles_data_json.items()
            if article.get('category') == label
        ],
    }
    for category_id, (label, name, description) in article_category_definitions.items()
}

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
    project = projects_by_detail_id.get(project_id)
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
    project = projects_by_detail_id.get(project_id)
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

    if not category or category == 'all':
        return jsonify({
            'articles': articles_data_json,
            'categories': article_categories
        })

    category_info = article_categories.get(category)
    if category_info is None:
        return jsonify({'error': 'Category not found'}), 404

    return jsonify({
        'articles': {article_id: articles_data_json[article_id] for article_id in category_info['articles']},
        'category_info': category_info
    })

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
    return jsonify(article_categories)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5002)
