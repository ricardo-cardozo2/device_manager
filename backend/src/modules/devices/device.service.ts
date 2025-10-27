import { HttpError } from '../../core/errors/HttpError';

import { Device } from './device.model';

export async function create(payload: { name: string; mac: string }) {
  const exists = await Device.findOne({ where: { mac: payload.mac } });
  if (exists) throw new HttpError('MAC já cadastrado', 409);
  return Device.create({ name: payload.name, mac: payload.mac, status: 'ACTIVE' });
}

export async function list() {
  return Device.findAll({ order: [['id', 'ASC']] });
}

export async function toggle(id: number) {
  const device = await Device.findByPk(id);
  if (!device) throw new HttpError('Dispositivo não encontrado', 404);
  device.status = device.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
  await device.save();
  return device;
}
