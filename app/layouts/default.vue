<template>
  <div class="layout-default">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <main id="main-content" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout-default {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background: var(--paper);

  main {
    flex: 1;
  }
}
</style>
