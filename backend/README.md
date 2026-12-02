# OfferGPT Backend API

这是 OfferGPT 前端项目的 Python Flask 后端 API 服务，提供所有前端所需的数据接口。

## 项目结构

```
backend/
├── app.py              # Flask 应用主文件
├── requirements.txt    # Python 依赖包
├── README.md          # 项目说明文档
└── data/              # 数据模块目录
    ├── __init__.py
    ├── users.py                    # 用户数据
    ├── projects.py                 # 项目数据
    ├── career_test.py             # 职业测评数据
    ├── resume_templates.py        # 简历模板数据
    ├── thesis_projects.py         # 毕业设计项目数据
    ├── job_navigation.py          # 职业导航数据
    ├── practice_environments.py   # 练习环境数据
    └── personal_center.py         # 个人中心数据
```

## 安装和运行

### 1. 安装依赖

```bash
cd backend
pip install -r requirements.txt
```

### 2. 启动服务

```bash
python app.py
```

服务将在 `http://localhost:5002` 启动。

## API 接口文档

### 用户相关

- `GET /api/users` - 获取所有用户列表
- `GET /api/users/<user_id>` - 获取指定用户信息

### 项目相关

- `GET /api/projects` - 获取所有项目列表
- `GET /api/projects?category=<category>` - 按分类筛选项目
- `GET /api/projects/<project_id>` - 获取指定项目详情

### 职业测评

- `GET /api/career-test/questions` - 获取测评题目
- `GET /api/career-test/categories` - 获取测评分类
- `POST /api/career-test/submit` - 提交测评答案并获取结果

### 简历模板

- `GET /api/resume-templates` - 获取简历模板列表
- `GET /api/resume-templates/categories` - 获取模板分类
- `GET /api/resume-templates/optimization` - 获取简历优化版本

### 毕业设计项目

- `GET /api/thesis-projects` - 获取毕业设计项目列表
- `GET /api/thesis-projects?category=<category>` - 按分类筛选项目
- `GET /api/thesis-projects/<project_id>` - 获取指定项目详情

### 职业导航

- `GET /api/job-navigation/categories` - 获取导航分类
- `GET /api/job-navigation/resume-tips` - 获取简历技巧
- `GET /api/job-navigation/hr-insights` - 获取HR视角
- `GET /api/job-navigation/ai-impact` - 获取AI影响分析
- `GET /api/job-navigation/positions` - 获取职位信息
- `GET /api/job-navigation/mock-interview` - 获取模拟面试信息

### 练习环境

- `GET /api/practice-environments` - 获取所有练习环境
- `GET /api/practice-environments/categories` - 获取环境分类
- `GET /api/practice-environments/templates` - 获取快速开始模板

### 个人中心

- `GET /api/personal-center/tasks` - 获取任务进度
- `GET /api/personal-center/stats` - 获取用户统计数据
- `GET /api/personal-center/ranking` - 获取排行榜
- `GET /api/personal-center/achievements` - 获取成就列表
- `GET /api/personal-center/learning-path` - 获取学习路径
- `GET /api/personal-center/activities` - 获取最近活动

## 数据说明

所有数据都是模拟数据，用于前端开发和测试。数据结构完全对应前端组件的需求，包括：

- 用户信息和个人资料
- 项目详情和代码示例
- 职业测评题目和结果分析
- 简历模板和优化建议
- 毕业设计项目推荐
- 职业导航和求职指导
- 开发环境配置
- 个人成长数据和排行榜

## 开发说明

- 使用 Flask 框架构建 RESTful API
- 支持 CORS 跨域请求
- 数据模块化管理，便于维护和扩展
- 包含完整的错误处理和参数验证
- 所有接口返回标准 JSON 格式

## 注意事项

1. 确保 Python 版本 >= 3.7
2. 建议使用虚拟环境管理依赖
3. 开发模式下会自动重载代码变更
4. 生产环境部署时需要关闭 debug 模式
