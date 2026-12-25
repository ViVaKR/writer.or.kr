import { inject, Service, signal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { environment } from '@env/environment';
import { map } from 'rxjs';

@Service()
export class UiUxService {

  private breakpointObserver = inject(BreakpointObserver);
  private breakpoints = environment.app.breakpoints;
  private readonly STORAGE_LEFT_KEY = environment.app.storageLeftKey;
  defaultSidebarSize = signal<number>(environment.app.defaultSidebarSize);

  isMobile = toSignal(this.breakpointObserver.observe(this.breakpoints.mobile).pipe(map(x => x.matches)));
  isTablet = toSignal(this.breakpointObserver.observe(this.breakpoints.tablet).pipe(map(x => x.matches)));
  isDesktop = toSignal(this.breakpointObserver.observe(this.breakpoints.desktop).pipe(map(x => x.matches)));

  private readonly _showbar = signal<boolean>(true);
  private readonly _showleft = signal<boolean>(true);
  private readonly _showfooter = signal<boolean>(true);
  private readonly _sidebarWidth = signal<number>(this.defaultSidebarSize());
  private readonly _userClosedLeft = signal<boolean>(this.getInitialClosedSate());
  private readonly _routeShowLeft = signal<boolean>(true);

  // 외부 접근 읽기전용
  readonly showbar = this._showbar.asReadonly();
  readonly showleft = this._showleft.asReadonly();
  readonly showfooter = this._showfooter.asReadonly();
  readonly sidebarWidth = this._sidebarWidth.asReadonly();
  readonly routeShowLeft = this._routeShowLeft.asReadonly();
  readonly userClosedLeft = this._userClosedLeft.asReadonly();

  setShowbar(state: boolean) { this._showbar.set(state); }
  setFooter(state: boolean) { this._showfooter.set(state); }

  // 단순히 상태와 가로폭만 매칭
  setLeft(state: boolean) {
    this._showleft.set(state);
    this._sidebarWidth.set(state ? this.defaultSidebarSize() : 0);
  }

  setRouteLeft(state: boolean) {
    this._routeShowLeft.set(state);
  }

  setSidebarSize(size: number) {
    this._sidebarWidth.set(size);
  }

  // "데스크톱 사용자의 의도" 만
  toggleLeft() {

    if (this.isMobile()) {
      this.setLeft(!this._showleft());
    } else {
      const nextClosed = !this._userClosedLeft();
      this._userClosedLeft.set(nextClosed);
      localStorage.setItem(this.STORAGE_LEFT_KEY, String(nextClosed));

    }
  }

  // 스토리지 값 읽어오기
  private getInitialClosedSate(): boolean {
    const saved = localStorage.getItem(this.STORAGE_LEFT_KEY);
    return saved === 'true';
  }
}
