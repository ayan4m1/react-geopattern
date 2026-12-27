import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';
import nodeExternals from 'rollup-plugin-node-externals';

export default {
  input: './src/index.tsx',
  output: [
    {
      file: './lib/index.js',
      format: 'esm'
    },
    {
      file: './lib/index.cjs',
      format: 'cjs'
    }
  ],
  plugins: [
    nodeExternals(),
    typescript({ tsconfig: './tsconfig.build.json' }),
    terser()
  ]
};
