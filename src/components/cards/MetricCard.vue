<template>
  <div class="metric-card" :class="cardClass">
    <h3 class="metric-title">
      <span class="metric-icon" v-html="icon"></span>
      {{ title }}
    </h3>
    <div class="metric-value">{{ value }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import '../../css/components/MetricCard.css'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: 'blue'
  }
})

// Ícones SVG para cada tipo de métrica
const icons = {
  received: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1V13M1 7H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  forecast: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2L12 7L7 12L2 7L7 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pending: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M7 4V7L9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  ticket: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="4" width="10" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M5 4V2C5 1.44772 5.44772 1 6 1H8C8.55228 1 9 1.44772 9 2V4" stroke="currentColor" stroke-width="1.5"/></svg>',
  charges: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 3H11C11.5523 3 12 3.44772 12 4V10C12 10.5523 11.5523 11 11 11H3C2.44772 11 2 10.5523 2 10V4C2 3.44772 2.44772 3 3 3Z" stroke="currentColor" stroke-width="1.5"/><path d="M5 6H9M5 8H7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
}

// Determina o ícone baseado no título
const icon = computed(() => {
  if (props.icon) return props.icon
  const title = props.title.toLowerCase()
  if (title.includes('recebido')) return icons.received
  if (title.includes('previsto')) return icons.forecast
  if (title.includes('pendente')) return icons.pending
  if (title.includes('ticket')) return icons.ticket
  if (title.includes('cobrança')) return icons.charges
  return icons.received
})

const cardClass = computed(() => {
  return `metric-card--${props.color}`
})
</script>

