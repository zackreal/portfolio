import { drawPaper, PAPER_HEIGHT, PAPER_WIDTH, pageFont, readPalette, type PaperKind } from "@/lib/paper-art";

export const TRAYS: { kind: PaperKind; project: string }[] = [
  { kind: "order", project: "Bumi Charcoal" },
  { kind: "laundry", project: "CleanKilo" },
  { kind: "price", project: "YieldPulse" },
];

export const GAME_SECONDS = 40;
export const MAX_MISTAKES = 3;

interface Item { kind: PaperKind; x: number; y: number; angle: number; spin: number; drift: number }
interface Flying extends Item { fromX: number; fromY: number; tray: number; time: number; isRight: boolean }
interface Scrap { x: number; y: number; vx: number; vy: number; angle: number; spin: number; life: number; color: string }

export interface GameState { score: number; combo: number; mistakes: number; secondsLeft: number; isOver: boolean }

interface GameCallbacks {
  onChange(state: GameState): void;
  onCorrect(combo: number): void;
  onWrong(): void;
  onFinish(state: GameState): void;
}

/** Game menyortir kertas. Ukuran dunia dipakai langsung dalam piksel canvas CSS. */
export class DeskGame {
  private context: CanvasRenderingContext2D;
  private art: Record<PaperKind, HTMLCanvasElement>;
  private width = 0;
  private height = 0;
  private items: Item[] = [];
  private flying: Flying[] = [];
  private scraps: Scrap[] = [];
  private piles = [0, 0, 0];
  private untilNext = 0;
  private elapsed = 0;
  private shake = 0;
  private bounce = [0, 0, 0];
  private frame = 0;
  private isPlaying = false;
  private lastTime = 0;
  private font = pageFont();
  private palette = readPalette();
  private state: GameState = { score: 0, combo: 0, mistakes: 0, secondsLeft: GAME_SECONDS, isOver: false };

  constructor(private canvas: HTMLCanvasElement, private callbacks: GameCallbacks) {
    this.context = canvas.getContext("2d")!;
    this.art = this.drawArt();
    this.resize();
  }

  /** Memuat ulang warna setelah tema berganti. */
  setTheme() {
    this.palette = readPalette();
    this.art = this.drawArt();
    this.resize();
  }

  private drawArt() {
    return Object.fromEntries(TRAYS.map(({ kind }) => [kind, drawPaper(kind, this.font, this.palette)])) as Record<PaperKind, HTMLCanvasElement>;
  }

  resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (!this.frame) this.draw();
  }

  start() {
    this.items = [];
    this.flying = [];
    this.scraps = [];
    this.piles = [0, 0, 0];
    this.untilNext = 0;
    this.elapsed = 0;
    this.isPlaying = true;
    this.state = { score: 0, combo: 0, mistakes: 0, secondsLeft: GAME_SECONDS, isOver: false };
    this.callbacks.onChange({ ...this.state });
    this.lastTime = performance.now();
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  /** Melanjutkan setelah `stop`, misalnya saat game digulir keluar layar lalu kembali. */
  resume() {
    if (this.frame || !this.isPlaying) return;
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  /** Mengirim kertas paling bawah ke salah satu nampan. */
  send(tray: number) {
    if (this.state.isOver) return;
    const item = this.items.shift();
    if (!item) return;
    const isRight = TRAYS[tray].kind === item.kind;
    this.flying.push({ ...item, fromX: item.x, fromY: item.y, tray, time: 0, isRight });
    if (isRight) {
      this.state.combo++;
      this.state.score += 10 + Math.min(this.state.combo - 1, 9) * 2;
      this.callbacks.onCorrect(this.state.combo);
    } else {
      this.makeMistake();
    }
    this.callbacks.onChange({ ...this.state });
  }

  private makeMistake() {
    this.state.combo = 0;
    this.state.mistakes++;
    this.shake = 1;
    this.callbacks.onWrong();
    if (this.state.mistakes >= MAX_MISTAKES) this.finish();
  }

  private finish() {
    if (this.state.isOver) return;
    this.state.isOver = true;
    this.isPlaying = false;
    this.callbacks.onFinish({ ...this.state });
  }

  private get paperWidth() {
    return Math.min(110, this.width * 0.2);
  }

  private get trayY() {
    return this.height - Math.max(92, this.height * 0.2);
  }

  private trayX(index: number) {
    return this.width * (0.2 + index * 0.3);
  }

  private tick = (now: number) => {
    const seconds = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.update(seconds);
    this.draw();
    const isMoving = !this.state.isOver || this.flying.length > 0 || this.scraps.length > 0;
    this.frame = isMoving ? requestAnimationFrame(this.tick) : 0;
  };

  private update(seconds: number) {
    this.shake = Math.max(0, this.shake - seconds * 3);
    this.bounce = this.bounce.map((value) => Math.max(0, value - seconds * 4));

    if (!this.state.isOver) {
      this.elapsed += seconds;
      const secondsLeft = Math.max(0, Math.ceil(GAME_SECONDS - this.elapsed));
      if (secondsLeft !== this.state.secondsLeft) {
        this.state.secondsLeft = secondsLeft;
        this.callbacks.onChange({ ...this.state });
      }
      if (this.elapsed >= GAME_SECONDS) this.finish();

      this.untilNext -= seconds;
      if (this.untilNext <= 0) {
        this.untilNext = Math.max(0.55, 1.35 - this.elapsed * 0.022);
        this.items.push({
          kind: TRAYS[Math.floor(Math.random() * TRAYS.length)].kind,
          x: this.width * (0.32 + Math.random() * 0.36),
          y: -90,
          angle: Math.random() - 0.5,
          spin: Math.random() - 0.5,
          drift: Math.random() * Math.PI * 2,
        });
      }

      const speed = this.height * (0.2 + this.elapsed * 0.005);
      this.items.forEach((item) => {
        item.y += speed * seconds;
        item.x += Math.sin(this.elapsed * 2.2 + item.drift) * 26 * seconds;
        item.angle += item.spin * seconds;
      });
      if (this.items[0] && this.items[0].y > this.trayY - this.paperWidth * 0.75) {
        const dropped = this.items.shift()!;
        this.burst(dropped.x, dropped.y, this.palette.paper[dropped.kind], 10);
        this.makeMistake();
        this.callbacks.onChange({ ...this.state });
      }
    }

    this.flying = this.flying.filter((item) => {
      item.time += seconds / 0.32;
      if (item.time < 1) return true;
      this.bounce[item.tray] = 1;
      if (item.isRight) this.piles[item.tray]++;
      this.burst(this.trayX(item.tray), this.trayY, item.isRight ? this.palette.paper[item.kind] : "#ff5533", item.isRight ? 16 : 8);
      return false;
    });
    this.scraps = this.scraps.filter((scrap) => {
      scrap.life -= seconds * 1.3;
      scrap.vy += 900 * seconds;
      scrap.x += scrap.vx * seconds;
      scrap.y += scrap.vy * seconds;
      scrap.angle += scrap.spin * seconds;
      return scrap.life > 0;
    });
  }

  private burst(x: number, y: number, color: string, amount: number) {
    for (let i = 0; i < amount; i++) {
      const angle = -Math.PI * Math.random();
      const speed = 140 + Math.random() * 300;
      this.scraps.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, angle: Math.random() * 6, spin: (Math.random() - 0.5) * 18, life: 1, color });
    }
  }

  private drawPaperAt(kind: PaperKind, x: number, y: number, angle: number, scale: number, isActive = false) {
    const { context } = this;
    const width = this.paperWidth * scale;
    const height = (width * PAPER_HEIGHT) / PAPER_WIDTH;
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.fillStyle = "rgb(8 5 35 / 0.35)";
    context.fillRect(-width / 2 + 5, -height / 2 + 9, width, height);
    if (isActive) {
      context.fillStyle = "#ffffff";
      context.fillRect(-width / 2 - 5, -height / 2 - 5, width + 10, height + 10);
    }
    context.drawImage(this.art[kind], -width / 2, -height / 2, width, height);
    context.restore();
  }

  private draw() {
    const { context, width, height } = this;
    context.clearRect(0, 0, width, height);
    context.save();
    if (this.shake > 0) context.translate(Math.sin(this.shake * 40) * this.shake * 9, 0);

    this.drawRoom();
    [...this.items].reverse().forEach((item) => this.drawPaperAt(item.kind, item.x, item.y, item.angle, 1, item === this.items[0]));
    TRAYS.forEach((tray, index) => this.drawTray(tray, index));
    this.flying.forEach((item) => {
      const x = item.fromX + (this.trayX(item.tray) - item.fromX) * item.time;
      const y = item.fromY + (this.trayY - item.fromY) * item.time - Math.sin(item.time * Math.PI) * 90;
      this.drawPaperAt(item.kind, x, y, item.angle + item.time * 5, 1 - item.time * 0.45);
    });
    this.scraps.forEach((scrap) => {
      context.save();
      context.globalAlpha = Math.min(1, scrap.life * 2);
      context.translate(scrap.x, scrap.y);
      context.rotate(scrap.angle);
      context.fillStyle = scrap.color;
      context.fillRect(-6, -4, 12, 8);
      context.restore();
    });
    context.restore();
  }

  /** Ruang kantor malam hari: jendela kota, lampu gantung, dan meja. */
  private drawRoom() {
    const { context, width, height } = this;
    context.fillStyle = this.palette.wall;
    context.fillRect(-20, 0, width + 40, height);

    const windowWidth = Math.min(300, width * 0.3);
    [0.03, 0.97].forEach((side, windowIndex) => {
      const x = windowIndex === 0 ? width * side : width * side - windowWidth;
      const windowHeight = height * 0.46;
      context.fillStyle = this.palette.window;
      context.fillRect(x, 34, windowWidth, windowHeight);
      context.fillStyle = this.palette.building;
      for (let i = 0; i < 6; i++) {
        const buildingHeight = windowHeight * (0.3 + ((i * 37 + windowIndex * 19) % 50) / 100);
        const buildingWidth = windowWidth / 6;
        const buildingX = x + i * buildingWidth;
        context.fillRect(buildingX + 2, 34 + windowHeight - buildingHeight, buildingWidth - 4, buildingHeight);
        context.fillStyle = this.palette.glow;
        for (let row = 0; row < 9; row++) {
          if ((row * 5 + i * 3 + windowIndex) % 4 !== 0) continue;
          const lightY = 44 + windowHeight - buildingHeight + row * 18;
          if (lightY < 28 + windowHeight) context.fillRect(buildingX + buildingWidth * 0.3 + ((row * 7) % 3) * 6, lightY, 5, 7);
        }
        context.fillStyle = this.palette.building;
      }
      context.strokeStyle = this.palette.frame;
      context.lineWidth = 8;
      context.strokeRect(x, 34, windowWidth, windowHeight);
      context.beginPath();
      context.moveTo(x + windowWidth / 2, 34);
      context.lineTo(x + windowWidth / 2, 34 + windowHeight);
      context.stroke();
    });

    context.save();
    context.globalAlpha = 0.13;
    context.fillStyle = this.palette.glow;
    context.beginPath();
    context.moveTo(width / 2 - 44, 52);
    context.lineTo(width / 2 + 44, 52);
    context.lineTo(width * 0.86, height);
    context.lineTo(width * 0.14, height);
    context.fill();
    context.restore();
    context.fillStyle = this.palette.glow;
    context.beginPath();
    context.moveTo(width / 2 - 24, 14);
    context.lineTo(width / 2 + 24, 14);
    context.lineTo(width / 2 + 58, 54);
    context.lineTo(width / 2 - 58, 54);
    context.fill();
    context.fillRect(width / 2 - 2, 0, 4, 16);

    const deskY = this.trayY + 40;
    context.fillStyle = this.palette.building;
    context.fillRect(-20, deskY, width + 40, height - deskY);
    context.fillStyle = this.palette.frame;
    context.fillRect(-20, deskY, width + 40, 12);
  }

  private drawTray({ kind, project }: (typeof TRAYS)[number], index: number) {
    const { context } = this;
    const trayWidth = Math.min(210, this.width * 0.27);
    const x = this.trayX(index);
    const y = this.trayY + Math.sin(this.bounce[index] * Math.PI) * 10;
    for (let i = 0; i < Math.min(this.piles[index], 9); i++) {
      this.drawPaperAt(kind, x + Math.sin(i * 9) * 7, y + 12 - i * 6, Math.sin(i * 5) * 0.12 + 1.57, 0.75);
    }
    context.fillStyle = this.palette.paper[kind];
    context.beginPath();
    context.roundRect(x - trayWidth / 2, y + 16, trayWidth, 62, 12);
    context.fill();
    context.fillStyle = this.palette.ink;
    context.textAlign = "center";
    context.font = `800 ${Math.max(12, trayWidth * 0.112)}px ${this.font}`;
    context.fillText(project, x, y + 54);
    context.textAlign = "left";
  }
}
