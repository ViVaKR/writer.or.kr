export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type SecurityLevel = 'low' | 'medium' | 'high';

export interface AppEnvironment {
  production: boolean;

  app: {
    name: string;
    origin: string;
    storageLeftKey: string;
    defaultSidebarSize: number;
    breakpoints: {
      mobile: string,
      tablet: string,
      desktop: string,

      mobileAndTablet: string,
      tabletAndDesktop: string,
      mobileMax: number,
      tableMax: number,
      tabletMin: number,
      desktopMin: number,
    }
  };

  api: {
    main: string;
    chat: string;
    suda: string;
    aiSession: string;
    runner: string;
    reply: string;
    devReply: string;
    resetPassword: string;
    devResetPassword: string;
    emailReply: string;
    clientInfo: string;
    publicIp: string;
    badukAnalyze: string;
    badukMove: string;
  };

  features: {
    enableDebugTools: boolean;
  };

  logging: {
    level: LogLevel;
  };

  security: {
    level: SecurityLevel;
  };

  assets: {
    defaultAvatar: string;
  };
}
