export type AlertLevel = '严重' | '警告' | '提示'
export type AlertStatus = '未处理' | '已处理'
export type NetworkStatus = '正常' | '警告' | '异常'
export type WaterQualityLevel = '优' | '良' | '中' | '差'

export interface DashboardStats {
  totalFlow: number
  avgPressure: number
  waterQuality: WaterQualityLevel
  alertCount: number
  onlineDevices: number
  totalDevices: number
}

export interface DashboardAlert {
  id: number
  station: string
  level: AlertLevel
  message: string
  time: string
  status: AlertStatus
}

export interface TimeSeries {
  time: string[]
  value: number[]
}

export interface WaterQualityCurrent {
  ph: number
  turbidity: number
  residualChlorine: number
  ammoniaNitrogen: number
  dissolvedOxygen: number
  temperature: number
}

export interface StationQuality {
  station: string
  ph: number
  turbidity: number
  residualChlorine: number
  ammoniaNitrogen: number
  level: WaterQualityLevel
}

export interface WaterQualityTrend {
  time: string[]
  ph: number[]
  turbidity: number[]
  residualChlorine: number[]
}

export interface PipeSegment {
  id: number
  name: string
  length: number
  pressure: number
  flow: number
  status: NetworkStatus
  lastUpdate: string
}

export interface DeviceStatus {
  name: string
  total: number
  online: number
  offline: number
}

export interface PressureMap {
  stations: string[]
  zones: string[]
  data: [number, number, number][]
}

export interface AlertRecord extends DashboardAlert {
  type: string
}
