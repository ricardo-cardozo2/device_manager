import http from 'http';

import { Server } from 'socket.io';
import { io as Client, Socket } from 'socket.io-client';

import { createApp } from '../../app';
import { env } from '../../config/env';
import { Device } from '../../modules/devices/device.model';
import * as deviceService from '../../modules/devices/device.service';

let ioServer: Server;
let clientSocket: Socket;
let httpServer: http.Server;

describe('WebSocket - toggle-device event', () => {
  beforeAll((done) => {
    httpServer = http.createServer();
    ioServer = new Server(httpServer, { cors: { origin: '*' } });

    const app = createApp(ioServer);
    httpServer.on('request', app);

    ioServer.on('connection', (socket) => {
      socket.on('toggle-device', async (deviceId: number) => {
        try {
          const updated = await deviceService.toggle(deviceId);
          ioServer.emit('device:status', updated);
        } catch (err) {
          socket.emit('error', (err as Error).message);
        }
      });
    });

    httpServer.listen(env.port, () => {
      done();
    });
  });

  afterAll((done) => {
    clientSocket.disconnect();
    ioServer.close();
    httpServer.close(done);
  });

  it('should emit "device:status" after toggle-device event', (done) => {
    const mockDevice: Device = {
      id: 1,
      name: 'Mock Device',
      mac: 'AA:BB:CC:DD:EE:FF',
      status: 'INACTIVE',
      created_at: new Date(),
      get: jest.fn(),
      set: jest.fn(),
      save: jest.fn(),
      validate: jest.fn(),
      update: jest.fn(),
      reload: jest.fn(),
      destroy: jest.fn(),
      isNewRecord: false,
      changed: jest.fn(),
      decrement: jest.fn(),
      equals: jest.fn(),
      equalsOneOf: jest.fn(),
      increment: jest.fn(),
      previous: jest.fn(),
      restore: jest.fn(),
      where: jest.fn(),
      isSoftDeleted: false,
      _previousDataValues: {},
      dataValues: {},
    } as unknown as Device;

    jest.spyOn(deviceService, 'toggle').mockResolvedValue(Promise.resolve(mockDevice));

    clientSocket = Client(`http://localhost:${env.port}`, {
      transports: ['websocket'],
      reconnectionDelay: 0,
      forceNew: true,
    });

    clientSocket.on('connect', () => {
      clientSocket.emit('toggle-device', 1);
    });

    clientSocket.on('device:status', (device) => {
      expect(device).toMatchObject({
        id: 1,
        status: 'INACTIVE',
      });
      done();
    });

    clientSocket.on('error', (err) => {
      done(`Received error: ${err}`);
    });
  });
});
