/* eslint-env node */
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    '@vue/eslint-config-typescript',
    'prettier',
  ],
  rules: {
    'vue/html-self-closing': ['warn', { html: { void: 'always' } }],
    'vue/multi-word-component-names': 'off',
  },
};
