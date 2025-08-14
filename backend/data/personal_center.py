# 个人中心数据
personal_center_data = {
    'task_progress': [
        {
            'id': 'career-test',
            'title': '完成职业测评',
            'description': '了解自己的职业倾向和能力特点',
            'status': 'completed',
            'progress': 100,
            'points': 50,
            'completedAt': '2024-01-15T10:30:00Z',
            'category': 'assessment',
            'icon': '📊',
            'difficulty': 'easy'
        },
        {
            'id': 'resume-upload',
            'title': '上传个人简历',
            'description': '上传简历以获得AI智能分析和优化建议',
            'status': 'completed',
            'progress': 100,
            'points': 30,
            'completedAt': '2024-01-14T16:45:00Z',
            'category': 'resume',
            'icon': '📄',
            'difficulty': 'easy'
        },
        {
            'id': 'resume-optimize',
            'title': '优化简历内容',
            'description': '根据AI建议优化简历，提升通过率',
            'status': 'in_progress',
            'progress': 60,
            'points': 80,
            'category': 'resume',
            'icon': '✨',
            'difficulty': 'medium',
            'nextStep': '完善项目经历描述'
        },
        {
            'id': 'project-complete',
            'title': '完成实战项目',
            'description': '完成至少一个完整的项目实战',
            'status': 'not_started',
            'progress': 0,
            'points': 150,
            'category': 'project',
            'icon': '🚀',
            'difficulty': 'hard',
            'estimatedTime': '3-5天'
        },
        {
            'id': 'mock-interview',
            'title': '参与模拟面试',
            'description': '通过AI模拟面试提升面试技巧',
            'status': 'locked',
            'progress': 0,
            'points': 100,
            'category': 'interview',
            'icon': '🎭',
            'difficulty': 'medium',
            'unlockCondition': '完成简历优化'
        },
        {
            'id': 'skill-assessment',
            'title': '技能水平测试',
            'description': '评估专业技能水平，获得能力报告',
            'status': 'not_started',
            'progress': 0,
            'points': 120,
            'category': 'assessment',
            'icon': '🎯',
            'difficulty': 'medium'
        }
    ],
    'user_stats': {
        'totalPoints': 80,
        'currentLevel': 2,
        'nextLevelPoints': 200,
        'completedTasks': 2,
        'totalTasks': 6,
        'studyDays': 15,
        'projectsCompleted': 0,
        'skillsAssessed': 1,
        'resumeScore': 75
    },
    'ranking_data': [
        {
            'rank': 1,
            'userId': 'user_001',
            'username': '代码小王子',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=user001',
            'points': 2850,
            'level': 15,
            'badge': '🏆',
            'university': '清华大学',
            'major': '计算机科学与技术',
            'isCurrentUser': False
        },
        {
            'rank': 2,
            'userId': 'user_002',
            'username': 'AI探索者',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=user002',
            'points': 2720,
            'level': 14,
            'badge': '🥈',
            'university': '北京大学',
            'major': '人工智能',
            'isCurrentUser': False
        },
        {
            'rank': 3,
            'userId': 'user_003',
            'username': '前端大师',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=user003',
            'points': 2650,
            'level': 13,
            'badge': '🥉',
            'university': '上海交通大学',
            'major': '软件工程',
            'isCurrentUser': False
        },
        {
            'rank': 4,
            'userId': 'user_004',
            'username': '算法达人',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=user004',
            'points': 2480,
            'level': 12,
            'badge': '🎖️',
            'university': '浙江大学',
            'major': '计算机科学与技术',
            'isCurrentUser': False
        },
        {
            'rank': 5,
            'userId': 'user_005',
            'username': '全栈工程师',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=user005',
            'points': 2350,
            'level': 11,
            'badge': '🏅',
            'university': '复旦大学',
            'major': '软件工程',
            'isCurrentUser': False
        },
        {
            'rank': 15,
            'userId': 'current_user',
            'username': '张三',
            'avatar': 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
            'points': 80,
            'level': 2,
            'badge': '🌟',
            'university': '北京理工大学',
            'major': '计算机科学与技术',
            'isCurrentUser': True
        }
    ],
    'achievements': [
        {
            'id': 'first_login',
            'title': '初来乍到',
            'description': '完成首次登录',
            'icon': '👋',
            'unlocked': True,
            'unlockedAt': '2024-01-10T09:00:00Z',
            'points': 10
        },
        {
            'id': 'resume_uploaded',
            'title': '简历达人',
            'description': '成功上传个人简历',
            'icon': '📄',
            'unlocked': True,
            'unlockedAt': '2024-01-14T16:45:00Z',
            'points': 20
        },
        {
            'id': 'test_completed',
            'title': '测评专家',
            'description': '完成职业能力测评',
            'icon': '📊',
            'unlocked': True,
            'unlockedAt': '2024-01-15T10:30:00Z',
            'points': 30
        },
        {
            'id': 'project_master',
            'title': '项目大师',
            'description': '完成第一个实战项目',
            'icon': '🚀',
            'unlocked': False,
            'points': 100
        },
        {
            'id': 'interview_ace',
            'title': '面试高手',
            'description': '模拟面试获得优秀评价',
            'icon': '🎭',
            'unlocked': False,
            'points': 80
        },
        {
            'id': 'skill_expert',
            'title': '技能专家',
            'description': '技能测试达到专家级别',
            'icon': '🎯',
            'unlocked': False,
            'points': 120
        }
    ],
    'learning_path': {
        'currentPath': 'frontend_developer',
        'pathName': '前端开发工程师',
        'progress': 25,
        'totalSteps': 8,
        'completedSteps': 2,
        'steps': [
            {
                'id': 'basics',
                'title': 'HTML/CSS 基础',
                'status': 'completed',
                'progress': 100
            },
            {
                'id': 'javascript',
                'title': 'JavaScript 核心',
                'status': 'completed',
                'progress': 100
            },
            {
                'id': 'framework',
                'title': '前端框架 (React/Vue)',
                'status': 'in_progress',
                'progress': 60
            },
            {
                'id': 'tools',
                'title': '开发工具链',
                'status': 'not_started',
                'progress': 0
            },
            {
                'id': 'project',
                'title': '实战项目',
                'status': 'not_started',
                'progress': 0
            },
            {
                'id': 'optimization',
                'title': '性能优化',
                'status': 'not_started',
                'progress': 0
            },
            {
                'id': 'testing',
                'title': '测试与调试',
                'status': 'not_started',
                'progress': 0
            },
            {
                'id': 'deployment',
                'title': '部署与运维',
                'status': 'not_started',
                'progress': 0
            }
        ]
    },
    'recent_activities': [
        {
            'id': 'activity_001',
            'type': 'test_completed',
            'title': '完成了职业测评',
            'description': '获得了50积分奖励',
            'timestamp': '2024-01-15T10:30:00Z',
            'icon': '📊',
            'points': 50
        },
        {
            'id': 'activity_002',
            'type': 'resume_uploaded',
            'title': '上传了个人简历',
            'description': '简历分析报告已生成',
            'timestamp': '2024-01-14T16:45:00Z',
            'icon': '📄',
            'points': 30
        },
        {
            'id': 'activity_003',
            'type': 'level_up',
            'title': '等级提升',
            'description': '恭喜升级到 Lv.2',
            'timestamp': '2024-01-14T16:50:00Z',
            'icon': '⬆️',
            'points': 0
        },
        {
            'id': 'activity_004',
            'type': 'first_login',
            'title': '首次登录',
            'description': '欢迎加入 OfferGPT！',
            'timestamp': '2024-01-10T09:00:00Z',
            'icon': '👋',
            'points': 10
        }
    ]
}