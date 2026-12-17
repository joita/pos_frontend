<!-- src/views/Login.vue -->
<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="4">
        <v-card>
          <v-card-title class="text-h5">Iniciar sesión</v-card-title>
          <v-card-text>
            <v-form ref="form" @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Correo electrónico"
                type="email"
                required
                :rules="[v => !!v || 'El correo es obligatorio']"
              />
              <v-text-field
                v-model="password"
                label="Contraseña"
                type="password"
                required
                :rules="[v => !!v || 'La contraseña es obligatoria']"
              />
              <v-btn
                type="submit"
                block
                color="primary"
                :loading="loading"
              >
                Ingresar
              </v-btn>
            </v-form>
            <v-alert
              v-if="error"
              type="error"
              class="mt-4"
              dismissible
            >
              {{ error }}
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  try {
    await login({ email: email.value, password: password.value })
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}
</script>
