---
description: 部署到腾讯云的完整流程
---

# 部署到腾讯云 Nginx

本工作流将指导你如何将前端项目部署到腾讯云服务器的 Nginx 上。

## 前置条件

- 已有腾讯云服务器（CVM）
- 服务器已安装 Nginx
- 已配置 SSH 访问权限
- 已有域名（可选）

## 部署步骤

### 1. 构建前端项目

在本地项目目录下执行：

```bash
npm run build
```

这将在 `dist/` 目录下生成优化后的静态文件。

### 2. 连接到腾讯云服务器

```bash
ssh user@your-server-ip
```

将 `user` 替换为你的用户名，`your-server-ip` 替换为服务器IP地址。

### 3. 创建项目目录

```bash
sudo mkdir -p /var/www/flow-demo
sudo chown -R $USER:$USER /var/www/flow-demo
```

### 4. 上传构建文件

在本地终端（新窗口）执行：

```bash
scp -r dist/* user@your-server-ip:/var/www/flow-demo/
```

或使用 rsync（推荐）：

```bash
rsync -avz --delete dist/ user@your-server-ip:/var/www/flow-demo/
```

### 5. 配置 Nginx

在服务器上创建 Nginx 配置文件：

```bash
sudo nano /etc/nginx/sites-available/flow-demo
```

添加以下配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名，或使用服务器IP
    
    root /var/www/flow-demo;
    index index.html;

    # 日志配置
    access_log /var/log/nginx/flow-demo-access.log;
    error_log /var/log/nginx/flow-demo-error.log;

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json application/javascript;

    # 安全头部
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

### 6. 启用站点配置

```bash
sudo ln -s /etc/nginx/sites-available/flow-demo /etc/nginx/sites-enabled/
```

### 7. 测试 Nginx 配置

```bash
sudo nginx -t
```

如果显示 "syntax is ok" 和 "test is successful"，则配置正确。

### 8. 重启 Nginx

```bash
sudo systemctl restart nginx
```

### 9. 配置防火墙（如果需要）

```bash
sudo ufw allow 'Nginx Full'
sudo ufw status
```

### 10. 验证部署

在浏览器中访问：
- http://your-server-ip 或
- http://your-domain.com

## 配置 HTTPS（可选但推荐）

### 使用 Let's Encrypt 免费证书

1. 安装 Certbot：

```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
```

2. 获取证书：

```bash
sudo certbot --nginx -d your-domain.com
```

3. 自动续期测试：

```bash
sudo certbot renew --dry-run
```

## 更新部署

当需要更新前端代码时：

1. 本地构建新版本：
```bash
npm run build
```

2. 上传到服务器：
```bash
rsync -avz --delete dist/ user@your-server-ip:/var/www/flow-demo/
```

3. 清除浏览器缓存或使用硬刷新（Ctrl+Shift+R）

## 故障排查

### 问题：访问显示 403 Forbidden

**解决方案**：
```bash
sudo chown -R www-data:www-data /var/www/flow-demo
sudo chmod -R 755 /var/www/flow-demo
```

### 问题：页面刷新后显示 404

**解决方案**：确保 Nginx 配置中有 `try_files $uri $uri/ /index.html;`

### 问题：静态资源加载失败

**解决方案**：检查 `vite.config.ts` 中的 `base` 配置，确保与部署路径匹配。

### 查看 Nginx 错误日志

```bash
sudo tail -f /var/log/nginx/flow-demo-error.log
```

## 性能优化建议

1. **启用 HTTP/2**：
   - 需要 HTTPS
   - 在 Nginx 配置中添加 `listen 443 ssl http2;`

2. **启用 Brotli 压缩**（比 gzip 更高效）：
   ```bash
   sudo apt install nginx-module-brotli
   ```

3. **配置 CDN**：
   - 将静态资源上传到腾讯云 COS
   - 配置 CDN 加速

4. **监控和日志分析**：
   - 使用腾讯云监控服务
   - 配置日志分析工具

## 备份策略

定期备份配置和数据：

```bash
# 备份 Nginx 配置
sudo cp /etc/nginx/sites-available/flow-demo ~/backups/flow-demo-nginx-$(date +%Y%m%d).conf

# 备份网站文件
tar -czf ~/backups/flow-demo-$(date +%Y%m%d).tar.gz /var/www/flow-demo
```

## 完成！

现在你的采购全流程跟踪系统已经成功部署到腾讯云上了！🎉
