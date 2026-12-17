import { AppEnvironment } from '@environment/environment.model';

export const environment: AppEnvironment = {
  production: false,

  app: {
    name: 'writer-web-dev',
    origin: 'http://localhost:4200',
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
  },

  features: {
    enableDebugTools: true,
  },

  logging: {
    level: 'debug',
  },

  security: {
    level: 'high',
  },

  assets: {
    defaultAvatar: 'logo.svg',
  },

} as const;
