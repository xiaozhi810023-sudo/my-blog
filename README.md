# 墨韵博客（My Blog）—— React 课程设计

> 一个基于 **React 19 + Ant Design 6 + Vite 8** 的个人博客系统（纯前端 Mock 数据版本）。
> 课程：React 期末大作业 · 作者：李锦璨（学号 202531116020308）

- **在线博客网址（GitHub Pages）**：<https://xiaozhi810023-sudo.github.io/my-blog/>
- **源码地址（GitHub）**：<https://github.com/xiaozhi810023-sudo/my-blog>
- **Clone 命令**：`git clone https://github.com/xiaozhi810023-sudo/my-blog.git`

---

## 一、项目简介

本项目实现了一个功能完整的个人博客前端应用：用户可以注册、登录，浏览、搜索、分页查看文章，查看按时间归档的文章和统计图表，发布 / 编辑 / 删除带格式的富文本文章，并管理自己的个人资料。所有数据均由前端 Mock 数据模拟，通过 `localStorage` 持久化，无需后端服务即可完整运行。

### 技术栈

| 类别 | 技术 | 版本 |
| --- | --- | --- |
| 前端框架 | React（函数组件 + Hooks） | 19.x |
| 开发语言 | JavaScript（ES6+） | — |
| UI 组件库 | Ant Design + @ant-design/icons | 6.x |
| 状态管理 | Context API + useState | React 内置 |
| 路由 | React Router（HashRouter） | 7.x |
| 构建工具 | Vite | 8.x |
| 富文本编辑器 | react-quill-new（Quill 2） | 3.x |
| 图表库 | Recharts | 3.x |
| 日期处理 | dayjs | 1.x |
| 数据持久化 | localStorage | 浏览器内置 |
| 代码检查 | oxlint | 1.x |

---

## 二、功能清单（对照考查要求）

### 阶段一：基础组件与页面结构（15 分）
- [x] 使用 Vite 创建 React 19 项目，配置 Ant Design 6（评分标准要求 Vite）
- [x] 公共组件：`Header`（页眉导航）、`Footer`（页脚）、`PostCard`（文章卡片）、`ArchiveItem`（归档条目）、`PrivateRoute`（路由守卫）
- [x] 页面组件：`Home`、`Auth`、`PostDetail`、`Archive`、`About`、`WritePost`、`NotFound`
- [x] React Router 7 路由配置与导航（HashRouter，部署到静态托管刷新不 404）
- [x] Ant Design 布局（Layout / Grid / Card），界面统一、整洁

### 阶段二：状态管理与表单处理（20 分）
- [x] `src/api/mockData.js` 定义 Mock 用户（4 个）、文章（20 篇）、个人信息模板
- [x] Auth 页面集成登录 / 注册双表单（Ant Design Form）
- [x] 表单验证：用户名格式（3-16 位字母数字下划线）、昵称长度、密码长度 6-20 位、确认密码一致性、邮箱格式、标题/正文长度等
- [x] **Context API 管理用户状态**（`AuthContext`、`PostsContext`、`ThemeContext`）
- [x] **localStorage 持久化**：登录状态、用户列表、个人资料、文章数据、主题模式

### 阶段三：文章列表与详情（20 分）
- [x] Mock 文章字段完整：`id / title / author / date / tags / category / summary / content`
- [x] 首页使用 Ant Design **Card** 组件展示文章卡片
- [x] **分页**（每页 6 篇，Ant Design Pagination）
- [x] **搜索**：按标题、摘要、标签、分类、作者、正文全文搜索（URL 参数同步，可分享/返回保留）
- [x] 分类筛选
- [x] 文章详情页展示完整富文本内容、作者、时间、阅读时长、标签、上一篇 / 下一篇
- [x] 列表点击跳转详情路由 `/post/:id`

### 阶段四：用户信息与文章归档（15 分）
- [x] “我的”页面：展示当前登录用户信息（头像、昵称、角色、简介、邮箱、技术栈、兴趣、GitHub 等），支持弹窗表单**编辑个人信息**
- [x] “我的”页面同时管理自己发布的文章（编辑 / 删除）
- [x] 归档页面：按 **年 → 月** 分组，使用 Ant Design **Timeline** 时间线 + `ArchiveItem` 展示
- [x] 统计数据：文章总数、覆盖年份、分类数、标签数；标签云（点击标签搜索）
- [x] 未登录访问“我的”和“归档”会被重定向到登录页
- [x] **图表统计（加分项）**：Recharts 柱状图（年度发文量）+ 环形饼图（分类占比）

### 阶段五：文章发布与编辑（15 分）
- [x] **富文本编辑器**：react-quill-new（Quill），支持标题、加粗、斜体、下划线、删除线、颜色、列表、对齐、引用、代码块、链接等格式，发布带格式文章
- [x] 发布文章（`/write`）、编辑文章（`/edit/:id`）、删除文章（Popconfirm 二次确认）
- [x] 文章分类（Select 单选）+ 多标签（Select `mode="tags"`，回车 / 逗号添加，最多 6 个）
- [x] 摘要可选，留空自动截取正文前 120 字
- [x] 权限控制：未登录不能发布 / 编辑；登录用户只能编辑、删除自己的文章；**管理员（admin）可管理所有文章**（可选加分项：角色权限）

### 阶段六：路由守卫与权限控制（10 分）
- [x] `PrivateRoute` 组件：未登录时通过 React Router 的 `<Navigate>` 重定向到 `/login?redirect=原路径`
- [x] 登录 / 注册成功后自动跳回原来想访问的页面
- [x] 受保护路由：`/archive`（归档）、`/about`（我的）、`/write`（写文章）、`/edit/:id`（编辑）
- [x] 页面级权限：非作者且非管理员访问编辑页显示 403 结果页
- [x] 角色权限：`admin`（管理员）/ `user`（普通用户）
- [x] 不存在的路由显示 404 页面，不存在的文章显示“文章不存在”

### 阶段七：撰写项目文档（5 分）
- [x] 本 README：项目简介、功能列表、技术栈、项目结构、运行与发布指南、Mock 数据结构、路由说明
- [ ] 任务书、答辩记录表、课程设计报告（按学校模板另行提交）

---

## 三、加分项完成情况

| 加分项 | 分值 | 是否完成 | 实现说明 |
| --- | --- | --- | --- |
| 响应式设计 | 5 分 | ✅ | `Grid.useBreakpoint` + antd `Row/Col` 栅格；移动端导航收进 `Drawer`，卡片单列展示，已适配 390px 手机宽度 |
| 暗色主题 | 5 分 | ✅ | 页眉灯泡按钮切换，`ConfigProvider` 的 `theme.darkAlgorithm` + CSS 变量，选择存入 localStorage |
| 图表统计 | 5 分 | ✅ | 归档页用 Recharts 展示年度发文量柱状图、分类占比环形图 |
| 搜索优化 | 5 分 | ✅（基础版） | 全文搜索（标题 / 摘要 / 内容 / 标签 / 作者）+ 分类筛选 + URL 参数同步 |
| 动画效果 | 5 分 | ✅（基础版） | 卡片入场 `fadeInUp`、悬浮抬升、路由切换滚动复位、加载过渡 |
| PWA 支持 | 5 分 | ❌ | 未实现 |

> 加分项每项 5 分、最多计 10 分；本项目已完成前 3 项（响应式 + 暗色主题 + 图表统计），可拿满加分上限。

---

## 四、演示账号

| 用户名 | 密码 | 昵称 | 角色 | 说明 |
| --- | --- | --- | --- | --- |
| `admin` | `123456` | pigStar | 管理员 | 可编辑 / 删除所有文章 |
| `lijincan` | `123456` | 李锦璨 | 普通用户 | 可管理自己的文章与资料 |
| `linxiaobei` | `123456` | 林小北 | 普通用户 | — |
| `suwan` | `123456` | 苏晚 | 普通用户 | — |

登录页提供“演示账号一键填入”按钮；也可以在“注册”页签自行注册新账号（注册后自动登录）。

> 说明：密码以明文保存在浏览器 localStorage 中，仅用于纯前端 Mock 演示，真实项目应由后端加密存储。

---

## 五、本地运行指南

环境要求：Node.js ≥ 20.19（推荐 22 / 24），npm ≥ 10。

```bash
# 1. 安装依赖（不要提交 node_modules）
npm install

# 2. 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 3. 生产构建（输出到 dist/）
npm run build

# 4. 本地预览生产构建（默认 http://localhost:4173）
npm run preview

# 5. 代码检查
npm run lint
```

### 项目发布指南（GitHub Pages）

项目已配置 GitHub Actions 自动部署（`.github/workflows/deploy.yml`）：

1. 将代码推送到 GitHub 仓库 `main` 分支；
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**；
3. 每次推送后自动执行 `npm ci && npm run build`，并把 `dist/` 发布到 GitHub Pages；
4. 发布地址：<https://xiaozhi810023-sudo.github.io/my-blog/>。

`vite.config.js` 中 `base: './'` 使用相对路径，配合 `HashRouter`，部署到任意子路径均可正常访问，刷新页面不会出现 404。

---

## 六、项目结构

```text
my-blog/
├── .github/workflows/deploy.yml   # GitHub Pages 自动部署工作流
├── public/
│   └── favicon.svg                # 站点图标
├── src/
│   ├── api/
│   │   └── mockData.js            # Mock 数据：用户、文章、个人信息模板、分类
│   ├── components/
│   │   ├── ArchiveItem/           # 归档条目组件
│   │   ├── Footer/                # 页脚组件
│   │   ├── Header/                # 页眉导航组件（含移动端抽屉、主题切换、用户菜单）
│   │   ├── PostCard/              # 文章卡片组件
│   │   └── PrivateRoute/          # 路由守卫组件
│   ├── context/
│   │   ├── AuthContext.jsx        # 用户状态 / 登录注册 / 个人资料 / 权限判断
│   │   ├── PostsContext.jsx       # 文章增删改查与持久化
│   │   └── ThemeContext.jsx       # 浅色 / 暗色主题
│   ├── pages/
│   │   ├── About/                 # “我的”页面：资料展示编辑 + 我的文章
│   │   ├── Archive/               # 归档页面：统计卡片 + Recharts 图表 + 时间线 + 标签云
│   │   ├── Auth/                  # 登录 / 注册页面
│   │   ├── Home/                  # 首页：横幅、搜索、分类筛选、文章列表、分页
│   │   ├── NotFound/              # 404 页面
│   │   ├── PostDetail/            # 文章详情页
│   │   └── WritePost/             # 写文章 / 编辑文章页面（富文本编辑器）
│   ├── utils/
│   │   ├── constants.js           # 分类颜色、头像配色、权限判断
│   │   └── format.js              # 去 HTML 标签、日期格式化、阅读时长、摘要
│   ├── App.jsx                    # 根组件：主题 / 状态 Provider + 路由配置
│   ├── index.css                  # 全局样式与浅色 / 暗色主题变量
│   └── main.jsx                   # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 七、页面路由与权限

| 路径 | 页面 | 是否需要登录 | 说明 |
| --- | --- | --- | --- |
| `/` | Home 首页 | 否 | 搜索（`?q=`）、分类筛选（`?category=`）、分页（`?page=`） |
| `/login` | Auth 登录 / 注册 | 否 | 支持 `?mode=register`、`?redirect=原路径` |
| `/post/:id` | PostDetail 文章详情 | 否 | 作者本人或管理员可编辑 / 删除 |
| `/archive` | Archive 文章归档 | **是** | 时间线 + 图表统计 + 标签云 |
| `/about` | About 我的主页 | **是** | 个人资料展示 / 编辑，我的文章管理 |
| `/write` | WritePost 写文章 | **是** | 富文本发布 |
| `/edit/:id` | WritePost 编辑文章 | **是** | 仅作者本人或管理员可进入 |
| `*` | NotFound 404 | 否 | 未知路径 |

**路由守卫流程**：访问受保护页面 → `PrivateRoute` 检测到未登录 → `<Navigate>` 跳转 `/login?redirect=原路径` → 登录 / 注册成功 → 自动跳回原路径。

---

## 八、Mock 数据结构说明（`src/api/mockData.js`）

### 1. 用户 `mockUsers[]`

```js
{
  id: 'u1',
  username: 'admin',        // 登录用户名（唯一）
  password: '123456',       // 密码（仅 Mock 演示）
  nickname: 'pigStar',      // 昵称
  role: 'admin',            // 角色：admin 管理员 / user 普通用户
  about: {                  // 个人资料（结构同 defaultAboutInfoTemplate）
    name, avatar, intro, details, email,
    techStack, interests, github, linkedin, personalHomepage,
  },
}
```

### 2. 文章 `mockPosts[]`（共 20 篇，覆盖 2024–2026 年多个年月）

```js
{
  id: '1766735622630',            // 唯一标识
  title: '武汉美食打卡全攻略：…',   // 标题
  author: 'admin',                // 作者用户名（关联 mockUsers.username）
  date: '2025-12-26 15:53:42',    // 发布时间（YYYY-MM-DD HH:mm:ss）
  tags: ['武汉', '美食', '攻略'],  // 标签数组
  category: '生活',                // 分类：技术 / 生活 / 读书 / 校园 / 旅行 / 随笔
  summary: '……',                   // 摘要（列表页展示）
  content: '<p>…</p>',            // 正文（富文本 HTML）
  updatedAt: '…',                 // 编辑后新增的更新时间（可选）
}
```

### 3. 个人信息模板 `defaultAboutInfoTemplate`

`name / avatar / intro / details / email / techStack / interests / github / linkedin / personalHomepage`，与需求文档 3.1 节字段一致；头像留空时自动使用昵称首字生成彩色头像。

### 4. 数据持久化（localStorage）

| Key | 内容 |
| --- | --- |
| `myblog_users_v1` | 用户列表（含新注册用户与编辑后的个人资料） |
| `myblog_current_user_v1` | 当前登录用户名 |
| `myblog_posts_v1` | 文章列表（含发布 / 编辑 / 删除后的结果） |
| `myblog_theme_v1` | 主题模式 `light` / `dark` |

如需恢复初始演示数据：登录后进入“我的”页面，点击右下角 **“恢复初始演示数据”**；或在浏览器控制台清空 localStorage 后刷新。

---

## 九、系统功能模块设计

| 模块 | 页面 / 组件 | 主要数据与状态 |
| --- | --- | --- |
| 写博客 | `WritePost` + `react-quill-new` | 表单字段 title / category / tags / summary / content；`PostsContext.addPost / updatePost` |
| 首页列表 | `Home` + `PostCard` | URL 参数 q / category / page；`PostsContext.sortedPosts` |
| 文章详情 | `PostDetail` | `getPostById`；`canManagePost` 权限判断；`deletePost` |
| 归档 | `Archive` + `ArchiveItem` + Recharts | 按年 / 月分组、年度统计、分类占比、标签统计 |
| 我的 | `About` + Modal 表单 | `AuthContext.user / updateProfile`；我的文章列表 |
| 登录注册 | `Auth` | `AuthContext.login / register`；redirect 参数跳回原页面 |
| 主题 | `Header` 切换按钮 | `ThemeContext.mode` + `theme.darkAlgorithm` |
| 路由守卫 | `PrivateRoute` | `AuthContext.user` + `useLocation` + `<Navigate>` |

---

## 十、说明

1. 本项目的“后端”完全由 `src/api/mockData.js` 与 localStorage 模拟，清理浏览器数据后会恢复为初始 20 篇文章。
2. 富文本正文通过 `dangerouslySetInnerHTML` 渲染；由于内容只来自本机用户输入并保存在本地，不存在跨站注入来源。若接入真实后端，应在服务端进行 HTML 白名单过滤。
3. 部署后访问地址为 <https://xiaozhi810023-sudo.github.io/my-blog/>，首次加载可能需要几秒钟下载静态资源。
