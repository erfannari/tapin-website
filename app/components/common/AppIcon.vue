<template>
  <svg
    class="icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    :width="size"
    :height="size"
  >
    <g v-if="name === 'package'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M3.5 8.5 12 4l8.5 4.5v9L12 22 3.5 17.5v-9Z" />
      <path d="M12 12 3.5 8.5M12 12v10M12 12l8.5-3.5" />
    </g>
    <g v-else-if="name === 'route'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M8 7.2c4 0 4 9.6 8 9.6" />
    </g>
    <g v-else-if="name === 'truck'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M3 7h11v10H3zM14 10h4.2L21 13.2V17h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </g>
    <g v-else-if="name === 'check'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M5 12.5 9.5 17 19 7.5" />
    </g>
    <g v-else-if="name === 'chevron'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M15 6 9 12l6 6" />
    </g>
    <g v-else-if="name === 'menu'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
    <g v-else-if="name === 'close'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="m6 6 12 12M18 6 6 18" />
    </g>
    <g v-else-if="name === 'arrow'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M19 12H5M10 6l-6 6 6 6" />
    </g>
    <g v-else-if="name === 'code'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
    </g>
    <g v-else-if="name === 'wallet'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M4 8h16v11H4z" />
      <path d="M4 8V6.5A1.5 1.5 0 0 1 5.5 5H18" />
      <circle cx="16.2" cy="13.5" r="1" fill="currentColor" />
    </g>
    <g v-else-if="name === 'label'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M4 12V5h7l9 9-7 7-9-9Z" />
      <circle cx="8.2" cy="9" r="1.1" fill="currentColor" />
    </g>
    <g v-else-if="name === 'pin'" stroke="currentColor" stroke-width="1.7">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="1.8" />
    </g>
    <g v-else-if="name === 'phone'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M7 3.8h3.2l1.1 3.2-2 1.5a12 12 0 0 0 6.2 6.2l1.5-2 3.2 1.1V17a2 2 0 0 1-2.2 2A16 16 0 0 1 5 6.2 2 2 0 0 1 7 3.8Z" />
    </g>
    <g v-else-if="name === 'mail'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <rect x="3.5" y="6" width="17" height="12" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </g>
    <g v-else-if="name === 'search'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </g>
    <g v-else-if="name === 'store'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M4 9h16l-1.2-4H5.2L4 9Z" />
      <path d="M5 9v11h14V9M9 20v-6h6v6" />
    </g>
    <g v-else-if="name === 'nodes'" stroke="currentColor" stroke-width="1.7">
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="5" cy="6" r="1.8" />
      <circle cx="19" cy="7" r="1.8" />
      <circle cx="6" cy="18" r="1.8" />
      <circle cx="18" cy="18" r="1.8" />
      <path d="m6.5 7.3 3.6 3.2M17.4 8.4l-3.2 2.2M7.4 16.5 10.2 14M16.7 16.6 13.8 14" />
    </g>
    <g v-else-if="name === 'panel'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <rect x="3.5" y="4.5" width="17" height="12.5" rx="1.6" />
      <path d="M8 21h8M12 17v4" stroke-linecap="round" />
      <path d="M7 8.5h10M7 12h6" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'motor'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <circle cx="6.2" cy="17.2" r="2.4" />
      <circle cx="17.8" cy="17.2" r="2.4" />
      <path d="M8.4 17.2h5.2L16.6 11H20" stroke-linecap="round" />
      <path d="M13.2 11.2 10 17.2M14.8 11.2l1.6-3.2H20" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'external'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <path d="M10 6H6v12h12v-4M13 5h6v6M19 5l-8 8" />
    </g>
  </svg>
</template>

<script setup lang="ts">
export type IconName =
  | 'package'
  | 'route'
  | 'truck'
  | 'check'
  | 'chevron'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'code'
  | 'wallet'
  | 'label'
  | 'pin'
  | 'phone'
  | 'mail'
  | 'search'
  | 'store'
  | 'nodes'
  | 'panel'
  | 'motor'
  | 'external'

defineProps<{
  name: IconName
  size?: number
}>()
</script>

<style scoped>
.icon {
  flex-shrink: 0;
}
</style>
