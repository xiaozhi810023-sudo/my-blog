import { Layout } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { BLOG_INFO } from '../../api/mockData';
import './index.css';

const { Footer: AntFooter } = Layout;

export default function Footer() {
  return (
    <AntFooter className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">{BLOG_INFO.name}</div>
        <p className="footer-slogan">{BLOG_INFO.slogan}</p>
        <div className="footer-links">
          <Link to="/">首页</Link>
          <Link to="/archive">归档</Link>
          <Link to="/write">写文章</Link>
          <Link to="/about">我的</Link>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {BLOG_INFO.name} · {BLOG_INFO.author}（{BLOG_INFO.studentId}）
          <span className="footer-heart">
            <HeartFilled /> React 课程设计 · Vite + React 19 + Ant Design 6
          </span>
        </p>
      </div>
    </AntFooter>
  );
}
