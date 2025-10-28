import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private key = 'app_wizard_data_v1';

  save(data: any) {
    try {
      localStorage.setItem(this.key, JSON.stringify(data));
    } catch (err) {
      console.warn('Could not save to localStorage', err);
    }
  }

  load(): any | null {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  clear() {
    localStorage.removeItem(this.key);
  }
}
