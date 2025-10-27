export type DeviceStatus = 'ACTIVE' | 'INACTIVE';

export interface Device {
  id: number;
  name: string;
  mac: string;
  status: DeviceStatus;
  created_at?: string;
}
