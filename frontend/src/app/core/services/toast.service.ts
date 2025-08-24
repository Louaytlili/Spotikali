import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  containerId = 'toast-container';

  show(message: string, type: 'info' | 'success' | 'error' = 'info', timeout = 4000) {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);

    setTimeout(() => {
      el.classList.add('fade-out');
      setTimeout(() => container.removeChild(el), 400);
    }, timeout);
  }
}
