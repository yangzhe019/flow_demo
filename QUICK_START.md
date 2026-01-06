# 快速启动指南

## 🚀 5分钟快速开始

### 1. 确认环境

确保已安装：
- Node.js >= 16.x
- npm >= 7.x

检查版本：
```bash
node --version
npm --version
```

### 2. 安装依赖

```bash
cd /Users/yangzhe/work_station/flow_demo
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问：**http://localhost:5173**

## 📦 可用命令

| 命令 | 说明 |
|------|------|
| `npm install` | 安装项目依赖 |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |
| `npm run type-check` | TypeScript 类型检查 |

## 🎯 项目功能演示

### 功能1: 查看业务流程

- 左侧边栏显示完整的采购业务流程
- 不同颜色表示不同状态：
  - 🟢 绿色 = 已完成
  - 🔵 蓝色 = 进行中
  - ⚪ 灰色 = 待处理

### 功能2: 查看详情

- 右侧面板显示采购申请和寻源事件的详细信息
- 包含编号、公司、时间、金额等信息

### 功能3: 搜索订单

- 顶部搜索框可输入订单号
- 支持回车键搜索

### 功能4: 切换节点

- 点击左侧不同的流程节点
- 节点会高亮显示当前选中状态

## 🎨 界面预览

应用采用现代化深色主题设计：
- 深蓝色渐变背景
- 玻璃态卡片效果
- 流畅的动画过渡
- 响应式布局

## 📱 响应式支持

应用支持以下设备：
- 💻 桌面端（推荐 1920x1080 及以上）
- 📱 平板端（768px - 1024px）
- 📱 移动端（< 768px）

## 🔧 开发建议

### 修改数据

编辑 `src/data/mockData.ts` 文件来修改显示的数据：

```typescript
// 修改采购申请数据
export const purchaseRequestData: PurchaseRequest = {
  id: '1',
  requestNumber: 'PR250887000122',
  supplier: '你的公司名称',
  createTime: '2025-08-07 10:23:15',
  totalAmount: 5432.08,
  status: NodeStatus.COMPLETED
}
```

### 修改主题色

编辑 `src/assets/main.css` 文件中的 CSS 变量：

```css
:root {
  --color-primary: #00b4d8;  /* 改成你喜欢的颜色 */
}
```

### 添加新页面

1. 在 `src/views/` 创建新的 `.vue` 文件
2. 在 `src/router/index.ts` 添加路由配置
3. 在组件中使用 `<RouterLink>` 导航

## 🐛 常见问题

### Q: 端口被占用怎么办？

A: 修改 `vite.config.ts`：
```typescript
export default defineConfig({
  server: {
    port: 3000  // 改成其他端口
  }
})
```

### Q: 样式没有生效？

A: 确保 `src/main.ts` 中导入了 CSS：
```typescript
import './assets/main.css'
```

### Q: TypeScript 报错？

A: 运行类型检查：
```bash
npm run type-check
```

## 📚 下一步

- 📖 阅读 [README.md](./README.md) 了解完整文档
- 📋 查看 [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) 了解项目详情
- 🚀 参考 [deploy-to-tencent-cloud.md](./.agent/workflows/deploy-to-tencent-cloud.md) 进行部署

## 💡 提示

- 开发时打开浏览器的开发者工具（F12）可以看到更多信息
- 修改代码后会自动热更新，无需刷新浏览器
- 使用 Vue DevTools 扩展可以更好地调试 Vue 应用

## 🎉 开始开发吧！

现在你已经准备好开始开发了。祝你编码愉快！🚀
