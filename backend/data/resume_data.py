# 简历编辑器数据

# 基础简历内容
base_resume_content = {
    'personal_info': {
        'name': '张三',
        'title': '前端开发工程师',
        'email': 'zhangsan@example.com',
        'phone': '138-0000-0000',
        'location': '北京市朝阳区',
        'github': 'https://github.com/zhangsan',
        'linkedin': 'https://linkedin.com/in/zhangsan',
        'website': 'https://zhangsan.dev'
    },
    'summary': '具有3年前端开发经验的工程师，熟练掌握React、Vue等现代前端框架，有丰富的项目开发和团队协作经验。',
    'education': [
        {
            'school': '北京理工大学',
            'degree': '计算机科学与技术学士',
            'period': '2018-2022',
            'gpa': '3.8/4.0',
            'achievements': ['优秀毕业生', '国家奖学金']
        }
    ],
    'experience': [
        {
            'company': '字节跳动',
            'position': '前端开发工程师',
            'period': '2022.07-至今',
            'location': '北京',
            'responsibilities': [
                '负责抖音创作者平台的前端开发工作',
                '参与组件库的设计和开发，提升开发效率30%',
                '优化页面性能，首屏加载时间减少40%'
            ]
        },
        {
            'company': '腾讯',
            'position': '前端开发实习生',
            'period': '2021.06-2021.09',
            'location': '深圳',
            'responsibilities': [
                '参与微信小程序开发工具的功能开发',
                '完成用户界面优化，提升用户体验'
            ]
        }
    ],
    'projects': [
        {
            'name': '电商管理后台系统',
            'period': '2023.03-2023.06',
            'description': '基于React和Ant Design开发的企业级后台管理系统',
            'technologies': ['React', 'TypeScript', 'Ant Design', 'Redux'],
            'achievements': [
                '支持10万+商品数据管理',
                '实现权限控制和多角色管理',
                '集成数据可视化图表'
            ]
        },
        {
            'name': '在线教育平台',
            'period': '2022.09-2022.12',
            'description': '面向K12教育的在线学习平台前端开发',
            'technologies': ['Vue3', 'Element-Plus', 'WebRTC'],
            'achievements': [
                '支持实时音视频互动',
                '实现白板协作功能',
                '用户活跃度提升25%'
            ]
        }
    ],
    'skills': {
        'frontend': ['JavaScript', 'TypeScript', 'React', 'Vue', 'HTML5', 'CSS3'],
        'tools': ['Git', 'Webpack', 'Vite', 'Docker', 'Jenkins'],
        'backend': ['Node.js', 'Express', 'MongoDB', 'MySQL'],
        'others': ['UI/UX设计', '敏捷开发', '团队协作']
    },
    'awards': [
        {
            'name': '优秀员工奖',
            'organization': '字节跳动',
            'year': '2023',
            'description': '年度优秀员工，项目贡献突出'
        },
        {
            'name': '编程竞赛一等奖',
            'organization': '北京理工大学',
            'year': '2021',
            'description': '校级编程竞赛第一名'
        }
    ]
}

# 简历优化版本数据（从前端迁移）
optimization_versions = [
    {
        'id': 'version1',
        'title': '技术导向版',
        'description': '突出技术能力和项目经验',
        'score': 85,
        'highlights': ['技术栈完整', '项目描述详细', '代码能力突出'],
        'content': {
            'personalInfo': {
                'name': '',
                'phone': '',
                'email': '',
                'university': '',
                'major': '',
                'graduationDate': '2024年6月'
            },
            'education': '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 主修课程：数据结构、算法设计、软件工程',
            'experience': '暂无实习经历，建议完成相关实践项目',
            'projects': '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n• 使用微信小程序原生框架开发，实现物品发布、搜索、认领功能\n• 采用云开发模式，集成云数据库和云存储\n• 实现图片上传、地理位置定位、消息推送等核心功能\n• 用户量达到500+，日活跃用户50+',
            'skills': 'JavaScript, HTML/CSS, 微信小程序开发, 云开发, Git版本控制, 数据库设计',
            'awards': '校级三好学生、程序设计竞赛参与奖'
        }
    },
    {
        'id': 'version2',
        'title': '综合能力版',
        'description': '平衡技术与软技能展示',
        'score': 78,
        'highlights': ['全面发展', '团队协作', '学习能力强'],
        'content': {
            'personalInfo': {
                'name': '',
                'phone': '',
                'email': '',
                'university': '',
                'major': '',
                'graduationDate': '2024年6月'
            },
            'education': '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 主修课程：数据结构、算法设计、软件工程',
            'experience': '字节跳动 | 前端开发实习生 | 2023.06-2023.08\n• 参与抖音创作者平台功能开发，负责用户界面优化\n• 使用React和TypeScript开发，提升页面加载速度20%\n• 与产品经理和设计师协作，完成3个核心功能模块',
            'projects': '校园失物招领小程序 | 团队项目 | 2023.09-2023.11\n• 担任前端开发负责人，协调3人团队完成项目开发\n• 负责需求分析、技术选型和代码review\n• 项目获得校级创新创业大赛二等奖',
            'skills': 'JavaScript, HTML/CSS, 微信小程序, Git',
            'awards': '校级三好学生、程序设计竞赛参与奖'
        }
    },
    {
        'id': 'version3',
        'title': '潜力成长版',
        'description': '强调学习能力和发展潜力',
        'score': 72,
        'highlights': ['学习能力', '成长潜力', '基础扎实'],
        'content': {
            'personalInfo': {
                'name': '',
                'phone': '',
                'email': '',
                'university': '',
                'major': '',
                'graduationDate': '2024年6月'
            },
            'education': '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 专业排名: 前20%\n主修课程：数据结构(95)、算法设计(92)、软件工程(90)、数据库系统(88)\n获得奖学金：学业优秀奖学金(2022年)',
            'experience': '暂无实习经历，建议完成相关实践项目',
            'projects': '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n基于微信小程序开发，实现物品发布、搜索、认领功能',
            'skills': 'JavaScript, HTML/CSS, 微信小程序, Git',
            'awards': '校级三好学生、程序设计竞赛参与奖、学业优秀奖学金、优秀团员'
        }
    }
]

# 简历优化建议数据（从前端迁移）
resume_optimization_suggestions = [
    {
        'id': 'project-detail',
        'title': '丰富项目经历描述',
        'description': '你的项目经历可以更加详细，突出技术难点和解决方案',
        'impact': '预计提升简历竞争力15%',
        'optimizedContent': {
            'projects': '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n• 技术栈：微信小程序 + 云开发 + JavaScript\n• 核心功能：物品发布、智能搜索、位置匹配、消息推送\n• 技术亮点：实现图片压缩算法，减少存储成本40%\n• 用户反馈：帮助找回物品200+件，用户满意度95%'
        },
        'needsPractice': False
    },
    {
        'id': 'internship-experience',
        'title': '增加实习经历',
        'description': '建议完成一段相关实习，这将大大提升你的简历竞争力',
        'impact': '预计提升简历竞争力30%',
        'optimizedContent': {
            'experience': '推荐实习方向：前端开发、后端开发、产品助理\n建议实习时长：2-3个月\n重点关注：实际项目经验、团队协作、技术成长'
        },
        'needsPractice': True,
        'practiceType': 'internship'
    },
    {
        'id': 'skill-enhancement',
        'title': '技能栈优化',
        'description': '建议学习更多主流技术栈，提升技术广度',
        'impact': '预计提升简历竞争力20%',
        'optimizedContent': {
            'skills': 'JavaScript, HTML/CSS, 微信小程序, Git, React, Node.js, MySQL, Python'
        },
        'needsPractice': True,
        'practiceType': 'coding'
    }
]

# 基础简历内容模板（从前端迁移）
base_resume_template = {
    'personalInfo': {
        'name': '',
        'phone': '',
        'email': '',
        'university': '',
        'major': '',
        'graduationDate': '2024年6月'
    },
    'education': '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 主修课程：数据结构、算法设计、软件工程',
    'experience': '暂无实习经历，建议完成相关实践项目',
    'projects': '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n基于微信小程序开发，实现物品发布、搜索、认领功能',
    'skills': 'JavaScript, HTML/CSS, 微信小程序, Git',
    'awards': '校级三好学生、程序设计竞赛参与奖'
}

# 原有的简历版本数据
resume_versions = {
    'technical': {
        'title': '技术导向版本',
        'score': 92,
        'focus': '突出技术能力和项目经验',
        'modifications': {
            'summary': '资深前端开发工程师，精通React/Vue生态系统，具备全栈开发能力。在大型互联网公司有丰富的高并发系统开发经验，擅长性能优化和架构设计。',
            'skills_highlight': ['React生态系统', 'TypeScript', '性能优化', '微前端架构', 'Node.js全栈'],
            'project_emphasis': '技术难点和解决方案',
            'experience_focus': '技术成果和性能提升'
        }
    },
    'comprehensive': {
        'title': '综合能力版本',
        'score': 88,
        'focus': '平衡技术能力与软技能',
        'modifications': {
            'summary': '全面发展的前端工程师，不仅具备扎实的技术功底，还拥有优秀的团队协作和项目管理能力。能够独立负责产品从设计到上线的完整流程。',
            'leadership_highlight': ['团队协作', '项目管理', '跨部门沟通', '技术分享'],
            'business_impact': '业务价值和用户体验提升',
            'soft_skills': '沟通能力、学习能力、创新思维'
        }
    },
    'potential': {
        'title': '潜力展现版本',
        'score': 85,
        'focus': '强调学习能力和发展潜力',
        'modifications': {
            'summary': '快速成长的前端开发者，具备强烈的学习欲望和创新精神。在短时间内掌握多项新技术，并能将其应用到实际项目中创造价值。',
            'growth_trajectory': '技术成长轨迹和学习能力',
            'innovation_examples': '创新项目和技术探索',
            'future_goals': '职业规划和技术发展方向'
        }
    }
}

# 简历优化建议
optimization_suggestions = [
    {
        'id': 'keywords',
        'title': '关键词优化',
        'description': '根据目标职位添加相关技术关键词',
        'impact': 'high',
        'effort': 'low',
        'details': [
            '在技能部分添加热门技术栈',
            '在项目描述中使用行业术语',
            '突出与JD匹配的技能点'
        ],
        'practice': '分析目标公司的技术栈，调整简历中的技术关键词'
    },
    {
        'id': 'quantify',
        'title': '量化成果',
        'description': '用具体数字展示工作成果',
        'impact': 'high',
        'effort': 'medium',
        'details': [
            '性能提升百分比',
            '用户增长数据',
            '项目规模和影响范围'
        ],
        'practice': '回顾项目经历，收集具体的数据指标'
    },
    {
        'id': 'structure',
        'title': '结构优化',
        'description': '调整简历结构，突出重点信息',
        'impact': 'medium',
        'effort': 'low',
        'details': [
            '重要信息前置',
            '使用清晰的层次结构',
            '保持版面整洁'
        ],
        'practice': '重新排列简历各部分的顺序，突出核心竞争力'
    },
    {
        'id': 'storytelling',
        'title': '故事化表达',
        'description': '用STAR方法描述项目经历',
        'impact': 'high',
        'effort': 'high',
        'details': [
            'Situation: 项目背景',
            'Task: 承担任务',
            'Action: 具体行动',
            'Result: 最终结果'
        ],
        'practice': '重写项目描述，使用STAR框架组织内容'
    },
    {
        'id': 'customization',
        'title': '定制化调整',
        'description': '针对不同公司和职位定制简历',
        'impact': 'high',
        'effort': 'medium',
        'details': [
            '研究目标公司文化',
            '分析职位要求',
            '调整重点内容'
        ],
        'practice': '为每个目标职位准备专门的简历版本'
    }
]

# AI聊天初始化数据
ai_chat_initialization = {
    'welcome_message': '你好！我是你的简历优化助手。我可以帮你分析简历内容，提供个性化的优化建议。你想从哪个方面开始优化呢？',
    'quick_options': [
        {
            'text': '分析我的简历',
            'action': 'analyze_resume'
        },
        {
            'text': '优化项目描述',
            'action': 'optimize_projects'
        },
        {
            'text': '技能匹配建议',
            'action': 'skill_matching'
        },
        {
            'text': '面试准备指导',
            'action': 'interview_prep'
        }
    ],
    'conversation_starters': [
        '我的简历在技术栈方面有什么需要改进的吗？',
        '如何让我的项目经历更有说服力？',
        '针对前端开发岗位，我应该突出哪些技能？',
        '我的简历整体结构有什么问题吗？'
    ]
}

# 简历模板推荐
resume_templates = {
    'modern': {
        'name': '现代简约',
        'description': '简洁现代的设计风格，适合互联网公司',
        'features': ['清晰的层次结构', '现代化配色', '图标装饰'],
        'suitable_for': ['互联网公司', '创业公司', '设计相关职位']
    },
    'professional': {
        'name': '商务专业',
        'description': '传统商务风格，适合大型企业',
        'features': ['正式的版面设计', '经典配色', '重点突出'],
        'suitable_for': ['大型企业', '金融行业', '咨询公司']
    },
    'creative': {
        'name': '创意设计',
        'description': '富有创意的设计，适合设计师和创意工作',
        'features': ['独特的布局', '丰富的视觉元素', '个性化设计'],
        'suitable_for': ['设计师', '创意行业', '媒体公司']
    }
}