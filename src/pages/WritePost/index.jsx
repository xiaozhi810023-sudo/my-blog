import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { App as AntdApp, Button, Card, Col, Form, Input, Result, Row, Select, Space } from 'antd';
import { EditOutlined, InfoCircleOutlined, SendOutlined } from '@ant-design/icons';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import { CATEGORIES } from '../../api/mockData';
import { canManagePost } from '../../utils/constants';
import { makeSummary, stripHtml } from '../../utils/format';
import './index.css';

// 富文本编辑器工具栏配置
const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ color: [] }, { background: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ align: [] }],
    ['blockquote', 'code-block'],
    ['link', 'clean'],
  ],
};

const QUILL_FORMATS = [
  'header',
  'bold',
  'italic',
  'underline',
  'strike',
  'color',
  'background',
  'list',
  'align',
  'blockquote',
  'code-block',
  'link',
];

export default function WritePost() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const { user } = useAuth();
  const { addPost, updatePost, getPostById } = usePosts();
  const [form] = Form.useForm();

  const post = isEdit ? getPostById(id) : null;

  const initialValues = useMemo(() => {
    if (isEdit && post) {
      return {
        title: post.title,
        category: post.category,
        tags: post.tags || [],
        summary: post.summary || '',
        content: post.content || '',
      };
    }
    return { title: '', category: undefined, tags: [], summary: '', content: '' };
  }, [isEdit, post]);

  // 编辑不存在的文章
  if (isEdit && !post) {
    return (
      <div className="write-page">
        <Result
          status="404"
          title="文章不存在"
          subTitle="要编辑的文章可能已被删除。"
          extra={
            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </div>
    );
  }

  // 权限控制：只有作者本人或管理员可以编辑
  if (isEdit && !canManagePost(user, post)) {
    return (
      <div className="write-page">
        <Result
          status="403"
          title="无权编辑"
          subTitle="只有文章作者本人或管理员可以编辑这篇文章。"
          extra={
            <Space>
              <Button type="primary" onClick={() => navigate(`/post/${post.id}`)}>
                返回文章详情
              </Button>
              <Button onClick={() => navigate('/')}>返回首页</Button>
            </Space>
          }
        />
      </div>
    );
  }

  const handleFinish = (values) => {
    const tags = Array.from(new Set((values.tags || []).map((t) => String(t).trim()).filter(Boolean)));
    const payload = {
      title: values.title.trim(),
      category: values.category,
      tags,
      summary: values.summary?.trim() || makeSummary(values.content, 120),
      content: values.content,
    };

    if (isEdit) {
      updatePost(post.id, payload);
      message.success('文章修改已保存');
      navigate(`/post/${post.id}`);
    } else {
      const created = addPost({ ...payload, author: user.username, views: 0 });
      message.success('文章发布成功');
      navigate(`/post/${created.id}`);
    }
  };

  return (
    <div className="write-page">
      <header className="page-header">
        <h1 className="page-title">
          <EditOutlined /> {isEdit ? '编辑文章' : '写文章'}
        </h1>
        <p className="page-desc">
          {isEdit
            ? '修改文章内容后点击“保存修改”，文章发布时间保持不变。'
            : `以 ${user?.about?.name || user?.nickname || user?.username} 的身份发布一篇新文章。`}
        </p>
      </header>

      <Card className="write-card" styles={{ body: { padding: '28px 32px 24px' } }}>
        <Form
          key={isEdit ? post.id : 'new'}
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={handleFinish}
          scrollToFirstError
        >
          <Form.Item
            label="文章标题"
            name="title"
            rules={[
              { required: true, message: '请输入文章标题' },
              { whitespace: true, message: '标题不能全是空格' },
              { min: 2, max: 60, message: '标题长度需在 2-60 个字符之间' },
            ]}
          >
            <Input size="large" placeholder="起一个吸引人的标题吧" maxLength={60} showCount />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={8}>
              <Form.Item
                label="文章分类"
                name="category"
                rules={[{ required: true, message: '请选择文章分类' }]}
              >
                <Select
                  size="large"
                  placeholder="请选择分类"
                  options={CATEGORIES.map((c) => ({ value: c, label: c }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={16}>
              <Form.Item
                label="文章标签"
                name="tags"
                extra="支持多个标签：输入后按回车或逗号添加，最多 6 个"
                rules={[
                  { type: 'array', min: 1, message: '请至少添加一个标签' },
                  { type: 'array', max: 6, message: '最多添加 6 个标签' },
                ]}
              >
                <Select
                  size="large"
                  mode="tags"
                  placeholder="输入标签后按回车，例如：React、学习笔记"
                  tokenSeparators={[',', '，', ' ']}
                  maxCount={6}
                  notFoundContent={null}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="文章摘要"
            name="summary"
            extra="可选。留空时会自动截取正文开头作为摘要，列表页会展示摘要。"
            rules={[{ max: 200, message: '摘要不能超过 200 个字符' }]}
          >
            <Input.TextArea rows={3} placeholder="用几句话概括这篇文章的内容" maxLength={200} showCount />
          </Form.Item>

          <Form.Item
            label="正文内容"
            name="content"
            rules={[
              {
                validator(_, value) {
                  if (stripHtml(value || '').length >= 10) return Promise.resolve();
                  return Promise.reject(new Error('正文内容至少需要 10 个字'));
                },
              },
            ]}
          >
            <ReactQuill
              className="blog-editor"
              theme="snow"
              modules={QUILL_MODULES}
              formats={QUILL_FORMATS}
              placeholder="开始写正文吧……支持标题、加粗、列表、引用和代码块等格式"
            />
          </Form.Item>

          <div className="write-tips">
            <InfoCircleOutlined />
            <span>
              发布后文章会保存在浏览器本地（localStorage），刷新页面不会丢失；可在文章详情页或“我的”页面中编辑、删除。
            </span>
          </div>

          <div className="write-actions">
            <Space size={12}>
              <Button size="large" onClick={() => navigate(-1)}>
                取消
              </Button>
              <Button size="large" type="primary" htmlType="submit" icon={<SendOutlined />}>
                {isEdit ? '保存修改' : '发布文章'}
              </Button>
            </Space>
          </div>
        </Form>
      </Card>
    </div>
  );
}
