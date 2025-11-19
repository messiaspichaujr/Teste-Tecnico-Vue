<template>
  <div class="brands-bar-chart">
    <!-- Título com ícone de informação -->
    <div class="chart-header">
      <h3 class="chart-title">Bandeiras mais utilizadas</h3>
      <div class="info-icon">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
          <path d="M8 6V8M8 10H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
    
    <!-- Gráfico de barras verticais -->
    <div class="brands-grid">
      <div 
        v-for="(brand, i) in brands" 
        :key="i" 
        class="brand-item"
      >
        <!-- Barra vertical -->
        <div class="brand-bar-container">
          <div 
            class="brand-bar-fill" 
            :style="{ height: `${brand.percentage}%` }"
          ></div>
        </div>
        
        <!-- Logo da bandeira abaixo da barra -->
        <div class="brand-logo">
          <img 
            v-if="brand.logo" 
            :src="brand.logo" 
            :alt="brand.name"
            class="brand-image"
          />
          <div v-else class="brand-placeholder">
            <span class="brand-initial">{{ brand.initial }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import '../../css/components/BrandsBarChart.css'

/**
 * Gráfico de Bandeiras - Bandeiras mais utilizadas
 * Aceita imagens PNG para os logos das bandeiras
 * 
 * Para adicionar uma imagem PNG:
 * 1. Coloque a imagem em src/assets/brands/ (ex: visa.png)
 * 2. Importe a imagem: import visaLogo from '@/assets/brands/visa.png'
 * 3. Adicione no objeto: { name: 'VISA', logo: visaLogo, percentage: 95, initial: 'V' }
 * 
 * Exemplo:
 * import visaLogo from '@/assets/brands/visa.png'
 * { name: 'VISA', logo: visaLogo, percentage: 95, initial: 'V' }
 */

// Importe suas imagens aqui quando tiver os arquivos PNG
// import visaLogo from '@/assets/brands/visa.png'
// import mastercardLogo from '@/assets/brands/mastercard.png'
// etc...

const brands = [
  { 
    name: 'Visa', 
    logo: null, // Adicione: logo: visaLogo
    percentage: 95,
    initial: 'VISA'
  },
  { 
    name: 'Mastercard', 
    logo: null, // Adicione: logo: mastercardLogo
    percentage: 85,
    initial: 'MC'
  },
  { 
    name: 'Elo', 
    logo: null,
    percentage: 60,
    initial: 'ELO'
  },
  { 
    name: 'Hipercard', 
    logo: null,
    percentage: 45,
    initial: 'HC'
  },
  { 
    name: 'American Express', 
    logo: null,
    percentage: 30,
    initial: 'AMEX'
  },
  { 
    name: 'Google Pay', 
    logo: null,
    percentage: 25,
    initial: 'G Pay'
  },
  { 
    name: 'Samsung Pay', 
    logo: null,
    percentage: 20,
    initial: 'S Pay'
  },
  { 
    name: 'Apple Pay', 
    logo: null,
    percentage: 18,
    initial: 'A Pay'
  },
  { 
    name: 'Hiper', 
    logo: null,
    percentage: 15,
    initial: 'Hiper'
  }
]
</script>

