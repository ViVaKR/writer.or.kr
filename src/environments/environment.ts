import { AppEnvironment } from '@environment/environment.model';

export const environment: AppEnvironment = {
  production: true,

  app: {
    name: 'writer-web',
    origin: 'https://writer.or.kr',
    storageLeftKey: 'ui_show_left',
    defaultSidebarSize: 275,
    breakpoints: {
      mobile: '(max-width: 767px)',
      tablet: '(min-width: 768px) and (max-width: 1279px)',
      desktop: '(min-width: 1280px)',
      mobileAndTablet: '(max-width: 1279px)',
      tabletAndDesktop: '(min-width: 768px)',
      mobileMax: 767,
      tableMax: 1279,
      tabletMin: 768,
      desktopMin: 1280,
    }
  },

  api: {
    main: 'https://api.writer.or.kr',
    chat: 'https://chat.writer.or.kr',
    suda: 'https://chat.writer.or.kr',
    aiSession: 'https://api.writer.or.kr/AiSession',
    runner: 'https://runner.kimbumjun.com',
    reply: 'https://writer.or.kr',
    devReply: 'http://localhost:4200',
    resetPassword: 'https://writer.or.kr/ResetPassword',
    devResetPassword: 'http://localhost:4200/ResetPassword',
    emailReply: 'https://writer.or.kr',
    clientInfo: 'https://ns.text.or.kr',
    publicIp: 'https://ip.text.or.kr',
    badukAnalyze: 'https://api.writer.or.kr/baduk/analyze',
    badukMove: 'https://api.writer.or.kr/baduk/move',
  },

  features: {
    enableDebugTools: false,
  },

  logging: {
    level: 'error',
  },

  security: {
    level: 'high',
  },

  assets: {
    defaultAvatar: 'logo.svg',
  },
};
