import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { Alert, App as AntdApp, Button, Card, Divider, Form, Input, Space, Tabs } from 'antd';
import {
  LockOutlined,
  LoginOutlined,
  ReadOutlined,
  SmileOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import './index.css';

export default function Auth() {
  const { user, login, register } = useAuth();
  const { message } = AntdApp.useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const activeTab = searchParams.get('mode') === 'register' ? 'register' : 'login';

  // 读取登录后要跳回的地址，只允许站内路径，避免开放重定向
  const rawRedirect = searchParams.get('redirect') || '';
  let redirectTo = '/';
  if (rawRedirect) {
    try {
      const decoded = decodeURIComponent(rawRedirect);
      if (decoded.startsWith('/') && !decoded.startsWith('//')) redirectTo = decoded;
    } catch {
      redirectTo = '/';
    }
  }

  // 已登录用户访问登录页时直接跳转（登录/注册成功后也会走到这里）
  if (user) return <Navigate to={redirectTo} replace />;

  const handleTabChange = (key) => {
    const next = new URLSearchParams(searchParams);
    if (key === 'register') next.set('mode', 'register');
    else next.delete('mode');
    setSearchParams(next, { replace: true });
  };

  const handleLogin = (values) => {
    setLoading(true);
    const res = login(values.username, values.password);
    setLoading(false);
    if (res.ok) {
      message.success(`欢迎回来，${res.user.about?.name || res.user.nickname}`);
    } else {
      message.error(res.message);
    }
  };

  const handleRegister = (values) => {
    setLoading(true);
    const res = register({
      username: values.username,
      password: values.password,
      nickname: values.nickname,
    });
    setLoading(false);
    if (res.ok) {
      message.success('注册成功，已为你自动登录');
    } else {
      message.error(res.message);
    }
  };

  const quickFill = (username, password) => {
    loginForm.setFieldsValue({ username, password });
    message.info(`已填入演示账号 ${username}`);
  };

  const loginPanel = (
    <Form name="login" form={loginForm} layout="vertical" size="large" onFinish={handleLogin} autoComplete="off">
      <Form.Item
        label="用户名"
        name="username"
        rules={[
          { required: true, message: '请输入用户名' },
          { whitespace: true, message: '用户名不能全是空格' },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="请输入用户名" allowClear />
      </Form.Item>

      <Form.Item
        label="密码"
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少 6 位' },
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
      </Form.Item>

      <Form.Item style={{ marginBottom: 12 }}>
        <Button type="primary" htmlType="submit" block loading={loading} icon={<LoginOutlined />}>
          登 录
        </Button>
      </Form.Item>

      <Divider plain className="auth-divider">
        演示账号一键填入
      </Divider>
      <Space wrap className="quick-fill">
        <Button size="small" onClick={() => quickFill('admin', '123456')}>
          管理员 admin
        </Button>
        <Button size="small" onClick={() => quickFill('lijincan', '123456')}>
          普通用户 lijincan
        </Button>
        <Button size="small" onClick={() => quickFill('linxiaobei', '123456')}>
          林小北
        </Button>
        <Button size="small" onClick={() => quickFill('suwan', '123456')}>
          苏晚
        </Button>
      </Space>
      <p className="auth-hint">演示账号密码均为 123456</p>
    </Form>
  );

  const registerPanel = (
    <Form name="register" form={registerForm} layout="vertical" size="large" onFinish={handleRegister} autoComplete="off">
      <Form.Item
        label="用户名"
        name="username"
        extra="3-16 位字母、数字或下划线，注册后不可修改"
        rules={[
          { required: true, message: '请输入用户名' },
          { pattern: /^[a-zA-Z0-9_]{3,16}$/, message: '用户名需为 3-16 位字母、数字或下划线' },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="请输入用户名" allowClear />
      </Form.Item>

      <Form.Item
        label="昵称"
        name="nickname"
        rules={[
          { required: true, message: '请输入昵称' },
          { min: 2, max: 12, message: '昵称长度需在 2-12 个字符之间' },
        ]}
      >
        <Input prefix={<SmileOutlined />} placeholder="展示在博客中的名字" allowClear />
      </Form.Item>

      <Form.Item
        label="密码"
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, max: 20, message: '密码长度需在 6-20 位之间' },
        ]}
        hasFeedback
      >
        <Input.Password prefix={<LockOutlined />} placeholder="6-20 位密码" />
      </Form.Item>

      <Form.Item
        label="确认密码"
        name="confirm"
        dependencies={['password']}
        hasFeedback
        rules={[
          { required: true, message: '请再次输入密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) return Promise.resolve();
              return Promise.reject(new Error('两次输入的密码不一致'));
            },
          }),
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="请再次输入密码" />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0 }}>
        <Button type="primary" htmlType="submit" block loading={loading} icon={<UserAddOutlined />}>
          注 册
        </Button>
      </Form.Item>
    </Form>
  );

  return (
    <div className="auth-page">
      <Card className="auth-card" styles={{ body: { padding: '28px 32px 24px' } }}>
        <div className="auth-brand">
          <span className="auth-logo">
            <ReadOutlined />
          </span>
          <h1 className="auth-title">墨韵博客</h1>
          <p className="auth-subtitle">登录后即可发布文章、管理归档与个人资料</p>
        </div>

        {rawRedirect && (
          <Alert
            type="info"
            showIcon
            className="auth-alert"
            title="请先登录后再访问该页面，登录后将自动跳回原页面。"
          />
        )}

        <Tabs
          centered
          activeKey={activeTab}
          onChange={handleTabChange}
          items={[
            { key: 'login', label: '登录', children: loginPanel },
            { key: 'register', label: '注册', children: registerPanel },
          ]}
        />
      </Card>
    </div>
  );
}
