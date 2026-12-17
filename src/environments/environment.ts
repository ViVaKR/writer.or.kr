import { AppEnvironment } from '@environment/environment.model';

export const environment: AppEnvironment = {
  production: true,

  app: {
    name: 'writer-web',
    origin: 'https://writer.or.kr',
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
