const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const NON_SCREEN_FILES = '**/!(*Screen).js';

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    files: ['__tests__/**/*.js'],
    languageOptions: {
      globals: {test: 'readonly', expect: 'readonly'},
    },
  },
  {
    settings: {
      'import/resolver': {
        typescript: { project: './jsconfig.json' },
      },
    },
  },
  {
    files: ['src/**/*.js'],
    rules: {
      'max-params': ['error', 3],
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/app',
              from: `./src/features/${NON_SCREEN_FILES}`,
              message: 'Route files only point to a screen. See src/README.md.',
            },
            {
              target: ['./src/features/*/!(ui)/**', './src/shared/!(ui)/**'],
              from: ['./src/features/*/ui/**', './src/shared/ui/**'],
              message: 'hooks/, logic/ and api/ never import from ui/. See src/README.md.',
            },
            {
              target: ['./src/features/*/logic/**', './src/shared/logic/**'],
              from: ['./src/features/*/hooks/**', './src/features/*/api/**', './src/shared/api/**'],
              message: 'logic/ only calculates: it never imports hooks/ or api/. See src/README.md.',
            },
            {
              target: ['./src/features/*/api/**', './src/shared/api/**'],
              from: './src/features/*/hooks/**',
              message: 'api/ never imports hooks/. See src/README.md.',
            },
            {
              target: './src/shared',
              from: './src/features',
              message: 'shared/ never imports from features/. See src/README.md.',
            },
            {
              target: `./src/features/quizzes/${NON_SCREEN_FILES}`,
              from: ['./src/features/logbook', './src/features/account'],
              message: 'Only screens in quizzes may use other features. See src/README.md.',
            },
            {
              target: './src/features/account',
              from: ['./src/features/quizzes', './src/features/logbook'],
              message: 'account never uses other features. See src/README.md.',
            },
            {
              target: `./src/features/logbook/${NON_SCREEN_FILES}`,
              from: ['./src/features/quizzes/ui', './src/features/account/ui'],
              message: 'Only screens may use another feature\'s ui/. See src/README.md.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.js'],
    ignores: ['src/**/api/*Service.js'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react-native', importNames: ['Linking'], message: 'Only api/…Service.js files open other apps.' },
            { name: 'expo-linking', message: 'Only api/…Service.js files open other apps.' },
          ],
          patterns: [
            {
              group: ['firebase', 'firebase/*', 'expo-image-picker', '@react-native-async-storage/async-storage'],
              message: 'Only api/…Service.js files talk to the outside world.',
            },
          ],
        },
      ],
    },
  },
]);
