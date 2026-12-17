export interface IFooterBarBase {
  // TODO: 공통 필드를 채워 넣으세요.
}

export interface IFooterBarView extends IFooterBarBase {
  id: number;
}

export interface IFooterBarPayload extends IFooterBarBase {
  id?: number;
}