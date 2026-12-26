<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: isNotFound.value ? 'Lost in the snow | Fig & Fir' : 'A little hiccup | Fig & Fir',
  robots: 'noindex, nofollow',
})

function returnHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <AppIcon class="error-page__flake error-page__flake--one" name="snowflake" :size="34" />
    <AppIcon class="error-page__flake error-page__flake--two" name="snowflake" :size="22" />

    <div class="error-page__card">
      <div class="error-page__brand">
        <BrandMark />
      </div>

      <p class="eyebrow eyebrow--centered error-page__eyebrow">
        {{ isNotFound ? '404 · Lost in the snow' : 'A little hiccup' }}
      </p>

      <h1 v-if="isNotFound" class="error-page__title">This page has gone <em>walkabout.</em></h1>
      <h1 v-else class="error-page__title">The fairy lights are <em>in a tangle.</em></h1>

      <p class="error-page__copy">
        {{
          isNotFound
            ? 'We looked under the tree and behind the sofa, but it is not here. Let’s get you back to the fire.'
            : 'Something went sideways for a moment. Give it another go from the cabin.'
        }}
      </p>

      <button
        type="button"
        class="button button--primary button--large error-page__button"
        @click="returnHome"
      >
        Back to the cabin
        <span class="button__disc">
          <AppIcon name="arrow-right" :size="20" />
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/tokens' as *;

.error-page {
  position: relative;
  display: grid;
  min-height: 100vh;
  padding: 34px 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 80% 18%, rgba(239, 198, 109, 0.16) 0, transparent 24%),
    radial-gradient(circle at 13% 86%, rgba(197, 68, 50, 0.19) 0, transparent 23%),
    var(--evergreen-950);
  place-items: center;
  --focus: var(--ink);

  &::before {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 250, 240, 0.24) 1px, transparent 1.4px);
    background-size: 110px 110px;
    content: '';
    opacity: 0.42;
  }

  &__card {
    position: relative;
    z-index: 1;
    width: min(100%, 675px);
    padding: 49px clamp(25px, 6vw, 66px) 52px;
    border-radius: 32px;
    background:
      radial-gradient(circle at 100% 0, rgba(239, 198, 109, 0.22) 0, transparent 28%), var(--paper);
    box-shadow: var(--shadow-card);
    text-align: center;
  }

  &__brand {
    display: flex;
    justify-content: center;
    margin-bottom: 37px;
  }

  &__eyebrow {
    color: var(--red-600);
  }

  &__title {
    max-width: 520px;
    margin: 22px auto 0;
    color: var(--ink);
    font-family: var(--font-display);
    font-size: clamp(2.75rem, 6.5vw, 4.6rem);
    font-weight: 590;
    letter-spacing: -0.052em;
    line-height: 0.98;
    text-wrap: balance;

    em {
      color: var(--red-500);
      font-weight: 390;
    }
  }

  &__copy {
    max-width: 460px;
    margin: 22px auto 0;
    color: var(--ink-soft);
    font-size: 0.98rem;
    line-height: 1.72;
  }

  &__button {
    gap: 20px;
    min-height: 61px;
    margin-top: 30px;
    padding: 0 14px 0 28px;
  }

  &__flake {
    position: absolute;
    z-index: 1;
    color: var(--gold-400);
    opacity: 0.6;

    &--one {
      top: 15%;
      left: 12%;
      transform: rotate(12deg);
    }

    &--two {
      right: 12%;
      bottom: 17%;
      opacity: 0.4;
      transform: rotate(-14deg);
    }
  }

  @include below($bp-mobile) {
    padding: 20px 14px;

    &__card {
      padding: 36px 21px 37px;
      border-radius: 25px;
    }

    &__brand {
      margin-bottom: 29px;
    }

    &__eyebrow {
      font-size: 0.58rem;
    }

    &__title {
      margin-top: 19px;
      font-size: clamp(2.45rem, 12.5vw, 3.45rem);
    }

    &__copy {
      margin-top: 18px;
      font-size: 0.93rem;
    }

    &__button {
      width: 100%;
      justify-content: space-between;
      margin-top: 26px;
      font-size: 0.95rem;
    }

    &__flake--one {
      top: 7%;
      left: 5%;
    }

    &__flake--two {
      display: none;
    }
  }
}
</style>
