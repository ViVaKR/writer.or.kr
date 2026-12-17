export interface IMenuBarBase {
  // TODO: 공통 필드를 채워 넣으세요.
}

export interface IMenuBarView extends IMenuBarBase {
  id: number;
}

export interface IMenuBarPayload extends IMenuBarBase {
  id?: number;
}