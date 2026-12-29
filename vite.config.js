import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const versionPlugin = () => {
  return {
    name: 'version-generator',
    buildStart() {
      const versionData = {
        version: Date.now(),
        buildTime: new Date().toISOString()
      };
      const versionPath = path.resolve(__dirname, 'public/version.json');
      fs.writeFileSync(versionPath, JSON.stringify(versionData, null, 2));
    }
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    versionPlugin(),
    react(),
    tailwindcss(),
  ],
})
