<script setup lang="ts">
import { ref } from "vue";
import { useDevices } from "../composables/useDevices";

const { list, loading, error, createOne, toggleStatus } = useDevices();

const name = ref("");
const mac = ref("");
const submitting = ref(false);
const formError = ref<string | null>(null);

const onSubmit = async (e: Event) => {
  e.preventDefault();
  formError.value = null;
  try {
    submitting.value = true;
    await createOne({ name: name.value.trim(), mac: mac.value.trim() });
    name.value = "";
    mac.value = "";
  } catch (err: any) {
    formError.value = err?.message ?? "Submit failed";
  } finally {
    submitting.value = false;
  }
};

const onToggle = async (id: number) => {
  try {
    await toggleStatus(id);
  } catch (err: any) {
    alert(err?.message ?? "Toggle failed");
  }
};
</script>

<template>
  <main class="container">
    <header class="app-header">
      <h1>💡 Device Manager</h1>
      <p class="subtitle">Monitor and control your connected devices in real time</p>
    </header>

    <section class="card">
      <h2>Add new device</h2>

      <form @submit="onSubmit" novalidate class="form">
        <div class="field">
          <label for="name">Name</label>
          <input
            id="name"
            v-model="name"
            required
            maxlength="100"
            placeholder="Device name"
          />
        </div>

        <div class="field">
          <label for="mac">MAC address</label>
          <input
            id="mac"
            v-model="mac"
            required
            maxlength="32"
            placeholder="AA:BB:CC:DD:EE:FF"
          />
        </div>

        <button class="btn primary" type="submit" :disabled="submitting">
          <span v-if="submitting">Creating...</span>
          <span v-else>Create device</span>
        </button>

        <p v-if="formError" class="error">{{ formError }}</p>
      </form>
    </section>

    <section class="card list-section">
      <header class="list-header">
        <h2>Devices</h2>
        <div class="status">
          <span v-if="loading" class="loader"></span>
          <span v-else-if="error" class="error">{{ error }}</span>
        </div>
      </header>

      <table class="table" v-if="list?.length">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>MAC</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="d in list" :key="d.id">
            <td>{{ d.id }}</td>
            <td>{{ d.name }}</td>
            <td>{{ d.mac }}</td>
            <td>
              <span
                :class="['badge', d.status === 'ACTIVE' ? 'ok' : 'warn']"
              >
                {{ d.status }}
              </span>
            </td>
            <td>
              <button class="btn small" @click="onToggle(d.id)">
                Toggle Status
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else class="muted">No devices yet — add your first one above!</p>
    </section>
  </main>
</template>

<style scoped>
/* ===== Layout ===== */
.container {
  max-width: 960px;
  margin: 48px auto;
  padding: 0 16px;
  display: grid;
  gap: 24px;
  font-family: 'Inter', system-ui, sans-serif;
  color: #222;
  background-color: #fafafa;
}

/* ===== Header ===== */
.app-header {
  text-align: center;
}
.app-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #333;
}
.subtitle {
  color: #666;
  font-size: 0.95rem;
}

/* ===== Cards ===== */
.card {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  border: 1px solid #eee;
}
.card h2 {
  margin-bottom: 16px;
  font-size: 1.3rem;
  color: #444;
}

/* ===== Form ===== */
.form {
  display: grid;
  gap: 16px;
  max-width: 520px;
  margin: auto;
}
.field {
  display: grid;
  gap: 6px;
}
label {
  font-weight: 600;
  color: #333;
}
input {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
input:focus {
  border-color: #4e8cff;
  box-shadow: 0 0 0 2px rgba(78, 140, 255, 0.2);
  outline: none;
}

/* ===== Buttons ===== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}
.btn.primary {
  background: #4e8cff;
  color: white;
}
.btn.primary:hover {
  background: #3c79e6;
}
.btn.small {
  font-size: 0.9rem;
  padding: 6px 10px;
  background: #f0f0f0;
}
.btn.small:hover {
  background: #e6e6e6;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ===== Table ===== */
.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
  font-size: 0.95rem;
}
.table th,
.table td {
  padding: 12px 10px;
  text-align: left;
  border-top: 1px solid #eee;
}
.table th {
  color: #555;
  font-weight: 600;
  background-color: #f9f9f9;
}
.table tr:hover {
  background-color: #fafafa;
}

/* ===== Badges ===== */
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}
.badge.ok {
  background: #e7f8ed;
  color: #18794e;
}
.badge.warn {
  background: #fcebea;
  color: #b92d2b;
}

/* ===== Messages ===== */
.error {
  color: #c62828;
  margin-top: 8px;
  text-align: center;
}
.muted {
  color: #777;
  text-align: center;
  margin-top: 12px;
}

/* ===== Loading spinner ===== */
.loader {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 3px solid #4e8cff55;
  border-top-color: #4e8cff;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
