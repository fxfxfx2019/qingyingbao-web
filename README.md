# 轻赢宝官网（获客站）

面向酒店/民宿客户的产品介绍官网：了解产品 → 配置意向（无价格）→ 留资 → 外链演示；销售在后台查看线索。

## 本地启动（不会写代码也能用）

1. 安装 [Node.js](https://nodejs.org/)（建议 20+）
2. 打开终端，进入本目录：

```bash
cd qingyingbao-web
npm install
npm run dev
```

3. 浏览器打开：http://localhost:3000  
4. 管理后台：http://localhost:3000/admin  

### 默认管理密码

见 `.env.local`：

- `ADMIN_PASSWORD=qingyingbao2026`（上线前务必改掉）
- `AUTH_SECRET=...`（上线前务必改成随机长字符串）

## 你怎么验收

1. 首页是否吸睛、手机上是否好用  
2. 产品矩阵 / 场景切换 / 版本对比是否说得对  
3. 方案配置器勾选后，能否带入留资表单  
4. 提交后后台能否看到线索，并标记「已联系」  
5. 「打开演示系统」是否跳到 `pms.qingyingbao.com`  
6. **页面任何位置都不应出现报价数字、演示密码**

## 安全边界

| 可公开 | 禁止上线 |
|--------|----------|
| 产品卖点、功能对比、宣传图 | 代运营报价单、客户方案价 |
| 演示入口链接 | 演示账号与密码 |
| 留资字段与意向摘要 | `文件资料` 中的 xlsx 报价原件 |

线索保存在本机 `data/leads.json`（已 gitignore）。

## 常用命令

```bash
npm run dev      # 开发预览
npm run build    # 生产构建
npm run start    # 生产启动
```

## 目录说明

- `src/lib/content.ts` — 官网文案与产品内容（公开）  
- `src/components/*` — 页面区块  
- `src/app/admin/*` — 线索后台  
- `public/images/*` — 可公开产品图  
- `data/leads.json` — 运行后产生的线索数据  

## 后续你可提供的素材

- 产品演示 **mp4 视频**（自助入住、全平台营销等）  
- 硬件产品高清图 / 参数  
- 公司主体全称、备案号、客服微信二维码  
- 正式域名解析（绑定 `www.qingyingbao.com` 等）  
