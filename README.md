# 小陈同学 · 个人网站（GitHub Pages 静态版）

纯静态站点，无构建步骤。收纳「陈同学的英语本」已发布帖子、视频、资料和即将发布队列。

## 目录结构

- `index.html` 入口
- `assets/style.css` 样式
- `assets/app.js` 数据与筛选/搜索逻辑（帖子、视频、即将发布都在这里的数组里）
- `assets/covers/` 帖子封面（640 宽 JPG）
- `assets/videos/` 网页版视频（720 宽，单条约 15MB 内）
- `assets/posters/` 视频封面帧
- `files/100-sentences.pdf` 读后续写精选100句免费版
- `.nojekyll` 让 GitHub Pages 原样托管

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库（例如 `xiao-chen-site`，或用 `<用户名>.github.io` 做根站）。
2. 把本目录全部文件推到仓库根目录（`index.html` 在根目录）。
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`，保存。
4. 等一两分钟，访问 `https://<用户名>.github.io/<仓库名>/`（根站仓库则为 `https://<用户名>.github.io/`）。
5. 以后想绑自己的域名：Settings → Pages → Custom domain 填域名，再按提示在域名服务商加 DNS 记录。

## 后续同步更新

- 新帖子发布后：把封面压成 640 宽 JPG 放进 `assets/covers/`，在 `assets/app.js` 的 `POSTS` 数组最前面加一条（title/date/cat/cover/url），并从 `UPCOMING` 里删掉对应条目；首页统计数字在 `index.html` 里同步改。
- 新视频：用 ffmpeg 压成 720 宽（`scale=720:-2, libx264 crf 28, aac 96k, +faststart`，单条控制在约 15MB 内，GitHub 单文件上限 100MB），放进 `assets/videos/`，抽一帧做 `assets/posters/` 封面，在 `VIDEOS` 数组加一条。
- 改完提交推送，GitHub Pages 自动更新。

## 内容红线

全站不出现学校、年级、总分、年龄、手机号；不卖课；不引导私信发外链；没有原文链接的帖子只链账号主页，不编造链接。
