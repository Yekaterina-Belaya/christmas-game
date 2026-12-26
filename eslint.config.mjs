// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier/flat'

export default withNuxt(
  {
    name: 'christmas-game/rules',
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
  // Keep this last so formatting rules never fight Prettier.
  prettier,
)
