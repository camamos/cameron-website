import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Never add API keys here: anything in this file's "define" is published in the site's public code.
export default defineConfig({ plugins: [react()], server: { port: 3000 } });
