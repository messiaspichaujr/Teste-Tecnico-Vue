<template>
  <div class="hello-world">
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Hello World'
  },
  message: {
    type: String,
    default: 'Este é um componente de exemplo'
  }
})
</script>

<style scoped>
.hello-world {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin: 1rem 0;
}

h2 {
  color: #42b983;
  margin-bottom: 0.5rem;
}
</style>

