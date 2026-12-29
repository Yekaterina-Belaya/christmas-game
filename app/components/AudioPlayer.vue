<script setup lang="ts">
const TRACKS = [
  'audio/1.mp3',
  'audio/2.mp3',
  'audio/3.mp3',
  'audio/4.mp3',
  'audio/5.mp3',
  'audio/6.mp3',
  'audio/7.mp3',
  'audio/8.mp3',
  'audio/9.mp3',
] as const

const DEFAULT_VOLUME = 0.2
const FADE_STEP_MS = 40
const FADE_DELTA = 0.02
const FADE_IN_DELAY_MS = 200

const baseURL = useRuntimeConfig().app.baseURL
function assetUrl(path: string) {
  const clean = path.replace(/^\.\//, '').replace(/^\/+/, '')
  return `${baseURL}${clean}`
}

const audioRef = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)
const currentIndex = ref(0)

let fadeInterval: ReturnType<typeof setInterval> | null = null
const targetVolume = DEFAULT_VOLUME
let hasStarted = false

function currentSrc() {
  return assetUrl(TRACKS[currentIndex.value]!)
}

function clearFade() {
  if (fadeInterval) {
    clearInterval(fadeInterval)
    fadeInterval = null
  }
}

function fadeTo(target: number, onDone?: () => void) {
  const audio = audioRef.value
  if (!audio) return
  clearFade()

  const dir = target > audio.volume ? 1 : -1
  fadeInterval = setInterval(() => {
    if (!audioRef.value) {
      clearFade()
      return
    }
    const next = audioRef.value.volume + dir * FADE_DELTA
    if ((dir > 0 && next >= target) || (dir < 0 && next <= target)) {
      audioRef.value.volume = Math.max(0, Math.min(1, target))
      clearFade()
      onDone?.()
    } else {
      audioRef.value.volume = Math.max(0, Math.min(1, next))
    }
  }, FADE_STEP_MS)
}

/** Устанавливает src, если он отличается (не трогает текущий) */
function ensureSrc() {
  const audio = audioRef.value
  if (!audio) return
  const next = currentSrc()
  if (audio.getAttribute('src') !== next) {
    audio.src = next
    audio.load()
  }
}

/** Запуск текущего трека с плавным появлением */
async function playCurrent() {
  const audio = audioRef.value
  if (!audio) return

  ensureSrc()
  audio.volume = 0
  isPlaying.value = true // оптимистично, чтобы иконка сразу переключилась

  try {
    await audio.play()
    hasStarted = true
    fadeTo(targetVolume)
  } catch (err) {
    // Логируем реальную причину — это поможет понять, что именно не так
    console.error('[AudioPlayer] play() failed:', err)
    isPlaying.value = false
  }
}

function fadeOutAndNext() {
  const audio = audioRef.value
  if (!audio) return

  fadeTo(0, () => {
    currentIndex.value = currentIndex.value + 1 >= TRACKS.length ? 0 : currentIndex.value + 1
    setTimeout(() => {
      if (isPlaying.value) playCurrent()
    }, FADE_IN_DELAY_MS)
  })
}

/** ВАЖНО: вызываем play() синхронно в обработчике клика */
function togglePlay() {
  const audio = audioRef.value
  if (!audio) return

  if (isPlaying.value) {
    fadeTo(0, () => {
      audio.pause()
      isPlaying.value = false
    })
    return
  }

  ensureSrc()
  audio.volume = 0
  isPlaying.value = true

  // Синхронный play() внутри жеста пользователя
  const p = audio.play()
  if (p && typeof p.then === 'function') {
    p.then(() => {
      hasStarted = true
      fadeTo(targetVolume)
    }).catch((err) => {
      console.error('[AudioPlayer] play() failed on click:', err)
      isPlaying.value = false
    })
  } else {
    // старые браузеры возвращают undefined
    hasStarted = true
    fadeTo(targetVolume)
  }
}

function onEnded() {
  if (!isPlaying.value) return
  currentIndex.value = currentIndex.value + 1 >= TRACKS.length ? 0 : currentIndex.value + 1
  playCurrent()
}

function onFirstInteraction() {
  if (!isPlaying.value && !hasStarted) {
    playCurrent()
  }
  window.removeEventListener('pointerdown', onFirstInteraction)
  window.removeEventListener('keydown', onFirstInteraction)
}

onMounted(() => {
  const audio = audioRef.value
  if (audio) {
    audio.volume = 0
    audio.preload = 'auto'
    ensureSrc() // предзагружаем первый трек сразу
  }
  window.addEventListener('pointerdown', onFirstInteraction)
  window.addEventListener('keydown', onFirstInteraction)
})

onBeforeUnmount(() => {
  clearFade()
  window.removeEventListener('pointerdown', onFirstInteraction)
  window.removeEventListener('keydown', onFirstInteraction)
  audioRef.value?.pause()
})
</script>

<template>
  <div class="audio-player">
    <audio ref="audioRef" class="audio-player__audio" preload="auto" @ended="onEnded" />

    <button
      class="audio-player__btn"
      :class="{ 'audio-player__btn--playing': isPlaying }"
      :title="isPlaying ? 'Выключить музыку' : 'Включить музыку'"
      :aria-label="isPlaying ? 'Выключить музыку' : 'Включить музыку'"
      @click.stop="togglePlay"
    >
      <!-- Нота -->
      <svg
        v-if="isPlaying"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>

      <!-- Перечёркнутая нота -->
      <svg
        v-else
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
        <line x1="3" y1="3" x2="21" y2="21" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.audio-player {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 2000;
}

.audio-player__audio {
  display: none;
}

.audio-player__btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: #8a6b2a;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.12s,
    background 0.15s,
    color 0.15s;
}
.audio-player__btn:hover {
  transform: translateY(-2px);
  background: #fff;
}
.audio-player__btn--playing {
  color: #2f8f4d;
  background: #eaf9ef;
}
</style>
