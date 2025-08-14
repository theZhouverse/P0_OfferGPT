# 职业导航数据
job_navigation_data = {
    'categories': [
        {'id': 'all', 'name': '全部', 'icon': '🎯'},
        {'id': 'hr-insights', 'name': 'HR视角', 'icon': '👁️'},
        {'id': 'resume-tips', 'name': '简历避雷', 'icon': '⚡'},
        {'id': 'ai-impact', 'name': 'AI冲击', 'icon': '🤖'},
        {'id': 'job-selection', 'name': '职位精选', 'icon': '💼'},
        {'id': 'mock-interview', 'name': '模拟面试', 'icon': '🎭'}
    ],
    'resume_tips': [
        {
            'id': 1,
            'title': '简历致命雷区TOP10',
            'description': '90%的学生都会踩的简历雷区！从格式到内容，这10个错误让你的简历直接进垃圾桶。第一个雷区就是...',
            'tags': ['格式规范', '内容优化', '避坑指南'],
            'readTime': '5分钟阅读',
            'category': '必看',
            'categoryColor': 'red',
            'isHot': True
        },
        {
            'id': 2,
            'title': '项目经历怎么写才不踩雷？',
            'description': '"负责XX项目开发"这样写等于没写！HR最讨厌的项目描述方式大揭秘，教你用STAR法则包装项目经历...',
            'tags': ['项目描述', 'STAR法则', '经历包装'],
            'readTime': '4分钟阅读',
            'category': '技巧',
            'categoryColor': 'orange',
            'isHot': False
        },
        {
            'id': 3,
            'title': '技能清单的正确打开方式',
            'description': '"熟悉Java"vs"精通Java"，一字之差，面试结果天壤之别！技能描述的5个等级，你用对了吗？',
            'tags': ['技能描述', '等级划分', '诚实原则'],
            'readTime': '3分钟阅读',
            'category': '基础',
            'categoryColor': 'blue',
            'isHot': False
        },
        {
            'id': 4,
            'title': '自我评价写什么不会被秒拒？',
            'description': '"性格开朗、责任心强"这种万金油自我评价已经烂大街了！HR真正想看到的自我评价是什么样的？',
            'tags': ['自我评价', '个性化', '差异化'],
            'readTime': '4分钟阅读',
            'category': '进阶',
            'categoryColor': 'green',
            'isHot': True
        }
    ],
    'hr_insights': [
        {
            'id': '1',
            'title': '简历被秒拒的5个致命错误',
            'content': '错别字、格式混乱、经历造假、技能夸大、缺少量化数据',
            'category': 'resume',
            'icon': '📄',
            'importance': 'high'
        },
        {
            'id': '2',
            'title': 'HR筛选简历的隐藏指标',
            'content': '学校排名权重30%、实习经历权重25%、项目经验权重20%、技能匹配权重25%',
            'category': 'resume',
            'icon': '🎯',
            'importance': 'high'
        },
        {
            'id': '3',
            'title': '面试官最看重的3个品质',
            'content': '学习能力、沟通表达、解决问题的思路',
            'category': 'interview',
            'icon': '💬',
            'importance': 'medium'
        },
        {
            'id': '4',
            'title': '薪资谈判的黄金时机',
            'content': '收到offer后、入职前、试用期结束、年度考核后',
            'category': 'salary',
            'icon': '💰',
            'importance': 'medium'
        }
    ],
    'ai_impact': [
        {
            'id': 1,
            'title': 'AI时代，哪些岗位最安全？',
            'description': 'ChatGPT爆火后，很多同学担心自己的专业会被AI替代。但其实，AI更多是赋能而非替代...',
            'tags': ['AI影响', '岗位分析', '未来趋势'],
            'readTime': '6分钟阅读',
            'impact': 'positive',
            'isHot': True
        },
        {
            'id': 2,
            'title': '程序员如何拥抱AI工具？',
            'description': 'GitHub Copilot、ChatGPT、Claude...这些AI工具正在改变编程方式。学会使用它们，你就领先了90%的同龄人',
            'tags': ['AI工具', '编程效率', '技能提升'],
            'readTime': '5分钟阅读',
            'impact': 'positive',
            'isHot': True
        },
        {
            'id': 3,
            'title': '设计师的AI焦虑：威胁还是机遇？',
            'description': 'Midjourney、Stable Diffusion让很多设计师感到焦虑。但真正的设计师价值在于创意和思维，而非执行',
            'tags': ['设计行业', 'AI绘画', '职业转型'],
            'readTime': '4分钟阅读',
            'impact': 'neutral',
            'isHot': False
        }
    ],
    'job_positions': [
        {
            'id': 'frontend',
            'title': '前端开发工程师',
            'description': '负责用户界面开发，提升用户体验',
            'requirements': ['HTML/CSS', 'JavaScript', 'Vue/React', '响应式设计'],
            'prospects': '需求量大，发展前景良好，薪资水平较高',
            'averageSalary': '12-25K',
            'icon': '💻',
            'color': 'blue',
            'matchScore': 92,
            'gaps': ['缺少实际项目经验', '对新框架了解不够深入']
        },
        {
            'id': 'backend',
            'title': '后端开发工程师',
            'description': '负责服务器端逻辑开发和数据库设计',
            'requirements': ['Java/Python', '数据库', '微服务', '系统设计'],
            'prospects': '技术要求高，职业发展稳定，晋升空间大',
            'averageSalary': '15-30K',
            'icon': '⚙️',
            'color': 'green',
            'matchScore': 88,
            'gaps': ['系统设计能力需要提升', '分布式系统经验不足']
        },
        {
            'id': 'mobile',
            'title': '移动端开发工程师',
            'description': '开发iOS/Android应用，关注移动端用户体验',
            'requirements': ['Swift/Kotlin', '移动端框架', 'UI设计', '性能优化'],
            'prospects': '移动互联网持续发展，专业技能要求较高',
            'averageSalary': '10-20K',
            'icon': '📱',
            'color': 'green',
            'matchScore': 85,
            'gaps': ['小程序开发经验不足', '对移动端性能优化了解有限', '缺少商业项目实战']
        },
        {
            'id': 'testing',
            'title': '软件测试工程师',
            'description': '确保软件质量，设计测试方案，执行测试用例',
            'requirements': ['测试理论', '自动化测试', 'Bug管理', '性能测试'],
            'prospects': '软件质量要求提升，测试工程师需求稳定增长',
            'averageSalary': '8-18K',
            'icon': '🔍',
            'color': 'purple',
            'matchScore': 78,
            'gaps': ['自动化测试工具使用不熟练', '性能测试经验缺乏', '测试用例设计能力待提升']
        }
    ],
    'mock_interview': {
        'status': 'coming_soon',
        'launch_date': '2025年10月',
        'features': [
            'AI面试官实时对话',
            '个性化面试题库',
            '表现分析与改进建议',
            '真实面试场景模拟'
        ],
        'description': 'AI驱动的智能面试模拟系统'
    }
}