import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Tag, Spin, Alert } from 'antd'
import ReactECharts from 'echarts-for-react'
import { ExperimentOutlined, FireOutlined } from '@ant-design/icons'
import api from '../lib/api'

interface QualityData {
  ph: number
  turbidity: number
  residualChlorine: number
  ammoniaNitrogen: number
  dissolvedOxygen: number
  temperature: number
}

interface StationQuality {
  station: string
  ph: number
  turbidity: number
  residualChlorine: number
  ammoniaNitrogen: number
  level: string
}

const WaterQuality: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [currentQuality, setCurrentQuality] = useState<QualityData>({
    ph: 7.0, turbidity: 0.5, residualChlorine: 1.0, ammoniaNitrogen: 0.5, dissolvedOxygen: 8.0, temperature: 20
  })
  const [stationQuality, setStationQuality] = useState<StationQuality[]>([])
  const [trendData, setTrendData] = useState<any>({})
  const [error, setError] = useState('')

  const fetchData = async () => {
    try {
      setError('')
      const [currentRes, stationRes, trendRes] = await Promise.all([
        api.get('/water-quality/current'),
        api.get('/water-quality/stations'),
        api.get('/water-quality/trend')
      ])
      setCurrentQuality(currentRes.data)
      setStationQuality(stationRes.data)
      setTrendData(trendRes.data)
    } catch (error) {
      console.error('Failed to fetch water quality data:', error)
      setError('水质监测数据加载失败，页面会继续自动重试。')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 10000)
    return () => clearInterval(interval)
  }, [])

  const getLevelColor = (level: string) => {
    switch (level) {
      case '优': return 'green'
      case '良': return 'blue'
      case '中': return 'orange'
      case '差': return 'red'
      default: return 'default'
    }
  }

  const trendChartOption = {
    title: { text: '水质指标趋势', textStyle: { color: '#fff' }, left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['pH', '浊度', '余氯'], textStyle: { color: '#8c92a4' }, top: 30 },
    xAxis: { type: 'category', data: trendData.time || [], axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' } },
    yAxis: { type: 'value', axisLine: { lineStyle: { color: '#2a2f4a' } }, axisLabel: { color: '#8c92a4' }, splitLine: { lineStyle: { color: '#2a2f4a' } } },
    series: [
      { name: 'pH', type: 'line', data: trendData.ph || [], smooth: true, itemStyle: { color: '#1890ff' } },
      { name: '浊度', type: 'line', data: trendData.turbidity || [], smooth: true, itemStyle: { color: '#52c41a' } },
      { name: '余氯', type: 'line', data: trendData.residualChlorine || [], smooth: true, itemStyle: { color: '#faad14' } }
    ],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }
  }

  const stationColumns = [
    { title: '监测站', dataIndex: 'station', key: 'station' },
    { title: 'pH值', dataIndex: 'ph', key: 'ph' },
    { title: '浊度(NTU)', dataIndex: 'turbidity', key: 'turbidity' },
    { title: '余氯(mg/L)', dataIndex: 'residualChlorine', key: 'residualChlorine' },
    { title: '氨氮(mg/L)', dataIndex: 'ammoniaNitrogen', key: 'ammoniaNitrogen' },
    { title: '水质等级', dataIndex: 'level', key: 'level', render: (level: string) => <Tag color={getLevelColor(level)}>{level}</Tag> }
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
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <ExperimentOutlined style={{ fontSize: 32, color: '#1890ff' }} />
              <div style={{ marginTop: 8 }}>pH值</div>
              <div style={{ fontSize: 24, color: currentQuality.ph >= 6.5 && currentQuality.ph <= 8.5 ? '#52c41a' : '#ff4d4f' }}>{currentQuality.ph}</div>
            </div>
          </Card>
        </Col>
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <ExperimentOutlined style={{ fontSize: 32, color: '#52c41a' }} />
              <div style={{ marginTop: 8 }}>浊度</div>
              <div style={{ fontSize: 24, color: currentQuality.turbidity <= 1 ? '#52c41a' : '#faad14' }}>{currentQuality.turbidity} NTU</div>
            </div>
          </Card>
        </Col>
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <ExperimentOutlined style={{ fontSize: 32, color: '#faad14' }} />
              <div style={{ marginTop: 8 }}>余氯</div>
              <div style={{ fontSize: 24, color: currentQuality.residualChlorine >= 0.3 ? '#52c41a' : '#ff4d4f' }}>{currentQuality.residualChlorine} mg/L</div>
            </div>
          </Card>
        </Col>
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <ExperimentOutlined style={{ fontSize: 32, color: '#722ed1' }} />
              <div style={{ marginTop: 8 }}>氨氮</div>
              <div style={{ fontSize: 24, color: currentQuality.ammoniaNitrogen <= 0.5 ? '#52c41a' : '#faad14' }}>{currentQuality.ammoniaNitrogen} mg/L</div>
            </div>
          </Card>
        </Col>
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <ExperimentOutlined style={{ fontSize: 32, color: '#13c2c2' }} />
              <div style={{ marginTop: 8 }}>溶解氧</div>
              <div style={{ fontSize: 24, color: currentQuality.dissolvedOxygen >= 7.5 ? '#52c41a' : '#faad14' }}>{currentQuality.dissolvedOxygen} mg/L</div>
            </div>
          </Card>
        </Col>
        <Col span={4}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center' }}>
              <FireOutlined style={{ fontSize: 32, color: '#eb2f96' }} />
              <div style={{ marginTop: 8 }}>水温</div>
              <div style={{ fontSize: 24, color: '#fff' }}>{currentQuality.temperature}°C</div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <ReactECharts option={trendChartOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="各监测站水质" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <Table dataSource={stationQuality} columns={stationColumns} rowKey="station" pagination={false} size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default WaterQuality
