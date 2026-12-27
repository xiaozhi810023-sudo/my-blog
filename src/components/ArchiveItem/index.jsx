import { Link } from 'react-router-dom';
import { Tag } from 'antd';
import { useAuth } from '../../context/AuthContext';
import { CATEGORY_COLORS } from '../../utils/constants';
import { formatDate } from '../../utils/format';
import './index.css';

// 归档时间线中的单篇文章条目
export default function ArchiveItem({ post }) {
  const { getUserDisplayName } = useAuth();

  return (
    <div className="archive-item">
      <span className="archive-item-date">{formatDate(post.date, 'MM-DD')}</span>
      <Link to={`/post/${post.id}`} className="archive-item-title">
        {post.title}
      </Link>
      <span className="archive-item-meta">
        <Tag color={CATEGORY_COLORS[post.category] || 'blue'} variant="filled" className="archive-item-tag">
          {post.category}
        </Tag>
        <span className="archive-item-author">{getUserDisplayName(post.author)}</span>
      </span>
    </div>
  );
}
