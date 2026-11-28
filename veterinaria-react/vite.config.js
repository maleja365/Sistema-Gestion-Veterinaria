import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El frontend corre en http://localhost:5173 y el backend Spring Boot en http://localhost:8080
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
});
