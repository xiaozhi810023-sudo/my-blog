import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { App as AntdApp, Avatar, Button, Drawer, Dropdown, Grid, Layout, Menu, Space, Tag, Tooltip } from 'antd';
import {
  BulbFilled,
  BulbOutlined,
  EditOutlined,
  HistoryOutlined,
  HomeOutlined,
  LoginOutlined,
  LogoutOutlined,
  MenuOutlined,
  ReadOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getAvatarColor, getInitial } from '../../utils/constants';
import './index.css';

const { Header: AntHeader } = Layout;

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = Grid.useBreakpoint();
  const isMobile = screens.md === false;
  const { user, logout } = useAuth();
  const { mode, toggleTheme } = useTheme();
  const { message } = AntdApp.useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { key: '/', icon: <HomeOutlined />, label: <Link to="/">首页</Link> },
    { key: '/archive', icon: <HistoryOutlined />, label: <Link to="/archive">归档</Link> },
    { key: '/write', icon: <EditOutlined />, label: <Link to="/write">写文章</Link> },
    { key: '/about', icon: <UserOutlined />, label: <Link to="/about">我的</Link> },
  ];

  // 根据当前路径高亮对应的导航项
  let selectedKey = location.pathname;
  if (selectedKey.startsWith('/post/')) selectedKey = '/';
  if (selectedKey.startsWith('/edit/')) selectedKey = '/write';

  const displayName = user?.about?.name || user?.nickname || user?.username || '';

  const handleLogout = () => {
    logout();
    message.success('已退出登录');
    setDrawerOpen(false);
    navigate('/');
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: `已登录：${displayName}`,
      disabled: true,
    },
    { type: 'divider' },
    { key: 'about', icon: <UserOutlined />, label: '我的主页' },
    { key: 'write', icon: <EditOutlined />, label: '写文章' },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ];

  const onUserMenuClick = ({ key }) => {
    if (key === 'about') navigate('/about');
    if (key === 'write') navigate('/write');
    if (key === 'logout') handleLogout();
  };

  const themeButton = (
    <Tooltip title={mode === 'dark' ? '切换到浅色模式' : '切换到暗色模式'}>
      <Button
        type="text"
        shape="circle"
        aria-label="切换主题"
        icon={mode === 'dark' ? <BulbFilled /> : <BulbOutlined />}
        onClick={toggleTheme}
      />
    </Tooltip>
  );

  return (
    <>
      <AntHeader className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="返回首页">
            <span className="brand-logo">
              <ReadOutlined />
            </span>
            <span className="brand-text">墨韵博客</span>
          </Link>

          {!isMobile && (
            <Menu
              mode="horizontal"
              className="nav-menu"
              items={navItems}
              selectedKeys={[selectedKey]}
            />
          )}

          <Space size={8} className="header-actions">
            {themeButton}
            {user ? (
              <Dropdown menu={{ items: userMenuItems, onClick: onUserMenuClick }} placement="bottomRight">
                <button type="button" className="user-chip">
                  <Avatar
                    size={32}
                    src={user.about?.avatar || undefined}
                    style={{ background: getAvatarColor(user.username), flexShrink: 0 }}
                  >
                    {getInitial(displayName)}
                  </Avatar>
                  {!isMobile && <span className="user-chip-name">{displayName}</span>}
                  {!isMobile && user.role === 'admin' && (
                    <Tag color="gold" className="role-tag">
                      管理员
                    </Tag>
                  )}
                </button>
              </Dropdown>
            ) : (
              !isMobile && (
                <Space size={8}>
                  <Button icon={<LoginOutlined />} onClick={() => navigate('/login')}>
                    登录
                  </Button>
                  <Button type="primary" onClick={() => navigate('/login?mode=register')}>
                    注册
                  </Button>
                </Space>
              )
            )}
            {isMobile && (
              <Button
                type="text"
                icon={<MenuOutlined />}
                aria-label="打开导航菜单"
                onClick={() => setDrawerOpen(true)}
              />
            )}
          </Space>
        </div>
      </AntHeader>

      <Drawer
        title="墨韵博客"
        placement="right"
        size={260}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Menu
          mode="vertical"
          items={navItems}
          selectedKeys={[selectedKey]}
          onClick={() => setDrawerOpen(false)}
          style={{ borderInlineEnd: 'none' }}
        />
        <div className="drawer-auth">
          {user ? (
            <>
              <div className="drawer-user">
                <Avatar
                  size={36}
                  src={user.about?.avatar || undefined}
                  style={{ background: getAvatarColor(user.username) }}
                >
                  {getInitial(displayName)}
                </Avatar>
                <span>{displayName}</span>
              </div>
              <Button block danger icon={<LogoutOutlined />} onClick={handleLogout}>
                退出登录
              </Button>
            </>
          ) : (
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button
                block
                icon={<LoginOutlined />}
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/login');
                }}
              >
                登录
              </Button>
              <Button
                block
                type="primary"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/login?mode=register');
                }}
              >
                注册
              </Button>
            </Space>
          )}
        </div>
      </Drawer>
    </>
  );
}
