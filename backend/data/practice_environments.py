# 练习环境数据
practice_environments_data = {
    'categories': [
        {'id': 'all', 'name': '全部环境', 'count': 12},
        {'id': 'frontend', 'name': '前端开发', 'count': 4},
        {'id': 'backend', 'name': '后端开发', 'count': 3},
        {'id': 'mobile', 'name': '移动开发', 'count': 2},
        {'id': 'ai', 'name': 'AI/机器学习', 'count': 2},
        {'id': 'database', 'name': '数据库', 'count': 1}
    ],
    'environments': [
        {
            'id': 'react-dev',
            'name': 'React 开发环境',
            'description': '完整的 React 开发环境，包含 TypeScript、Tailwind CSS 等现代前端工具链',
            'category': 'frontend',
            'icon': '⚛️',
            'status': 'available',
            'setupTime': '30秒',
            'features': [
                'React 18 + TypeScript',
                'Vite 构建工具',
                'Tailwind CSS',
                'ESLint + Prettier',
                'React Router',
                'Axios HTTP 客户端'
            ],
            'preInstalled': [
                'Node.js 18+',
                'npm/yarn',
                'VS Code 扩展包',
                'Chrome DevTools'
            ],
            'usageCount': 1250,
            'rating': 4.8,
            'lastUpdated': '2024-01-15'
        },
        {
            'id': 'vue-dev',
            'name': 'Vue.js 开发环境',
            'description': 'Vue 3 + Composition API 开发环境，支持 TypeScript 和现代前端工具',
            'category': 'frontend',
            'icon': '💚',
            'status': 'available',
            'setupTime': '25秒',
            'features': [
                'Vue 3 + Composition API',
                'TypeScript 支持',
                'Vite 构建工具',
                'Vue Router 4',
                'Pinia 状态管理',
                'Element Plus UI'
            ],
            'preInstalled': [
                'Node.js 18+',
                'Vue CLI',
                'Vue DevTools',
                'VS Code Vue 扩展'
            ],
            'usageCount': 980,
            'rating': 4.7,
            'lastUpdated': '2024-01-12'
        },
        {
            'id': 'angular-dev',
            'name': 'Angular 开发环境',
            'description': '企业级 Angular 开发环境，包含完整的 Angular CLI 工具链',
            'category': 'frontend',
            'icon': '🅰️',
            'status': 'available',
            'setupTime': '45秒',
            'features': [
                'Angular 17',
                'TypeScript',
                'Angular CLI',
                'RxJS',
                'Angular Material',
                'Karma + Jasmine 测试'
            ],
            'preInstalled': [
                'Node.js 18+',
                'Angular CLI',
                'Chrome DevTools',
                'Angular DevTools'
            ],
            'usageCount': 650,
            'rating': 4.5,
            'lastUpdated': '2024-01-10'
        },
        {
            'id': 'vanilla-js',
            'name': '原生 JavaScript 环境',
            'description': '纯 JavaScript 开发环境，适合学习基础知识和算法练习',
            'category': 'frontend',
            'icon': '🟨',
            'status': 'available',
            'setupTime': '10秒',
            'features': [
                '现代 JavaScript (ES2023)',
                'HTML5 + CSS3',
                'Web APIs',
                'Module 支持',
                '实时预览',
                '控制台调试'
            ],
            'preInstalled': [
                '现代浏览器',
                'Live Server',
                'JavaScript 调试工具'
            ],
            'usageCount': 2100,
            'rating': 4.6,
            'lastUpdated': '2024-01-08'
        },
        {
            'id': 'spring-boot',
            'name': 'Spring Boot 环境',
            'description': 'Java Spring Boot 微服务开发环境，包含常用中间件',
            'category': 'backend',
            'icon': '🍃',
            'status': 'available',
            'setupTime': '60秒',
            'features': [
                'Spring Boot 3.x',
                'Spring Security',
                'Spring Data JPA',
                'MySQL 数据库',
                'Redis 缓存',
                'Maven 构建工具'
            ],
            'preInstalled': [
                'OpenJDK 17',
                'Maven',
                'MySQL 8.0',
                'Redis',
                'IntelliJ IDEA CE'
            ],
            'usageCount': 890,
            'rating': 4.9,
            'lastUpdated': '2024-01-14'
        },
        {
            'id': 'django-env',
            'name': 'Django 开发环境',
            'description': 'Python Django Web 开发环境，包含常用库和工具',
            'category': 'backend',
            'icon': '🐍',
            'status': 'available',
            'setupTime': '40秒',
            'features': [
                'Django 4.x',
                'Django REST Framework',
                'PostgreSQL 数据库',
                'Celery 任务队列',
                'Redis',
                'Django Debug Toolbar'
            ],
            'preInstalled': [
                'Python 3.11',
                'pip + virtualenv',
                'PostgreSQL',
                'Redis',
                'VS Code Python 扩展'
            ],
            'usageCount': 720,
            'rating': 4.7,
            'lastUpdated': '2024-01-11'
        },
        {
            'id': 'nodejs-env',
            'name': 'Node.js 后端环境',
            'description': 'Node.js + Express 后端开发环境，支持 TypeScript',
            'category': 'backend',
            'icon': '🟢',
            'status': 'available',
            'setupTime': '35秒',
            'features': [
                'Node.js 18+',
                'Express.js',
                'TypeScript',
                'MongoDB',
                'JWT 认证',
                'Nodemon 热重载'
            ],
            'preInstalled': [
                'Node.js 18+',
                'npm/yarn',
                'MongoDB',
                'Postman',
                'VS Code Node 扩展'
            ],
            'usageCount': 1100,
            'rating': 4.8,
            'lastUpdated': '2024-01-13'
        },
        {
            'id': 'react-native',
            'name': 'React Native 环境',
            'description': 'React Native 移动应用开发环境，支持 iOS 和 Android',
            'category': 'mobile',
            'icon': '📱',
            'status': 'available',
            'setupTime': '90秒',
            'features': [
                'React Native 0.72+',
                'Expo CLI',
                'TypeScript 支持',
                'React Navigation',
                'Native Base UI',
                'Metro 打包工具'
            ],
            'preInstalled': [
                'Node.js 18+',
                'Expo CLI',
                'Android Studio',
                'Xcode (macOS)',
                'React Native Debugger'
            ],
            'usageCount': 450,
            'rating': 4.4,
            'lastUpdated': '2024-01-09'
        },
        {
            'id': 'flutter-env',
            'name': 'Flutter 开发环境',
            'description': 'Flutter 跨平台移动应用开发环境',
            'category': 'mobile',
            'icon': '🦋',
            'status': 'available',
            'setupTime': '75秒',
            'features': [
                'Flutter 3.x',
                'Dart 语言',
                'Material Design',
                'Cupertino 组件',
                'Hot Reload',
                'Flutter DevTools'
            ],
            'preInstalled': [
                'Flutter SDK',
                'Dart SDK',
                'Android Studio',
                'VS Code Flutter 扩展',
                'Flutter Inspector'
            ],
            'usageCount': 380,
            'rating': 4.6,
            'lastUpdated': '2024-01-07'
        },
        {
            'id': 'python-ml',
            'name': 'Python 机器学习环境',
            'description': '完整的 Python 机器学习开发环境，包含主流 ML 库',
            'category': 'ai',
            'icon': '🤖',
            'status': 'available',
            'setupTime': '120秒',
            'features': [
                'Python 3.11',
                'Jupyter Notebook',
                'NumPy + Pandas',
                'Scikit-learn',
                'TensorFlow',
                'PyTorch'
            ],
            'preInstalled': [
                'Python 3.11',
                'Anaconda',
                'Jupyter Lab',
                'CUDA 支持',
                'VS Code Python 扩展'
            ],
            'usageCount': 680,
            'rating': 4.9,
            'lastUpdated': '2024-01-16'
        },
        {
            'id': 'tensorflow-env',
            'name': 'TensorFlow 深度学习环境',
            'description': '专业的 TensorFlow 深度学习开发环境，支持 GPU 加速',
            'category': 'ai',
            'icon': '🧠',
            'status': 'available',
            'setupTime': '150秒',
            'features': [
                'TensorFlow 2.x',
                'Keras API',
                'TensorBoard',
                'CUDA + cuDNN',
                'OpenCV',
                'Matplotlib + Seaborn'
            ],
            'preInstalled': [
                'Python 3.11',
                'TensorFlow GPU',
                'Jupyter Lab',
                'NVIDIA 驱动',
                'TensorBoard'
            ],
            'usageCount': 320,
            'rating': 4.8,
            'lastUpdated': '2024-01-15'
        },
        {
            'id': 'mysql-env',
            'name': 'MySQL 数据库环境',
            'description': 'MySQL 数据库学习和开发环境，包含管理工具',
            'category': 'database',
            'icon': '🗄️',
            'status': 'available',
            'setupTime': '45秒',
            'features': [
                'MySQL 8.0',
                'phpMyAdmin',
                'MySQL Workbench',
                '示例数据库',
                'SQL 练习题库',
                '性能监控工具'
            ],
            'preInstalled': [
                'MySQL Server 8.0',
                'MySQL Workbench',
                'phpMyAdmin',
                'DBeaver',
                '示例数据集'
            ],
            'usageCount': 950,
            'rating': 4.7,
            'lastUpdated': '2024-01-12'
        }
    ],
    'quick_start_templates': [
        {
            'id': 'todo-app',
            'name': 'Todo 应用模板',
            'description': '经典的待办事项应用，适合学习 CRUD 操作',
            'environments': ['react-dev', 'vue-dev', 'vanilla-js'],
            'difficulty': 'beginner',
            'estimatedTime': '2-4小时'
        },
        {
            'id': 'blog-system',
            'name': '博客系统模板',
            'description': '完整的博客系统，包含前后端和数据库',
            'environments': ['spring-boot', 'django-env', 'nodejs-env'],
            'difficulty': 'intermediate',
            'estimatedTime': '1-2天'
        },
        {
            'id': 'ecommerce-app',
            'name': '电商应用模板',
            'description': '电商平台核心功能，适合学习复杂业务逻辑',
            'environments': ['react-dev', 'spring-boot', 'mysql-env'],
            'difficulty': 'advanced',
            'estimatedTime': '3-5天'
        }
    ]
}