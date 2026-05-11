module.exports = {
  extends: [
    'eslint-config-ali/typescript/react',
    'prettier',
    'prettier/@typescript-eslint',
    'prettier/react',
  ],
  rules: {
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'off',
  },
};
