# 职业助手数据

# 职业选项数据
career_options_data = [
    {
        'id': 'frontend',
        'title': '前端开发工程师',
        'icon': '💻',
        'description': '负责用户界面和用户体验的开发',
        'salary_range': '15K-50K',
        'demand': 'high',
        'growth_trend': 'stable',
        'required_skills': ['JavaScript', 'React/Vue', 'CSS', 'HTML', 'TypeScript'],
        'career_path': ['初级前端 → 中级前端 → 高级前端 → 前端架构师 → 技术总监'],
        'companies': ['字节跳动', '腾讯', '阿里巴巴', '美团', '滴滴']
    },
    {
        'id': 'backend',
        'title': '后端开发工程师',
        'icon': '⚙️',
        'description': '负责服务器端逻辑和数据库设计',
        'salary_range': '18K-60K',
        'demand': 'high',
        'growth_trend': 'growing',
        'required_skills': ['Java/Python/Go', '数据库', '微服务', '云计算', 'API设计'],
        'career_path': ['初级后端 → 中级后端 → 高级后端 → 架构师 → 技术专家'],
        'companies': ['阿里云', '腾讯云', '华为', '京东', '网易']
    },
    {
        'id': 'fullstack',
        'title': '全栈开发工程师',
        'icon': '🔧',
        'description': '同时负责前端和后端开发',
        'salary_range': '20K-55K',
        'demand': 'medium',
        'growth_trend': 'growing',
        'required_skills': ['前端技术栈', '后端技术栈', '数据库', 'DevOps', '系统设计'],
        'career_path': ['全栈开发 → 高级全栈 → 技术负责人 → CTO'],
        'companies': ['创业公司', '中小型企业', '外包公司']
    },
    {
        'id': 'mobile',
        'title': '移动端开发工程师',
        'icon': '📱',
        'description': '开发iOS和Android移动应用',
        'salary_range': '16K-45K',
        'demand': 'medium',
        'growth_trend': 'stable',
        'required_skills': ['Swift/Kotlin', 'React Native/Flutter', '移动端框架', 'UI/UX'],
        'career_path': ['移动端开发 → 高级移动端 → 移动端架构师 → 技术总监'],
        'companies': ['苹果', '谷歌', '小米', 'OPPO', 'vivo']
    },
    {
        'id': 'ai',
        'title': 'AI/机器学习工程师',
        'icon': '🤖',
        'description': '开发人工智能和机器学习应用',
        'salary_range': '25K-80K',
        'demand': 'very_high',
        'growth_trend': 'explosive',
        'required_skills': ['Python', 'TensorFlow/PyTorch', '数学统计', '深度学习', 'NLP'],
        'career_path': ['AI工程师 → 高级AI工程师 → AI架构师 → 首席科学家'],
        'companies': ['百度', '商汤', '旷视', 'OpenAI', '字节跳动']
    },
    {
        'id': 'devops',
        'title': 'DevOps工程师',
        'icon': '🔄',
        'description': '负责开发运维一体化',
        'salary_range': '20K-50K',
        'demand': 'high',
        'growth_trend': 'growing',
        'required_skills': ['Docker', 'Kubernetes', 'CI/CD', '云平台', '监控运维'],
        'career_path': ['DevOps工程师 → 高级DevOps → 运维架构师 → 技术总监'],
        'companies': ['阿里云', '腾讯云', '华为云', '亚马逊', '微软']
    },
    {
        'id': 'data',
        'title': '数据工程师',
        'icon': '📊',
        'description': '处理和分析大数据',
        'salary_range': '18K-55K',
        'demand': 'high',
        'growth_trend': 'growing',
        'required_skills': ['SQL', 'Python/Scala', 'Spark', '数据仓库', '数据可视化'],
        'career_path': ['数据工程师 → 高级数据工程师 → 数据架构师 → 首席数据官'],
        'companies': ['阿里巴巴', '腾讯', '字节跳动', '美团', '滴滴']
    },
    {
        'id': 'security',
        'title': '网络安全工程师',
        'icon': '🔒',
        'description': '保护系统和数据安全',
        'salary_range': '16K-45K',
        'demand': 'medium',
        'growth_trend': 'stable',
        'required_skills': ['网络安全', '渗透测试', '安全工具', '风险评估', '合规审计'],
        'career_path': ['安全工程师 → 高级安全工程师 → 安全架构师 → 首席安全官'],
        'companies': ['奇安信', '绿盟科技', '启明星辰', '深信服', '安恒信息']
    }
]

# HR洞察数据
hr_insights_data = {
    'market_trends': [
        {
            'title': '2024年技术人才市场趋势',
            'content': 'AI和大数据相关岗位需求激增，前端开发向全栈方向发展，云原生技术成为热门技能。',
            'impact': 'high',
            'timeframe': '2024年'
        },
        {
            'title': '远程工作常态化',
            'content': '越来越多的公司接受远程办公，对技术人员的自我管理能力要求更高。',
            'impact': 'medium',
            'timeframe': '长期趋势'
        },
        {
            'title': '技能更新周期缩短',
            'content': '技术迭代速度加快，持续学习能力成为核心竞争力。',
            'impact': 'high',
            'timeframe': '持续'
        }
    ],
    'salary_analysis': {
        'frontend': {
            'junior': '12K-20K',
            'mid': '20K-35K',
            'senior': '35K-50K',
            'factors': ['技术栈深度', '项目经验', '团队管理', '架构能力']
        },
        'backend': {
            'junior': '15K-25K',
            'mid': '25K-40K',
            'senior': '40K-60K',
            'factors': ['系统设计', '性能优化', '分布式经验', '技术领导力']
        },
        'ai': {
            'junior': '20K-30K',
            'mid': '30K-50K',
            'senior': '50K-80K',
            'factors': ['算法能力', '论文发表', '项目落地', '行业经验']
        }
    },
    'interview_tips': [
        {
            'category': '技术面试',
            'tips': [
                '准备常见算法和数据结构题目',
                '深入理解所使用的技术栈原理',
                '准备系统设计相关问题',
                '展示解决实际问题的能力'
            ]
        },
        {
            'category': '行为面试',
            'tips': [
                '使用STAR方法描述项目经历',
                '展现学习能力和适应性',
                '强调团队协作和沟通能力',
                '表达对公司和职位的兴趣'
            ]
        }
    ]
}

# 简历分析数据
resume_analysis_data = {
    'common_issues': [
        {
            'issue': '技能描述过于宽泛',
            'description': '简单罗列技术名称，缺乏深度说明',
            'solution': '详细描述技能熟练程度和应用场景',
            'example': '将"熟悉React"改为"精通React，有3年开发经验，熟悉Hooks、Redux等生态"'
        },
        {
            'issue': '项目经历缺乏量化指标',
            'description': '只描述做了什么，没有说明效果',
            'solution': '添加具体的数据和成果',
            'example': '"优化页面性能，首屏加载时间从3秒减少到1.2秒，用户体验提升40%"'
        },
        {
            'issue': '简历结构不清晰',
            'description': '信息组织混乱，重点不突出',
            'solution': '使用清晰的层次结构，突出核心信息',
            'example': '将最重要的技能和项目放在前面，使用一致的格式'
        }
    ],
    'optimization_suggestions': [
        {
            'title': '关键词优化',
            'priority': 'high',
            'description': '根据目标职位调整技术关键词',
            'action_items': [
                '分析JD中的技术要求',
                '在简历中突出匹配的技能',
                '使用行业标准术语'
            ]
        },
        {
            'title': '成果量化',
            'priority': 'high',
            'description': '用数据说话，展示工作成果',
            'action_items': [
                '收集项目相关数据',
                '计算性能提升百分比',
                '统计用户增长数据'
            ]
        },
        {
            'title': '故事化表达',
            'priority': 'medium',
            'description': '用STAR方法重写项目经历',
            'action_items': [
                '描述项目背景和挑战',
                '说明采取的具体行动',
                '强调最终的结果和影响'
            ]
        }
    ]
}

# 市场趋势数据
market_trends_data = {
    'hot_technologies': [
        {
            'name': 'AI/机器学习',
            'growth_rate': '+150%',
            'demand_level': 'very_high',
            'avg_salary': '35K-80K',
            'key_skills': ['Python', 'TensorFlow', 'PyTorch', 'NLP', '深度学习'],
            'trend_description': 'ChatGPT等大模型的兴起带动了AI人才需求的爆发式增长'
        },
        {
            'name': '云原生技术',
            'growth_rate': '+80%',
            'demand_level': 'high',
            'avg_salary': '25K-55K',
            'key_skills': ['Kubernetes', 'Docker', '微服务', 'DevOps', '云平台'],
            'trend_description': '企业数字化转型推动云原生技术人才需求持续增长'
        },
        {
            'name': '前端工程化',
            'growth_rate': '+45%',
            'demand_level': 'high',
            'avg_salary': '20K-45K',
            'key_skills': ['React', 'Vue3', 'TypeScript', '微前端', '工程化工具'],
            'trend_description': '前端复杂度提升，对工程化和架构能力要求更高'
        },
        {
            'name': '数据工程',
            'growth_rate': '+60%',
            'demand_level': 'high',
            'avg_salary': '22K-50K',
            'key_skills': ['Spark', 'Flink', '数据仓库', 'ETL', '大数据平台'],
            'trend_description': '数据驱动决策成为企业核心需求，数据工程师供不应求'
        }
    ],
    'industry_outlook': {
        'internet': {
            'growth': 'stable',
            'opportunities': ['AI应用', '出海业务', '企业服务'],
            'challenges': ['监管政策', '市场饱和', '竞争激烈']
        },
        'fintech': {
            'growth': 'growing',
            'opportunities': ['数字货币', '智能投顾', '风控系统'],
            'challenges': ['合规要求', '技术门槛', '人才竞争']
        },
        'enterprise_software': {
            'growth': 'rapid',
            'opportunities': ['数字化转型', 'SaaS服务', '行业解决方案'],
            'challenges': ['客户教育', '定制需求', '技术整合']
        }
    },
    'skill_demand_forecast': {
        '2024': {
            'most_wanted': ['AI/ML', 'Cloud Native', 'Cybersecurity', 'Data Engineering'],
            'declining': ['jQuery', 'Flash', 'Legacy Systems'],
            'emerging': ['WebAssembly', 'Edge Computing', 'Quantum Computing']
        },
        '2025_prediction': {
            'most_wanted': ['AGI Development', 'Quantum Programming', 'AR/VR', 'Blockchain'],
            'stable': ['React', 'Python', 'Kubernetes', 'AWS'],
            'transforming': ['Frontend → Full-stack', 'DevOps → Platform Engineering']
        }
    }
}

# 职业发展路径数据
career_development_paths = {
    'technical_track': {
        'name': '技术专家路线',
        'stages': [
            {
                'level': '初级工程师',
                'duration': '0-2年',
                'focus': '基础技能掌握',
                'key_skills': ['编程语言', '开发工具', '基础算法'],
                'responsibilities': ['功能开发', '代码实现', '单元测试']
            },
            {
                'level': '中级工程师',
                'duration': '2-5年',
                'focus': '业务理解和技术深度',
                'key_skills': ['系统设计', '性能优化', '技术选型'],
                'responsibilities': ['模块设计', '技术调研', '代码审查']
            },
            {
                'level': '高级工程师',
                'duration': '5-8年',
                'focus': '架构设计和技术领导',
                'key_skills': ['架构设计', '技术规划', '团队指导'],
                'responsibilities': ['系统架构', '技术决策', '人才培养']
            },
            {
                'level': '技术专家/架构师',
                'duration': '8+年',
                'focus': '技术战略和创新',
                'key_skills': ['技术战略', '创新研究', '行业影响力'],
                'responsibilities': ['技术战略', '技术创新', '对外影响']
            }
        ]
    },
    'management_track': {
        'name': '管理路线',
        'stages': [
            {
                'level': 'Team Lead',
                'duration': '3-5年经验',
                'focus': '小团队管理',
                'key_skills': ['团队协作', '项目管理', '沟通能力'],
                'responsibilities': ['团队协调', '进度管理', '技术指导']
            },
            {
                'level': '技术经理',
                'duration': '5-8年经验',
                'focus': '部门管理和业务理解',
                'key_skills': ['人员管理', '业务理解', '资源协调'],
                'responsibilities': ['团队建设', '业务规划', '跨部门协作']
            },
            {
                'level': '技术总监',
                'duration': '8-12年经验',
                'focus': '技术战略和组织建设',
                'key_skills': ['战略规划', '组织建设', '决策能力'],
                'responsibilities': ['技术战略', '组织发展', '业务支撑']
            },
            {
                'level': 'CTO/VP',
                'duration': '12+年经验',
                'focus': '公司技术战略',
                'key_skills': ['战略思维', '领导力', '商业理解'],
                'responsibilities': ['技术战略', '团队建设', '业务增长']
            }
        ]
    }
}