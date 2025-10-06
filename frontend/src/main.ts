import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Secure bootstrap with production-safe error handling
bootstrapApplication(App, appConfig).catch((err) => {
  // Only log in development environment
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    console.error('Bootstrap Error:', err);
  }
  // In production, silently handle critical bootstrap failures
});

// Optional: register a service worker for PWA behavior when available
if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		try {
			navigator.serviceWorker.register('/ngsw-worker.js').catch(()=>{});
		} catch (e) { /* ignore registration errors */ }
	});
}
