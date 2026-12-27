import { Link, useNavigate, useParams } from 'react-router-dom';
import { App as AntdApp, Avatar, Button, Divider, Popconfirm, Result, Space, Tag } from 'antd';
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  FolderOutlined,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import { CATEGORY_COLORS, canManagePost, getAvatarColor, getInitial } from '../../utils/constants';
import { formatDate, getReadingTime } from '../../utils/format';
import './index.css';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const { sortedPosts, getPostById, deletePost } = usePosts();
  const { user, getUser, getUserDisplayName } = useAuth();

  const post = getPostById(id);

  // 文章不存在（可能已被删除或链接有误）
  if (!post) {
    return (
      <div className="post-detail-page">
        <Result
          status="404"
          title="文章不存在"
          subTitle="这篇文章可能已被删除，或者链接地址有误。"
          extra={
            <Space>
              <Button type="primary" onClick={() => navigate('/')}>
                返回首页
              </Button>
              <Button onClick={() => navigate(-1)}>返回上一页</Button>
            </Space>
          }
        />
      </div>
    );
  }

  const author = getUser(post.author);
  const authorName = getUserDisplayName(post.author);
  const canEdit = canManagePost(user, post);

  // 上一篇 / 下一篇文章
  const index = sortedPosts.findIndex((p) => String(p.id) === String(post.id));
  const newer = index > 0 ? sortedPosts[index - 1] : null;
  const older = index >= 0 && index < sortedPosts.length - 1 ? sortedPosts[index + 1] : null;

  const handleDelete = () => {
    deletePost(post.id);
    message.success('文章已删除');
    navigate('/');
  };

  return (
    <div className="post-detail-page">
      <div className="post-detail-toolbar">
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          返回
        </Button>
        {canEdit && (
          <Space>
            <Button icon={<EditOutlined />} onClick={() => navigate(`/edit/${post.id}`)}>
              编辑文章
            </Button>
            <Popconfirm
              title="确定删除这篇文章吗？"
              description="删除后无法恢复，请谨慎操作。"
              okText="删除"
              cancelText="取消"
              okButtonProps={{ danger: true }}
              onConfirm={handleDelete}
            >
              <Button danger icon={<DeleteOutlined />}>
                删除文章
              </Button>
            </Popconfirm>
          </Space>
        )}
      </div>

      <article className="post-detail-paper">
        <header className="post-detail-header">
          <Tag
            color={CATEGORY_COLORS[post.category] || 'blue'}
            icon={<FolderOutlined />}
            variant="filled"
            className="post-detail-category"
          >
            {post.category}
          </Tag>
          <h1 className="post-detail-title">{post.title}</h1>

          <div className="post-detail-meta">
            <span className="meta-item">
              <Avatar
                size={26}
                src={author?.about?.avatar || undefined}
                style={{ background: getAvatarColor(post.author) }}
              >
                {getInitial(authorName)}
              </Avatar>
              {authorName}
            </span>
            <span className="meta-item">
              <CalendarOutlined /> {formatDate(post.date, 'YYYY年MM月DD日 HH:mm')}
            </span>
            <span className="meta-item">
              <ClockCircleOutlined /> 约 {getReadingTime(post.content)} 分钟读完
            </span>
            {post.updatedAt && (
              <span className="meta-item meta-updated">
                更新于 {formatDate(post.updatedAt, 'YYYY-MM-DD HH:mm')}
              </span>
            )}
          </div>

          <div className="post-detail-tags">
            {(post.tags || []).map((tag) => (
              <Tag key={tag} className="soft-tag" variant="filled">
                #{tag}
              </Tag>
            ))}
          </div>
        </header>

        <Divider className="post-detail-divider" />

        {/* 文章正文为富文本 HTML，由富文本编辑器生成 */}
        <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      {(newer || older) && (
        <nav className="post-nav">
          {newer ? (
            <Link to={`/post/${newer.id}`} className="post-nav-card post-nav-prev">
              <span className="post-nav-label">
                <LeftOutlined /> 上一篇
              </span>
              <span className="post-nav-title">{newer.title}</span>
            </Link>
          ) : (
            <span className="post-nav-placeholder" />
          )}
          {older ? (
            <Link to={`/post/${older.id}`} className="post-nav-card post-nav-next">
              <span className="post-nav-label">
                下一篇 <RightOutlined />
              </span>
              <span className="post-nav-title">{older.title}</span>
            </Link>
          ) : (
            <span className="post-nav-placeholder" />
          )}
        </nav>
      )}

      <div className="post-detail-bottom">
        <Button type="primary" onClick={() => navigate('/')}>
          返回首页查看更多文章
        </Button>
      </div>
    </div>
  );
}
