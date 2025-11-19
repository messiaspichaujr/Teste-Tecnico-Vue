<template>
  <div class="donut-chart">
    <div class="chart-wrapper">
      <svg :width="size" :height="size" viewBox="0 0 100 100">
        <!-- Círculo de fundo (cinza) -->
        <circle
          cx="50"
          cy="50"
          :r="radius"
          fill="none"
          stroke="var(--border-color)"
          :stroke-width="strokeWidth"
        />
        <!-- Círculo de progresso (colorido) -->
        <circle
          cx="50"
          cy="50"
          :r="radius"
          fill="none"
          :stroke="color"
          :stroke-width="strokeWidth"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="offset"
          stroke-linecap="round"
          transform="rotate(-90 50 50)"
          class="progress-circle"
        />
        <!-- Texto da porcentagem -->
        <text
          x="50"
          y="50"
          text-anchor="middle"
          dominant-baseline="middle"
          :fill="color"
          font-size="20"
          font-weight="700"
          class="percentage-text"
        >
          {{ percentage }}
        </text>
      </svg>
      <!-- Fundo colorido preenchido baseado na porcentagem -->
      <div 
        class="fill-background" 
        :style="{ 
          background: `conic-gradient(${color} 0deg ${percentageDegrees}deg, transparent ${percentageDegrees}deg 360deg)`,
          opacity: 0.15
        }"
      ></div>
    </div>
    <div class="chart-label">{{ label }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import '../../css/components/DonutChart.css'

/**
 * Gráfico Donut - Conversão por modalidade
 * Exibe porcentagem com preenchimento de cor baseado no valor
 */

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  percentage: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#2563eb'
  }
})

const size = 120
const radius = 45
const strokeWidth = 8
const circumference = 2 * Math.PI * radius

const percentageValue = parseFloat(props.percentage.replace('%', ''))

// Calcula o offset para o círculo de progresso
const offset = computed(() => {
  return circumference - (percentageValue / 100) * circumference
})

// Calcula os graus para o gradiente de fundo
const percentageDegrees = computed(() => {
  return (percentageValue / 100) * 360
})
</script>

