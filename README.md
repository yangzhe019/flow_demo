# 采购全流程跟踪系统 (Purchase Order Tracking System)

一个现代化的采购订单全流程跟踪系统，基于 Vue 3 + TypeScript + Vite 构建。

## 📸 项目预览

![应用截图](/Users/yangzhe/.gemini/antigravity/brain/69624af3-b8ca-46d0-97e2-94b135ce4eb9/vue_flow_demo_page_load_1767681856390.png)

## ✨ 功能特性

- 🎨 **现代化UI设计** - 采用深色主题，配合渐变色和玻璃态效果
- 📊 **业务流程可视化** - 清晰展示采购全流程的各个节点
- 🔍 **智能搜索** - 快速查询采购订单信息
- 📱 **响应式布局** - 完美适配桌面端和移动端
- ⚡ **流畅动画** - 丰富的交互动画提升用户体验
- 🎯 **状态管理** - 实时显示各节点的完成状态

## 🏗️ 技术栈

- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **构建工具**: Vite
- **状态管理**: Pinia
- **路由**: Vue Router
- **样式**: CSS Variables + 现代CSS特性

## 📁 项目结构

```
flow_demo/
├── src/
│   ├── assets/          # 静态资源
│   │   └── main.css     # 全局样式和设计系统
│   ├── components/      # 组件
│   │   ├── AppHeader.vue       # 顶部导航栏
│   │   ├── FlowSidebar.vue     # 流程侧边栏
│   │   └── DetailPanel.vue     # 详情面板
│   ├── data/            # 数据
│   │   └── mockData.ts  # 模拟数据
│   ├── types/           # 类型定义
│   │   └── index.ts     # TypeScript类型
│   ├── views/           # 页面
│   │   └── TrackingView.vue    # 主页面
│   ├── router/          # 路由配置
│   ├── App.vue          # 根组件
│   └── main.ts          # 入口文件
├── public/              # 公共资源
├── index.html           # HTML模板
├── package.json         # 项目配置
└── vite.config.ts       # Vite配置
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `dist/` 目录下

### 预览生产构建

```bash
npm run preview
```

## 📦 部署到腾讯云

### 1. 构建静态文件

```bash
npm run build
```

### 2. 配置 Nginx

在腾讯云服务器上配置 Nginx：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/flow-demo/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 缓存静态资源
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3. 上传文件

将 `dist/` 目录下的所有文件上传到服务器的 `/var/www/flow-demo/dist/` 目录

```bash
# 使用 scp 上传
scp -r dist/* user@your-server:/var/www/flow-demo/dist/

# 或使用 rsync
rsync -avz dist/ user@your-server:/var/www/flow-demo/dist/
```

### 4. 重启 Nginx

```bash
sudo nginx -t  # 测试配置
sudo systemctl restart nginx  # 重启服务
```

## 🎨 设计系统

项目采用统一的设计系统，所有设计变量定义在 `src/assets/main.css` 中：

- **颜色**: 深色主题配色方案
- **间距**: 统一的间距系统
- **圆角**: 多级圆角定义
- **阴影**: 层次化阴影效果
- **动画**: 流畅的过渡动画

## 🔧 自定义配置

### 修改主题色

编辑 `src/assets/main.css` 中的 CSS 变量：

```css
:root {
  --color-primary: #00b4d8;  /* 主色调 */
  --color-primary-dark: #0096c7;
  --color-primary-light: #48cae4;
}
```

### 添加新的流程节点

编辑 `src/data/mockData.ts`，在 `flowNodes` 数组中添加新节点：

```typescript
{
  id: 'new-node',
  name: '新节点',
  nameEn: 'New Node',
  icon: '🎯',
  status: NodeStatus.PENDING,
  order: 10,
  count: 0
}
```

## 📝 待办事项

- [ ] 接入真实后端API
- [ ] 添加用户认证功能
- [ ] 实现详细的搜索功能
- [ ] 添加数据导出功能
- [ ] 支持多语言切换
- [ ] 添加单元测试

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👨‍💻 作者

Created with ❤️ by Antigravity AI
