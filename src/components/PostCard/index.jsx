import { Link } from 'react-router-dom';
import { Avatar, Card, Tag } from 'antd';
import {
  ArrowRightOutlined,
  BookOutlined,
  ClockCircleOutlined,
  CodeOutlined,
  CoffeeOutlined,
  CompassOutlined,
  EditOutlined,
  ReadOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { CATEGORY_COLORS, getAvatarColor, getInitial } from '../../utils/constants';
import { formatDate, getReadingTime } from '../../utils/format';
import './index.css';

const CATEGORY_ICONS = {
  技术: <CodeOutlined />,
  生活: <CoffeeOutlined />,
  读书: <BookOutlined />,
  校园: <ReadOutlined />,
  旅行: <CompassOutlined />,
  随笔: <EditOutlined />,
};

export default function PostCard({ post, index = 0 }) {
  const { getUser, getUserDisplayName } = useAuth();
  const author = getUser(post.author);
  const authorName = getUserDisplayName(post.author);

  return (
    <Card
      hoverable
      className="post-card"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      styles={{ body: { padding: '20px 22px 18px', display: 'flex', flexDirection: 'column', height: '100%' } }}
    >
      <div className="post-card-top">
        <Tag color={CATEGORY_COLORS[post.category] || 'blue'} icon={CATEGORY_ICONS[post.category]} variant="filled">
          {post.category}
        </Tag>
        <span className="post-card-date">
          <ClockCircleOutlined /> {formatDate(post.date, 'YYYY-MM-DD')}
        </span>
      </div>

      <h3 className="post-card-title">
        <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h3>

      <p className="post-card-summary">{post.summary}</p>

      <div className="post-card-tags">
        {(post.tags || []).slice(0, 4).map((tag) => (
          <Tag key={tag} className="soft-tag" variant="filled">
            #{tag}
          </Tag>
        ))}
      </div>

      <div className="post-card-footer">
        <div className="post-card-author">
          <Avatar
            size={28}
            src={author?.about?.avatar || undefined}
            style={{ background: getAvatarColor(post.author) }}
          >
            {getInitial(authorName)}
          </Avatar>
          <span className="post-card-author-name">{authorName}</span>
          <span className="post-card-dot">·</span>
          <span className="post-card-readtime">约 {getReadingTime(post.content)} 分钟</span>
        </div>
        <Link to={`/post/${post.id}`} className="read-more">
          阅读全文 <ArrowRightOutlined />
        </Link>
      </div>
    </Card>
  );
}
