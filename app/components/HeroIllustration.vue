<template>
  <div class="hero-art">
    <div class="hero-art__halo" aria-hidden="true"></div>
    <svg
      class="hero-art__svg"
      viewBox="0 0 560 640"
      role="img"
      aria-labelledby="hero-art-title hero-art-description"
    >
      <title id="hero-art-title">A little cabin in a snowy Christmas wood</title>
      <desc id="hero-art-description">
        A glowing red cabin sits beneath a crescent moon, surrounded by snow-covered fir trees and a
        cheerful snowman.
      </desc>

      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#082720" />
          <stop offset="0.58" stop-color="#16453b" />
          <stop offset="1" stop-color="#2e6656" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f4c86b" stop-opacity="0.22" />
          <stop offset="1" stop-color="#f4c86b" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="hero-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fffaf0" />
          <stop offset="1" stop-color="#ede7d6" />
        </linearGradient>
        <mask id="hero-moon-mask">
          <rect width="560" height="640" fill="white" />
          <circle cx="404" cy="132" r="42" fill="black" />
        </mask>
        <clipPath id="hero-arch">
          <path d="M62 602V254C62 134 152 46 280 46s218 88 218 208v348Z" />
        </clipPath>
        <path
          id="hero-spark"
          d="M0-10C1.3-3.4 3.4-1.3 10 0 3.4 1.3 1.3 3.4 0 10-1.3 3.4-3.4 1.3-10 0-3.4-1.3-1.3-3.4 0-10Z"
          fill="currentColor"
        />
        <g id="hero-pine">
          <rect x="-5" y="135" width="10" height="36" rx="2" fill="#754334" />
          <path d="M0 72-57 162Q0 177 57 162Z" fill="#0f3b32" />
          <path d="M0 34-46 112Q0 126 46 112Z" fill="#154a3e" />
          <path d="M0 0-37 69Q0 82 37 69Z" fill="#205b4c" />
          <path
            d="M0 1C-10 17-22 36-33 59-23 54-15 54-8 61-2 53 7 53 14 59 22 54 29 56 34 59 25 37 13 17 0 1Z"
            fill="#fffaf0"
          />
          <path
            d="M-45 101C-30 94-20 94-11 100-2 92 10 93 20 99 30 94 39 97 45 103L51 121Q23 130 0 127-26 130-51 121Z"
            fill="#edf2e9"
            opacity="0.95"
          />
        </g>
      </defs>

      <!-- Gilded arch frame and night sky -->
      <path d="M46 612V254C46 119 145 28 280 28s234 91 234 226v358Z" fill="#e8b858" />
      <path
        d="M54 606V254C54 126 149 36 280 36s226 90 226 218v352Z"
        fill="none"
        stroke="#f6dc9e"
        stroke-width="2"
        opacity="0.7"
      />
      <path d="M62 602V254C62 134 152 46 280 46s218 88 218 208v348Z" fill="url(#hero-sky)" />

      <g clip-path="url(#hero-arch)">
        <circle cx="292" cy="393" r="176" fill="url(#hero-glow)" />

        <!-- Stars -->
        <g class="twinkle" style="color: #f5d993">
          <use href="#hero-spark" transform="translate(366 117) scale(1.25)" />
          <use href="#hero-spark" transform="translate(131 165) scale(0.62)" />
          <use href="#hero-spark" transform="translate(208 88) scale(0.46)" />
          <use href="#hero-spark" transform="translate(446 170) scale(0.55)" />
          <use href="#hero-spark" transform="translate(101 280) scale(0.42)" />
          <use href="#hero-spark" transform="translate(456 254) scale(0.43)" />
        </g>
        <g class="twinkle twinkle--late" style="color: #fff3d1">
          <circle cx="178" cy="129" r="2.3" />
          <circle cx="246" cy="97" r="1.6" />
          <circle cx="310" cy="74" r="1.8" />
          <circle cx="424" cy="82" r="2" />
          <circle cx="472" cy="123" r="1.6" />
          <circle cx="112" cy="218" r="1.7" />
          <circle cx="479" cy="208" r="2.1" />
          <circle cx="415" cy="267" r="1.5" />
          <circle cx="155" cy="300" r="1.5" />
        </g>

        <!-- Crescent moon -->
        <circle cx="386" cy="153" r="60" fill="#f7d78e" opacity="0.07" />
        <circle cx="386" cy="153" r="44" fill="#f6d88d" mask="url(#hero-moon-mask)" />

        <!-- Distant pines, tucked behind the snowy ridge -->
        <g opacity="0.6">
          <use href="#hero-pine" transform="translate(181 374) scale(0.46)" />
          <use href="#hero-pine" transform="translate(424 355) scale(0.52)" />
          <use href="#hero-pine" transform="translate(469 380) scale(0.42)" />
        </g>

        <!-- Rolling snow behind the cabin -->
        <path
          d="M48 470C110 441 169 441 230 452c58 11 114 15 168 2 42-10 77-9 108 6v150H48Z"
          fill="#79a192"
        />
        <path
          d="M48 489c67-27 127-30 195-14 81 19 166 17 235-6 17-6 30-8 43-6v137H48Z"
          fill="#c6d9ca"
        />

        <!-- Trees on either side of the cabin -->
        <use href="#hero-pine" transform="translate(124 310) scale(0.96)" />
        <use href="#hero-pine" transform="translate(443 319) scale(1.02)" />

        <!-- Smoke from the chimney -->
        <g class="smoke" fill="none" stroke="#fff9ea" stroke-linecap="round" stroke-width="4">
          <path d="M350 303c-12-12 11-18 0-31-9-10 6-15 0-25" opacity="0.32" />
          <path d="M360 295c-8-9 8-14 0-24-7-9 5-13 0-21" opacity="0.2" />
        </g>

        <!-- The little red cabin -->
        <g>
          <ellipse cx="290" cy="458" rx="146" ry="104" fill="#f3bf5c" opacity="0.13" />
          <rect x="338" y="320" width="28" height="78" rx="2" fill="#a54135" />
          <rect x="334" y="317" width="36" height="10" rx="2" fill="#7f332a" />
          <path d="M331 318c7-11 27-13 40-3-7 6-30 8-40 3Z" fill="#fff8e8" />

          <rect x="224" y="380" width="133" height="125" rx="3" fill="#ce4c39" />
          <path
            d="M238 405h119M238 420h119M238 435h119M238 450h119M238 465h119M238 480h119M238 495h119"
            fill="none"
            stroke="#8f2d23"
            stroke-width="1.2"
            opacity="0.24"
          />
          <rect x="224" y="380" width="12" height="125" fill="#9d3529" opacity="0.26" />
          <path d="M197 392 290.5 305 381 392Z" fill="#8f2d23" />
          <path d="M237 388h75" stroke="#fff8e8" stroke-width="3" opacity="0.16" />
          <path
            d="M197 390 290.5 307 381 390"
            fill="none"
            stroke="#fff8e8"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="13"
          />
          <path
            d="M188 394c10-12 23-13 34-8M359 386c12-6 24-2 32 9"
            fill="none"
            stroke="#fff8e8"
            stroke-linecap="round"
            stroke-width="14"
          />

          <!-- Luminous windows -->
          <rect x="242" y="418" width="27" height="34" rx="3" fill="#f6c967" />
          <rect x="318" y="418" width="27" height="34" rx="3" fill="#f6c967" />
          <path
            d="M255.5 418v34M242 435h27M331.5 418v34M318 435h27"
            stroke="#9e3529"
            stroke-width="3"
          />
          <path d="M231 416v38M281 416v38" stroke="#7c2d25" stroke-width="2" opacity="0.4" />

          <!-- Front door and wreath -->
          <path d="M280 505V449a13 13 0 0 1 26 0v56Z" fill="#133b32" />
          <path
            d="M280 505V449a13 13 0 0 1 26 0v56"
            fill="none"
            stroke="#e4b04a"
            stroke-width="2"
            opacity="0.62"
          />
          <circle
            cx="293"
            cy="461"
            r="8"
            fill="none"
            stroke="#d8b25c"
            stroke-width="3.2"
            stroke-dasharray="2.3 1.5"
          />
          <path d="M293 458c-4-4-8 0 0 5 8-5 4-9 0-5Z" fill="#d64e3c" />
          <path
            d="M293 463l-3 8M293 463l4 7"
            stroke="#d64e3c"
            stroke-width="1.6"
            stroke-linecap="round"
          />
          <circle cx="301" cy="480" r="1.6" fill="#efc66d" />

          <!-- Snow settles along the roof and garden -->
          <path
            d="M181 513c25-16 56-16 88-9 32-9 66-7 100 5 17 6 35 8 53 5v88H181Z"
            fill="#fbf6e9"
          />
          <path
            d="M203 511c15 1 27 5 37 12M346 513c15-4 30-4 44 1"
            stroke="#d6d9c9"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.7"
          />
        </g>

        <!-- Main snow drift -->
        <path
          d="M48 553c70-22 136-17 194-6 72 14 134 17 184 7 31-6 57-11 86-5v64H48Z"
          fill="url(#hero-snow)"
        />
        <path d="M48 588c97-19 174-7 249 4 79 12 149 4 215-7v28H48Z" fill="#e8e1cf" opacity="0.9" />

        <!-- Footprints from the door -->
        <g fill="#cdd2c3" opacity="0.8">
          <ellipse cx="290" cy="533" rx="5.5" ry="2.7" transform="rotate(-13 290 533)" />
          <ellipse cx="300" cy="548" rx="5.5" ry="2.7" transform="rotate(10 300 548)" />
          <ellipse cx="287" cy="563" rx="6" ry="2.8" transform="rotate(-14 287 563)" />
          <ellipse cx="300" cy="579" rx="6" ry="2.8" transform="rotate(9 300 579)" />
          <ellipse cx="283" cy="595" rx="6" ry="2.8" transform="rotate(-12 283 595)" />
        </g>

        <!-- Small fir in the foreground -->
        <use href="#hero-pine" transform="translate(84 482) scale(0.58)" />

        <!-- Snowman -->
        <g class="snowman">
          <ellipse cx="423" cy="578" rx="38" ry="7" fill="#cfd5c9" opacity="0.72" />
          <path
            d="M403 545c-17-9-25-19-26-30M444 547c15-8 24-18 27-29"
            fill="none"
            stroke="#183e35"
            stroke-linecap="round"
            stroke-width="3"
          />
          <path
            d="M378 518l5-8M373 525l4-6M380 525l4-4M466 522l-6-8M472 528l-4-5M466 528l-4-4"
            fill="none"
            stroke="#183e35"
            stroke-linecap="round"
            stroke-width="2.4"
          />
          <ellipse cx="424" cy="558" rx="27" ry="26" fill="#fffbf0" />
          <circle cx="424" cy="521" r="19" fill="#fffbf0" />
          <path d="M402 537c12 6 29 6 43-1l3 7c-14 8-35 8-47 1Z" fill="#ce4a39" />
          <path d="M438 542l13 13-7 4-11-13Z" fill="#b33c2e" />
          <path d="m447 551 5 1-2 5-3-1Z" fill="#efc66d" />
          <rect x="404" y="491" width="40" height="6" rx="3" fill="#103a31" />
          <rect x="409" y="470" width="30" height="25" rx="4" fill="#103a31" />
          <path d="M409 487h30" stroke="#d7b35d" stroke-width="3" />
          <circle cx="418" cy="517" r="2" fill="#143b32" />
          <circle cx="431" cy="517" r="2" fill="#143b32" />
          <path d="M424 521l10 4-10 4Z" fill="#e68338" />
          <g fill="#183e35">
            <circle cx="424" cy="528" r="1.45" />
            <circle cx="424" cy="536" r="1.45" />
            <circle cx="424" cy="544" r="1.45" />
          </g>
          <path
            d="M413 532c2 2 5 3 8 3M437 531c-2 3-4 4-7 4"
            fill="none"
            stroke="#c5cdbf"
            stroke-linecap="round"
            stroke-width="2"
          />
        </g>
      </g>
    </svg>

    <div class="hero-art__sticker" aria-hidden="true">
      <span class="hero-art__sticker-small">Christmas Eve edition</span>
      <span class="hero-art__sticker-date">25 · 12</span>
    </div>
    <AppIcon class="hero-art__doodle hero-art__doodle--one" name="sparkle" :size="25" />
    <AppIcon class="hero-art__doodle hero-art__doodle--two" name="sparkle" :size="18" />
  </div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/tokens' as *;

.hero-art {
  position: relative;
  width: min(100%, 540px);
  margin-inline: auto;
  isolation: isolate;

  &__halo {
    position: absolute;
    z-index: -1;
    top: 5%;
    right: -12%;
    width: 83%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--gold-400);
    opacity: 0.68;
  }

  &::before {
    position: absolute;
    z-index: -1;
    right: -13%;
    bottom: -3%;
    width: 52%;
    height: 38%;
    border-radius: 48% 52% 45% 55%;
    background: var(--peach-300);
    content: '';
    opacity: 0.66;
    transform: rotate(-12deg);
  }

  &__svg {
    position: relative;
    width: 100%;
    height: auto;
    overflow: visible;
    filter: drop-shadow(0 30px 34px rgba(10, 44, 35, 0.19));
  }

  &__sticker {
    position: absolute;
    right: -5%;
    bottom: 10%;
    display: flex;
    width: 148px;
    height: 148px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    border: 1px solid rgba(22, 52, 44, 0.14);
    border-radius: 50%;
    background: var(--gold-300);
    box-shadow: 0 15px 30px rgba(10, 44, 35, 0.18);
    color: var(--ink);
    text-align: center;
    transform: rotate(8deg);

    &::before {
      position: absolute;
      inset: 8px;
      border: 1px dashed rgba(22, 52, 44, 0.42);
      border-radius: 50%;
      content: '';
    }
  }

  &__sticker-small {
    max-width: 92px;
    font-size: 0.55rem;
    font-weight: 800;
    letter-spacing: 0.11em;
    line-height: 1.45;
    text-transform: uppercase;
  }

  &__sticker-date {
    font-family: var(--font-display);
    font-size: 1.9rem;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  &__doodle {
    position: absolute;
    color: var(--red-500);

    &--one {
      top: 3%;
      left: -6%;
      transform: rotate(12deg);
    }

    &--two {
      right: 3%;
      bottom: 1%;
      color: var(--ink);
      transform: rotate(-14deg);
    }
  }

  :deep(.twinkle) {
    animation: twinkle 4.5s ease-in-out infinite;
  }

  :deep(.twinkle--late) {
    animation-delay: -2.2s;
  }

  :deep(.smoke) {
    animation: smoke-drift 5s ease-in-out infinite;
  }

  :deep(.snowman) {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: snowman-rock 6s ease-in-out infinite;
  }

  @include below($bp-mobile) {
    max-width: 450px;

    &__sticker {
      right: -1%;
      bottom: 9%;
      width: 124px;
      height: 124px;
    }

    &__sticker-date {
      font-size: 1.6rem;
    }

    &__sticker-small {
      max-width: 78px;
      font-size: 0.48rem;
    }

    &__doodle--one {
      left: -1%;
    }
  }

  @include below($bp-small) {
    &__sticker {
      right: -3%;
      bottom: 7%;
      width: 108px;
      height: 108px;
    }

    &__sticker-date {
      font-size: 1.35rem;
    }

    &__sticker-small {
      max-width: 68px;
      font-size: 0.42rem;
    }

    &__doodle {
      display: none;
    }
  }
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@keyframes smoke-drift {
  0%,
  100% {
    opacity: 0.78;
    transform: translateY(0);
  }

  50% {
    opacity: 1;
    transform: translateY(-4px);
  }
}

@keyframes snowman-rock {
  0%,
  100% {
    transform: rotate(-1.2deg);
  }

  50% {
    transform: rotate(1.6deg);
  }
}
</style>
