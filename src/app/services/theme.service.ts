import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  darkMode = signal<boolean>(
    this.getInitialTheme()
  );

  constructor() {
    effect(() => {
      localStorage.setItem('darkMode', JSON.stringify(this.darkMode()));

      if (this.darkMode()) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
  }
  toggleTheme() {
    this.darkMode.update(val => !val);
  }

  private getInitialTheme(): boolean {
    const stored = localStorage.getItem('darkMode');
    if (stored) {
      return JSON.parse(stored);
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}