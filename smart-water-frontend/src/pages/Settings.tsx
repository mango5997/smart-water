import { useState } from 'react'
import { Row, Col, Card, Form, Input, Button, Switch, Select, Divider, message } from 'antd'
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons'

const Settings: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const onFinish = (values: { systemName?: string }) => {
    setLoading(true)
    setTimeout(() => {
      message.success(`${values.systemName || '系统'}设置保存成功`)
      setLoading(false)
    }, 1000)
  }

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Card title="系统设置" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Form form={form} layout="vertical" onFinish={onFinish}>
              <Form.Item label="系统名称" name="systemName" initialValue="智慧水务监控管理系统">
                <Input />
              </Form.Item>
              <Form.Item label="数据刷新间隔(秒)" name="refreshInterval" initialValue={5}>
                <Select options={[{ value: 3, label: '3秒' }, { value: 5, label: '5秒' }, { value: 10, label: '10秒' }, { value: 30, label: '30秒' }]} />
              </Form.Item>
              <Form.Item label="默认页面" name="defaultPage" initialValue="/">
                <Select options={[{ value: '/', label: '监控大屏' }, { value: '/water-quality', label: '水质监测' }, { value: '/network', label: '管网监测' }, { value: '/alerts', label: '告警管理' }]} />
              </Form.Item>
              <Form.Item label="主题模式" name="theme" initialValue="dark">
                <Select options={[{ value: 'dark', label: '深色' }, { value: 'light', label: '浅色' }]} />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                保存设置
              </Button>
            </Form>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="告警设置" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Form layout="vertical">
              <Form.Item label="启用声音提醒" valuePropName="checked" initialValue={true}>
                <Switch />
              </Form.Item>
              <Form.Item label="启用邮件通知" valuePropName="checked" initialValue={false}>
                <Switch />
              </Form.Item>
              <Form.Item label="启用短信通知" valuePropName="checked" initialValue={false}>
                <Switch />
              </Form.Item>
              <Divider />
              <Form.Item label="压力告警阈值(MPa)" name="pressureThreshold" initialValue={0.8}>
                <Input type="number" step={0.1} />
              </Form.Item>
              <Form.Item label="流量告警阈值(m³/h)" name="flowThreshold" initialValue={1000}>
                <Input type="number" />
              </Form.Item>
              <Button type="primary" icon={<SaveOutlined />}>
                保存告警设置
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card title="API 配置" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Form layout="vertical">
              <Form.Item label="后端 API 地址" initialValue="http://localhost:8000">
                <Input disabled />
              </Form.Item>
              <Form.Item label="API 超时时间(毫秒)" initialValue={30000}>
                <Input type="number" />
              </Form.Item>
              <Form.Item label="最大重试次数" initialValue={3}>
                <Input type="number" />
              </Form.Item>
              <Button type="primary" icon={<SaveOutlined />}>
                保存 API 配置
              </Button>
            </Form>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="关于系统" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <p><strong>版本：</strong>1.0.0</p>
            <p><strong>构建时间：</strong>2024-01-01</p>
            <p><strong>前端框架：</strong>React 18 + TypeScript</p>
            <p><strong>可视化：</strong>ECharts</p>
            <p><strong>UI 组件：</strong>Ant Design 5</p>
            <p><strong>后端框架：</strong>FastAPI</p>
            <Divider />
            <Button icon={<ReloadOutlined />}>检查更新</Button>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Settings
