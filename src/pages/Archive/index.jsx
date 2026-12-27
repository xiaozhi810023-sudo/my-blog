import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card, Col, Row, Statistic, Tag, Timeline } from 'antd';
import {
  CalendarOutlined,
  FileTextOutlined,
  FolderOutlined,
  TagsOutlined,
} from '@ant-design/icons';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import dayjs from 'dayjs';
import ArchiveItem from '../../components/ArchiveItem';
import { usePosts } from '../../context/PostsContext';
import { CATEGORIES } from '../../api/mockData';
import './index.css';

// 分类在图中的固定配色
const CATEGORY_CHART_COLORS = {
  技术: '#4f46e5',
  生活: '#10b981',
  读书: '#8b5cf6',
  校园: '#06b6d4',
  旅行: '#f59e0b',
  随笔: '#ec4899',
};

const CHART_TEXT = '#8c8c8c';
const CHART_GRID = 'rgba(128, 128, 128, 0.22)';

export default function Archive() {
  const { sortedPosts } = usePosts();

  // 按 年 → 月 分组
  const grouped = useMemo(() => {
    const yearMap = new Map();
    sortedPosts.forEach((post) => {
      const d = dayjs(post.date);
      const year = d.format('YYYY');
      const month = d.format('MM');
      if (!yearMap.has(year)) yearMap.set(year, new Map());
      const monthMap = yearMap.get(year);
      if (!monthMap.has(month)) monthMap.set(month, []);
      monthMap.get(month).push(post);
    });

    return Array.from(yearMap.entries()).map(([year, monthMap]) => {
      const months = Array.from(monthMap.entries()).map(([month, list]) => ({ month, list }));
      const count = months.reduce((sum, m) => sum + m.list.length, 0);
      return { year, count, months };
    });
  }, [sortedPosts]);

  // 年度发文量（柱状图数据）
  const yearStats = useMemo(
    () => grouped.map((g) => ({ year: g.year, count: g.count })).sort((a, b) => a.year.localeCompare(b.year)),
    [grouped],
  );

  // 分类占比（饼图数据）
  const categoryStats = useMemo(
    () =>
      CATEGORIES.map((name) => ({
        name,
        value: sortedPosts.filter((p) => p.category === name).length,
      })).filter((item) => item.value > 0),
    [sortedPosts],
  );

  // 标签统计
  const tagStats = useMemo(() => {
    const countMap = new Map();
    sortedPosts.forEach((post) => {
      (post.tags || []).forEach((tag) => countMap.set(tag, (countMap.get(tag) || 0) + 1));
    });
    return Array.from(countMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [sortedPosts]);

  const yearCount = grouped.length;

  return (
    <div className="archive-page">
      <header className="page-header">
        <h1 className="page-title">文章归档</h1>
        <p className="page-desc">按时间线回顾每一篇文章，并用图表看看这些年的写作轨迹。</p>
      </header>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="archive-stats">
        <Col xs={12} md={6}>
          <Card className="stat-card" styles={{ body: { padding: '18px 20px' } }}>
            <Statistic title="文章总数" value={sortedPosts.length} suffix="篇" prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card className="stat-card" styles={{ body: { padding: '18px 20px' } }}>
            <Statistic title="覆盖年份" value={yearCount} suffix="年" prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card className="stat-card" styles={{ body: { padding: '18px 20px' } }}>
            <Statistic title="文章分类" value={categoryStats.length} suffix="个" prefix={<FolderOutlined />} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card className="stat-card" styles={{ body: { padding: '18px 20px' } }}>
            <Statistic title="标签数量" value={tagStats.length} suffix="个" prefix={<TagsOutlined />} />
          </Card>
        </Col>
      </Row>

      {/* 图表统计（Recharts） */}
      <Row gutter={[16, 16]} className="archive-charts">
        <Col xs={24} lg={12}>
          <Card
            className="chart-card"
            title="年度发文统计"
            extra={<span className="chart-extra">按年份</span>}
          >
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={yearStats} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
                <XAxis dataKey="year" tick={{ fill: CHART_TEXT, fontSize: 13 }} axisLine={false} tickLine={false} />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: CHART_TEXT, fontSize: 13 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(79, 70, 229, 0.06)' }}
                  formatter={(value) => [`${value} 篇`, '文章数']}
                  labelFormatter={(label) => `${label} 年`}
                />
                <Bar dataKey="count" name="文章数" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={46} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="chart-card"
            title="分类占比"
            extra={<span className="chart-extra">共 {sortedPosts.length} 篇</span>}
          >
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryStats}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="46%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                  stroke="none"
                >
                  {categoryStats.map((entry) => (
                    <Cell key={entry.name} fill={CATEGORY_CHART_COLORS[entry.name] || '#4f46e5'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} 篇`, name]} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{ fontSize: 13, color: CHART_TEXT }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* 时间线 + 标签云 */}
      <Row gutter={[16, 16]} className="archive-body">
        <Col xs={24} lg={16}>
          <Card className="timeline-card" title="时间线" styles={{ body: { paddingTop: 24 } }}>
            {grouped.map((group) => (
              <section key={group.year} className="archive-year">
                <div className="archive-year-header">
                  <span className="archive-year-num">{group.year}</span>
                  <span className="archive-year-count">{group.count} 篇文章</span>
                </div>
                {group.months.map((month) => (
                  <div key={month.month} className="archive-month">
                    <div className="archive-month-title">
                      {Number(month.month)} 月
                      <span className="archive-month-count">{month.list.length} 篇</span>
                    </div>
                    <Timeline
                      className="archive-timeline"
                      items={month.list.map((post) => ({
                        key: post.id,
                        color: '#4f46e5',
                        content: <ArchiveItem post={post} />,
                      }))}
                    />
                  </div>
                ))}
              </section>
            ))}
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card className="tag-card" title="标签云" extra={<span className="chart-extra">点击标签搜索</span>}>
            <div className="tag-cloud">
              {tagStats.map((tag) => (
                <Link key={tag.name} to={`/?q=${encodeURIComponent(tag.name)}`}>
                  <Tag
                    className="tag-cloud-item"
                    style={{ fontSize: `${Math.min(12 + tag.count * 2, 20)}px` }}
                    variant="filled"
                  >
                    #{tag.name}
                    <span className="tag-cloud-count">{tag.count}</span>
                  </Tag>
                </Link>
              ))}
            </div>
            <p className="tag-cloud-hint">标签字号越大，表示使用该标签的文章越多。</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
