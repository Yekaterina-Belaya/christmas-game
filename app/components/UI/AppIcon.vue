<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    size?: number
    strokeWidth?: number
  }>(),
  {
    size: 20,
    strokeWidth: 1.8,
  },
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'arrow-right'">
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </template>
    <template v-else-if="name === 'arrow-up-right'">
      <path d="M7 17 17 7M8 7h9v9" />
    </template>
    <template v-else-if="name === 'arrow-down'">
      <path d="M12 4.5v15M6 13.5l6 6 6-6" />
    </template>
    <template v-else-if="name === 'check'">
      <path d="m5 12.5 4.3 4.3L19 6.8" />
    </template>
    <template v-else-if="name === 'close'">
      <path d="m6 6 12 12M18 6 6 18" />
    </template>
    <template v-else-if="name === 'sparkle'">
      <path
        d="M12 2.5c.6 5.4 4.1 8.9 9.5 9.5-5.4.6-8.9 4.1-9.5 9.5-.6-5.4-4.1-8.9-9.5-9.5 5.4-.6 8.9-4.1 9.5-9.5Z"
        fill="currentColor"
        stroke="none"
      />
    </template>
    <template v-else-if="name === 'star'">
      <path
        d="m12 2.6 2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.99l-5.64 2.99 1.08-6.29L2.87 9.24l6.31-.92L12 2.6Z"
        fill="currentColor"
        stroke="none"
      />
    </template>
    <template v-else-if="name === 'snowflake'">
      <path d="M12 2v20M3.34 7l17.32 10M20.66 7 3.34 17" />
      <path
        d="m9 4 3 2 3-2M9 20l3-2 3 2M5.4 9.4 4.8 5.8 1.4 5M18.6 14.6l.6 3.6 3.4.8M5.4 14.6 4.8 18.2 1.4 19M18.6 9.4l.6-3.6L22.6 5"
      />
    </template>
    <template v-else-if="name === 'refresh'">
      <path d="M20 11.2A8 8 0 1 0 18.2 17M20 4.5v6.7h-6.7" />
    </template>
    <template v-else-if="name === 'copy'">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </template>
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </template>
    <template v-else-if="name === 'holly'">
      <path d="M12 12C9.2 7.4 5.2 6.3 2.6 6.9c.2 3.2 2.5 7.6 7.6 7.5" />
      <path d="M12 12c2.8-4.6 6.8-5.7 9.4-5.1-.2 3.2-2.5 7.6-7.6 7.5" />
      <path d="M12 12v5.5M12 17.5c-1.5-1-3-1.2-4.4-.8M12 17.5c1.5-1 3-1.2 4.4-.8" />
      <circle cx="7" cy="16.1" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17" cy="16.1" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19.8" r="1.3" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'music'">
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      <path d="M9 9l10-2" />
    </template>
    <template v-else-if="name === 'film'">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
    </template>
    <template v-else-if="name === 'book'">
      <path
        d="M12 6.3C10.2 4.8 7.8 4.3 4 4.5v14c3.8-.2 6.2.3 8 1.8 1.8-1.5 4.2-2 8-1.8v-14c-3.8-.2-6.2.3-8 1.7Z"
      />
      <path
        d="M12 6.3v14M7 8.7c1.2 0 2.2.2 3 .7M7 12.2c1.2 0 2.2.2 3 .7M14 9.4c.8-.5 1.8-.7 3-.7M14 12.9c.8-.5 1.8-.7 3-.7"
      />
    </template>
    <template v-else-if="name === 'play'">
      <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'home'">
      <path d="m3.5 11.5 8.5-7.7 8.5 7.7M5.5 10v9.2h13V10M9.5 19.2v-5.5h5v5.5" />
    </template>
    <template v-else-if="name === 'lock'">
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </template>
    <template v-else-if="name === 'heart'">
      <path
        d="M12 20.2S4 15.7 4 9.4a4.4 4.4 0 0 1 8-2.6 4.4 4.4 0 0 1 8 2.6c0 6.3-8 10.8-8 10.8Z"
      />
    </template>
  </svg>
</template>
