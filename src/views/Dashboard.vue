<template>
  <v-row>
    <!-- Total de ventas (hoy) -->
    <v-col cols="12" md="4">
      <v-card color="green-darken-1" theme="dark">
        <v-card-item>
          <v-card-title class="text-h4">${{ totalSales }}</v-card-title>
          <v-card-subtitle>Total ventas hoy</v-card-subtitle>
        </v-card-item>
        <v-card-actions>
          <v-btn variant="text" to="/sales">Ver detalle</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>

    <!-- Saldo de clientes (créditos) -->
    <v-col cols="12" md="4">
      <v-card color="orange-darken-2" theme="dark">
        <v-card-item>
          <v-card-title class="text-h4">${{ customerBalance }}</v-card-title>
          <v-card-subtitle>Saldo por cobrar</v-card-subtitle>
        </v-card-item>
        <v-card-actions>
          <v-btn variant="text" to="/customers">Administrar clientes</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>

    <!-- Botón principal: Nueva venta -->
    <v-col cols="12" md="4" class="d-flex align-center justify-center">
      <v-btn
        size="x-large"
        color="primary"
        prepend-icon="mdi-cart-plus"
        to="/sales/new"
      >
        Nueva venta
      </v-btn>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const totalSales = ref(0)
const customerBalance = ref(0)

const fetchDashboardData = async () => {
  try {
    const { data } = await axios.get('/dashboard')
    totalSales.value = data.total_sales || 0
    customerBalance.value = data.customer_balance || 0
  } catch (error) {
    console.error('Error al cargar datos del dashboard:', error)
    // Valores por defecto si falla
    totalSales.value = 0
    customerBalance.value = 0
  }
}

onMounted(fetchDashboardData)
</script>
