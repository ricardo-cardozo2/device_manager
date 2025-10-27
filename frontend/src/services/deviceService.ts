import { http } from '..//api/http';
import type { Device } from '..//types/device';

type ApiResponse<T> = { data: T };

export function createDevice(payload: { name: string; mac: string }) {
  return http.post<ApiResponse<Device>>('/devices', payload).then((r) => r.data);
}

export function fetchDevices() {
  return http.get<ApiResponse<Device[]>>('/devices').then((r) => r.data);
}