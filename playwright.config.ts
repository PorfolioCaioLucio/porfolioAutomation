import { defineConfig, devices } from '@playwright/test';

/**
 * Configuración optimizada de Playwright para Challenge1B
 * - Deshabilita generación de reportes HTML duplicados
 * - Deshabilita screenshots y videos automáticos
 * - Centraliza todos los reportes manualmente en reports/html
 */
export default defineConfig({
  testDir: './tests',
  
  // Configuración para evitar reportes duplicados
  reporter: [
    ['json', { outputFile: 'reports/playwright-temp.json' }], // Solo JSON temporal
  ],
  
  // Deshabilitar screenshots automáticos
  use: {
    screenshot: 'off', // Deshabilitar screenshots automáticos
    video: 'off', // Deshabilitar videos automáticos
    trace: 'off', // Deshabilitar traces automáticos
  },

  // Configuración de proyectos con navegadores
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // Deshabilitar salida de reportes HTML
  outputDir: './temp/playwright-output', // Carpeta temporal en lugar de test-results
  
  // Configuración global para evitar duplicados
  globalSetup: undefined,
  globalTeardown: undefined,
  
  // Optimización para ejecución
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  // Tiempos de espera optimizados
  timeout: 30000,
  expect: {
    timeout: 5000
  }
});