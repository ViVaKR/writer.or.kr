import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { canSpeak, loadSound, saveSound, soundOf, speak } from '@core/constants/speech.constants';
import { IRouteData } from '@core/interfaces/i-route-data';
import { TabIndent } from '@core/directives/tab-indent.directive';
import { Paths } from '@data/menu-data';
import { UNICODE_REFS } from '@data/refs';
import { BodyLayout } from '@layout/body-layout/body-layout';
import * as YEOMIN from '@layout/gapan-layout/yeomin-layout';
import { codeKey, Key, LEFT, readKey } from '@layout/gapan-layout/yeomin-layout';
// import * as P2 from '../../../typing/p2-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
    RouterLink,
    ...MATERIAL_COMMON,
    TabIndent
  ],
  selector: 'gapan-dashboard',
  styleUrl: './gapan-dashboard.scss',
  templateUrl: './gapan-dashboard.html',
})
export default class GapanDashboard {
  title = Paths.Gapan.ko;
  color = Paths.Gapan.color;
  // 라우트 data.keyLayout 이 'yeomin' 이면 여민, 아니면 신세벌식 P2
  readonly yeomin = (inject(ActivatedRoute).snapshot.data as IRouteData).keyLayout === 'yeomin';
  private readonly layout = YEOMIN;
  // private readonly layout = this.yeomin ? YEOMIN : P2;
  readonly lessons = this.layout.LESSONS;
  readonly half = 8;
  readonly rows = this.layout.ROWS;
  readonly unicodeRefs = UNICODE_REFS;

  lesson = signal(0);
  readonly canSpeak = canSpeak();
  soundOn = signal(loadSound());
  index = signal(0);
  pos = signal(0);
  miss = signal(false);
  private hits = signal(0);
  private misses = signal(0);
  private started = 0;
  private slipped = false; // 지금 낱말에서 틀린 적이 있는가
  again = signal(false); // 같은 낱말을 되풀이하는 중
  speed = signal(0);
  total = computed(() => this.lessons[this.lesson()].items.length);
  item = computed(() => this.lessons[this.lesson()].items[this.index()]);

  hint = computed(() => {
    if (this.again()) return `한 번 더: ${this.item().hint}`;
    if (this.item().hint) return this.item().hint;
    if (this.lessons[this.lesson()].name === '받침' && this.item().show.length === 1) {
      return '받침';
    }
    return ''; // === , >= => 0123456789
  });

  sound = computed(() => soundOf(this.item().show, this.lessons[this.lesson()].name));
  play = () => speak(this.sound());
  toggleSound() {
    this.soundOn.update(on => !on);
    saveSound(this.soundOn());
    if (!this.soundOn() && this.canSpeak) speechSynthesis.cancel();
  }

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
    if (['옛글', '영어 소리'].includes(this.lessons[this.lesson()].name)) {
      if (k.k === 'y') return '\u00b7\u00b7';
      if (k.k === 'u') return '\u00b7';
    }
    if (k.k === ',') return '<';
    if (k.k === '.') return '>';
    return this.left(k) ? k.vowel : k.shift || (k.k === '/' ? '?' : '');
  };

  left = (k: Key) => LEFT.includes(k.k);
  blur = (e: Event) => (e.target as HTMLElement).blur();

  lastKey = signal('');
  lastOk = signal<boolean | null>(null);

  pick(i: number) {
    this.lesson.set(i); this.index.set(0); this.pos.set(0); this.miss.set(false);
    this.hits.set(0); this.misses.set(0); this.speed.set(0); this.started = 0;
    this.slipped = false; this.again.set(false);
    this.lastKey.set('');
    this.lastOk.set(null);
  }

  // e.code를 쓰므로 운영체제 입력기 설정과 상관없이 동작한다
  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {

    const c = readKey(e)
    if (!c) return;

    const target = e.target as HTMLElement;
    if (!target?.closest('textarea, input, [contenteditable="true"]')) e.preventDefault();

    this.started ||= Date.now();
    const ok = c === this.next();
    this.miss.set(!ok);
    this.lastKey.set(c === ' ' ? '␣' : c);
    this.lastOk.set(ok);
    if (!ok) { this.slipped = true; this.misses.update(n => n + 1); return; }
    this.hits.update(n => n + 1);
    const min = (Date.now() - this.started) / 60000;
    if (min > 0.03) this.speed.set(Math.round(this.hits() / min));
    if (this.pos() + 1 < this.item().keys.length) { this.pos.update(n => n + 1); return; }
    this.pos.set(0);
    if (this.soundOn()) this.play(); // 다 맞게 쳤을 때
    // 겹받침 단계는 한 번도 틀리지 않고 칠 때까지 같은 낱말에 머문다
    const repeat = !!this.lessons[this.lesson()].repeatMissed && this.slipped;
    this.slipped = false;
    this.again.set(repeat);
    if (!repeat) this.index.update(n => (n + 1) % this.total());

  }
}
