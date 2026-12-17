export interface IHomeBase {
  // TODO: 공통 필드를 채워 넣으세요.
}

export interface IHomeView extends IHomeBase {
  id: number;
}

export interface IHomePayload extends IHomeBase {
  id?: number;
}