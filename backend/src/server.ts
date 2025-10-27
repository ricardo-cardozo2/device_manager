/* eslint-disable no-console */
import http from 'http';

import { Server } from 'socket.io';

import { createApp } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import * as deviceService from './modules/devices/device.service';

async function bootstrap() {
  await connectDB();

  const server = http.createServer();
  const io = new Server(server, { cors: { origin: '*' } });

  const app = createApp(io);
  server.on('request', app);

  io.on('connection', (socket) => {
    socket.on('toggle-device', async (deviceId: number) => {
      try {
        const updated = await deviceService.toggle(deviceId);
        io.emit('device:status', updated);
      } catch (err) {
        socket.emit('error', (err as Error).message);
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  server.listen(env.port, () => {
    console.log(`HTTP + WS on :${env.port} [${env.nodeEnv}]`);
  });
}

bootstrap();
