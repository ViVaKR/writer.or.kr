import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  LOCALE_ID,
} from '@angular/core';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions
} from '@angular/router';
import { COMPOSITION_BUFFER_MODE } from '@angular/forms';
import localeKo from '@angular/common/locales/ko';
import { routes } from './app.routes';
import { registerLocaleData } from '@angular/common';
import { FixedSiteTitleStrategy } from '@core/di/fixed-site-title.strategy';

registerLocaleData(localeKo);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), // 에러 처리
    provideZonelessChangeDetection(), // 변경감지
    provideRouter(
      routes,

      withViewTransitions({ skipInitialTransition: true }),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled'
      }),
      withComponentInputBinding(),
    ),
    { provide: TitleStrategy, useClass: FixedSiteTitleStrategy },
    { provide: COMPOSITION_BUFFER_MODE, useValue: false },
    { provide: LOCALE_ID, useValue: 'ko-KR' },
  ]
};
