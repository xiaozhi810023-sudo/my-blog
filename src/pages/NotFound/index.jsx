import { useNavigate } from 'react-router-dom';
import { Button, Result, Space } from 'antd';
import { HomeOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import './index.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <Result
        status="404"
        title="404"
        subTitle="抱歉，你访问的页面不存在，可能是地址输入有误，或者页面已被移除。"
        extra={
          <Space>
            <Button type="primary" icon={<HomeOutlined />} onClick={() => navigate('/')}>
              返回首页
            </Button>
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
              返回上一页
            </Button>
          </Space>
        }
      />
    </div>
  );
}
