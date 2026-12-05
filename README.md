# 码上 Offer · 管理后台

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](./LICENSE)
[![Vue](https://img.shields.io/badge/Vue-3.5-42b883.svg)](https://github.com/jiangshang-dev/mianshi-views)
[![Ant Design Vue](https://img.shields.io/badge/Ant%20Design%20Vue-4.2-1677ff.svg)](https://github.com/jiangshang-dev/mianshi-views)
[![Vite](https://img.shields.io/badge/Vite-6-646cff.svg)](https://github.com/jiangshang-dev/mianshi-views)
[![Stars](https://img.shields.io/github/stars/jiangshang-dev/mianshi-views?style=social)](https://github.com/jiangshang-dev/mianshi-views)

码上 Offer 的运营后台。用来维护题库、用户、AI 面试记录、会员订单、商城和社区内容。界面基于 JeecgBoot Vue3，业务页面集中在 `src/views/mianshi`。

它不包含学习者看到的页面，也不包含接口实现。鸿蒙端看 [mianshi](https://github.com/jiangshang-dev/mianshi)，PC 站看 [mianshi-pc-views](https://github.com/jiangshang-dev/mianshi-pc-views)，接口看 [mianshi-boot](https://github.com/jiangshang-dev/mianshi-boot)。

## 使用约定

源码公开，供阅读和二次开发。请先 Star，再克隆。

1. 打开 [mianshi-views](https://github.com/jiangshang-dev/mianshi-views)，点右上角 **Star**。
2. Star 完成后再执行 `git clone`。
3. 不准备 Star 的，请不要克隆本仓库。

四端分开维护。要用哪一端，就先给哪一端 Star。

| 端 | 仓库 | 什么时候 Star |
| --- | --- | --- |
| 管理后台（本仓库） | [jiangshang-dev/mianshi-views](https://github.com/jiangshang-dev/mianshi-views) | 阅读或启动后台之前 |
| 服务端 | [jiangshang-dev/mianshi-boot](https://github.com/jiangshang-dev/mianshi-boot) | 联调接口之前 |
| 鸿蒙 App | [jiangshang-dev/mianshi](https://github.com/jiangshang-dev/mianshi) | 对照手机端之前 |
| PC 网站 | [jiangshang-dev/mianshi-pc-views](https://github.com/jiangshang-dev/mianshi-pc-views) | 对照 PC 站之前 |

只克隆后台、不启动服务端，页面可以打开，业务数据不会出来。

## 它管什么

登录后的业务菜单由服务端下发。前端页面与菜单一一对应，都在 `src/views/mianshi`。

| 分组 | 页面目录 | 运营动作 |
| --- | --- | --- |
| 题库 | `question` `category` `categoryGroup` `comment` `questionReport` `collect` `material` | 维护分类、题目、评论、纠错和采集素材 |
| 学习 | `favorite` `progress` `studyDaily` `checkin` `weakTopic` | 查看收藏、进度、打卡和薄弱点 |
| 用户 | `appUser` `resume` `feedback` `inbox` | 查看 App 用户、简历、反馈和站内信 |
| AI | `aiSession` `aiQuota` `interviewSession` `interviewQuestion` `interviewReport` `interviewOption` `listenTurn` | 查看问答、额度、模拟面试和听题 |
| 编程练习 | `ojProblem` `ojSubmission` `ojTemplate` `ojTestcase` `ojTag` `ojSolution` `ojDaily` `ojProgress` `ojAiReview` | 维护 OJ 题目、用例、提交和评测 |
| 交易 | `memberPlan` `memberRecord` `payOrder` `pointsLedger` | 会员、支付订单、积分 |
| 商城 | `mallCategory` `mallProduct` `mallOrder` `mallAddress` | 类目、商品、发货、地址 |
| 内容 | `blogArticle` `blogCategory` `blogComment` `bookList` `bookCategory` `forumPost` `forumReply` `forumCategory` | 博客、书籍、论坛 |
| 客服 | `csSession` `contentReport` | 会话和内容举报 |

系统管理（用户、角色、菜单、字典、日志）沿用 JeecgBoot 原有页面，用来给运营账号授权。App 用户在「App 用户」里看，不要和后台 `admin` 混为一张表。

## 技术栈

| 项 | 版本 |
| --- | --- |
| Vue | 3.5 |
| Vite | 6 |
| TypeScript | 5 |
| UI | Ant Design Vue 4.2 |
| 状态 | Pinia 2.1 |
| 路由 | Vue Router 4.5 |
| 表格 | Vxe Table 4.13 |
| 图表 | ECharts 5 |
| 包管理 | pnpm |
| Node.js | 20 及以上（`engines` 允许 18，本地请用 20+） |

开发服务端口 **3100**。接口通过 Vite 代理到服务端 `http://localhost:8080/jeecg-boot`。

## 环境

先把服务端跑起来，否则登录和菜单都会失败。服务端的建库、profile 和模型密钥见 [mianshi-boot](https://github.com/jiangshang-dev/mianshi-boot)。

| 依赖 | 要求 |
| --- | --- |
| Node.js | 20+ |
| pnpm | 9+ |
| 服务端 | `dev` profile，`http://localhost:8080/jeecg-boot` 可访问 |
| 浏览器 | Chrome 或 Edge 最新两个版本 |

## 启动

```bash
git clone https://github.com/jiangshang-dev/mianshi-views.git
cd mianshi-views
pnpm install
pnpm dev
```

浏览器打开 <http://localhost:3100> 。

初始化账号与服务端一致：`admin` / `123456`。首次登录后请修改密码。业务菜单来自服务端脚本 `co_mianshi_admin_menu.sql`，库没导这份脚本时，登录成功也看不到「码上 Offer」菜单。

`.env.development` 已按本地单体写好，一般不用改：

```bash
VITE_PROXY = [["/jeecgboot","http://localhost:8080/jeecg-boot"],["/upload","http://localhost:8080/jeecg-boot"],["/ws","http://localhost:8080/jeecg-boot"]]
VITE_GLOB_DOMAIN_URL=http://localhost:8080/jeecg-boot
VITE_GLOB_API_URL=/jeecgboot
```

服务端不在本机，或端口不是 8080 时，只改这两处里的主机和端口。`/jeecgboot` 是前端代理前缀，不要改成别的名字，除非同步修改请求封装。

## 构建

```bash
pnpm build
```

产物在 `dist/`。部署时把该目录交给 Nginx，并把 `/jeecgboot` 反代到真实的服务端上下文 `/jeecg-boot`。上传和 WebSocket 与页面接口走同一域名。

生产构建会占用较多内存，脚本已设置 `NODE_OPTIONS=--max-old-space-size=8192`。机器内存不足时，构建失败优先看是不是 Node 堆上限，而不是业务代码。

常用脚本：

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 本地开发，端口 3100 |
| `pnpm build` | 生产构建 |
| `pnpm build:docker` | Docker 模式构建 |
| `pnpm preview` | 构建后本地预览 |

## 目录

```text
src
├── views/mianshi          码上 Offer 业务页面
├── views/system           用户、角色、菜单、字典
├── api                    接口封装
├── router                 动态路由
├── store                  Pinia
├── components             通用组件
└── locales                国际化
.env                       端口 3100
.env.development           本地代理
```

新增一个后台功能时，页面放在 `src/views/mianshi/<业务名>/`，同级放 `index.vue`、`*.api.ts`、`*.data.ts`。菜单和按钮权限在服务端维护，前端不写死路由表。

## 和另外三端的边界

| 事项 | 放在哪里 |
| --- | --- |
| 鸿蒙页面、ArkTS、听题与语音 | [mianshi](https://github.com/jiangshang-dev/mianshi) |
| PC 页面、浏览器 SEO、PC 支付跳转 | [mianshi-pc-views](https://github.com/jiangshang-dev/mianshi-pc-views) |
| 接口、表结构、AI 编排、支付回调 | [mianshi-boot](https://github.com/jiangshang-dev/mianshi-boot) |
| 运营页面、表格、表单、菜单渲染 | 本仓库 |

鸿蒙和 PC 共用 `co_app_user`。后台 `admin` 不能登录那两端。改学习者能看到的字段时，服务端实体、鸿蒙模型、PC 的 `src/types`、本仓库的 `*.data.ts` 一起改。只改后台表格，App 和 PC 不会出现新字段。

## 本地排错

| 现象 | 先看 |
| --- | --- |
| 页面能开，登录一直转圈 | 服务端是否在 8080，代理是否仍指向 `/jeecg-boot` |
| 登录成功但没有业务菜单 | 是否导入 `co_mianshi_admin_menu.sql`，当前角色是否被授权 |
| 接口 401 | token 过期，或 App 用户 token 被拿来调后台接口 |
| 上传失败 | `VITE_GLOB_DOMAIN_URL` 是否指向服务端，而不是前端 3100 |
| 依赖装不上 | 使用 pnpm，Node 使用 20+ |

## 许可

本仓库基于 [JeecgBoot Vue3](https://github.com/jeecgboot/JeecgBoot) 二次开发，遵循 [Apache License 2.0](./LICENSE)。保留上游版权声明。`src/views/mianshi` 下的业务页面同样以 Apache 2.0 提供。
