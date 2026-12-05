const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const NON_SCREEN_FILES = '**/!(*Screen).js';

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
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
              target: ['./src/features/*/logic/**', './src/shared/logic/**'],
              from: ['./src/features/*/ui/**', './src/shared/ui/**'],
              message: 'logic/ never imports from ui/. See src/README.md.',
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
    ignores: ['src/**/*Service.js'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react-native', importNames: ['Linking'], message: 'Only …Service.js files open other apps.' },
            { name: 'expo-linking', message: 'Only …Service.js files open other apps.' },
          ],
          patterns: [
            {
              group: ['firebase', 'firebase/*', 'expo-image-picker', '@react-native-async-storage/async-storage'],
              message: 'Only …Service.js files talk to the outside world.',
            },
          ],
        },
      ],
    },
  },
]);
