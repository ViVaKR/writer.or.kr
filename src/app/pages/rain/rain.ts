import { Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { readKey, toKeys } from '../../../../backup/typing/p2-layout';


const WORDS = ['하늘', '바람', '구름', '나무', '우리', '노래', '마음', '바다', '의자', '과일',
  '원두', '회의', '글쓰기', '무지개', '소나기', '도서관', '값어치', '괜찮다', '왼쪽', '풀꽃'];

// parts 의 end 는 그 글자까지 다 쳤을 때의 타수
interface Drop { id: number; keys: string; parts: { ch: string; end: number }[]; x: number; y: number; }

function split(word: string) {
  let end = 0;
  return [...word].map(ch => ({ ch, end: end += toKeys(ch).length }));
}

@Component({
  imports: [RouterLink],
  selector: 'app-rain',
  styleUrl: './rain.scss',
  templateUrl: './rain.html',
})
export class Rain {
  drops = signal<Drop[]>([]);
  target = signal(0);
  typed = signal(0);
  miss = signal(false);
  score = signal(0);
  level = signal(1);
  lives = signal(5);
  playing = signal(false);
  private timer?: ReturnType<typeof setInterval>;
  private id = 0;
  private wait = 0;
  private cleared = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  start(e: Event) {
    (e.target as HTMLElement).blur();
    clearInterval(this.timer);
    this.drops.set([]); this.target.set(0); this.miss.set(false); this.score.set(0); this.level.set(1); this.lives.set(5);
    this.wait = this.cleared = 0;
    this.playing.set(true);
    this.timer = setInterval(() => this.tick(), 50);
  }

  private tick() {
    const speed = 0.3 + this.level() * 0.08;
    let list = this.drops().map(d => ({ ...d, y: d.y + speed }));
    const fallen = list.filter(d => d.y >= 92);
    list = list.filter(d => d.y < 92);
    if (fallen.some(d => d.id === this.target())) { this.target.set(0); this.miss.set(false); }
    if (fallen.length) this.lives.update(n => Math.max(0, n - fallen.length));

    if (--this.wait <= 0) {
      const word = WORDS[Math.floor(Math.random() * WORDS.length)];
      list.push({ id: ++this.id, keys: toKeys(word), parts: split(word), x: 3 + Math.random() * 80, y: 0 });
      this.wait = Math.max(20, 56 - this.level() * 4);
    }
    this.drops.set(list);
    if (!this.lives()) { this.playing.set(false); clearInterval(this.timer); }
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (!this.playing()) return;
    if (e.code === 'Escape') { this.target.set(0); this.miss.set(false); return; }
    const c = readKey(e);
    if (!c) return;
    e.preventDefault();

    let hit = this.drops().find(d => d.id === this.target());
    if (!hit) {
      // 첫 타가 맞는 낱말 가운데 가장 낮은 것을 잡는다
      hit = this.drops().filter(d => d.keys[0] === c).sort((a, b) => b.y - a.y)[0];
      if (!hit) return;
      this.target.set(hit.id);
      this.typed.set(0);
    }
    if (hit.keys[this.typed()] !== c) {
      // 여기까지의 타건이 같은 다른 낱말이 있으면 그쪽으로 옮겨 잡는다
      const prefix = hit.keys.slice(0, this.typed()) + c;
      const other = this.drops().filter(d => d.keys.startsWith(prefix)).sort((a, b) => b.y - a.y)[0];
      if (!other) { this.miss.set(true); return; }
      hit = other;
      this.target.set(hit.id);
    }
    this.miss.set(false);
    this.typed.update(n => n + 1);
    if (this.typed() < hit.keys.length) return;

    this.drops.update(l => l.filter(d => d.id !== hit.id));
    this.target.set(0);
    this.score.update(n => n + hit.keys.length * 10);
    if (++this.cleared % 8 === 0) this.level.update(n => n + 1);
  }
}
