<template>
  <aside class="sidebar">
    <nav class="menu">
      <div class="menu-section">
        <div class="menu-label">MENU</div>
        <router-link to="/" class="menu-item active">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 10L10 3L17 10M3 10L10 13M3 10V17H17V10M10 13V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Dashboard</span>
        </router-link>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M17 19V11C17 9.89543 16.1046 9 15 9H5C3.89543 9 3 9.89543 3 11V19M17 19H1M17 19H19M3 19H1M13 9V5C13 2.79086 11.2091 1 9 1C6.79086 1 5 2.79086 5 5V9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Clientes</span>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4H16C17.1046 4 18 4.89543 18 6V14C18 15.1046 17.1046 16 16 16H4C2.89543 16 2 15.1046 2 14V6C2 4.89543 2.89543 4 4 4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2 8H18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>Cobranças</span>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 6C3 4.89543 3.89543 4 5 4H15C16.1046 4 17 4.89543 17 6V14C17 15.1046 16.1046 16 15 16H5C3.89543 16 3 15.1046 3 14V6Z" stroke="currentColor" stroke-width="2"/>
            <path d="M7 8H13M7 12H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>Carteira</span>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" stroke-width="2"/>
            <path d="M12 21C8.13401 21 5 17.866 5 14C5 10.134 8.13401 7 12 7C15.866 7 19 10.134 19 14C19 17.866 15.866 21 12 21Z" stroke="currentColor" stroke-width="2"/>
          </svg>
          <span>Vendedores</span>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 10L10 5L15 10M5 15L10 10L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Antecipações</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="arrow">
            <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4H16C17.1046 4 18 4.89543 18 6V14C18 15.1046 17.1046 16 16 16H4C2.89543 16 2 15.1046 2 14V6C2 4.89543 2.89543 4 4 4Z" stroke="currentColor" stroke-width="2"/>
            <path d="M6 8H14M6 12H10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>Gestão</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="arrow">
            <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 2L3 12L9 12L7 18L17 8L11 8L13 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Integrações</span>
        </a>
      </div>

      <div class="menu-section">
        <div class="menu-label">GERAL</div>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z" fill="currentColor"/>
            <path d="M17.6569 10.7071L15.5355 12.8284C15.445 12.9189 15.445 13.0811 15.5355 13.1716L17.6569 15.2929C17.7474 15.3834 17.7474 15.5456 17.6569 15.6361L15.5355 17.7574C15.445 17.8479 15.2828 17.8479 15.1923 17.7574L13.0711 15.6361C12.9806 15.5456 12.8184 15.5456 12.7279 15.6361L10.6066 17.7574C10.5161 17.8479 10.3539 17.8479 10.2634 17.7574L8.14214 15.6361C8.05164 15.5456 7.88943 15.5456 7.79893 15.6361L5.67772 17.7574C5.58722 17.8479 5.42501 17.8479 5.33451 17.7574L3.2133 15.6361C3.1228 15.5456 3.1228 15.3834 3.2133 15.2929L5.33451 13.1716C5.42501 13.0811 5.42501 12.9189 5.33451 12.8284L3.2133 10.7071C3.1228 10.6166 3.1228 10.4544 3.2133 10.3639L5.33451 8.24264C5.42501 8.15214 5.42501 7.98993 5.33451 7.89943L3.2133 5.77822C3.1228 5.68772 3.1228 5.52551 3.2133 5.43501L5.33451 3.3138C5.42501 3.2233 5.58722 3.2233 5.67772 3.3138L7.79893 5.43501C7.88943 5.52551 8.05164 5.52551 8.14214 5.43501L10.2634 3.3138C10.3539 3.2233 10.5161 3.2233 10.6066 3.3138L12.7279 5.43501C12.8184 5.52551 12.9806 5.52551 13.0711 5.43501L15.1923 3.3138C15.2828 3.2233 15.445 3.2233 15.5355 3.3138L17.6569 5.43501C17.7474 5.52551 17.7474 5.68772 17.6569 5.77822L15.5355 7.89943C15.445 7.98993 15.445 8.15214 15.5355 8.24264L17.6569 10.3639C17.7474 10.4544 17.7474 10.6166 17.6569 10.7071Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
          </svg>
          <span>Configurações</span>
        </a>
        <a href="#" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
            <path d="M10 12C5.58172 12 2 15.5817 2 20H18C18 15.5817 14.4183 12 10 12Z" fill="currentColor"/>
          </svg>
          <span>Perfil</span>
        </a>
      </div>
    </nav>

    <div class="card-promo">
      <div class="card-content">
        <img :src="logoSuper" alt="card-img" class="card-image">
      </div>
    </div>

    <button class="logout-btn">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6 14H3C2.44772 14 2 13.5523 2 13V3C2 2.44772 2.44772 2 3 2H6M10 11L14 7M14 7L10 3M14 7H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Deslogar da conta
    </button>
  </aside>
</template>

<script setup>
import '../../css/components/Sidebar.css'
import logoSuper from '../../assets/super-cartao.png'
</script>
