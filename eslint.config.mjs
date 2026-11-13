import coreWebVitals from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  {
    ignores: [
      '.next/**',
      '.next-bak-*/**',
      'node_modules/**',
      'drizzle/**',
      'data/**',
      'theme-drafts/**',
      'logo-drafts/**',
    ],
  },
]

export default eslintConfig
