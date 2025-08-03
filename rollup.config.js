import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import css from 'rollup-plugin-css-only';

const production = !process.env.ROLLUP_WATCH;

export default [
  // ES Module build
  {
    input: 'src/index.js',
    output: {
      file: 'dist/cosmic-quiz.esm.js',
      format: 'es',
      sourcemap: true
    },
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: false,
        include: ['src/**/*.ts', 'src/**/*.js'],
        allowJs: true
      }),
      css({ output: 'cosmic-quiz.css' }),
      production && terser()
    ]
  },
  // UMD build for CDN usage
  {
    input: 'src/index.js',
    output: {
      file: 'dist/cosmic-quiz.umd.js',
      format: 'umd',
      name: 'CosmicQuiz',
      sourcemap: true
    },
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: false,
        include: ['src/**/*.ts', 'src/**/*.js'],
        allowJs: true
      }),
      production && terser()
    ]
  },
  // CommonJS build for Node.js
  {
    input: 'src/index.js',
    output: {
      file: 'dist/cosmic-quiz.js',
      format: 'cjs',
      sourcemap: true
    },
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: false,
        include: ['src/**/*.ts', 'src/**/*.js'],
        allowJs: true
      }),
      production && terser()
    ]
  }
];