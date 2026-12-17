import { Component, HostListener, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEFT, LESSONS, ROWS, Key, readKey, codeKey } from './p2-layout';

@Component({
  selector: 'app-typing-practice',
  imports: [RouterLink],
  template: `
  <nav>
    @for (l of lessons; track l.name) {
      <button [class.on]="$index === lesson()" (click)="pick($index); blur($event)">{{ l.name }}</button>
    }
    <a routerLink="/taja/rain">글비 놀이</a>
  </nav>
  <section class="paper">
    <p class="show">{{ item().show }}</p>
    <p class="hint">{{ item().hint || ' ' }}</p>
    <p class="seq" [class.miss]="miss()">
      @for (c of item().keys.split(''); track $index) {
        <kbd [class.done]="$index < pos()" [class.now]="$index === pos()">{{ c === ' ' ? '␣' : c }}</kbd>
      }
    </p>
  </section>
  <p class="stats">분당 {{ speed() }}타, 정확도 {{ accuracy() }}%, {{ index() + 1 }}/{{ total() }}</p>

  <div class="board">
    @for (row of rows; track $index) {
      <div class="row" [style.--indent]="$index">
        @for (k of row; track k.k) {
          <div class="key" [class.left]="left(k)" [class.punct]="k.k === ',' || k.k === '.'"
               [class.start]="'io/'.includes(k.k)" [class.next]="k.k === nextKey()" [class.gap]="'yhn'.includes(k.k)">
            <small>{{ k.k.toUpperCase() }}</small>
            <span class="top">{{ top(k) }}</span>
            <span class="bottom">{{ k.base || k.k }}@if (plus[k.k]; as p) {<sub>+{{ p }}</sub>}</span>
          </div>
        }
      </div>
    }
    <div class="shifts">
      <span [class.next]="shiftSide() === 'l'">윗글쇠</span>
      <span class="space" [class.next]="nextKey() === ' '">사이띄개</span>
      <span [class.next]="shiftSide() === 'r'">윗글쇠</span>
    </div>
  </div>
  <p class="legend"><span class="v">홀소리 (윗글)</span> <span class="j">받침 (왼손)</span>
    <span class="c">첫소리 (오른손)</span> <span class="y">기호 (윗글)</span> <span class="o">겹모음 시작</span></p>
  `,
  styles: `
  :host { display:block; max-width:820px; margin:auto; padding:1.2rem; border-radius:24px;
    background:#1f1826; color:#f6eedc; font-family:'Noto Sans KR',sans-serif; }
  nav { display:flex; gap:.4rem; justify-content:center; }
  button { font:inherit; color:inherit; background:none; border:0; border-bottom:3px solid transparent; padding:.4rem .9rem; cursor:pointer; }
  a { padding:.4rem .9rem; color:#f2c46b; }
  button.on { border-color:#ff8a6b; }
  .paper { text-align:center; }
  .show { font:3rem/1.5 'Noto Serif CJK KR','함초롬바탕','Noto Sans KR',serif; margin:.5rem 0 0; white-space:pre-wrap; }
  .hint, .stats, .legend { text-align:center; font-size:.85rem; color:#b9b0c4; }
  .seq { display:flex; flex-wrap:wrap; gap:3px; justify-content:center; }
  kbd { min-width:1.6em; padding:.15em; border:1px solid #6b6075; border-radius:5px; }
  kbd.done { opacity:.35; } kbd.now { background:#f2c46b; color:#1f1826; } .miss kbd.now { background:#ff8a6b; }
  .board { overflow-x:auto; padding:4px; }
  .row { display:flex; gap:5px; margin-bottom:6px; padding-left:calc(var(--indent) * 3.2%); min-width:600px; }
  .key { position:relative; flex:0 0 7.8%; aspect-ratio:9/10; display:grid; grid-template-rows:2fr 3fr; text-align:center;
    border:2px solid #ffffff22; border-radius:10px; overflow:hidden; }
  .gap { margin-left:2.5%; }
  small { position:absolute; top:2px; left:5px; font-size:.6rem; color:#b9b0c4; }
  .top { background:#4b4555; color:#d9d4e6; display:grid; place-items:center; font-weight:700; }
  .bottom { background:#5a3b4d; color:#ffd0e0; display:grid; grid-auto-flow:column; place-content:center; align-items:center; font-size:1.3rem; font-weight:700; }
  .left .top { background:#5a4a3f; color:#ffe3a3; } .left .bottom { background:#414a4a; color:#cbf2d3; }
  .punct .bottom { background:#4b4555; color:#d9d4e6; }
  sub { font-size:.7rem; margin-left:2px; }
  .start { border-color:#ff8a6b; }
  .key.next { border-color:#fff; box-shadow:0 0 0 3px #f2c46b; transform:translateY(2px); }
  .shifts { display:flex; gap:8px; min-width:600px; }
  .shifts span { flex:1; text-align:center; padding:.45rem; border-radius:10px; background:#342c3d; }
  .shifts .space { flex:4; }
  .shifts span.next { background:#f2c46b; color:#1f1826; }
  .legend span::before { content:'■ '; } .v::before { color:#f2c46b; } .j::before { color:#8fcb9b; }
  .c::before { color:#f08bb0; } .y::before { color:#b8b2c8; } .o::before { color:#ff8a6b; }
  `,
})
export class TypingPractice {
  readonly lessons = LESSONS;
  readonly rows = ROWS;
  lesson = signal(0);
  index = signal(0);
  pos = signal(0);
  miss = signal(false);
  private hits = signal(0);
  private misses = signal(0);
  private started = 0;
  speed = signal(0);

  total = computed(() => LESSONS[this.lesson()].items.length);
  item = computed(() => LESSONS[this.lesson()].items[this.index()]);
  private next = computed(() => this.item().keys[this.pos()]);
  nextKey = computed(() => {
    const c = this.next();
    const digit = ')!@#$%^&*('.indexOf(c);
    if (digit >= 0) return String(digit);
    return codeKey(c) ?? c.toLowerCase();
  });
  // 윗글쇠는 치는 손의 반대쪽
  shiftSide = computed(() => {
    const c = this.next(), k = this.nextKey();
    if (c === k) return '';
    return LEFT.includes(k) || '12345'.includes(k) ? 'r' : 'l';
  });
  accuracy = computed(() => {
    const all = this.hits() + this.misses();
    return all ? Math.round((this.hits() / all) * 100) : 100;
  });

  readonly plus: Record<string, string> = { i: 'ㅡ', o: 'ㅜ', p: 'ㆍ', '/': 'ㅗ' };
  // 옛글 단계에서는 Y, U 윗글 자리가 방점이 된다
  top = (k: Key) => {
    if (LESSONS[this.lesson()].name === '옛글') {
      if (k.k === 'y') return '\u00b7\u00b7';
      if (k.k === 'u') return '\u00b7';
    }
    if (k.k === ',') return '<';
    if (k.k === '.') return '>';
    return this.left(k) ? k.vowel : k.shift || (k.k === '/' ? '?' : '');
  };

  left = (k: Key) => LEFT.includes(k.k);
  blur = (e: Event) => (e.target as HTMLElement).blur();

  pick(i: number) {
    this.lesson.set(i); this.index.set(0); this.pos.set(0); this.miss.set(false);
    this.hits.set(0); this.misses.set(0); this.speed.set(0); this.started = 0;
  }

  // e.code를 쓰므로 운영체제 입력기 설정과 상관없이 동작한다
  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    const c = readKey(e);
    if (!c) return;
    e.preventDefault();
    this.started ||= Date.now();
    const ok = c === this.next();
    this.miss.set(!ok);
    if (!ok) { this.misses.update(n => n + 1); return; }
    this.hits.update(n => n + 1);
    const min = (Date.now() - this.started) / 60000;
    if (min > 0.03) this.speed.set(Math.round(this.hits() / min));
    if (this.pos() + 1 < this.item().keys.length) { this.pos.update(n => n + 1); return; }
    this.pos.set(0);
    this.index.update(n => (n + 1) % this.total());
  }
}
