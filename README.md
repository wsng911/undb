# Undb

自托管无代码数据库平台，私有优先。

## 功能特性
- 可视化数据库管理
- 多种视图（表格/看板/日历）
- 字段类型丰富
- API 自动生成
- 本地存储

## 快速部署
```bash
docker run -d -p 3721:3721 -v $(pwd)/data:/app/data --name undb wsng911/undb:latest
```
访问 `http://localhost:3721`
