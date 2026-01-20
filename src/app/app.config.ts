import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';


//provideRouter(routes)這段的意思是 在我的網頁相依注入路由的機制
//provideHttpClient()是專案要用httpclient呼叫api時就必須來相依注入
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
  provideRouter(routes),
  provideHttpClient()
]
};
