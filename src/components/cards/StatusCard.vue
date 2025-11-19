<template>
  <div class="status-card">
    <h3 class="status-title">{{ title }}</h3>
    <div class="status-value">{{ value }}</div>
    <div class="status-info">
      <span class="status-count">{{ count }}</span>
      <span class="status-percentage">{{ percentage }}</span>
    </div>
  </div>
</template>

<script setup>
import '../../css/components/StatusCard.css'

defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: String,
    required: true
  },
  count: {
    type: String,
    required: true
  },
  percentage: {
    type: String,
    required: true
  }
})
</script>

