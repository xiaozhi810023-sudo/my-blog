import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  App as AntdApp,
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Empty,
  Form,
  Input,
  Modal,
  Popconfirm,
  Row,
  Space,
  Tag,
} from 'antd';
import {
  CodeOutlined,
  DeleteOutlined,
  EditOutlined,
  GlobalOutlined,
  HeartOutlined,
  LinkOutlined,
  MailOutlined,
  PlusOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostsContext';
import { CATEGORY_COLORS, getAvatarColor, getInitial } from '../../utils/constants';
import { formatDate } from '../../utils/format';
import './index.css';

// 把“React / Python / C++”这类字符串拆成标签数组
function splitTags(text = '') {
  return text
    .split(/[\/,，、]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function renderLink(url) {
  if (!url || url === '#') return <span className="profile-link-empty">未设置</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {url}
    </a>
  );
}

export default function About() {
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const { user, updateProfile } = useAuth();
  const { sortedPosts, deletePost, resetPosts } = usePosts();
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  if (!user) return null;

  const about = user.about || {};
  const displayName = about.name || user.nickname || user.username;
  const myPosts = sortedPosts.filter((p) => p.author === user.username);
  const isAdmin = user.role === 'admin';

  const openEditModal = () => {
    form.setFieldsValue({
      name: about.name || '',
      email: about.email === '未设置邮箱' ? '' : about.email || '',
      avatar: about.avatar || '',
      intro: about.intro || '',
      details: about.details || '',
      techStack: about.techStack === '暂无' ? '' : about.techStack || '',
      interests: about.interests === '暂无' ? '' : about.interests || '',
      github: about.github === '#' ? '' : about.github || '',
      linkedin: about.linkedin === '#' ? '' : about.linkedin || '',
      personalHomepage: about.personalHomepage === '#' ? '' : about.personalHomepage || '',
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      updateProfile({
        name: values.name.trim(),
        email: values.email?.trim() || '未设置邮箱',
        avatar: values.avatar?.trim() || '',
        intro: values.intro?.trim() || '这个人很神秘，什么也没留下。',
        details: values.details?.trim() || '欢迎来到我的博客！',
        techStack: values.techStack?.trim() || '暂无',
        interests: values.interests?.trim() || '暂无',
        github: values.github?.trim() || '#',
        linkedin: values.linkedin?.trim() || '#',
        personalHomepage: values.personalHomepage?.trim() || '#',
      });
      message.success('个人资料已更新');
      setModalOpen(false);
    } catch {
      // 表单校验未通过，错误信息已由表单展示
    }
  };

  const handleDelete = (id) => {
    deletePost(id);
    message.success('文章已删除');
  };

  const handleReset = () => {
    resetPosts();
    message.success('已恢复初始演示数据');
  };

  return (
    <div className="about-page">
      <header className="page-header">
        <h1 className="page-title">我的主页</h1>
        <p className="page-desc">查看和编辑个人资料，管理自己发布的文章。</p>
      </header>

      <Row gutter={[20, 20]}>
        {/* 左侧：个人名片 */}
        <Col xs={24} lg={9}>
          <Card className="profile-card" styles={{ body: { padding: 0 } }}>
            <div className="profile-cover" />
            <div className="profile-main">
              <Avatar
                size={96}
                className="profile-avatar"
                src={about.avatar || undefined}
                style={{ background: getAvatarColor(user.username) }}
              >
                {getInitial(displayName)}
              </Avatar>
              <h2 className="profile-name">{displayName}</h2>
              <div className="profile-badges">
                <Tag icon={<UserOutlined />} color="blue" variant="filled">
                  @{user.username}
                </Tag>
                {isAdmin ? (
                  <Tag icon={<SafetyCertificateOutlined />} color="gold" variant="filled">
                    管理员
                  </Tag>
                ) : (
                  <Tag color="geekblue" variant="filled">
                    普通用户
                  </Tag>
                )}
              </div>
              <p className="profile-intro">{about.intro}</p>

              <Button type="primary" block icon={<EditOutlined />} onClick={openEditModal}>
                编辑个人资料
              </Button>

              <Divider className="profile-divider" />

              <ul className="profile-info">
                <li>
                  <MailOutlined />
                  <span className="profile-info-label">邮箱</span>
                  <span className="profile-info-value">
                    {about.email && about.email !== '未设置邮箱' ? (
                      <a href={`mailto:${about.email}`}>{about.email}</a>
                    ) : (
                      <span className="profile-link-empty">未设置</span>
                    )}
                  </span>
                </li>
                <li>
                  <CodeOutlined />
                  <span className="profile-info-label">技术栈</span>
                  <span className="profile-info-value profile-tags">
                    {splitTags(about.techStack).length > 0 ? (
                      splitTags(about.techStack).map((t) => (
                        <Tag key={t} color="geekblue" variant="filled">
                          {t}
                        </Tag>
                      ))
                    ) : (
                      <span className="profile-link-empty">暂无</span>
                    )}
                  </span>
                </li>
                <li>
                  <HeartOutlined />
                  <span className="profile-info-label">兴趣</span>
                  <span className="profile-info-value profile-tags">
                    {splitTags(about.interests).length > 0 ? (
                      splitTags(about.interests).map((t) => (
                        <Tag key={t} color="magenta" variant="filled">
                          {t}
                        </Tag>
                      ))
                    ) : (
                      <span className="profile-link-empty">暂无</span>
                    )}
                  </span>
                </li>
                <li>
                  <LinkOutlined />
                  <span className="profile-info-label">GitHub</span>
                  <span className="profile-info-value">{renderLink(about.github)}</span>
                </li>
                <li>
                  <LinkOutlined />
                  <span className="profile-info-label">LinkedIn</span>
                  <span className="profile-info-value">{renderLink(about.linkedin)}</span>
                </li>
                <li>
                  <GlobalOutlined />
                  <span className="profile-info-label">个人主页</span>
                  <span className="profile-info-value">{renderLink(about.personalHomepage)}</span>
                </li>
              </ul>
            </div>
          </Card>
        </Col>

        {/* 右侧：个人简介 + 我的文章 */}
        <Col xs={24} lg={15}>
          <Card className="about-card" title="个人简介" styles={{ body: { padding: '20px 24px' } }}>
            <p className="about-details">{about.details || '这个人很懒，什么都没有写。'}</p>
          </Card>

          <Card
            className="about-card myposts-card"
            title={`我的文章（${myPosts.length}）`}
            extra={
              <Button type="primary" size="small" icon={<PlusOutlined />} onClick={() => navigate('/write')}>
                写新文章
              </Button>
            }
          >
            {myPosts.length > 0 ? (
              <ul className="mypost-list">
                {myPosts.map((post) => (
                  <li key={post.id} className="mypost-item">
                    <div className="mypost-main">
                      <Link to={`/post/${post.id}`} className="mypost-title">
                        {post.title}
                      </Link>
                      <div className="mypost-meta">
                        <Tag color={CATEGORY_COLORS[post.category] || 'blue'} variant="filled">
                          {post.category}
                        </Tag>
                        <span>{formatDate(post.date, 'YYYY-MM-DD HH:mm')}</span>
                        {(post.tags || []).slice(0, 3).map((t) => (
                          <span key={t} className="mypost-tag">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Space size={4} className="mypost-actions">
                      <Button
                        type="text"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => navigate(`/edit/${post.id}`)}
                      >
                        编辑
                      </Button>
                      <Popconfirm
                        title="确定删除这篇文章吗？"
                        description="删除后无法恢复。"
                        okText="删除"
                        cancelText="取消"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDelete(post.id)}
                      >
                        <Button type="text" size="small" danger icon={<DeleteOutlined />}>
                          删除
                        </Button>
                      </Popconfirm>
                    </Space>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty description="你还没有发布过文章">
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/write')}>
                  去写第一篇
                </Button>
              </Empty>
            )}
          </Card>

          <div className="about-reset">
            <Popconfirm
              title="恢复初始演示数据？"
              description="会清空本地新增、修改、删除的文章，回到初始的 20 篇 Mock 文章。"
              okText="恢复"
              cancelText="取消"
              onConfirm={handleReset}
            >
              <Button type="dashed" size="small" icon={<ReloadOutlined />}>
                恢复初始演示数据
              </Button>
            </Popconfirm>
          </div>
        </Col>
      </Row>

      {/* 编辑资料弹窗 */}
      <Modal
        title="编辑个人资料"
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText="保存修改"
        cancelText="取消"
        width={680}
        forceRender
      >
        <Form form={form} layout="vertical" className="profile-form">
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="昵称"
                name="name"
                rules={[
                  { required: true, message: '请输入昵称' },
                  { max: 20, message: '昵称不能超过 20 个字符' },
                ]}
              >
                <Input placeholder="展示在博客中的名字" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="邮箱"
                name="email"
                rules={[
                  {
                    validator(_, value) {
                      if (!value) return Promise.resolve();
                      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                      return ok ? Promise.resolve() : Promise.reject(new Error('邮箱格式不正确'));
                    },
                  },
                ]}
              >
                <Input placeholder="name@example.com" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="头像地址" name="avatar" extra="填写图片 URL；留空则使用昵称首字作为头像">
            <Input placeholder="https://..." allowClear />
          </Form.Item>

          <Form.Item
            label="一句话简介"
            name="intro"
            rules={[{ max: 60, message: '简介不能超过 60 个字符' }]}
          >
            <Input placeholder="用一句话介绍自己" maxLength={60} showCount />
          </Form.Item>

          <Form.Item label="详细介绍" name="details">
            <Input.TextArea rows={3} placeholder="介绍一下自己吧" maxLength={200} showCount />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label="技术栈" name="techStack" extra="多项用 / 或 、 分隔">
                <Input placeholder="React / JavaScript / Python" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label="兴趣爱好" name="interests" extra="多项用 / 或 、 分隔">
                <Input placeholder="阅读 / 摄影 / 旅行" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={8}>
              <Form.Item label="GitHub" name="github">
                <Input placeholder="https://github.com/用户名" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item label="LinkedIn" name="linkedin">
                <Input placeholder="https://linkedin.com/in/..." />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item label="个人主页" name="personalHomepage">
                <Input placeholder="https://..." />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
}
