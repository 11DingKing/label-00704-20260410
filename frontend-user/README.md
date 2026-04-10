# 用户端 - EI人格倾向测试

基于 Vue 3 的 EI 人格倾向测试应用。

## 功能特性

- 20道专业性格测试题目
- 6级评分机制
- 实时进度保存与恢复
- 详细的性格分析报告
- 优势与成长空间分析
- 职业推荐（含职业描述）
- 历史记录查看与管理
- 响应式设计

## 技术栈

- Vue 3 (Composition API)
- Vite
- Chart.js

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## Docker

```bash
docker build -t ei-test-user .
docker run -p 8081:80 ei-test-user
```

访问 http://localhost:8081
