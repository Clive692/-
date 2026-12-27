# 磨坊 App 重建方案

> 用途：任何 AI（Claude、Grok 等）或开发者拿到这份文档 + 本仓库代码，就能把「磨坊」重新做出来一份。本文档是方案说明；现成代码就在本仓库根目录（client / server / drizzle 三个文件夹）。

## 1. 产品是什么

中文户外活动应用（手机 App 形态，先以网页形式运行）：找同城户外搭子，一起登山、徒步、露营、骑行、钓鱼等。核心功能：活动发布与报名、拼车、即时聊天（私聊/活动群聊/城市聊天）、行程、探索攻略、个人资料与段位。

## 2. 技术栈（照此搭建）

- 语言：TypeScript 全栈
- 前端：React 19 + React DOM 19，@tanstack/react-query 管数据请求，图标用 lucide-react / @tabler/icons-react，图表 recharts，三维 three（少量场景）
- 后端：Bun 运行时，服务端动作（actions）模式：前端通过 api.ts 调用后端动作函数
- 数据库：SQLite + drizzle-orm；表结构在 server/src/schema.ts，建表/变更 SQL 在 drizzle/ 目录（0001–0035 共 35 个迁移，按序号执行）
- 构建：bun install 装依赖；bun run build 同时构建前端（client/build.mjs 打包 client/src）和后端（server/src/actions.ts 打成 server/dist/actions.js）；入口页 client/dist/index.html
- 校验：zod 做输入校验

## 3. 代码结构

- client/src/App.tsx（约 1.6 万行）：前端全部界面与交互，单文件
- client/src/api.ts：前端调用后端动作的封装
- client/src/data.ts / ny-venues.ts / spot-covers.ts / state-flags.ts / state-shapes.ts / trail-routes.ts / contour-lines.ts：静态数据（纽约场地、景点封面、州旗与州轮廓、路线轨迹、地形等高线）
- client/src/theme.css：主题样式
- server/src/actions.ts（约 4200 行）：全部后端动作（注册资料、发帖、报名、聊天、拼车、审核等）
- server/src/schema.ts：数据库表定义
- DATA-PLAN.md：数据计划与字段说明（细节以它为准）

## 4. 数据模型（主要表）

profiles（用户资料）、activities + activity_members（活动与报名）、posts + post_images + post_likes + guide_likes（帖子/作品）、messages + chat_groups + chat_group_members（聊天）、trips（行程）、carpool_cars（拼车）、friends / blocks（好友与拉黑）、reviews / spot_reviews / person_ratings（评价）、saved_places / saved_lists / content_favorites / content_shares（收藏分享）、reports（举报）、user_settings / person_prefs / settings_submissions（设置）、profile_views（资料浏览）、membership_interest（会员意向）、shake_presence（摇一摇在线状态，网页版用）、route_guide_photos（路线攻略图）。

## 5. 产品规则（必须照做）

- 底部导航：纯图标、无文字，5 个入口（动态/行程/中间发布加号/探索/聊天）
- 探索分「关注 / 发现 / 附近」；卡片两列竖图 + 一行标题，点开全屏滑动看详情
- 活动类型命名：登山（不叫爬山）、钓鱼（不叫海钓）、Skyline = 高空绳索（与溜索分开）；「发布作品」= 照片 + 攻略，作品只含这两类
- 个人资料统计顺序：获赞 → 互关 → 关注 → 粉丝；其后是段位、合并的州徽章、合并的运动徽章
- 段位按使用时长：黑铁 → 青铜（1 个月）→ 白银（2 个月）→ 黄金（4 个月）→ 之后每级时长翻倍 → 钻石 → 王者 → 荣耀王者 → 传奇王者；级别上限 75，级别数字不显示在资料页
- App 版没有摇一摇（已删除，不要加回）；摇一摇只在网页版
- 注册流程多步（含隐私快捷设置，默认严格）；资料校验：城市不接受邮编/详细地址，照片要验真实文件格式
- 服务端安全：用户对外只暴露哈希匿名 ID，不暴露真实身份标识；报名信息只发活动主办人；删除只能删自己的内容，需服务端校验

## 6. 重建步骤

1. 克隆本仓库，拿到 client / server / drizzle 三个文件夹和根目录配置文件
2. 安装 Bun，运行 bun install
3. 按序号执行 drizzle/ 里的 SQL 迁移，生成 SQLite 数据库
4. bun run build 构建前后端
5. 启动后端动作服务 + 提供 client/dist 静态页，即可运行
6. 若从零重写：按第 2–5 节的技术栈、数据模型和产品规则逐项实现，DATA-PLAN.md 补字段细节

## 7. 不在仓库里的东西（重建时另行准备）

- 图片素材：client/src/assets 下约 850 张 jpg/png（景点照片等），因通道限制未上传，需另行提供或用占位图
- 运行数据库 app.db：含真实帖子/消息数据，未上传；重建用空库 + 迁移即可
- 账号密钥、服务器：不在代码内，部署时单独配置
