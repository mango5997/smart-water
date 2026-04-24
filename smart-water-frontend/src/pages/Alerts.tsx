import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Tag, Button, Select, Space, Statistic, Modal, Alert } from 'antd'
import { AlertOutlined, WarningOutlined, ExclamationCircleOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons'
import api from '../lib/api'

interface AlertItem {
  id: number
  station: string
  level: string
  message: string
  time: string
  status: string
  type: string
}

const Alerts: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [alerts, setAlerts] = useState<AlertItem[]>([])
  const [filterLevel, setFilterLevel] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null)
  const [error, setError] = useState('')

  const fetchData = async () => {
    try {
      setError('')
      const res = await api.get('/alerts', { params: { level: filterLevel, status: filterStatus } })
      setAlerts(res.data)
    } catch (error) {
      console.error('Failed to fetch alerts:', error)
      setError('告警列表加载失败，系统会继续自动刷新。')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [filterLevel, filterStatus])

  const getLevelIcon = (level: string) => {
    switch (level) {
      case '严重': return <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
      case '警告': return <WarningOutlined style={{ color: '#faad14' }} />
      case '提示': return <AlertOutlined style={{ color: '#1890ff' }} />
      default: return <AlertOutlined />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case '严重': return 'red'
      case '警告': return 'orange'
      case '提示': return 'blue'
      default: return 'default'
    }
  }

  const handleProcess = async (id: number) => {
    try {
      await api.put(`/alerts/${id}/process`)
      fetchData()
    } catch (error) {
      console.error('Failed to process alert:', error)
      setError('告警处理失败，请稍后重试。')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/alerts/${id}`)
      if (selectedAlert?.id === id) {
        setSelectedAlert(null)
      }
      fetchData()
    } catch (error) {
      console.error('Failed to delete alert:', error)
      setError('告警删除失败，请稍后重试。')
    }
  }

  const columns = [
    { 
      title: '级别', 
      dataIndex: 'level', 
      key: 'level', 
      width: 80,
      render: (level: string) => (
        <Space>
          {getLevelIcon(level)}
          <Tag color={getLevelColor(level)}>{level}</Tag>
        </Space>
      )
    },
    { title: '站点', dataIndex: 'station', key: 'station', width: 120 },
    { title: '告警类型', dataIndex: 'type', key: 'type', width: 100 },
    { title: '告警信息', dataIndex: 'message', key: 'message' },
    { title: '时间', dataIndex: 'time', key: 'time', width: 180 },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status', 
      width: 100,
      render: (status: string) => (
        <Tag color={status === '已处理' ? 'green' : 'default'}>{status}</Tag>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: AlertItem) => (
        <Space>
          {record.status === '未处理' && (
            <Button type="link" size="small" onClick={() => handleProcess(record.id)}>
              <CheckOutlined /> 处理
            </Button>
          )}
          <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>
            <DeleteOutlined />
          </Button>
        </Space>
      )
    }
  ]

  const stats = {
    total: alerts.length,
    critical: alerts.filter(a => a.level === '严重').length,
    warning: alerts.filter(a => a.level === '警告').length,
    pending: alerts.filter(a => a.status === '未处理').length
  }

  return (
    <div>
      {error && (
        <Alert
          type="warning"
          showIcon
          message={error}
          style={{ marginBottom: 16, background: 'var(--bg-card)', borderColor: 'var(--warning)' }}
        />
      )}
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="告警总数" value={stats.total} prefix={<AlertOutlined />} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="严重告警" value={stats.critical} prefix={<ExclamationCircleOutlined />} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="警告告警" value={stats.warning} prefix={<WarningOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="待处理" value={stats.pending} prefix={<AlertOutlined />} valueStyle={{ color: '#722ed1' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={24}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Space style={{ marginBottom: 16 }}>
              <Select 
                placeholder="告警级别" 
                style={{ width: 120 }} 
                value={filterLevel} 
                onChange={setFilterLevel}
                options={[
                  { value: 'all', label: '全部' },
                  { value: '严重', label: '严重' },
                  { value: '警告', label: '警告' },
                  { value: '提示', label: '提示' }
                ]}
              />
              <Select 
                placeholder="处理状态" 
                style={{ width: 120 }}


                value={filterStatus} 
                onChange={setFilterStatus}
                options={[
                  { value: 'all', label: '全部' },
                  { value: '未处理', label: '未处理' },
                  { value: '已处理', label: '已处理' }
                ]}
              />
              <Button onClick={fetchData}>刷新</Button>
            </Space>
            <Table
              dataSource={alerts}
              columns={columns}
              rowKey="id"
              loading={loading}
              pagination={{ pageSize: 10 }}
              onRow={(record) => ({
                onClick: () => setSelectedAlert(record),
                style: { cursor: 'pointer' }
              })}
            />
          </Card>
        </Col>
      </Row>

      <Modal
        title="告警详情"
        open={Boolean(selectedAlert)}
        footer={null}
        onCancel={() => setSelectedAlert(null)}
      >
        {selectedAlert && (
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <div><strong>站点：</strong>{selectedAlert.station}</div>
            <div><strong>级别：</strong><Tag color={getLevelColor(selectedAlert.level)}>{selectedAlert.level}</Tag></div>
            <div><strong>类型：</strong>{selectedAlert.type}</div>
            <div><strong>时间：</strong>{selectedAlert.time}</div>
            <div><strong>状态：</strong><Tag color={selectedAlert.status === '已处理' ? 'green' : 'default'}>{selectedAlert.status}</Tag></div>
            <div><strong>说明：</strong>{selectedAlert.message}</div>
          </Space>
        )}
      </Modal>
    </div>
  )
}

export default Alerts
