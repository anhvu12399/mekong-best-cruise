import { fileURLToPath } from 'node:url'
import path from 'node:path'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Pin Tailwind's resolution base to this project (a parent package.json otherwise wins)
    '@tailwindcss/postcss': { base: projectRoot },
  },
}

export default config
