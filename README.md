# EI人格倾向测试系统

一个基于心理学的性格倾向测试应用，帮助用户了解自己的外向/内向性格特质并获取职业推荐。

## How to Run

```bash
# 启动所有服务
docker-compose up --build -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## Services

| 服务 | 端口 | 描述 |
|------|------|------|
| frontend-user | 8081 | 用户端 - EI人格测试界面 |

## 测试账号

本项目为纯前端应用，无需登录账号。

## 题目内容

### 项目简介

EI人格倾向测试是一个帮助用户了解自己性格特质的在线测试工具。通过20道精心设计的问题，分析用户的外向(E)和内向(I)倾向，并提供：

- 详细的性格分析报告
- 基于性格特质的职业推荐
- 历史测试记录保存

### 技术架构

```
├── frontend-user/          # 用户端前端 (Vue 3)
│   ├── src/
│   │   ├── components/     # Vue 组件
│   │   ├── data/           # 题目和职业数据
│   │   ├── styles/         # 全局样式
│   │   ├── App.vue         # 根组件
│   │   └── main.js         # 入口文件
│   ├── index.html          # HTML 模板
│   ├── vite.config.js      # Vite 配置
│   ├── package.json        # 依赖配置
│   ├── nginx.conf          # Nginx 配置
│   ├── Dockerfile          # Docker 构建文件
│   └── README.md           # 子项目说明
├── docker-compose.yml      # Docker 编排配置
├── .gitignore              # Git 忽略文件
└── README.md               # 项目说明
```

### 访问地址

- 用户端: http://localhost:8081

---

## frontend-user

详见 [frontend-user/README.md](./frontend-user/README.md)
