# 简历模板数据
resume_templates_data = {
    'templates': [
        {
            'id': 'modern-tech',
            'name': '现代科技风',
            'description': '适合技术岗位的现代化设计',
            'category': 'tech',
            'preview': '/templates/modern-tech-preview.png',
            'features': ['简洁布局', '技能可视化', '项目突出'],
            'suitableFor': ['前端开发', '后端开发', '全栈工程师'],
            'isPremium': False,
            'downloadCount': 15420
        },
        {
            'id': 'business-classic',
            'name': '商务经典',
            'description': '传统商务风格，适合各类岗位',
            'category': 'business',
            'preview': '/templates/business-classic-preview.png',
            'features': ['专业布局', '信息完整', '通用性强'],
            'suitableFor': ['产品经理', '运营', '市场营销'],
            'isPremium': False,
            'downloadCount': 12350
        },
        {
            'id': 'creative-design',
            'name': '创意设计',
            'description': '富有创意的设计风格',
            'category': 'design',
            'preview': '/templates/creative-design-preview.png',
            'features': ['创意布局', '色彩丰富', '视觉冲击'],
            'suitableFor': ['UI设计师', '平面设计', '创意总监'],
            'isPremium': True,
            'downloadCount': 8760
        },
        {
            'id': 'minimal-clean',
            'name': '极简清新',
            'description': '极简主义设计，突出内容',
            'category': 'minimal',
            'preview': '/templates/minimal-clean-preview.png',
            'features': ['极简设计', '内容为王', '易于阅读'],
            'suitableFor': ['数据分析师', '研究员', '咨询顾问'],
            'isPremium': False,
            'downloadCount': 9840
        }
    ],
    'categories': [
        {'id': 'all', 'name': '全部模板', 'count': 50},
        {'id': 'tech', 'name': '技术类', 'count': 15},
        {'id': 'business', 'name': '商务类', 'count': 12},
        {'id': 'design', 'name': '设计类', 'count': 10},
        {'id': 'minimal', 'name': '极简类', 'count': 8},
        {'id': 'academic', 'name': '学术类', 'count': 5}
    ],
    'optimization_versions': [
        {
            'id': 'v1',
            'title': '专业版本',
            'description': '突出技术能力和项目成果',
            'changes': ['增加量化数据', '优化项目描述', '突出技术栈'],
            'score': 85
        },
        {
            'id': 'v2', 
            'title': '创新版本',
            'description': '强调创新思维和解决问题能力',
            'changes': ['突出创新项目', '展示问题解决能力', '增加个人特色'],
            'score': 82
        },
        {
            'id': 'v3',
            'title': '全面版本', 
            'description': '平衡展示各方面能力',
            'changes': ['完善教育经历', '丰富实习经验', '增加软技能'],
            'score': 88
        }
    ]
}