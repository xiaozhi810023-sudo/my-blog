import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, Col, Empty, Input, Pagination, Row, Select, Space } from 'antd';
import {
  EditOutlined,
  FileTextOutlined,
  FolderOutlined,
  SearchOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import PostCard from '../../components/PostCard';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import { CATEGORIES } from '../../api/mockData';
import { stripHtml } from '../../utils/format';
import './index.css';

const PAGE_SIZE = 6;

export default function Home() {
  const { sortedPosts, posts } = usePosts();
  const { getUserDisplayName } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '全部';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  // 输入框内容与 URL 中的关键词同步
  const [inputValue, setInputValue] = useState(q);
  useEffect(() => {
    setInputValue(q);
  }, [q]);

  const updateQuery = (patch) => {
    const next = { q, category, page: String(page), ...patch };
    const sp = new URLSearchParams();
    if (next.q) sp.set('q', next.q);
    if (next.category && next.category !== '全部') sp.set('category', next.category);
    const p = Number(next.page) || 1;
    if (p > 1) sp.set('page', String(p));
    setSearchParams(sp);
  };

  // 按关键词 + 分类过滤文章
  const filtered = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return sortedPosts.filter((post) => {
      if (category !== '全部' && post.category !== category) return false;
      if (!kw) return true;
      const haystack = [
        post.title,
        post.summary,
        post.category,
        (post.tags || []).join(' '),
        getUserDisplayName(post.author),
        stripHtml(post.content),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(kw);
    });
  }, [sortedPosts, q, category, getUserDisplayName]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // 统计信息
  const authorCount = useMemo(() => new Set(posts.map((p) => p.author)).size, [posts]);
  const hasFilter = q !== '' || category !== '全部';

  const handleSearch = (value) => {
    updateQuery({ q: value.trim(), page: '1' });
  };

  const handlePageChange = (nextPage) => {
    updateQuery({ page: String(nextPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => updateQuery({ q: '', category: '全部', page: '1' });

  return (
    <div className="home-page">
      {/* 顶部横幅 */}
      <section className="home-hero">
        <div className="hero-badge">
          <EditOutlined /> 记录 · 分享 · 成长
        </div>
        <h1 className="hero-title">
          记录<span className="hero-highlight">代码与生活</span>里的光
        </h1>
        <p className="hero-subtitle">
          这里有前端笔记、读书随想、校园日常与城市烟火，欢迎来到我的个人博客。
        </p>

        <div className="hero-search">
          <Input.Search
            size="large"
            allowClear
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onSearch={handleSearch}
            placeholder="搜索文章标题、内容、标签或作者…"
            enterButton={
              <Button type="primary" size="large" icon={<SearchOutlined />}>
                搜索
              </Button>
            }
            aria-label="搜索文章"
          />
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <FileTextOutlined />
            <span className="hero-stat-num">{posts.length}</span>
            <span className="hero-stat-label">篇文章</span>
          </div>
          <div className="hero-stat">
            <FolderOutlined />
            <span className="hero-stat-num">{CATEGORIES.length}</span>
            <span className="hero-stat-label">个分类</span>
          </div>
          <div className="hero-stat">
            <TeamOutlined />
            <span className="hero-stat-num">{authorCount}</span>
            <span className="hero-stat-label">位作者</span>
          </div>
        </div>
      </section>

      {/* 文章列表区 */}
      <section className="home-list">
        <div className="list-toolbar">
          <div className="list-toolbar-left">
            <h2 className="list-title">{hasFilter ? '搜索结果' : '最新文章'}</h2>
            <span className="list-count">
              {hasFilter ? `共找到 ${filtered.length} 篇` : `共 ${filtered.length} 篇`}
            </span>
          </div>
          <Space size={12} wrap>
            {hasFilter && (
              <Button type="link" onClick={clearFilters} className="clear-filter-btn">
                清除筛选
              </Button>
            )}
            <Select
              value={category}
              aria-label="按分类筛选"
              style={{ width: 140 }}
              onChange={(value) => updateQuery({ category: value, page: '1' })}
              options={[
                { value: '全部', label: '全部分类' },
                ...CATEGORIES.map((c) => ({ value: c, label: c })),
              ]}
            />
          </Space>
        </div>

        {pagePosts.length > 0 ? (
          <>
            <Row gutter={[24, 24]}>
              {pagePosts.map((post, index) => (
                <Col key={post.id} xs={24} sm={12} lg={8}>
                  <PostCard post={post} index={index} />
                </Col>
              ))}
            </Row>
            <div className="list-pagination">
              <Pagination
                current={safePage}
                pageSize={PAGE_SIZE}
                total={filtered.length}
                showSizeChanger={false}
                showTotal={(total) => `共 ${total} 篇文章`}
                onChange={handlePageChange}
              />
            </div>
          </>
        ) : (
          <div className="list-empty">
            <Empty description={q ? `没有找到与“${q}”相关的文章` : '这个分类下还没有文章'}>
              <Button type="primary" onClick={clearFilters}>
                查看全部文章
              </Button>
            </Empty>
          </div>
        )}
      </section>
    </div>
  );
}
