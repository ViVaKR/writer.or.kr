import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { ThemeType } from '@core/types/theme.type';

const KEY = 'writer-theme';
export type ThemeMode = ThemeType | 'system';
@Service()
export class ThemeService {
  private doc = inject(DOCUMENT);
  private media = window.matchMedia('(prefers-color-scheme: dark)');
  private systemDark = signal(this.media.matches);
  private routeTheme = signal<ThemeType | null>(null);
  readonly mode = signal<ThemeMode>(
    (localStorage.getItem(KEY) as ThemeMode | null) ?? 'system'
  );

  readonly isDark = computed(() => {
    const t = this.routeTheme() ?? this.mode();
    return t === 'system' ? this.systemDark() : t === 'dark';
  });

  constructor() {
    this.media.addEventListener('change', e => this.systemDark.set(e.matches));

    effect(() => {
      const dark = this.isDark();
      const root = this.doc.documentElement;
      root.classList.toggle('dark', dark);
      root.classList.toggle('theme-sepia', (this.routeTheme() ?? this.mode()) === 'sepia');

      root.style.colorScheme = dark ? 'dark' : 'light';
      this.doc.querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', dark ? '#0f172a' : '#1e293b');
      localStorage.setItem(KEY, this.mode());
    });

  }

  cycle() {
    const next = { system: 'light', light: 'sepia', sepia: 'dark', dark: 'system' } as const;
    this.mode.set(next[this.mode()]);
  }

  setRouteTheme(theme?: ThemeType) {
    this.routeTheme.set(theme ?? null);
  }
}
