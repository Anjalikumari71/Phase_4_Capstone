import { apiDelete, apiGet, apiPatch, apiPost } from './client'

export type DeviceType = 'router' | 'switch' | 'server'
export type DeviceStatus = 'online' | 'offline'

export interface Device {
  device_id: string
  name: string
  device_type: DeviceType
  ip_address: string
  status: DeviceStatus
}

export interface DeviceCreate {
  device_id: string
  name: string
  device_type: DeviceType
  ip_address: string
  status?: DeviceStatus
}

export interface StatusUpdate {
  status: DeviceStatus
}

export interface Alert {
  device_id: string
  message: string
  timestamp: string
}

export function listDevices(): Promise<Device[]> {
  return apiGet<Device[]>('/devices')
}

export function getDevice(deviceId: string): Promise<Device> {
  return apiGet<Device>(`/devices/${encodeURIComponent(deviceId)}`)
}

export function createDevice(device: DeviceCreate): Promise<Device> {
  return apiPost<DeviceCreate, Device>('/devices', device)
}

export function updateDeviceStatus(
  deviceId: string,
  update: StatusUpdate,
): Promise<Device> {
  return apiPatch<StatusUpdate, Device>(
    `/devices/${encodeURIComponent(deviceId)}/status`,
    update,
  )
}

export function deleteDevice(deviceId: string): Promise<void> {
  return apiDelete(`/devices/${encodeURIComponent(deviceId)}`)
}

export function listAlerts(): Promise<Alert[]> {
  return apiGet<Alert[]>('/alerts')
}
