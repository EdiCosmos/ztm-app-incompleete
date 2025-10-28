// https://docs.expo.dev/guides/using-eslint/
module.exports = {
  extends: ['expo', 'universe', 'prettier'],
  ignorePatterns: ['/dist/*'],
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'error',
  },
};