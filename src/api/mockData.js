// ============================================================
// Mock 数据：模拟后端接口返回的用户、文章与个人信息模板
// 所有数据均为前端本地数据，增删改通过 localStorage 持久化
// ============================================================

// 个人信息默认模板（字段与需求文档保持一致）
export const defaultAboutInfoTemplate = {
  name: '未设置昵称',
  avatar: '', // 头像地址，留空时使用昵称首字作为头像
  intro: '这个人很神秘，什么也没留下。',
  details: '欢迎来到我的博客！请登陆后完善您的个人信息！',
  email: '未设置邮箱',
  techStack: '暂无',
  interests: '暂无',
  github: '#',
  linkedin: '#',
  personalHomepage: '#',
};

// 文章分类
export const CATEGORIES = ['技术', '生活', '读书', '校园', '旅行', '随笔'];

// 博客基本信息
export const BLOG_INFO = {
  name: '墨韵博客',
  slogan: '记录代码与生活里的光',
  author: '李锦璨',
  studentId: '202531116020308',
  icp: '',
};

// Mock 用户数据（密码明文仅用于课程设计演示，真实项目应由后端加密存储）
export const mockUsers = [
  {
    id: 'u1',
    username: 'admin',
    password: '123456',
    nickname: 'pigStar',
    role: 'admin', // 管理员：可编辑、删除所有文章
    about: {
      ...defaultAboutInfoTemplate,
      name: 'pigStar',
      avatar: '',
      intro: '热爱前端与美食的博客管理员',
      details: '白天写代码，晚上写菜谱。希望能把每一个平凡的日子都记录下来。',
      email: 'pigstar@blog.com',
      techStack: 'React / JavaScript / Node.js',
      interests: '美食、骑行、摄影',
      github: 'https://github.com/xiaozhi810023-sudo',
      linkedin: '#',
      personalHomepage: '#',
    },
  },
  {
    id: 'u2',
    username: 'lijincan',
    password: '123456',
    nickname: '李锦璨',
    role: 'user',
    about: {
      ...defaultAboutInfoTemplate,
      name: '李锦璨',
      avatar: '',
      intro: '湖北大学学生，前端学习中',
      details: '用 React 记录生活与学习，正在努力成为一个靠谱的前端开发者。',
      email: 'lijincan@blog.com',
      techStack: 'React / Python / C++',
      interests: '篮球、音乐、写代码',
      github: 'https://github.com/xiaozhi810023-sudo',
      linkedin: '#',
      personalHomepage: '#',
    },
  },
  {
    id: 'u3',
    username: 'linxiaobei',
    password: '123456',
    nickname: '林小北',
    role: 'user',
    about: {
      ...defaultAboutInfoTemplate,
      name: '林小北',
      avatar: '',
      intro: '在路上的人',
      details: '喜欢骑车和拍照，记录每一段旅程。',
      email: 'linxiaobei@blog.com',
      techStack: 'Vue / 摄影',
      interests: '骑行、旅行、摄影',
      github: '#',
      linkedin: '#',
      personalHomepage: '#',
    },
  },
  {
    id: 'u4',
    username: 'suwan',
    password: '123456',
    nickname: '苏晚',
    role: 'user',
    about: {
      ...defaultAboutInfoTemplate,
      name: '苏晚',
      avatar: '',
      intro: '爱读书，也爱胡思乱想',
      details: '中文系在读，读书笔记长期更新。',
      email: 'suwan@blog.com',
      techStack: '写作 / 阅读',
      interests: '文学、历史、电影',
      github: '#',
      linkedin: '#',
      personalHomepage: '#',
    },
  },
];

// Mock 文章数据（20 篇，覆盖 2024—2026 多个年月，便于分页、搜索与归档演示）
export const mockPosts = [
  {
    id: '1766735622630',
    title: '武汉美食打卡全攻略：在烟火气里吃透江湖味',
    author: 'admin',
    date: '2025-12-26 15:53:42',
    tags: ['武汉', '美食', '攻略'],
    category: '生活',
    summary:
      '武汉的美食，从来都藏在市井烟火里。热干面的芝麻酱香飘满老巷，糊汤粉的鲜气裹着油条钻进鼻腔，小龙虾的麻辣在夏夜的排档里沸腾——这座被长江与汉水滋养的城市，连美食都带着江湖的豪爽与鲜活。无论是“过早”的匆忙惬意，还是正餐的酣畅淋漓，亦或是夜宵的热闹喧嚣，都值得你一一打卡。这份超全武汉美食攻略，带你从清晨吃到深夜，吃透武汉的专属味道。',
    content: `
      <p>武汉的美食，从来都藏在市井烟火里。这座被长江与汉水滋养的城市，连美食都带着江湖的豪爽与鲜活。</p>
      <h2>一、过早：从一碗热干面开始</h2>
      <p>武汉人把吃早饭叫“过早”，而热干面就是过早的绝对主角。碱水面掸好晾凉，吃之前滚水一烫，淋上香油、芝麻酱、萝卜丁和葱花，拌开的瞬间香味直冲脑门。</p>
      <h3>推荐打卡地</h3>
      <ul>
        <li><strong>粮道街</strong>：过早一条街，热干面、豆皮、糊汤粉一站吃齐。</li>
        <li><strong>户部巷</strong>：游客多，但适合第一次来武汉的人打卡。</li>
        <li><strong>山海关路</strong>：本地人更爱的低调宝藏街区。</li>
      </ul>
      <h3>糊汤粉配油条</h3>
      <p>鲫鱼熬到骨肉化开，米粉在浓汤里打个滚，再配上一根刚出锅的油条。鲜、辣、烫，一口下去整个人都醒了。</p>
      <h2>二、正餐：无虾不成夏</h2>
      <p>每年五月到九月，武汉的夜晚属于小龙虾。油焖、蒜蓉、清蒸、冰镇，各家排档都有自己的独家配方。</p>
      <blockquote>“在武汉，没有一顿小龙虾解决不了的事，如果有，那就两顿。”</blockquote>
      <p>除了小龙虾，三鲜豆皮也值得一试：蛋皮金黄酥脆，糯米软糯入味，肉丁、香菇、笋丁满满当当。</p>
      <h2>三、夜宵：烧烤与卤味的江湖</h2>
      <p>吉庆街的夜晚热闹非凡，烧烤、卤味、炒饭、藕汤，路边支起一张桌子就是一个小江湖。再配一瓶冰镇二厂汽水，武汉的夏天才算完整。</p>
      <p>最后提醒：热门店排队很久，建议错峰前往；吃小龙虾记得提前问清价格，按份还是按斤。</p>
    `,
  },
  {
    id: '1766390120001',
    title: 'React 19 新特性实战：从 use 到 Actions',
    author: 'linxiaobei',
    date: '2026-12-22 09:15:00',
    tags: ['React', '前端', '教程'],
    category: '技术',
    summary:
      'React 19 带来了 use()、Actions、useOptimistic 和 useFormStatus 等一批新能力，让数据请求和表单处理写起来更顺手。本文结合实际代码，整理最常用的几个新特性。',
    content: `
      <p>React 19 带来了不少值得关注的新能力，其中和日常开发关系最密切的，是 <strong>use()</strong>、<strong>Actions</strong> 以及配套的表单 Hooks。</p>
      <h2>一、use()：读取 Promise 与 Context</h2>
      <p>在 Suspense 包裹下，组件可以直接用 <code>use</code> 读取一个 Promise，不再需要手写 useEffect 去维护 loading 状态。</p>
      <pre><code>function PostList({ postsPromise }) {
  const posts = use(postsPromise);
  return posts.map(p => &lt;PostCard key={p.id} post={p} /&gt;);
}</code></pre>
      <h2>二、Actions：表单提交的新姿势</h2>
      <p>把函数传给 form 的 action 属性，React 会自动管理表单的提交状态，再配合 <code>useFormStatus</code> 就能拿到 pending 状态。</p>
      <ul>
        <li><code>useFormStatus</code>：在子组件里读取父级表单的提交状态。</li>
        <li><code>useOptimistic</code>：先乐观更新界面，再等待真实结果。</li>
        <li><code>useActionState</code>：把 Action 的返回值与错误信息统一管理。</li>
      </ul>
      <h2>三、ref 可以直接作为 props 传递</h2>
      <p>函数组件不再需要 <code>forwardRef</code>，直接把 ref 当成普通 prop 往下传即可，代码更简洁。</p>
      <h2>四、实战建议</h2>
      <blockquote>新特性不用一次全用上，先把最常用的 use() 和 Actions 吃透，再逐步迁移旧代码。</blockquote>
      <p>在课程设计这类纯前端项目中，Actions 同样适用——Mock 接口用 Promise 模拟，一样能体验到新 API 的便利。</p>
    `,
  },
  {
    id: '1764950400002',
    title: '用 Vite 8 重构我的博客：构建快到飞起',
    author: 'admin',
    date: '2026-12-05 20:30:00',
    tags: ['Vite', '前端', '工程化'],
    category: '技术',
    summary:
      '从老旧的脚手架迁移到 Vite 8，启动时间从十几秒降到一秒以内。本文记录本次重构的配置要点，包括路径别名、base 路径与 GitHub Pages 部署。',
    content: `
      <p>这个博客最早是用旧版脚手架创建的，每次启动都要等上十几秒。这次终于下定决心，用 Vite 8 重新搭了一遍。</p>
      <h2>为什么选择 Vite</h2>
      <ul>
        <li>开发环境下基于原生 ES 模块，按需编译，冷启动极快。</li>
        <li>生产环境使用 Rollup 打包，产物小、配置简单。</li>
        <li>对 React 19 的支持开箱即用。</li>
      </ul>
      <h2>关键的几处配置</h2>
      <p>部署到 GitHub Pages 时，仓库名会作为子路径，因此需要设置 <code>base</code>：</p>
      <pre><code>export default defineConfig({
  plugins: [react()],
  base: '/my-blog/',
});</code></pre>
      <p>如果项目使用 History 路由，还需要在托管平台配置回退规则；为了省事，本站直接改用 HashRouter，刷新页面时不会出现 404。</p>
      <h2>最后的效果</h2>
      <blockquote>冷启动不到 1 秒，打包不到 10 秒，改一行代码浏览器立刻热更新。</blockquote>
      <p>重构之后，写博客这件事本身也变得更让人愉快了。</p>
    `,
  },
  {
    id: '1763391600003',
    title: '深秋的东湖骑行：一条被低估的环湖路线',
    author: 'linxiaobei',
    date: '2026-11-18 16:40:00',
    tags: ['武汉', '骑行', '旅行'],
    category: '生活',
    summary:
      '东湖绿道全长一百多公里，但真正适合周末半日骑行的，是湖中道到磨山这一段。梧桐变色、湖风微凉，分享一条亲测好骑的路线。',
    content: `
      <p>十一月中旬的武汉，秋天短得惊人。趁着梧桐还没落尽，我骑完了东湖绿道的湖中道—磨山段。</p>
      <h2>路线概况</h2>
      <ul>
        <li><strong>起点</strong>：梨园广场</li>
        <li><strong>途经</strong>：湖中道 → 九女墩 → 磨山北门 → 楚天台脚下</li>
        <li><strong>全程</strong>：约 18 公里，慢骑 2 小时左右</li>
      </ul>
      <h2>沿途看点</h2>
      <p>湖中道两侧是成排的水杉和梧桐，阳光穿过树叶落在路面上，像铺了一层碎金。九女墩附近有一段临水栈道，适合停下来拍照。</p>
      <h3>骑行小贴士</h3>
      <ol>
        <li>周末绿道禁止机动车，上午九点前人最少。</li>
        <li>湖边风大，深秋记得带一件防风外套。</li>
        <li>共享单车也能骑，但长距离更推荐公路车或山地车。</li>
      </ol>
      <blockquote>骑到磨山脚下回头望，整片湖面像一块被风吹皱的蓝玻璃。</blockquote>
      <p>如果你也在武汉，别错过这个季节的东湖。</p>
    `,
  },
  {
    id: '1762098600004',
    title: '读《人类简史》：我们为什么相信故事',
    author: 'suwan',
    date: '2026-11-02 21:10:00',
    tags: ['读书', '历史', '思考'],
    category: '读书',
    summary:
      '尤瓦尔·赫拉利用“认知革命”解释智人如何凭借虚构故事实现大规模协作。金钱、国家、公司都是共同想象的产物——这个视角既震撼，也让人忍不住反问。',
    content: `
      <p>读《人类简史》最让我印象深刻的，不是书中那些宏大的时间线，而是作者反复抛出的一个观点：<strong>智人真正的超能力，是相信虚构的故事。</strong></p>
      <h2>认知革命：讲故事的能力</h2>
      <p>作者认为，大约七万年前，智人出现了新的思维和沟通方式。比起其他动物只能描述“河边的狮子”，智人可以谈论“守护神”“部落的祖先”，甚至从未见过的东西。</p>
      <p>正是因为能共享同一个故事，陌生人才可能围绕一个共同目标展开协作，部落的规模因此突破了一百五十人的上限。</p>
      <h2>金钱与国家也是故事</h2>
      <ul>
        <li><strong>金钱</strong>：一张纸本身不能吃不能用，大家都相信它有价值，它才有价值。</li>
        <li><strong>国家</strong>：边界、法律、主权，都是人们共同认可的想象秩序。</li>
        <li><strong>公司</strong>：法人这个概念，让一群人成为一个可以签约、负债的“虚拟个体”。</li>
      </ul>
      <blockquote>“我们之所以能建立庞大的社会，是因为我们能够想象出 mythical 的东西。”</blockquote>
      <h2>一点反问</h2>
      <p>书中的论述很有冲击力，但也容易滑向“一切都只是想象”的相对主义。合上书后我一直在想：如果故事是维系协作的黏合剂，那么我们今天刷到的信息、认同的身份，又是在被谁书写？</p>
      <p>也许读这本书的意义，不在于记住多少结论，而在于开始对“理所当然”保持一点警惕。</p>
    `,
  },
  {
    id: '1760077500005',
    title: 'Ant Design 6 主题定制从入门到暗色模式',
    author: 'lijincan',
    date: '2026-10-10 14:25:00',
    tags: ['AntD', '前端', '主题'],
    category: '技术',
    summary:
      'Ant Design 6 延续了 Design Token 的配置方式，借助 ConfigProvider 的 theme 属性，可以轻松实现品牌色定制与暗色主题切换。本文整理项目中的实际写法。',
    content: `
      <p>这次博客项目的界面全部基于 Ant Design 6 搭建，主题切换只用了不到三十行代码。</p>
      <h2>一、ConfigProvider 与算法</h2>
      <p>antd 提供 <code>theme.defaultAlgorithm</code> 和 <code>theme.darkAlgorithm</code> 两套算法，把当前的模式存进状态，切换即可。</p>
      <pre><code>&lt;ConfigProvider
  theme={{
    algorithm: mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: { colorPrimary: '#4f46e5', borderRadius: 8 },
  }}
&gt;</code></pre>
      <h2>二、自定义 Token</h2>
      <ul>
        <li><code>colorPrimary</code>：主色，决定按钮、链接、选中态。</li>
        <li><code>borderRadius</code>：统一圆角，卡片和输入框更柔和。</li>
        <li><code>fontFamily</code>：中文字体栈，提升阅读体验。</li>
      </ul>
      <h2>三、暗色模式的细节</h2>
      <p>组件库自动变暗之后，页面里的自定义样式（背景、文字、富文本内容）也要跟着换色，建议统一用 CSS 变量管理。</p>
      <blockquote>把主题模式写入 localStorage，刷新页面后依然保持用户上次的选择。</blockquote>
      <p>做好这一步，暗色主题这个加分项基本就稳了。</p>
    `,
  },
  {
    id: '1756684800006',
    title: '开学第一课：给大一新生的时间管理建议',
    author: 'suwan',
    date: '2026-09-01 08:00:00',
    tags: ['校园', '成长', '经验'],
    category: '校园',
    summary:
      '大学和高中最大的区别，是时间突然都归自己管了。课程、社团、社交、休息，怎么排才不慌？分享几个亲测有效的小方法。',
    content: `
      <p>又到一年开学季。看着校园里拖着行李箱的新面孔，想起自己刚入学时的手忙脚乱，决定写下这篇小建议。</p>
      <h2>一、先弄清楚“重要”和“紧急”</h2>
      <p>每天的待办事项可以分成四类：重要且紧急、重要不紧急、紧急不重要、不重要不紧急。大部分人的焦虑，来自把时间都花在了后两类上。</p>
      <ul>
        <li>重要且紧急：明天要交的作业。</li>
        <li>重要不紧急：背单词、锻炼、读专业书——最值得提前投入。</li>
        <li>紧急不重要：临时通知的杂事，能委托就委托。</li>
        <li>不重要不紧急：无目的地刷短视频。</li>
      </ul>
      <h2>二、课表之外的“固定时间”</h2>
      <p>不要等有空了才学习。给每周固定几个时间段，比如周二、周四晚上七点到九点去图书馆，把它当成一门必须上的课。</p>
      <h2>三、允许自己休息</h2>
      <blockquote>休息不是浪费时间，是让下一段时间更有效率。</blockquote>
      <p>周末留半天什么都不安排，去操场走走、和朋友吃顿饭。大学四年很长，不必把每一天都绷得太紧。</p>
    `,
  },
  {
    id: '1750000000007',
    title: '夏天的一碗冰粉：在家复刻川渝街头的清凉',
    author: 'admin',
    date: '2026-06-15 12:05:00',
    tags: ['美食', '夏天', '食谱'],
    category: '生活',
    summary:
      '三块钱的冰粉粉加一锅开水，就能复刻川渝街头的红糖冰粉。关键在于红糖水的浓稠度，以及配料要“冰、脆、香”三样齐全。',
    content: `
      <p>入夏之后，最想念的就是川渝街头那碗冰冰凉凉的红糖冰粉。其实在家做一点都不难。</p>
      <h2>原料准备</h2>
      <ul>
        <li>冰粉粉 10 克、开水 500 毫升</li>
        <li>红糖 40 克、清水适量</li>
        <li>配料：熟花生碎、葡萄干、山楂片、糍粑、时令水果</li>
      </ul>
      <h2>步骤</h2>
      <ol>
        <li>冰粉粉倒入开水中，边倒边搅拌，完全溶解后放凉，冷藏 3 小时凝固。</li>
        <li>红糖加水小火熬到微微挂勺，放凉备用。</li>
        <li>用勺子把凝固的冰粉舀成小块，浇上红糖水。</li>
        <li>铺上花生碎、山楂片、水果丁和糍粑，喜欢冰的可以加一勺碎冰。</li>
      </ol>
      <blockquote>红糖水一定要放凉再浇，不然冰粉会化成一碗汤。</blockquote>
      <p>一碗下肚，暑气消了大半。夏天啊，就该这样过。</p>
    `,
  },
  {
    id: '1772151600008',
    title: '用 Recharts 给博客做数据可视化',
    author: 'admin',
    date: '2026-03-08 19:00:00',
    tags: ['图表', '前端', 'Recharts'],
    category: '技术',
    summary:
      '归档页除了按年月列出文章，还可以用图表直观地看到发文趋势和分类占比。Recharts 基于 SVG 与 React 组件，接入成本很低。',
    content: `
      <p>给博客加图表是一个性价比很高的加分项。Recharts 的 API 很直观：一切皆组件。</p>
      <h2>一、安装与基本用法</h2>
      <pre><code>npm install recharts</code></pre>
      <p>一个柱状图只需要把 <code>ResponsiveContainer</code>、<code>BarChart</code>、<code>XAxis</code>、<code>YAxis</code>、<code>Tooltip</code>、<code>Bar</code> 按层级组合起来。</p>
      <h2>二、归档页的两个图表</h2>
      <ul>
        <li><strong>按年份发文统计</strong>：柱状图，X 轴是年份，Y 轴是文章数量。</li>
        <li><strong>分类占比</strong>：环形饼图，每个分类一种颜色，图例显示名称。</li>
      </ul>
      <h2>三、自适应与暗色模式</h2>
      <p><code>ResponsiveContainer</code> 让图表宽度跟随父容器变化，放到响应式栅格里也不会溢出；暗色模式下只需把坐标轴与图例颜色换成浅色即可。</p>
      <blockquote>数据可视化的意义，是让原本藏在列表里的规律一眼可见。</blockquote>
    `,
  },
  {
    id: '1759458000009',
    title: '国庆去长沙：三天两夜不踩坑路线',
    author: 'linxiaobei',
    date: '2025-10-03 10:20:00',
    tags: ['长沙', '旅行', '攻略'],
    category: '旅行',
    summary:
      '橘子洲、岳麓山、太平街、文和友……长沙适合特种兵式打卡，也适合慢慢逛吃。整理一份三天两夜路线，包含交通、住宿和排队建议。',
    content: `
      <p>国庆假期去了长沙，人确实多，但只要路线安排得当，体验还是非常好的。</p>
      <h2>行程安排</h2>
      <h3>Day 1：五一广场—坡子街—文和友</h3>
      <p>下午抵达后先去酒店放行李，晚上步行逛五一广场，宵夜吃小龙虾和臭豆腐。</p>
      <h3>Day 2：岳麓山—湖南大学—橘子洲</h3>
      <p>早上爬岳麓山，从东门上、南门下，山脚就是湖南大学和爱晚亭。傍晚去橘子洲看日落和夜景。</p>
      <h3>Day 3：湖南省博物馆—太平街</h3>
      <p>博物馆需要提前在公众号预约，马王堆汉墓陈列非常震撼。下午逛太平街买伴手礼后返程。</p>
      <h2>实用提示</h2>
      <ul>
        <li>热门餐厅建议提前线上取号，错峰吃饭。</li>
        <li>地铁出行最方便，岳麓山和橘子洲都在 2 号线上。</li>
        <li>茶颜悦色店很多，不用在五一广场排长队，居民区门店人少得多。</li>
      </ul>
      <blockquote>长沙的夜生活很丰富，记得给夜晚留点体力。</blockquote>
    `,
  },
  {
    id: '1755700200010',
    title: '读《活着》：苦难里长出的平静',
    author: 'suwan',
    date: '2025-08-20 22:30:00',
    tags: ['读书', '文学', '余华'],
    category: '读书',
    summary:
      '余华用福贵的一生写尽了苦难，却没有让读者停留在眼泪里。合上书之后，真正留下来的，是“为活着本身而活着”的平静力量。',
    content: `
      <p>读《活着》的那几天，我总是不自觉地想起福贵的一生。</p>
      <h2>一个普通人的命运长卷</h2>
      <p>从地主少爷到一无所有的佃农，从战争的炮火到饥荒的年月，福贵亲手埋葬了家中的每一个人。余华没有用煽情的笔调去渲染，而是借福贵自己的口，缓缓讲出那些往事。</p>
      <h2>为什么它不让人沉溺于悲伤</h2>
      <p>苦难写到了极致，文字反而是克制的。福贵讲起家珍，想起的是她做的鞋子；讲起有庆，想起的是那头老牛。那些细碎的温暖，把沉重的故事托住了。</p>
      <blockquote>“人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。”</blockquote>
      <h2>我的感受</h2>
      <ul>
        <li>生活不会因为一次挫折就结束，日子总要一天天地过。</li>
        <li>平静地叙述，本身就是一种巨大的力量。</li>
        <li>珍惜眼前具体的幸福，比追问意义重要得多。</li>
      </ul>
      <p>如果只能推荐一本当代中文小说，我会选它。</p>
    `,
  },
  {
    id: '1746507600011',
    title: '从零理解 JavaScript 闭包',
    author: 'admin',
    date: '2025-05-04 15:00:00',
    tags: ['JavaScript', '前端', '基础'],
    category: '技术',
    summary:
      '闭包是 JavaScript 面试和实际开发中绕不开的概念。本文用最简单的计数器例子解释闭包的本质：函数记住并继续访问它的词法作用域。',
    content: `
      <p>很多人背过“闭包是指有权访问另一个函数作用域中变量的函数”这句话，但真正理解它，还是得从代码出发。</p>
      <h2>一个计数器</h2>
      <pre><code>function createCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}
const counter = createCounter();
counter(); // 1
counter(); // 2</code></pre>
      <p><code>createCounter</code> 执行完之后，按理说它的局部变量应该被销毁，但 <code>counter</code> 依然能访问并修改 <code>count</code>，这就是闭包。</p>
      <h2>本质：词法作用域链接</h2>
      <ul>
        <li>函数在定义时记住自己所在的作用域，而不是调用时。</li>
        <li>内部函数持有外层函数活动对象的引用，外层因此不会被回收。</li>
        <li>被引用的变量是共享的，不是副本。</li>
      </ul>
      <h2>常见使用场景</h2>
      <ul>
        <li>封装私有变量，例如上面的计数器。</li>
        <li>防抖、节流函数。</li>
        <li>React 事件处理函数读取上一次渲染时的 state。</li>
      </ul>
      <blockquote>闭包本身不可怕，可怕的是循环里用 var 声明变量时共享同一个绑定。</blockquote>
    `,
  },
  {
    id: '1736902200012',
    title: '新年 flag：如何让计划不烂尾',
    author: 'lijincan',
    date: '2025-01-15 11:30:00',
    tags: ['成长', '效率', '复盘'],
    category: '校园',
    summary:
      '每年立 flag，每年倒 flag。今年换了个思路：目标少一点，动作具体一点，每月复盘一次。记录一下我自己的做法。',
    content: `
      <p>又到了立新年 flag 的时候。翻看去年的清单，真正完成的没有几个，今年决定换个方法。</p>
      <h2>一、把目标砍到三个以内</h2>
      <p>以前一次立七八条，结果每一条都只做了个开头。今年只留三个：每周运动三次、读完 12 本书、学好 React。</p>
      <h2>二、把目标改写成动作</h2>
      <ul>
        <li>“多读书” → “每天睡前读 20 页”。</li>
        <li>“学好前端” → “每周完成一个小项目或一篇笔记”。</li>
        <li>“多运动” → “每周二、四、六晚上去操场”。</li>
      </ul>
      <h2>三、每月最后一天复盘</h2>
      <p>用一页纸写下：这个月做了什么、卡在哪里、下个月怎么调整。不是为了批评自己，而是为了让计划还能继续。</p>
      <blockquote>计划的意义不是逼自己完美执行，而是给每天的选择一个方向。</blockquote>
      <p>希望年底回头看时，至少有一样坚持了下来。</p>
    `,
  },
  {
    id: '1731313200013',
    title: '武汉的秋天很短，但银杏很长',
    author: 'linxiaobei',
    date: '2024-11-11 17:20:00',
    tags: ['武汉', '秋天', '摄影'],
    category: '生活',
    summary:
      '武汉的秋天常常只有两三周，但校园里的银杏一旦变黄，就能把整个季节拉得很长。趁着周末，带上相机去拍了几张照片。',
    content: `
      <p>武汉的秋天短得像个意外，前一天还穿着短袖，一场雨过后就要翻出外套。但还好，银杏会替秋天多待一会儿。</p>
      <h2>校园里的银杏大道</h2>
      <p>从图书馆往东走的那条路，两侧种满了银杏。十一月初叶子刚黄到一半，阳光一照，整条路都是暖金色的。</p>
      <h2>拍照小技巧</h2>
      <ul>
        <li>避开正午，上午九点前或下午四点后的光线更柔和。</li>
        <li>人像用 35mm 或 50mm 定焦，背景虚化后叶片会变成光斑。</li>
        <li>可以仰拍，让黄色树叶占满画面，搭配蓝天。</li>
        <li>落叶铺满地面的角度，蹲下来低机位拍最有层次。</li>
      </ul>
      <blockquote>梧桐落了，银杏黄了，武汉的秋天就算来过了。</blockquote>
      <p>趁着叶子还没落光，多去走走吧。</p>
    `,
  },
  {
    id: '1725940200014',
    title: '教师节：那些改变过我的老师',
    author: 'suwan',
    date: '2024-09-10 09:00:00',
    tags: ['校园', '回忆', '感恩'],
    category: '校园',
    summary:
      '教师节总会让人想起几位特别的老师。他们未必教过最多的知识，却在某个时刻给过鼓励和信任，让人记了很多年。',
    content: `
      <p>每年教师节，总会想起几位老师。仔细想想，改变我的往往不是他们教的知识点，而是某句话、某个眼神。</p>
      <h2>初中的语文老师</h2>
      <p>那时候我的作文总是写得平平无奇，她却在我的周记后面写了一整页评语，最后一句是：“你的观察很细，继续写下去。”从那天起，我开始相信自己是会写东西的。</p>
      <h2>高中的数学老师</h2>
      <p>他从来不按成绩排名点人回答问题，而是说“这道题我想听听平时不怎么举手的同学”。被叫到的那次我答错了，他只是点点头：“思路是对的，再检查一遍符号。”那种被认真对待的感觉，比考好一次更让人踏实。</p>
      <h2>我想对他们说</h2>
      <blockquote>一位好老师，会让学生相信自己是值得被看见的。</blockquote>
      <p>如果你现在还能联系上某位想感谢的老师，不妨发一条消息。教师节快乐。</p>
    `,
  },
  {
    id: '1721553900015',
    title: '在家做一碗热干面：芝麻酱是关键',
    author: 'admin',
    date: '2024-07-21 18:45:00',
    tags: ['美食', '武汉', '食谱'],
    category: '生活',
    summary:
      '热干面的灵魂是芝麻酱，碱水面、香油、萝卜丁缺一不可。用超市能买到的材料，在家也能做出接近街边摊的味道。',
    content: `
      <p>离开武汉的时候，最想念的就是早上那碗热干面。其实在家也能做，关键是芝麻酱和面条。</p>
      <h2>材料</h2>
      <ul>
        <li>碱水面 150 克</li>
        <li>纯芝麻酱 2 勺、香油 1 勺</li>
        <li>生抽 1 勺、镇江香醋少许、白糖少许</li>
        <li>萝卜丁、酸豆角、葱花、辣椒油适量</li>
      </ul>
      <h2>步骤</h2>
      <ol>
        <li>碱水面下锅煮到八成熟，捞出沥水，拌一点香油摊开晾凉，武汉人叫“掸面”。</li>
        <li>吃之前把面放进沸水烫十几秒，捞出沥干。</li>
        <li>芝麻酱先用温水或香油慢慢澥开，调到能挂住筷子的浓稠度。</li>
        <li>把酱料和调味料倒进面里，快速拌匀，撒上萝卜丁和葱花。</li>
      </ol>
      <blockquote>芝麻酱一定要提前澥开，直接往面上倒会结成一坨。</blockquote>
      <p>配一碗蛋酒，就是武汉人最地道的过早。</p>
    `,
  },
  {
    id: '1714996800016',
    title: 'Git 入门：从 clone 到 pull request',
    author: 'admin',
    date: '2024-05-06 20:00:00',
    tags: ['Git', '工具', '教程'],
    category: '技术',
    summary:
      'Git 是每个开发者绕不开的工具。本文梳理从克隆仓库、提交修改、推送到发起 Pull Request 的完整流程，适合刚入门的同学。',
    content: `
      <p>刚接触 Git 时，各种命令很容易劝退。其实日常工作流最常用的就那几个，先把它们用熟就好。</p>
      <h2>一、克隆仓库</h2>
      <pre><code>git clone https://github.com/用户名/仓库名.git
cd 仓库名</code></pre>
      <h2>二、修改与提交</h2>
      <pre><code>git status
git add .
git commit -m "feat: 添加文章详情页"</code></pre>
      <p>提交信息建议写清楚“做了什么”，例如 <code>fix: 修复分页跳转错误</code>。</p>
      <h2>三、推送到远程</h2>
      <pre><code>git push origin main</code></pre>
      <h2>四、协作流程</h2>
      <ul>
        <li>先 fork 别人的仓库到自己的账号下。</li>
        <li>克隆自己的 fork，新建分支开发。</li>
        <li>推送分支后在网页上发起 Pull Request，等待作者审核合并。</li>
      </ul>
      <blockquote>提交前先执行 git status，确认没有把 node_modules 或密钥文件一起提交。</blockquote>
      <p>多练几次，Git 就会从拦路虎变成顺手的工具。</p>
    `,
  },
  {
    id: '1710214200017',
    title: '春困自救指南：早八人的作息调整',
    author: 'lijincan',
    date: '2024-03-12 07:30:00',
    tags: ['校园', '生活', '效率'],
    category: '校园',
    summary:
      '春天一到，早八的课总是忍不住打瞌睡。调整了一周作息之后，整理出几条真正有用的小办法：早睡比什么咖啡都管用。',
    content: `
      <p>春天来了，气温回升，人却越来越困。早八的教室后排，趴倒了一片。经过一周的调整，分享几个亲测有效的办法。</p>
      <h2>一、往前挪半小时睡觉</h2>
      <p>困的根本原因是睡眠不足。与其早上靠两杯咖啡硬撑，不如晚上试着提前半小时放下手机。</p>
      <h2>二、把早饭吃对</h2>
      <ul>
        <li>不要空腹上早八，也不要点太油的早点。</li>
        <li>蛋白质和少量碳水搭配，比如鸡蛋、豆浆、全麦面包。</li>
        <li>咖啡尽量在上午十点前喝，下午容易影响睡眠。</li>
      </ul>
      <h2>三、课间起身活动</h2>
      <p>课间十分钟别继续坐着，走到走廊吹吹风、伸个懒腰，比刷手机更能恢复精神。</p>
      <blockquote>春困不是懒，是身体在提醒你该好好睡觉了。</blockquote>
      <p>作息调顺之后，早八也没那么可怕了。</p>
    `,
  },
  {
    id: '1704726000018',
    title: '2023 年度总结：慢一点也没关系',
    author: 'lijincan',
    date: '2024-01-08 23:00:00',
    tags: ['总结', '成长', '复盘'],
    category: '随笔',
    summary:
      '2023 年的最后一天，翻完整年的相册和日记。这一年没有特别惊人的成绩，但学会了很多小事，也慢慢接受了自己的节奏。',
    content: `
      <p>2023 年过得很快，快到很多事还没来得及记录就已经过去。翻完一整年的相册和日记，写下这份总结。</p>
      <h2>这一年做成的事</h2>
      <ul>
        <li>第一次独立完成一个完整的网页项目。</li>
        <li>坚持跑步两个月，虽然中途断过，但确实跑完了 100 公里。</li>
        <li>读完了 8 本书，比去年多两本。</li>
      </ul>
      <h2>没做好的事</h2>
      <p>计划里的英语单词打卡只坚持了三周；想学的新技术总是被各种事情打断。以前会因此自责，现在更愿意把它们当成下一年可以继续的方向。</p>
      <blockquote>别人有别人的时区，慢一点也没关系。</blockquote>
      <h2>写给 2024</h2>
      <p>希望新的一年，少一点焦虑，多一些具体的行动。把想做的事一件件写下来，然后慢慢去做。</p>
    `,
  },
  {
    id: '1754619000019',
    title: 'Python 自动化脚本：批量整理实验报告',
    author: 'lijincan',
    date: '2026-08-08 10:10:00',
    tags: ['Python', '工具', '自动化'],
    category: '技术',
    summary:
      '每学期末都要整理一堆格式各异的实验报告，手动改名、合并特别费时间。写个 Python 脚本，按课程和学号批量归档，一个命令搞定。',
    content: `
      <p>期末整理实验报告的时候，最烦的就是文件命名五花八门。今年写了个小脚本，把这件事彻底自动化了。</p>
      <h2>要解决的问题</h2>
      <ul>
        <li>把“实验1.docx”“实验报告1.doc”这类文件统一改名。</li>
        <li>按课程建立文件夹，批量移动和归档。</li>
        <li>统计每个文件的大小与修改时间，导出成清单。</li>
      </ul>
      <h2>核心代码</h2>
      <pre><code>from pathlib import Path
import shutil

src = Path('待整理')
dst = Path('已归档')
for i, f in enumerate(sorted(src.glob('*')), start=1):
    target = dst / f'实验报告{i}{f.suffix}'
    shutil.copy2(f, target)
    print('已复制：', target)</code></pre>
      <h2>写脚本的心得</h2>
      <blockquote>自动化脚本的第一原则是：先复制、再处理，永远别直接动原始文件。</blockquote>
      <p>文件操作尽量用 pathlib，比字符串拼接路径更安全；影印或复制前先打印一遍目标路径确认，避免误操作。</p>
    `,
  },
];
