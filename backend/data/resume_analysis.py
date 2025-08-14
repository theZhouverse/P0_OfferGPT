# 简历分析数据
resume_analysis_data = {
    'default_analysis': {
        'score': 75,
        'strengths': [
            '教育背景完整',
            '技能描述清晰',
            '项目经验相关性强',
            '格式规范整洁'
        ],
        'improvements': [
            {
                'text': '项目经验描述过于简单',
                'action': 'modify',
                'priority': 'high',
                'suggestion': '增加具体的技术难点和解决方案描述'
            },
            {
                'text': '缺少量化成果',
                'action': 'optimize',
                'priority': 'high',
                'suggestion': '添加具体的数据指标，如性能提升百分比、用户量等'
            },
            {
                'text': '格式不够专业',
                'action': 'beautify',
                'priority': 'medium',
                'suggestion': '使用更专业的简历模板，优化排版和字体'
            },
            {
                'text': '技能关键词不够突出',
                'action': 'modify',
                'priority': 'medium',
                'suggestion': '根据目标岗位要求，突出相关技能关键词'
            }
        ],
        'suggestions': [
            {
                'id': 'project',
                'title': '完成Vue3项目实战',
                'description': '缺少前端框架实战经验，建议完成Vue3项目',
                'needsPractice': True,
                'estimatedTime': '2-3周',
                'difficulty': 'medium'
            },
            {
                'id': 'algorithm',
                'title': '提升算法能力',
                'description': '算法基础需要加强，建议刷题训练',
                'needsPractice': True,
                'estimatedTime': '1-2个月',
                'difficulty': 'hard'
            },
            {
                'id': 'format',
                'title': '优化简历格式',
                'description': '调整排版和字体，提升视觉效果',
                'needsPractice': False,
                'estimatedTime': '1-2天',
                'difficulty': 'easy'
            },
            {
                'id': 'experience',
                'title': '丰富项目经历',
                'description': '增加更多实战项目，提升项目经验的深度和广度',
                'needsPractice': True,
                'estimatedTime': '1-2个月',
                'difficulty': 'medium'
            }
        ],
        'keywords': {
            'missing': ['TypeScript', '微服务', '性能优化', '单元测试'],
            'present': ['JavaScript', 'React', 'Node.js', 'MongoDB'],
            'recommended': ['Vue3', 'Docker', 'Redis', 'Git']
        },
        'sections': {
            'personal_info': {
                'score': 90,
                'feedback': '个人信息完整，联系方式清晰'
            },
            'education': {
                'score': 85,
                'feedback': '教育背景相关性强，GPA可以更突出'
            },
            'experience': {
                'score': 65,
                'feedback': '项目经验需要更详细的描述和量化指标'
            },
            'skills': {
                'score': 75,
                'feedback': '技能列表完整，但缺少熟练程度说明'
            },
            'awards': {
                'score': 70,
                'feedback': '获奖经历不错，可以增加更多技术类奖项'
            }
        }
    },
    'resume_versions': [
        {
            'id': 'version1',
            'title': '技术专精版',
            'description': '突出技术能力和项目经验',
            'score': 85,
            'highlights': ['技术深度', '项目经验', '代码质量'],
            'suitableFor': ['技术岗位', '研发工程师', '架构师'],
            'content': {
                'summary': '3年前端开发经验，精通React生态系统，具备全栈开发能力',
                'experience': '字节跳动 | 前端开发实习生 | 2023.06-2023.08\n• 参与抖音创作者平台功能开发，负责用户界面优化\n• 使用React和TypeScript开发，提升页面加载速度20%\n• 与产品经理和设计师协作，完成3个核心功能模块',
                'projects': '校园失物招领小程序 | 团队项目 | 2023.09-2023.11\n• 担任前端开发负责人，协调3人团队完成项目开发\n• 负责需求分析、技术选型和代码review\n• 项目获得校级创新创业大赛二等奖'
            }
        },
        {
            'id': 'version2',
            'title': '综合能力版',
            'description': '平衡技术能力和软技能',
            'score': 78,
            'highlights': ['团队协作', '沟通能力', '学习能力'],
            'suitableFor': ['产品岗位', '项目管理', '技术管理'],
            'content': {
                'summary': '计算机专业在读，具备扎实的技术基础和良好的团队协作能力',
                'experience': '字节跳动 | 前端开发实习生 | 2023.06-2023.08\n• 参与抖音创作者平台功能开发，负责用户界面优化\n• 使用React和TypeScript开发，提升页面加载速度20%\n• 与产品经理和设计师协作，完成3个核心功能模块',
                'projects': '校园失物招领小程序 | 团队项目 | 2023.09-2023.11\n• 担任前端开发负责人，协调3人团队完成项目开发\n• 负责需求分析、技术选型和代码review\n• 项目获得校级创新创业大赛二等奖'
            }
        },
        {
            'id': 'version3',
            'title': '潜力成长版',
            'description': '强调学习能力和发展潜力',
            'score': 72,
            'highlights': ['学习能力', '成长潜力', '基础扎实'],
            'suitableFor': ['校招岗位', '培训生', '初级岗位'],
            'content': {
                'summary': '计算机专业在读，学习能力强，对新技术有浓厚兴趣',
                'education': '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 专业排名: 前20%\n主修课程：数据结构(95)、算法设计(92)、软件工程(90)、数据库系统(88)',
                'awards': '校级三好学生、程序设计竞赛参与奖、学业优秀奖学金、优秀团员'
            }
        }
    ],
    'optimization_suggestions': [
        {
            'id': 'project-detail',
            'title': '丰富项目经历描述',
            'description': '你的项目经历可以更加详细，突出技术难点和解决方案',
            'impact': '预计提升简历竞争力15%',
            'priority': 'high',
            'optimizedContent': {
                'before': '开发了一个在线学习平台',
                'after': '基于React+Node.js开发在线学习平台，支持1000+并发用户，实现了视频播放、在线考试、实时聊天等功能，使用Redis缓存提升响应速度40%'
            }
        },
        {
            'id': 'skill-keywords',
            'title': '优化技能关键词',
            'description': '根据目标岗位要求，调整技能关键词的表述',
            'impact': '预计提升简历通过率25%',
            'priority': 'high',
            'optimizedContent': {
                'before': '熟悉JavaScript、HTML、CSS',
                'after': '精通JavaScript ES6+、TypeScript，熟练使用React/Vue框架，掌握Webpack等前端工程化工具'
            }
        },
        {
            'id': 'quantify-achievements',
            'title': '量化工作成果',
            'description': '用具体数据说明你的工作成果和影响',
            'impact': '预计提升说服力30%',
            'priority': 'medium',
            'optimizedContent': {
                'before': '优化了系统性能',
                'after': '通过代码重构和缓存优化，将系统响应时间从2s降低到500ms，用户满意度提升25%'
            }
        }
    ]
}