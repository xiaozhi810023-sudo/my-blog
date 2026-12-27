import { useEffect } from 'react';
import { HashRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { App as AntdApp, ConfigProvider, Layout, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { PostsProvider } from './context/PostsContext';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import PostDetail from './pages/PostDetail';
import Archive from './pages/Archive';
import About from './pages/About';
import WritePost from './pages/WritePost';
import NotFound from './pages/NotFound';

dayjs.locale('zh-cn');

const { Content } = Layout;

// 路由切换时回到页面顶部
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// 公共布局：页眉 + 内容区（路由出口） + 页脚
function BlogLayout() {
  return (
    <Layout className="app-layout">
      <ScrollToTop />
      <Header />
      <Content className="app-content">
        <Outlet />
      </Content>
      <Footer />
    </Layout>
  );
}

// 根据主题模式为 Ant Design 提供对应的主题算法
function ThemedApp() {
  const { mode } = useTheme();

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#4f46e5',
          colorInfo: '#4f46e5',
          borderRadius: 8,
          fontFamily:
            "'PingFang SC', 'Microsoft YaHei', 'Segoe UI', system-ui, -apple-system, sans-serif",
        },
      }}
    >
      <AntdApp>
        <HashRouter>
          <Routes>
            <Route element={<BlogLayout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Auth />} />
              <Route path="post/:id" element={<PostDetail />} />
              {/* 以下页面需要登录后才能访问（路由守卫） */}
              <Route
                path="archive"
                element={
                  <PrivateRoute>
                    <Archive />
                  </PrivateRoute>
                }
              />
              <Route
                path="about"
                element={
                  <PrivateRoute>
                    <About />
                  </PrivateRoute>
                }
              />
              <Route
                path="write"
                element={
                  <PrivateRoute>
                    <WritePost />
                  </PrivateRoute>
                }
              />
              <Route
                path="edit/:id"
                element={
                  <PrivateRoute>
                    <WritePost />
                  </PrivateRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </AntdApp>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PostsProvider>
          <ThemedApp />
        </PostsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
