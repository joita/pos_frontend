<template>
  <v-app>
    <!-- Barra superior con botón hamburguesa -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title>Punto de Venta</v-app-bar-title>
      <v-spacer />
      <v-btn icon @click="handleLogout">
        <v-icon>mdi-logout</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Menú lateral colapsable -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      color="grey-lighten-4"
    >
      <v-list dense nav>
        <v-list-item
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          to="/"
          exact
        />
        <v-list-item
          prepend-icon="mdi-cart-plus"
          title="Nueva venta"
          to="/sales/new"
        />
        <v-list-item
          prepend-icon="mdi-package-variant"
          title="Artículos"
          to="/articles"
        />
        <!-- Puedes agregar más items conforme crezca el sistema -->
      </v-list>
    </v-navigation-drawer>

    <!-- Contenido principal -->
    <v-main>
      <v-container fill-height>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const drawer = ref(false)
const router = useRouter()
const { logout } = useAuth()

async function handleLogout() {
  await logout()
  router.push('/login')
}
</script>
