import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class QueueService {
  private _open = signal(false);
  isOpen() { return this._open(); }
  toggle() { this._open.set(!this._open()); }
  open() { this._open.set(true); }
  close() { this._open.set(false); }
}
