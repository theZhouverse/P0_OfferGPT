# 面试准备数据

# 面试问题数据
interview_questions_data = {
    'technical': [
        {
            'id': 1,
            'question': '请解释JavaScript中的闭包概念',
            'answer': '闭包是指有权访问另一个函数作用域中变量的函数。闭包的特点是：1. 函数嵌套函数；2. 内部函数可以引用外部函数的参数和变量；3. 参数和变量不会被垃圾回收机制回收。',
            'category': 'JavaScript',
            'difficulty': 'medium',
            'tags': ['闭包', '作用域', '内存管理']
        },
        {
            'id': 2,
            'question': '什么是React的虚拟DOM？它的优势是什么？',
            'answer': '虚拟DOM是React在内存中维护的一个JavaScript对象，用来描述真实DOM的结构。优势包括：1. 提高性能，通过diff算法减少DOM操作；2. 跨浏览器兼容；3. 便于服务端渲染；4. 更好的开发体验。',
            'category': 'React',
            'difficulty': 'medium',
            'tags': ['虚拟DOM', '性能优化', 'diff算法']
        },
        {
            'id': 3,
            'question': '解释CSS盒模型',
            'answer': 'CSS盒模型描述了元素在页面中所占空间的计算方式。包括：content（内容）、padding（内边距）、border（边框）、margin（外边距）。有标准盒模型和IE盒模型两种，可通过box-sizing属性控制。',
            'category': 'CSS',
            'difficulty': 'easy',
            'tags': ['盒模型', '布局', 'box-sizing']
        },
        {
            'id': 4,
            'question': '什么是HTTP状态码？常见的有哪些？',
            'answer': 'HTTP状态码是服务器响应客户端请求时返回的三位数字代码。常见的有：200（成功）、301/302（重定向）、400（客户端错误）、401（未授权）、404（未找到）、500（服务器错误）。',
            'category': 'HTTP',
            'difficulty': 'easy',
            'tags': ['HTTP', '状态码', '网络协议']
        },
        {
            'id': 5,
            'question': '解释数据库的ACID特性',
            'answer': 'ACID是数据库事务的四个基本特性：Atomicity（原子性）- 事务要么全部完成要么全部不完成；Consistency（一致性）- 事务执行前后数据库状态一致；Isolation（隔离性）- 并发事务互不干扰；Durability（持久性）- 事务提交后数据永久保存。',
            'category': '数据库',
            'difficulty': 'medium',
            'tags': ['ACID', '事务', '数据库理论']
        },
        {
            'id': 6,
            'question': '什么是RESTful API？它的设计原则是什么？',
            'answer': 'RESTful API是基于REST架构风格的Web API设计。设计原则包括：1. 使用HTTP方法（GET、POST、PUT、DELETE）；2. 资源导向的URL设计；3. 无状态通信；4. 统一接口；5. 分层系统；6. 可缓存性。',
            'category': 'API设计',
            'difficulty': 'medium',
            'tags': ['REST', 'API', 'HTTP方法']
        }
    ],
    'behavioral': [
        {
            'id': 7,
            'question': '请介绍一下你最有挑战性的项目经历',
            'answer': '建议使用STAR方法回答：Situation（情况）、Task（任务）、Action（行动）、Result（结果）。重点描述遇到的技术难题、解决思路、团队协作和最终成果。',
            'category': '项目经验',
            'difficulty': 'medium',
            'tags': ['项目经验', 'STAR方法', '问题解决']
        },
        {
            'id': 8,
            'question': '你如何处理工作中的压力？',
            'answer': '可以从以下几个方面回答：1. 时间管理和优先级排序；2. 与团队沟通寻求帮助；3. 分解大任务为小任务；4. 保持学习和技能提升；5. 适当的休息和调节。',
            'category': '压力管理',
            'difficulty': 'easy',
            'tags': ['压力管理', '时间管理', '团队协作']
        },
        {
            'id': 9,
            'question': '为什么选择我们公司？',
            'answer': '回答要点：1. 对公司业务和文化的了解；2. 个人职业规划与公司发展的匹配；3. 对技术栈和团队的认同；4. 学习和成长机会；5. 具体的贡献价值。',
            'category': '求职动机',
            'difficulty': 'medium',
            'tags': ['求职动机', '公司了解', '职业规划']
        }
    ]
}

# 模拟面试会话数据
mock_interview_sessions = [
    {
        'id': 'session_1',
        'title': '前端开发技术面试',
        'type': 'technical',
        'duration': 45,
        'questions': 8,
        'difficulty': 'medium',
        'status': 'completed',
        'score': 85,
        'date': '2024-01-15',
        'feedback': '技术基础扎实，需要加强算法和数据结构的理解',
        'categories': ['JavaScript', 'React', 'CSS']
    },
    {
        'id': 'session_2', 
        'title': '行为面试模拟',
        'type': 'behavioral',
        'duration': 30,
        'questions': 5,
        'difficulty': 'easy',
        'status': 'completed',
        'score': 78,
        'date': '2024-01-12',
        'feedback': '表达清晰，建议多准备具体的项目案例',
        'categories': ['项目经验', '团队协作']
    },
    {
        'id': 'session_3',
        'title': '全栈开发综合面试',
        'type': 'comprehensive',
        'duration': 60,
        'questions': 12,
        'difficulty': 'hard',
        'status': 'in_progress',
        'score': None,
        'date': '2024-01-20',
        'feedback': None,
        'categories': ['前端', '后端', '数据库', '系统设计']
    }
]

# 面试分类数据
interview_categories = [
    {
        'id': 'frontend',
        'name': '前端开发',
        'icon': '💻',
        'description': '前端技术栈相关问题',
        'count': 45,
        'subcategories': ['JavaScript', 'React', 'Vue', 'CSS', 'HTML']
    },
    {
        'id': 'backend',
        'name': '后端开发',
        'icon': '⚙️',
        'description': '后端技术和架构问题',
        'count': 38,
        'subcategories': ['Java', 'Python', 'Node.js', '数据库', 'API设计']
    },
    {
        'id': 'algorithm',
        'name': '算法与数据结构',
        'icon': '🧮',
        'description': '编程算法和数据结构题目',
        'count': 52,
        'subcategories': ['排序算法', '树结构', '图算法', '动态规划', '贪心算法']
    },
    {
        'id': 'system_design',
        'name': '系统设计',
        'icon': '🏗️',
        'description': '大型系统架构设计问题',
        'count': 25,
        'subcategories': ['分布式系统', '缓存策略', '数据库设计', '负载均衡', '微服务']
    },
    {
        'id': 'behavioral',
        'name': '行为面试',
        'icon': '🤝',
        'description': '软技能和行为表现评估',
        'count': 30,
        'subcategories': ['团队协作', '项目经验', '问题解决', '领导力', '沟通能力']
    }
]

# 面试技巧和建议
interview_tips = {
    'preparation': [
        '研究目标公司的业务和技术栈',
        '准备常见技术问题的答案',
        '整理项目经验和成果',
        '练习编程题和算法题',
        '准备行为面试的STAR案例'
    ],
    'during_interview': [
        '保持自信和积极的态度',
        '仔细听题，确认理解后再回答',
        '思路清晰，逻辑性强',
        '遇到不会的问题诚实说明',
        '主动提问展现对公司的兴趣'
    ],
    'technical_tips': [
        '先理解问题再开始编码',
        '考虑边界条件和异常情况',
        '优化时间和空间复杂度',
        '写出可读性强的代码',
        '测试和验证解决方案'
    ]
}