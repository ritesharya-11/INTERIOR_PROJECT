/* CommonJS bootstrapper for Windows Plesk iisnode if ESM startup is not supported */
import('./server.js').catch((err) => {
  console.error('Failed to start Prikshita Interiors CMS server:', err);
  process.exit(1);
});
