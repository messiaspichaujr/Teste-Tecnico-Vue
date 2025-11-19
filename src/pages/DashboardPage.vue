<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <button class="btn-new-charge">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Nova cobrança
      </button>
      <div class="filters">
        <!-- Filtro 1: Período -->
        <div class="filter-pill">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="filter-icon">
            <rect x="3" y="4" width="10" height="9" rx="1" stroke="currentColor" stroke-width="1.5"/>
            <path d="M5 2V5M11 2V5M3 7H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="filter-text">Período: Específico</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" class="dropdown-icon">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        
        <!-- Filtro 2: Datas com divisor -->
        <div class="date-filters">
          <div class="date-filter-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="filter-icon">
              <rect x="3" y="4" width="10" height="9" rx="1" stroke="currentColor" stroke-width="1.5"/>
              <path d="M5 2V5M11 2V5M3 7H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span class="filter-text">10-06-2020</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" class="dropdown-icon">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="date-divider"></div>
          <div class="date-filter-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="filter-icon">
              <rect x="3" y="4" width="10" height="9" rx="1" stroke="currentColor" stroke-width="1.5"/>
              <path d="M5 2V5M11 2V5M3 7H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span class="filter-text">30-01-2025</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" class="dropdown-icon">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        
        <!-- Filtro 3: Tipo de cobrança -->
        <div class="filter-pill">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="filter-icon">
            <path d="M3 4H13C13.5523 4 14 4.44772 14 5V11C14 11.5523 13.5523 12 13 12H3C2.44772 12 2 11.5523 2 11V5C2 4.44772 2.44772 4 3 4Z" stroke="currentColor" stroke-width="1.5"/>
            <path d="M5 7H11M5 9H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="filter-text">Tipo de cobrança</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" class="dropdown-icon">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        
        <!-- Botão de download circular -->
        <button class="btn-download">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 3V13M10 13L6 9M10 13L14 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 16H17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="faturamento-section">
      <h2 class="faturamento-title">Faturamento</h2>
      <div class="faturamento-content">
        <div class="faturamento-info">
          <div class="faturamento-value">R$ 1.060.551,14</div>
          <div class="faturamento-actions">
            <a href="#" class="link-wallet">Ir para a carteira</a>
            <button class="btn-eye">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4C6 4 2.73 7.11 1 11.5C2.73 15.89 6 19 10 19C14 19 17.27 15.89 19 11.5C17.27 7.11 14 4 10 4Z" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="10" cy="11.5" r="3.5" stroke="currentColor" stroke-width="1.5"/>
              </svg>
            </button>
          </div>
          <div class="faturamento-growth">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L14 8H10V14H6V8H2L8 2Z" fill="#10b981"/>
            </svg>
            <span>123,9% Em crescimento</span>
          </div>
        </div>
        <div class="chart-container">
          <BarChart />
        </div>
      </div>
      <div class="metrics-cards">
        <MetricCard 
          title="Faturamento recebido"
          value="R$ 245.340,90"
          color="blue"
        />
        <MetricCard 
          title="Faturamento previsto D+2"
          value="R$ 815.210,24"
          color="purple"
        />
        <MetricCard 
          title="Vendas pendentes"
          value="R$ 15.332,18"
          color="orange"
        />
        <MetricCard 
          title="Ticket médio"
          value="R$ 192,30"
          color="purple"
        />
        <MetricCard 
          title="Número de cobranças"
          value="12.349"
          color="green"
        />
      </div>
    </div>

    <div class="transfer-alert">
      <div class="alert-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <div class="alert-badge">!</div>
      </div>
      <div class="alert-content">
        <p class="alert-title">Solicitação de transferência pendente</p>
        <p class="alert-description">A transação no valor de <strong>R$ 29.119,13</strong> está aguardando a sua aprovação.</p>
      </div>
      <button class="btn-authorize">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M16.7071 7.29289C17.0976 7.68342 17.0976 8.31658 16.7071 8.70711L9.70711 15.7071C9.31658 16.0976 8.68342 16.0976 8.29289 15.7071L4.29289 11.7071C3.90237 11.3166 3.90237 10.6834 4.29289 10.2929C4.68342 9.90237 5.31658 9.90237 5.70711 10.2929L9 13.5858L15.2929 7.29289C15.6834 6.90237 16.3166 6.90237 16.7071 7.29289Z" fill="currentColor"/>
        </svg>
        Autorizar transferência
      </button>
    </div>

    <div class="status-cards">
      <StatusCard 
        title="Reembolsos"
        value="R$ 8.260,10"
        count="233 cobranças"
        percentage="4,5%"
      />
      <StatusCard 
        title="Chargebacks"
        value="R$ 1.260,10"
        count="5 cobranças"
        percentage="0,3%"
      />
      <StatusCard 
        title="Cancelados"
        value="R$ 3.120,60"
        count="32 cobranças"
        percentage="1,5%"
      />
      <StatusCard 
        title="Não autorizado"
        value="R$ 6.120,60"
        count="122 cobranças"
        percentage="3,1%"
      />
    </div>

    <div class="charts-section">
      <div class="conversion-charts">
        <h3 class="section-title">Conversão por modalidade</h3>
        <div class="donut-charts">
          <DonutChart label="Crédito" percentage="92%" color="#2563eb" />
          <DonutChart label="Débito" percentage="95%" color="#9333ea" />
          <DonutChart label="Boleto" percentage="42%" color="#6b7280" />
          <DonutChart label="Pix" percentage="98%" color="#9333ea" />
        </div>
      </div>

      <div class="brands-chart">
        <BrandsBarChart />
      </div>
    </div>

    <button class="help-btn">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
        <path d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15849 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13M12 17H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import '../css/pages/DashboardPage.css'
import BarChart from '../components/charts/BarChart.vue'
import DonutChart from '../components/charts/DonutChart.vue'
import BrandsBarChart from '../components/charts/BrandsBarChart.vue'
import MetricCard from '../components/cards/MetricCard.vue'
import StatusCard from '../components/cards/StatusCard.vue'
</script>

