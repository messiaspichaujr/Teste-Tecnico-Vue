<template>
  <header class="header">
    <div class="header-left">
      <!-- Mobile Layout -->
      <div class="logo-container">
        <div class="logo-circle">S</div>
        <div class="user-info-mobile">
          <div class="user-type-mobile">Empresarial</div>
          <div class="user-name-mobile">Astra Pagamentos</div>
        </div>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="dropdown-arrow-mobile">
          <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <!-- Desktop Layout -->
      <img :src="logoSuper" alt="Super" class="logo-image" />
      <h1 class="title">Super central de gestão</h1>
      <div class="icon-bell-small">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 0C6.34 0 5 1.34 5 3V4.59L2.29 7.29C1.9 7.68 1.9 8.32 2.29 8.71C2.68 9.1 3.32 9.1 3.71 8.71L6 6.41V3C6 1.9 6.9 1 8 1C9.1 1 10 1.9 10 3V6.41L12.29 8.71C12.68 9.1 13.32 9.1 13.71 8.71C14.1 8.32 14.1 7.68 13.71 7.29L11 4.59V3C11 1.34 9.66 0 8 0Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
    <div class="header-right">
      <!-- Mobile Layout -->
      <div class="icon-bell">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 2C8.34 2 7 3.34 7 5V7.59L4.29 10.29C3.9 10.68 3.9 11.32 4.29 11.71C4.68 12.1 5.32 12.1 5.71 11.71L8 9.41V5C8 3.9 8.9 3 10 3C11.1 3 12 3.9 12 5V9.41L14.29 11.71C14.68 12.1 15.32 12.1 15.71 11.71C16.1 11.32 16.1 10.68 15.71 10.29L13 7.59V5C13 3.34 11.66 2 10 2Z" fill="currentColor"/>
        </svg>
      </div>
      <div class="user-profile-mobile">
        <div class="avatar">AP</div>
      </div>
      <!-- Desktop Layout -->
      <div class="icon-grid">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="2" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="12" y="2" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="2" y="12" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="12" y="12" width="6" height="6" rx="1" fill="currentColor"/>
        </svg>
      </div>
      <div class="icon-settings">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z" fill="currentColor"/>
          <path d="M17.6569 10.7071L15.5355 12.8284C15.445 12.9189 15.445 13.0811 15.5355 13.1716L17.6569 15.2929C17.7474 15.3834 17.7474 15.5456 17.6569 15.6361L15.5355 17.7574C15.445 17.8479 15.2828 17.8479 15.1923 17.7574L13.0711 15.6361C12.9806 15.5456 12.8184 15.5456 12.7279 15.6361L10.6066 17.7574C10.5161 17.8479 10.3539 17.8479 10.2634 17.7574L8.14214 15.6361C8.05164 15.5456 7.88943 15.5456 7.79893 15.6361L5.67772 17.7574C5.58722 17.8479 5.42501 17.8479 5.33451 17.7574L3.2133 15.6361C3.1228 15.5456 3.1228 15.3834 3.2133 15.2929L5.33451 13.1716C5.42501 13.0811 5.42501 12.9189 5.33451 12.8284L3.2133 10.7071C3.1228 10.6166 3.1228 10.4544 3.2133 10.3639L5.33451 8.24264C5.42501 8.15214 5.42501 7.98993 5.33451 7.89943L3.2133 5.77822C3.1228 5.68772 3.1228 5.52551 3.2133 5.43501L5.33451 3.3138C5.42501 3.2233 5.58722 3.2233 5.67772 3.3138L7.79893 5.43501C7.88943 5.52551 8.05164 5.52551 8.14214 5.43501L10.2634 3.3138C10.3539 3.2233 10.5161 3.2233 10.6066 3.3138L12.7279 5.43501C12.8184 5.52551 12.9806 5.52551 13.0711 5.43501L15.1923 3.3138C15.2828 3.2233 15.445 3.2233 15.5355 3.3138L17.6569 5.43501C17.7474 5.52551 17.7474 5.68772 17.6569 5.77822L15.5355 7.89943C15.445 7.98993 15.445 8.15214 15.5355 8.24264L17.6569 10.3639C17.7474 10.4544 17.7474 10.6166 17.6569 10.7071Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
        </svg>
      </div>
      <div class="user-profile">
        <div class="avatar">AP</div>
        <div class="user-info">
          <div class="user-name">Astra Pagamentos</div>
          <div class="user-type">Empresarial</div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import '../../css/components/Header.css'
import logoSuper from '../../assets/logo-super.png'
</script>
