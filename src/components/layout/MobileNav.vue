<template>
  <nav class="mobile-nav">
    <a href="#" class="nav-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 7H6C4.89543 7 4 7.89543 4 9V18C4 19.1046 4.89543 20 6 20H9M9 7C9 5.89543 9.89543 5 11 5H13C14.1046 5 15 5.89543 15 7V18C15 19.1046 14.1046 20 13 20H11C9.89543 20 9 19.1046 9 18V7ZM9 7C9 8.10457 9.89543 9 11 9H13C14.1046 9 15 8.10457 15 7M15 7V5C15 3.89543 15.8954 3 17 3H18C19.1046 3 20 3.89543 20 5V18C20 19.1046 19.1046 20 18 20H17C15.8954 20 15 19.1046 15 18V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Simule</span>
    </a>
    <a href="#" class="nav-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 10H16M8 14H12M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="18" cy="6" r="4" fill="#ef4444"/>
      </svg>
      <span>Cobranças</span>
    </a>
    <button class="nav-item nav-item-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
      </svg>
    </button>
    <a href="#" class="nav-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M21 12V7H3V12M21 12V17H3V12M21 12H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M7 9H5C4.44772 9 4 9.44772 4 10V14C4 14.5523 4.44772 15 5 15H7" stroke="currentColor" stroke-width="2"/>
      </svg>
      <span>Carteira</span>
    </a>
    <a href="#" class="nav-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" stroke-width="2"/>
        <rect x="15" y="3" width="6" height="6" rx="1" stroke="currentColor" stroke-width="2"/>
        <rect x="3" y="15" width="6" height="6" rx="1" stroke="currentColor" stroke-width="2"/>
        <rect x="15" y="15" width="6" height="6" rx="1" stroke="currentColor" stroke-width="2"/>
      </svg>
      <span>Menu</span>
    </a>
  </nav>
</template>

<script setup>
import '../../css/components/MobileNav.css'
</script>

