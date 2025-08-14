# 面试准备数据
interview_data = {
    'questions': [
        {
            'id': '1',
            'category': '技术基础',
            'question': '请解释JavaScript中的闭包概念',
            'answer': '闭包是指有权访问另一个函数作用域中变量的函数。闭包的特点是可以访问外部函数的变量，即使外部函数已经执行完毕。',
            'difficulty': 'medium',
            'completed': True
        },
        {
            'id': '2',
            'category': '项目经验',
            'question': '描述一个你最有挑战性的项目',
            'answer': '在我的毕业设计项目中，我开发了一个实时聊天应用。最大的挑战是处理高并发连接和消息的实时传输...',
            'difficulty': 'hard',
            'completed': False
        },
        {
            'id': '3',
            'category': '算法题',
            'question': '如何实现一个LRU缓存？',
            'answer': '可以使用哈希表+双向链表的数据结构来实现LRU缓存，哈希表保证O(1)的查找时间，双向链表保证O(1)的插入和删除。',
            'difficulty': 'hard',
            'completed': False
        },
        {
            'id': '4',
            'category': '行为面试',
            'question': '你如何处理工作中的压力？',
            'answer': '我会通过合理的时间管理、优先级排序和适当的休息来处理工作压力。同时，我会主动与团队沟通，寻求帮助和支持。',
            'difficulty': 'easy',
            'completed': True
        },
        {
            'id': '5',
            'category': '技术基础',
            'question': 'React中的虚拟DOM是什么？',
            'answer': '虚拟DOM是React在内存中维护的一个轻量级的JavaScript对象，它描述了真实DOM的结构。通过diff算法比较虚拟DOM的变化，React可以高效地更新真实DOM。',
            'difficulty': 'medium',
            'completed': False
        }
    ],
    'mock_sessions': [
        {
            'id': '1',
            'title': '前端开发基础面试',
            'duration': '30分钟',
            'questions': 15,
            'difficulty': '中等',
            'description': '涵盖HTML、CSS、JavaScript基础知识'
        },
        {
            'id': '2',
            'title': 'React框架深度面试',
            'duration': '45分钟',
            'questions': 20,
            'difficulty': '困难',
            'description': '深入React生态系统，包括Hooks、状态管理等'
        },
        {
            'id': '3',
            'title': '算法与数据结构',
            'duration': '60分钟',
            'questions': 10,
            'difficulty': '困难',
            'description': '常见算法题和数据结构实现'
        },
        {
            'id': '4',
            'title': '行为面试专项',
            'duration': '25分钟',
            'questions': 8,
            'difficulty': '简单',
            'description': '软技能和团队协作能力评估'
        }
    ],
    'categories': [
        {'id': 'all', 'name': '全部', 'count': 5},
        {'id': '技术基础', 'name': '技术基础', 'count': 2},
        {'id': '项目经验', 'name': '项目经验', 'count': 1},
        {'id': '算法题', 'name': '算法题', 'count': 1},
        {'id': '行为面试', 'name': '行为面试', 'count': 1}
    ]
}