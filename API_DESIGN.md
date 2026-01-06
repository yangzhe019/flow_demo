# 后端 API 设计文档

## 📋 概述

本文档定义了采购全流程跟踪系统的后端 API 接口规范。

## 🌐 基础信息

- **Base URL**: `http://your-domain.com/api/v1`
- **认证方式**: JWT Token
- **数据格式**: JSON
- **字符编码**: UTF-8

## 🔐 认证

所有需要认证的接口都需要在请求头中携带 Token：

```
Authorization: Bearer <token>
```

### 登录

**POST** `/auth/login`

请求体：
```json
{
  "username": "string",
  "password": "string"
}
```

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "username": "admin",
      "name": "管理员",
      "role": "admin"
    }
  }
}
```

## 📊 采购申请 (Purchase Request)

### 1. 获取采购申请列表

**GET** `/purchase-requests`

查询参数：
- `page`: 页码（默认 1）
- `pageSize`: 每页数量（默认 20）
- `status`: 状态筛选
- `keyword`: 搜索关键词

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 100,
    "page": 1,
    "pageSize": 20,
    "items": [
      {
        "id": "1",
        "requestNumber": "PR250887000122",
        "supplier": "贝壳视原(重庆)信息技术有限公司",
        "createTime": "2025-08-07 10:23:15",
        "totalAmount": 5432.08,
        "status": "completed"
      }
    ]
  }
}
```

### 2. 获取采购申请详情

**GET** `/purchase-requests/:id`

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "1",
    "requestNumber": "PR250887000122",
    "supplier": "贝壳视原(重庆)信息技术有限公司",
    "createTime": "2025-08-07 10:23:15",
    "updateTime": "2025-08-07 15:30:00",
    "totalAmount": 5432.08,
    "status": "completed",
    "items": [
      {
        "id": "1",
        "productName": "办公桌",
        "quantity": 10,
        "unitPrice": 500.00,
        "totalPrice": 5000.00
      }
    ],
    "attachments": [
      {
        "id": "1",
        "name": "采购申请表.pdf",
        "url": "https://example.com/files/xxx.pdf",
        "size": 102400
      }
    ]
  }
}
```

### 3. 创建采购申请

**POST** `/purchase-requests`

请求体：
```json
{
  "supplier": "公司名称",
  "items": [
    {
      "productName": "产品名称",
      "quantity": 10,
      "unitPrice": 100.00
    }
  ],
  "attachments": ["file_id_1", "file_id_2"]
}
```

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "2",
    "requestNumber": "PR250887000123"
  }
}
```

### 4. 更新采购申请

**PUT** `/purchase-requests/:id`

请求体：同创建接口

### 5. 删除采购申请

**DELETE** `/purchase-requests/:id`

## 🔍 寻源事件 (Sourcing Event)

### 1. 获取寻源事件列表

**GET** `/sourcing-events`

查询参数：同采购申请

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 50,
    "page": 1,
    "pageSize": 20,
    "items": [
      {
        "id": "1",
        "eventNumber": "SE250887000122",
        "eventName": "办公用品采购寻源",
        "createTime": "2025-08-08 14:30:00",
        "participants": 5,
        "status": "in_progress"
      }
    ]
  }
}
```

### 2. 获取寻源事件详情

**GET** `/sourcing-events/:id`

### 3. 创建寻源事件

**POST** `/sourcing-events`

### 4. 更新寻源事件

**PUT** `/sourcing-events/:id`

### 5. 删除寻源事件

**DELETE** `/sourcing-events/:id`

## 📄 合同 (Contract)

### 1. 获取合同列表

**GET** `/contracts`

### 2. 获取合同详情

**GET** `/contracts/:id`

### 3. 创建合同

**POST** `/contracts`

### 4. 更新合同

**PUT** `/contracts/:id`

### 5. 删除合同

**DELETE** `/contracts/:id`

## 📦 订单 (Order)

### 1. 获取订单列表

**GET** `/orders`

### 2. 获取订单详情

**GET** `/orders/:id`

### 3. 创建订单

**POST** `/orders`

### 4. 更新订单

**PUT** `/orders/:id`

### 5. 删除订单

**DELETE** `/orders/:id`

## 🚚 发货单 (Delivery Note)

### 1. 获取发货单列表

**GET** `/delivery-notes`

### 2. 获取发货单详情

**GET** `/delivery-notes/:id`

### 3. 创建发货单

**POST** `/delivery-notes`

## 📥 收货单 (Receipt Note)

### 1. 获取收货单列表

**GET** `/receipt-notes`

### 2. 获取收货单详情

**GET** `/receipt-notes/:id`

### 3. 创建收货单

**POST** `/receipt-notes`

## ↩️ 退货单 (Return Note)

### 1. 获取退货单列表

**GET** `/return-notes`

### 2. 获取退货单详情

**GET** `/return-notes/:id`

### 3. 创建退货单

**POST** `/return-notes`

## 💰 结算 (Settlement)

### 1. 获取结算列表

**GET** `/settlements`

### 2. 获取结算详情

**GET** `/settlements/:id`

### 3. 创建结算

**POST** `/settlements`

## 💳 付款 (Payment)

### 1. 获取付款列表

**GET** `/payments`

### 2. 获取付款详情

**GET** `/payments/:id`

### 3. 创建付款

**POST** `/payments`

## 📊 流程跟踪 (Flow Tracking)

### 获取完整流程信息

**GET** `/flow-tracking/:requestNumber`

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "requestNumber": "PR250887000122",
    "currentNode": "order",
    "nodes": [
      {
        "id": "purchase-request",
        "name": "采购申请",
        "status": "completed",
        "completedAt": "2025-08-07 10:23:15"
      },
      {
        "id": "review-event",
        "name": "审查事件",
        "status": "in_progress",
        "startedAt": "2025-08-07 15:30:00"
      }
    ]
  }
}
```

## 📁 文件上传

### 上传文件

**POST** `/upload`

请求：`multipart/form-data`

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "fileId": "file_xxx",
    "fileName": "document.pdf",
    "fileUrl": "https://example.com/files/xxx.pdf",
    "fileSize": 102400
  }
}
```

## 🔍 搜索

### 全局搜索

**GET** `/search`

查询参数：
- `q`: 搜索关键词
- `type`: 搜索类型（purchase-request, order, contract 等）

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 10,
    "items": [
      {
        "type": "purchase-request",
        "id": "1",
        "title": "PR250887000122",
        "description": "贝壳视原(重庆)信息技术有限公司",
        "url": "/purchase-requests/1"
      }
    ]
  }
}
```

## 📈 统计数据

### 获取仪表盘数据

**GET** `/dashboard/stats`

响应：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "totalPurchaseRequests": 100,
    "pendingRequests": 20,
    "completedRequests": 80,
    "totalAmount": 1000000.00,
    "recentActivities": []
  }
}
```

## 🚨 错误码

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

## 📝 响应格式

所有接口统一返回格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

错误响应：

```json
{
  "code": 400,
  "message": "参数错误",
  "errors": [
    {
      "field": "supplier",
      "message": "供应商名称不能为空"
    }
  ]
}
```

## 🔧 技术建议

### 后端框架选择

1. **Node.js**
   - Express.js
   - Koa.js
   - NestJS（推荐，TypeScript）

2. **Python**
   - FastAPI（推荐，现代化）
   - Django REST Framework

3. **Java**
   - Spring Boot

### 数据库设计

- **关系型数据库**: MySQL / PostgreSQL
- **缓存**: Redis
- **文件存储**: 腾讯云 COS

### 安全建议

1. 使用 HTTPS
2. 实现 JWT 认证
3. 输入验证和过滤
4. SQL 注入防护
5. XSS 防护
6. CSRF 防护
7. 限流和防 DDoS

### 性能优化

1. 数据库索引优化
2. 查询结果缓存
3. 分页加载
4. CDN 加速
5. 负载均衡

## 📚 参考资料

- [RESTful API 设计指南](https://restfulapi.net/)
- [HTTP 状态码](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Status)
- [JWT 认证](https://jwt.io/)

---

**版本**: v1.0.0  
**更新时间**: 2026-01-06  
**维护者**: 开发团队
