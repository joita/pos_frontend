<!-- src/views/ArticlesCreate.vue -->
<template>
  <v-container>
    <v-card>
      <v-card-title>Nuevo artículo para venta</v-card-title>
      <v-card-text>
        <v-form ref="form" @submit.prevent="createArticle">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="article.name"
                label="Nombre"
                required
                :rules="[v => !!v || 'El nombre es obligatorio']"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="article.barcode"
                label="Código de barras"
                hint="Opcional"
                persistent-hint
              />
            </v-col>
          </v-row>

          <v-textarea
            v-model="article.description"
            label="Descripción"
            rows="2"
            auto-grow
          />

          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model.number="article.price"
                label="Precio"
                type="number"
                prefix="$"
                required
                :rules="[v => v >= 0 || 'El precio debe ser mayor o igual a 0']"
              />
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model.number="article.stock"
                label="Stock inicial"
                type="number"
                required
                :rules="[v => v >= 0 || 'El stock no puede ser negativo']"
              />
            </v-col>
          </v-row>

          <v-btn
            type="submit"
            color="success"
            block
            :loading="loading"
            class="mt-4"
          >
            Guardar artículo
          </v-btn>
        </v-form>

        <v-alert
          v-if="success"
          type="success"
          class="mt-4"
          dismissible
        >
          Artículo creado correctamente.
        </v-alert>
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
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue'
import axios from 'axios'

const article = reactive({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  barcode: ''
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

const createArticle = async () => {
  loading.value = true
  success.value = false
  error.value = ''
  try {
    await axios.post('/articles', article)
    success.value = true
    // Limpiar formulario
    article.name = ''
    article.description = ''
    article.price = 0
    article.stock = 0
    article.barcode = ''
  } catch (e) {
    error.value = e.response?.data?.message || 'Error al crear el artículo'
  } finally {
    loading.value = false
  }
}
</script>
