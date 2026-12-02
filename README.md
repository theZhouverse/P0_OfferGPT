# OfferGPT - AI职业规划助手

一个基于React和TypeScript开发的AI职业规划助手应用，帮助用户进行简历分析、项目推荐、论文指导和求职准备。

## 功能特性

- 🤖 **AI助手**: 智能对话助手，提供个性化建议
- 📄 **简历分析**: 上传简历进行智能分析和优化建议
- 🚀 **项目推荐**: 基于技能评估推荐合适的项目
- 📚 **论文指导**: 研究方向推荐和论文建议
- 💼 **求职准备**: 职位推荐和面试准备

## 技术栈

- **前端框架**: React 18 + TypeScript
- **样式**: Tailwind CSS
- **路由**: React Router
- **构建工具**: Create React App
- **动画**: Framer Motion

## 项目结构

```
src/
├── components/           # 组件目录
│   ├── common/          # 公共组件
│   │   ├── Header.tsx   # 头部导航
│   │   ├── Sidebar.tsx  # 侧边栏
│   │   └── AIAssistant.tsx # AI助手
│   ├── home/            # 首页组件
│   ├── login/           # 登录组件
│   ├── resume/          # 简历相关组件
│   ├── project/         # 项目相关组件
│   ├── thesis/          # 论文相关组件
│   ├── job/             # 求职相关组件
│   └── profile/         # 个人资料组件
├── App.tsx              # 主应用组件
├── index.tsx            # 应用入口
└── index.css            # 全局样式
```

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发环境

在一个终端启动 Flask API，默认地址为 `http://localhost:5002/api`。

```bash
cd backend
python -m pip install -r requirements.txt
python app.py
```

在另一个终端从项目根目录启动前端。

```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 构建生产版本

```bash
npm run build
```

前端默认部署在站点根路径。静态托管需将前端路由回退到 `index.html`，以支持直接打开或刷新详情页。

生产构建默认访问同源的 `/api`，部署时可将该路径转发至 Flask。如果 Flask API 部署在单独的域名上，在构建环境中设置 `REACT_APP_API_BASE_URL`，值须包含 `/api`，例如 `https://api.example.com/api`。在本机预览生产构建时，也可用此变量指定本机的 Flask 地址。修改变量后需要重新构建。

## 开发说明

- 项目使用TypeScript进行类型安全开发
- 采用Tailwind CSS进行样式管理
- 组件化开发，便于维护和扩展
- 响应式设计，支持多种设备

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。
