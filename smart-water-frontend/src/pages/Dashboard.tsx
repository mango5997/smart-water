import { useState, useEffect } from 'react'
import { Row, Col, Card, Statistic, Table, Tag, Spin, Alert } from 'antd'
import ReactECharts from 'echarts-for-react'
import { ExperimentOutlined, AlertOutlined, DashboardOutlined } from '@ant-design/icons'
import api from '../lib/api'

interface StatsData {
  totalFlow: number
  avgPressure: number
  waterQuality: string
  alertCount: number
  onlineDevices: number
  totalDevices: number
}

interface AlertItem {
  id: number
  station: string
  level: string
  message: string
  time: string
  status: string
}

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<StatsData>({
    totalFlow: 0,
    avgPressure: 0,
    waterQuality: '优',
    alertCount: 0,
    onlineDevices: 0,
    totalDevices: 0
  })
  const [alerts, setAlerts] = useState<AlertItem[]>([])
  const [flowData, setFlowData] = useState<any>({})
  const [pressureData, setPressureData] = useState<any>({})
  const [error, setError] = useState('')

  const fetchData = async () => {
    try {
      setError('')
      const [statsRes, alertsRes, flowRes, pressureRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/dashboard/alerts'),
        api.get('/dashboard/flow-chart'),
        api.get('/dashboard/pressure-chart')
      ])
      setStats(statsRes.data)
      setAlerts(alertsRes.data)
      setFlowData(flowRes.data)
      setPressureData(pressureRes.data)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      setError('监控大屏数据加载失败，正在等待下一次自动刷新。')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  const flowChartOption = {
    title: { text: '供水流量趋势', textStyle: { color: '#fff' }, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: flowData.time || [], axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' } },
    yAxis: { type: 'value', name: 'm³/h', axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' }, splitLine: { lineStyle: { color: '#2a2f4a' } } },
    series: [{ data: flowData.value || [], type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, itemStyle: { color: '#1890ff' } }],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }
  }

  const pressureChartOption = {
    title: { text: '管网压力分布', textStyle: { color: '#fff' }, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: pressureData.time || [], axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' } },
    yAxis: { type: 'value', name: 'MPa', axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' }, splitLine: { lineStyle: { color: '#2a2f4a' } } },
    series: [{ data: pressureData.value || [], type: 'bar', itemStyle: { color: '#52c41a' } }],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }
  }

  const alertColumns = [
    { title: '站点', dataIndex: 'station', key: 'station' },
    { title: '告警级别', dataIndex: 'level', key: 'level', render: (level: string) => {
      const color = level === '严重' ? 'red' : level === '警告' ? 'orange' : 'blue'
      return <Tag color={color}>{level}</Tag>
    }},
    { title: '告警信息', dataIndex: 'message', key: 'message' },
    { title: '时间', dataIndex: 'time', key: 'time' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => (
      <Tag color={status === '已处理' ? 'green' : 'default'}>{status}</Tag>
    )}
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
            <Statistic title="今日供水量" value={stats.totalFlow} suffix="m³" prefix={<ExperimentOutlined />} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="平均管网压力" value={stats.avgPressure} suffix="MPa" prefix={<DashboardOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="水质等级" value={stats.waterQuality} prefix={<ExperimentOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Statistic title="设备在线率" value={Math.round((stats.onlineDevices / stats.totalDevices) * 100)} suffix="%" prefix={<DashboardOutlined />} valueStyle={{ color: '#722ed1' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <ReactECharts option={flowChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <ReactECharts option={pressureChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={24}>
          <Card 
            title={<><AlertOutlined /> 实时告警</>} 
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            extra={<Tag color="red">{stats.alertCount} 条未处理</Tag>}
          >
            <Table dataSource={alerts} columns={alertColumns} rowKey="id" pagination={false} size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
