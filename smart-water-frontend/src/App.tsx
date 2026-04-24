import { useState, useEffect } from 'react'
import { Layout, Menu } from 'antd'
import { DashboardOutlined, ExperimentOutlined, DeploymentUnitOutlined, AlertOutlined, SettingOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import WaterQuality from './pages/WaterQuality'
import Network from './pages/Network'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '监控大屏' },
  { key: '/water-quality', icon: <ExperimentOutlined />, label: '水质监测' },
  { key: '/network', icon: <DeploymentUnitOutlined />, label: '管网监测' },
  { key: '/alerts', icon: <AlertOutlined />, label: '告警管理' },
  { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
]

const App: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [currentTime, setCurrentTime] = useState(() => new Date().toLocaleString('zh-CN'))

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleString('zh-CN'))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const currentMenu = menuItems.find((item) => item.key === location.pathname)
  const pageTitle = currentMenu?.label || '监控大屏'

  const renderPage = () => {
    switch (location.pathname) {
      case '/': return <Dashboard />
      case '/water-quality': return <WaterQuality />
      case '/network': return <Network />
      case '/alerts': return <Alerts />
      case '/settings': return <Settings />
      default: return <Dashboard />
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} theme="dark" style={{ background: 'var(--bg-card)' }}>
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-color)' }}>
          <ExperimentOutlined style={{ fontSize: 24, color: '#1890ff', marginRight: 8 }} />
          {!collapsed && <span style={{ fontSize: 18, fontWeight: 'bold' }}>智慧水务</span>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ background: 'transparent', borderRight: 0 }}
        />
      </Sider>
      <Layout style={{ background: 'var(--bg-dark)' }}>
        <Header style={{ padding: '0 24px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <div style={{ fontSize: 20 }}>智慧水务监控管理系统</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{pageTitle}</div>
          </div>
          <span style={{ color: 'var(--text-secondary)' }}>{currentTime}</span>
        </Header>
        <Content style={{ margin: 16, overflow: 'auto' }}>
          {renderPage()}
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
