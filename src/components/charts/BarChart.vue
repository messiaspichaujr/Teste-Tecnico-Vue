<template>
  <div class="bar-chart">
    <svg viewBox="0 0 1000 280" preserveAspectRatio="none" class="chart-svg">
      <!-- Linhas guias horizontais - ocupam TODO espaço vertical -->
      <g class="grid-lines">
        <line v-for="i in 5" :key="i" 
          x1="paddingLeft" 
          :y1="paddingTop + (i - 1) * (chartHeight / 4)" 
          :x2="width - paddingRight" 
          :y2="paddingTop + (i - 1) * (chartHeight / 4)"
          stroke="#e5e7eb" 
          stroke-width="1"
          stroke-dasharray="2,2"
        />
      </g>
      
      <!-- Labels do eixo Y -->
      <g class="y-labels">
        <text 
          v-for="(label, i) in yLabels" 
          :key="i"
          :x="paddingLeft - 8"
          :y="paddingTop + i * (chartHeight / 4) + 4"
          text-anchor="end"
          font-size="11"
          fill="#6b7280"
          font-weight="500"
        >
          {{ label }}
        </text>
      </g>
      
      <!-- Barras verticais empilhadas - azul (recebido) + verde (previsto) -->
      <g class="bars">
        <g v-for="(bar, i) in bars" :key="i" class="bar-group">
          <!-- Parte azul (faturamento recebido) - base da barra -->
          <rect 
            :x="paddingLeft + i * (barWidth + barSpacing) + barSpacing"
            :y="paddingTop + chartHeight - bar.receivedHeight"
            :width="barWidth"
            :height="bar.receivedHeight"
            fill="#2563eb"
            rx="0"
          />
          <!-- Parte verde (faturamento previsto) - topo da barra -->
          <rect 
            v-if="bar.forecastHeight > 0"
            :x="paddingLeft + i * (barWidth + barSpacing) + barSpacing"
            :y="paddingTop + chartHeight - bar.receivedHeight - bar.forecastHeight"
            :width="barWidth"
            :height="bar.forecastHeight"
            fill="#10b981"
            rx="0"
          />
        </g>
      </g>
      
      <!-- Labels do eixo X -->
      <g class="x-labels">
        <text 
          v-for="i in 31" 
          :key="i"
          :x="paddingLeft + (i - 1) * (barWidth + barSpacing) + barSpacing + barWidth / 2"
          :y="height - paddingBottom + 16"
          text-anchor="middle"
          font-size="10"
          fill="#6b7280"
          font-weight="500"
        >
          {{ i }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import '../../css/components/BarChart.css'

/**
 * Gráfico de barras - Componente responsivo
 * O SVG usa viewBox para escalar automaticamente e preencher toda largura disponível
 */

// Dimensões do gráfico - altura ALTA como no print
const width = 1000
const height = 280
const paddingLeft = 50 // Espaço para labels do eixo Y
const paddingRight = 20
const paddingTop = 20
const paddingBottom = 35 // Espaço para labels do eixo X
const chartHeight = height - paddingTop - paddingBottom
const totalBars = 31
const barSpacing = 0.8 // Espaçamento mínimo entre barras
const totalSpacing = barSpacing * (totalBars - 1)
const availableWidth = width - paddingLeft - paddingRight
const barWidth = Math.max(1.2, (availableWidth - totalSpacing) / totalBars) // Barras finas e estreitas

// Labels do eixo Y - de baixo para cima
const yLabels = ['0', '50K', '100K', '200K']

// Dados do gráfico: cada barra tem recebido (azul) + previsto (verde)
// Valores em milhares
const barData = [
  // Dias 1-5: Valores pequenos, crescendo suavemente
  { received: 15, forecast: 5 },   // Dia 1
  { received: 18, forecast: 7 },   // Dia 2
  { received: 20, forecast: 8 },   // Dia 3
  { received: 22, forecast: 10 },  // Dia 4
  { received: 25, forecast: 30 },  // Dia 5 - pico com previsto alto
  // Dias 6-10: Crescimento contínuo
  { received: 30, forecast: 40 },  // Dia 6 - pico
  { received: 28, forecast: 35 },  // Dia 7 - pico
  { received: 25, forecast: 30 },  // Dia 8 - pico
  { received: 22, forecast: 15 },  // Dia 9
  { received: 20, forecast: 12 },  // Dia 10
  // Dias 11-15: Continuando a crescer
  { received: 18, forecast: 10 },  // Dia 11
  { received: 20, forecast: 12 },  // Dia 12
  { received: 22, forecast: 15 },  // Dia 13
  { received: 25, forecast: 18 },  // Dia 14
  { received: 30, forecast: 35 },  // Dia 15 - pico
  // Dias 16-20: Picos altos
  { received: 35, forecast: 40 },  // Dia 16 - pico
  { received: 40, forecast: 45 },  // Dia 17 - pico
  { received: 30, forecast: 25 },  // Dia 18
  { received: 25, forecast: 20 },  // Dia 19
  { received: 22, forecast: 18 },  // Dia 20
  // Dias 21-25: Valores médios
  { received: 20, forecast: 15 },  // Dia 21
  { received: 18, forecast: 12 },  // Dia 22
  { received: 15, forecast: 10 },  // Dia 23
  { received: 12, forecast: 8 },   // Dia 24
  { received: 10, forecast: 5 },   // Dia 25
  // Dias 26-31: Diminuindo gradualmente
  { received: 8, forecast: 0 },    // Dia 26
  { received: 6, forecast: 0 },    // Dia 27
  { received: 25, forecast: 30 },  // Dia 28 - pico
  { received: 20, forecast: 15 },   // Dia 29
  { received: 15, forecast: 10 },   // Dia 30
  { received: 12, forecast: 8 }     // Dia 31
]

const maxValue = 200 // 200K é o máximo do eixo Y

// Computa as barras empilhadas: azul (recebido) + verde (previsto)
const bars = computed(() => {
  return barData.map((data) => {
    const receivedHeight = (data.received / maxValue) * chartHeight
    const forecastHeight = (data.forecast / maxValue) * chartHeight
    return {
      receivedHeight: Math.max(1, receivedHeight),
      forecastHeight: Math.max(0, forecastHeight)
    }
  })
})
</script>

