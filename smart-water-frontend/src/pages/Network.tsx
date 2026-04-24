import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Tag, Spin, Alert } from 'antd'
import ReactECharts from 'echarts-for-react'
import { DeploymentUnitOutlined, WarningOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import api from '../lib/api'

interface PipeSegment {
  id: number
  name: string
  length: number
  pressure: number
  flow: number
  status: string
  lastUpdate: string
}

interface DeviceStatus {
  name: string
  total: number
  online: number
  offline: number
}

const Network: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [pipeData, setPipeData] = useState<PipeSegment[]>([])
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus[]>([])
  const [pressureMap, setPressureMap] = useState<any>({})
  const [error, setError] = useState('')

  const fetchData = async () => {
    try {
      setError('')
      const [pipeRes, deviceRes, pressureRes] = await Promise.all([
        api.get('/network/pipes'),
        api.get('/network/devices'),
        api.get('/network/pressure-map')
      ])
      setPipeData(pipeRes.data)
      setDeviceStatus(deviceRes.data)
      setPressureMap(pressureRes.data)
    } catch (error) {
      console.error('Failed to fetch network data:', error)
      setError('管网监测数据加载失败，稍后会继续刷新。')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 10000)
    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '正常': return <CheckCircleOutlined style={{ color: '#52c41a' }} />
      case '警告': return <WarningOutlined style={{ color: '#faad14' }} />
      case '异常': return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />
      default: return <DeploymentUnitOutlined />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case '正常': return 'green'
      case '警告': return 'orange'
      case '异常': return 'red'
      default: return 'default'
    }
  }

  const pressureHeatmapOption = {
    title: { text: '管网压力热力图', textStyle: { color: '#fff' }, left: 'center' },
    tooltip: { position: 'top' },
    xAxis: { type: 'category', data: pressureMap.stations || [], axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4', rotate: 45 } },
    yAxis: { type: 'category', data: ['东区', '西区', '南区', '北区', '中区'], axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' } },
    visualMap: { min: 0, max: 1, calculable: true, orient: 'horizontal', left: 'center', bottom: '0%', inRange: { color: ['#1890ff', '#52c41a', '#faad14', '#ff4d4f'] }, textStyle: { color: '#fff' } },
    series: [{ type: 'heatmap', data: pressureMap.data || [], label: { show: true, color: '#fff' } }],
    grid: { left: '3%', right: '10%', bottom: '15%', containLabel: true }
  }

  const deviceColumns = [
    { title: '设备类型', dataIndex: 'name', key: 'name' },
    { title: '总数', dataIndex: 'total', key: 'total' },
    { title: '在线', dataIndex: 'online', key: 'online', render: (v: number) => <span style={{ color: '#52c41a' }}>{v}</span> },
    { title: '离线', dataIndex: 'offline', key: 'offline', render: (v: number) => <span style={{ color: v > 0 ? '#ff4d4f' : '#8c92a4' }}>{v}</span> },
    { title: '在线率', key: 'rate', render: (_: any, record: DeviceStatus) => {
      const rate = record.total > 0 ? (record.online / record.total) * 100 : 0
      return <span style={{ color: rate >= 90 ? '#52c41a' : rate >= 70 ? '#faad14' : '#ff4d4f' }}>{rate.toFixed(1)}%</span>
    }}
  ]

  const pipeColumns = [
    { title: '管段', dataIndex: 'name', key: 'name' },
    { title: '长度(m)', dataIndex: 'length', key: 'length' },
    { title: '压力(MPa)', dataIndex: 'pressure', key: 'pressure', render: (v: number) => <span style={{ color: v < 0.3 ? '#faad14' : v > 0.8 ? '#ff4d4f' : '#52c41a' }}>{v}</span> },
    { title: '流量(m³/h)', dataIndex: 'flow', key: 'flow' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => <Tag icon={getStatusIcon(status)} color={getStatusColor(status)}>{status}</Tag> },
    { title: '更新时间', dataIndex: 'lastUpdate', key: 'lastUpdate' }
  ]

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}><Spin size="large" /></div>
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
            <div style={{ textAlign: 'center' }}>
              <DeploymentUnitOutlined style={{ fontSize: 32, color: '#1890ff' }} />
              <div style={{ marginTop: 8 }}>管网总长度</div>
              <div style={{ fontSize: 24, color: '#fff' }}>1,256 km</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <DeploymentUnitOutlined style={{ fontSize: 32, color: '#52c41a' }} />
              <div style={{ marginTop: 8 }}>阀门总数</div>
              <div style={{ fontSize: 24, color: '#fff' }}>3,842</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <WarningOutlined style={{ fontSize: 32, color: '#faad14' }} />
              <div style={{ marginTop: 8 }}>漏损预警</div>
              <div style={{ fontSize: 24, color: '#faad14' }}>2 处</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <CheckCircleOutlined style={{ fontSize: 32, color: '#52c41a' }} />
              <div style={{ marginTop: 8 }}>设备在线率</div>
              <div style={{ fontSize: 24, color: '#52c41a' }}>96.8%</div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <ReactECharts option={pressureHeatmapOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="设备状态统计" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Table dataSource={deviceStatus} columns={deviceColumns} rowKey="name" pagination={false} size="small" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={24}>
          <Card title="管网监测数据" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Table dataSource={pipeData} columns={pipeColumns} rowKey="id" pagination={{ pageSize: 5 }} size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Network
