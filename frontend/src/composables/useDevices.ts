// src/composables/useDevices.ts
import { ref, onMounted, onBeforeUnmount } from "vue";
import { fetchDevices, createDevice } from "../services/deviceService";
import type { Device } from "../types/device";
import { useSocket } from "../plugins/socket";

export function useDevices() {
  /** State */
  const list = ref<Device[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const socket = useSocket();

  /** ================================
   *  Load devices (HTTP)
   *  ================================ */
  async function load() {
    loading.value = true;
    error.value = null;
    try {
      const result = await fetchDevices();
      list.value = result;
    } catch (e: any) {
      error.value = e?.message ?? "Failed to load devices";
    } finally {
      loading.value = false;
    }
  }

  /** ================================
   *  Create device (HTTP)
   *  ================================ */
  async function createOne(payload: { name: string; mac: string }) {
    if (!payload.name?.trim()) throw new Error("Name is required");
    if (!payload.mac?.trim()) throw new Error("MAC is required");

    const created = await createDevice(payload);
    list.value = [...list.value, created].sort((a, b) => a.id - b.id);
    return created;
  }

  /** ================================
   *  Toggle status (Socket.IO)
   *  ================================ */
  function toggleStatus(id: number) {
    socket.emit("toggle-device", id);
  }

  /** ================================
   *  Socket.io Real-time Handlers
   *  ================================ */
  const handleCreated = (device: Device) => {
    if (!list.value.some((d) => d.id === device.id)) {
      list.value = [...list.value, device].sort((a, b) => a.id - b.id);
    }
  };

  const handleStatus = (device: Device) => {
    const idx = list.value.findIndex((d) => d.id === device.id);
    if (idx >= 0) list.value[idx] = device;
  };

  /** Lifecycle hooks */
  onMounted(() => {
    load();
    socket.on("device:created", handleCreated);
    socket.on("device:status", handleStatus);
  });

  onBeforeUnmount(() => {
    socket.off("device:created", handleCreated);
    socket.off("device:status", handleStatus);
  });

  /** Exports */
  return {
    list,
    loading,
    error,
    createOne,
    toggleStatus,
  };
}
