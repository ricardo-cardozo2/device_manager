import { HttpError } from '../../core/errors/HttpError';
import { Device } from '../../modules/devices/device.model';
import { create, list, toggle } from '../../modules/devices/device.service';

jest.mock('../../modules/devices/device.model');

describe('Device Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('create()', () => {
    it('should create a new device when MAC is not registered', async () => {
      const payload = { name: 'Test Device', mac: 'AA:BB:CC:DD:EE:FF' };

      (Device.findOne as jest.Mock).mockResolvedValue(null);
      (Device.create as jest.Mock).mockResolvedValue({
        id: 1,
        ...payload,
        status: 'ACTIVE',
      });

      const result = await create(payload);

      expect(Device.findOne).toHaveBeenCalledWith({ where: { mac: payload.mac } });
      // ✅ Espera o status incluído
      expect(Device.create).toHaveBeenCalledWith({
        ...payload,
        status: 'ACTIVE',
      });
      expect(result).toMatchObject({
        id: 1,
        name: payload.name,
        mac: payload.mac,
        status: 'ACTIVE',
      });
    });

    it('should throw HttpError when MAC already exists', async () => {
      const payload = { name: 'Duplicated', mac: 'AA:BB:CC:DD:EE:FF' };

      (Device.findOne as jest.Mock).mockResolvedValue({ id: 1 });

      await expect(create(payload)).rejects.toThrow(HttpError);
      await expect(create(payload)).rejects.toThrow('MAC já cadastrado');
    });
  });

  describe('list()', () => {
    it('should return all devices ordered by id', async () => {
      const mockDevices = [
        { id: 1, name: 'Device A', mac: 'AA', status: 'ACTIVE' },
        { id: 2, name: 'Device B', mac: 'BB', status: 'INACTIVE' },
      ];

      (Device.findAll as jest.Mock).mockResolvedValue(mockDevices);

      const result = await list();

      expect(Device.findAll).toHaveBeenCalledWith({ order: [['id', 'ASC']] });
      expect(result).toEqual(mockDevices);
    });
  });

  describe('toggle()', () => {
    it('should switch status from ACTIVE to INACTIVE', async () => {
      const mockDevice = { id: 1, status: 'ACTIVE', save: jest.fn() };
      (Device.findByPk as jest.Mock).mockResolvedValue(mockDevice);

      const result = await toggle(1);

      expect(Device.findByPk).toHaveBeenCalledWith(1);
      expect(mockDevice.save).toHaveBeenCalled();
      expect(result.status).toBe('INACTIVE');
    });

    it('should switch status from INACTIVE to ACTIVE', async () => {
      const mockDevice = { id: 2, status: 'INACTIVE', save: jest.fn() };
      (Device.findByPk as jest.Mock).mockResolvedValue(mockDevice);

      const result = await toggle(2);

      expect(result.status).toBe('ACTIVE');
      expect(mockDevice.save).toHaveBeenCalled();
    });

    it('should throw HttpError when device not found', async () => {
      (Device.findByPk as jest.Mock).mockResolvedValue(null);

      await expect(toggle(999)).rejects.toThrow(HttpError);
      await expect(toggle(999)).rejects.toThrow('Dispositivo não encontrado');
    });
  });
});
