# supabase-auth-app

这是一个基于 React + Vite + Supabase 的用户认证系统演示项目。

## 🚀 功能特性

- ✅ 用户注册和登录
- ✅ 邮箱验证
- ✅ 认证状态管理
- ✅ 路由保护
- ✅ 表单验证
- ✅ 响应式设计
- ✅ 现代化UI界面

## 🛠️ 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **认证服务**: Supabase
- **路由管理**: React Router DOM
- **状态管理**: React Context API
- **样式**: CSS3 + 渐变设计

## 📦 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量

创建 `.env` 文件并配置 Supabase 信息：

```env
VITE_SUPABASE_URL=你的supabase项目URL
VITE_SUPABASE_ANON_KEY=你的supabase匿名密钥
```

### 3. 启动开发服务器
```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动

### 4. 构建生产版本
```bash
npm run build
```

### 5. 预览生产构建
```bash
npm run preview
```

## 📁 项目结构

```
src/
├── components/Auth/          # 认证组件
│   ├── LoginForm.jsx         # 登录表单
│   ├── RegisterForm.jsx      # 注册表单
│   └── ProtectedRoute.jsx    # 路由保护
├── contexts/
│   └── AuthContext.jsx      # 认证状态管理
├── hooks/
│   └── useAuth.js           # 认证Hook
├── pages/
│   ├── AuthPage.jsx         # 认证页面
│   └── Dashboard.jsx        # 用户面板
├── services/
│   └── supabase.js          # Supabase客户端
├── styles/
│   └── global.css           # 全局样式
├── utils/
│   └── validation.js        # 表单验证
├── App.jsx                  # 主应用组件
└── main.jsx                 # 应用入口
```

## 🔧 Supabase 配置

1. 访问 [supabase.com](https://supabase.com) 创建新项目
2. 在项目设置中获取：
   - Project URL
   - anon public key
3. 将这些信息添加到 `.env` 文件中
4. 重启开发服务器

## 🎯 主要功能

### 用户认证
- 邮箱密码注册
- 邮箱密码登录
- 自动登出功能
- 会话状态管理

### 路由保护
- 未登录用户自动重定向到登录页
- 已登录用户无法访问登录页
- 保护的Dashboard页面

### 表单验证
- 邮箱格式验证
- 密码强度检查
- 实时错误提示
- 确认密码验证

### 用户界面
- 现代化渐变设计
- 响应式布局
- 加载状态指示
- 错误和成功消息提示

## 🚀 部署

项目可以部署到任何静态网站托管服务：

- **Vercel**: 直接连接GitHub仓库
- **Netlify**: 拖拽dist文件夹
- **GitHub Pages**: 使用GitHub Actions

## 📝 开发指南

### 添加新的认证功能
1. 在 `services/supabase.js` 中添加API方法
2. 在 `contexts/AuthContext.jsx` 中更新状态管理
3. 在 `hooks/useAuth.js` 中暴露新的方法
4. 创建相应的UI组件

### 自定义样式
- 主要样式在 `styles/global.css`
- 颜色主题可通过CSS变量修改
- 响应式断点已预设

## 🤝 贡献

欢迎提交 Issues 和 Pull Requests！

## 📄 许可证

MIT License
