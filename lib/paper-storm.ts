import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, DoubleSide, Fog, InstancedMesh, MeshStandardMaterial,
  Object3D, PerspectiveCamera, PlaneGeometry, PointLight, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { drawPaper, pageFont, readPalette, type PaperKind } from "@/lib/paper-art";

const KINDS: PaperKind[] = ["order", "laundry", "price", "report"];
const CAMERA_DISTANCE = 9;
const FIELD_OF_VIEW = 45;
/** Batas pengaruh ruang nama, dalam kelipatan ukuran elipsnya. */
const CLEAR_EDGE = 1.9;
const PAPER_SIZE = { width: 0.92, height: 1.18 };

interface Sheet {
  group: number;
  /** Urutan di dalam tumpukan. */
  layer: number;
  radius: number;
  start: number;
  height: number;
  speed: number;
  wobble: number;
  spin: Vector3;
  delay: number;
  offset: Vector3;
  velocity: Vector3;
}

const smooth = (value: number) => {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
};

/** Bilangan acak yang selalu sama urutannya, supaya komposisi awalnya terjaga. */
function createRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Kertas sedikit melengkung, jadi cahayanya tidak rata seperti kartu. */
function createPaperGeometry() {
  const geometry = new PlaneGeometry(PAPER_SIZE.width, PAPER_SIZE.height, 6, 8);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    position.setZ(i, Math.cos(x * 2.6 + y * 1.1) * 0.13 + y * y * 0.12);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Badai kertas yang berputar mengelilingi nama (teks biasa di atas kanvas), lalu tersusun menjadi empat tumpukan
 * mengikuti `progress` (0 berarti badai, 1 berarti rapi).
 */
export class PaperStorm {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 40);
  private sheets: Sheet[] = [];
  private keyLight = new DirectionalLight("#ffffff");
  private warmLight = new PointLight("#ffffff", 0, 16);
  private coolLight = new PointLight("#ffffff", 0, 18);
  private ambientLight = new AmbientLight("#ffffff");
  private meshes: InstancedMesh[] = [];
  private pointer = new Vector3(0, 0, -100);
  private previousPointer = new Vector3(0, 0, -100);
  private view = { width: 1, height: 1 };
  /** Ruang kosong berbentuk elips di sekitar nama, dalam satuan adegan pada kedalaman 0. */
  private clearing = { x: 0, y: 0, width: 0, height: 0 };
  private progress = 0;
  private frame = 0;
  private lastTime = 0;
  private time = 0;
  private isRunning = false;
  private helper = new Object3D();
  private gust = 0;
  targetProgress = 0;

  constructor(private canvas: HTMLCanvasElement, private isStill: boolean, isSmall: boolean) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, isSmall ? 1.5 : 1.75));
    this.camera.position.z = CAMERA_DISTANCE;

    this.keyLight.position.set(2, 5, 6);
    this.warmLight.position.set(-6, -2, 3);
    this.coolLight.position.set(6, 1, 2);
    this.scene.add(this.ambientLight, this.keyLight, this.warmLight, this.coolLight);

    const geometry = createPaperGeometry();
    const perGroup = isSmall ? 26 : 52;
    KINDS.forEach(() => {
      const mesh = new InstancedMesh(geometry, new MeshStandardMaterial({ side: DoubleSide, roughness: 0.85, emissive: "#ffffff" }), perGroup);
      mesh.frustumCulled = false;
      this.meshes.push(mesh);
      this.scene.add(mesh);
    });

    const random = createRandom(11);
    for (let i = 0; i < perGroup * KINDS.length; i++) {
      this.sheets.push({
        group: i % KINDS.length,
        layer: Math.floor(i / KINDS.length),
        radius: 2.4 + random() * 6.4,
        start: random() * Math.PI * 2,
        height: (random() * 2 - 1) * 4.6,
        speed: 0.1 + random() * 0.16,
        wobble: random() * Math.PI * 2,
        spin: new Vector3(0.3 + random() * 0.9, 0.2 + random() * 0.7, 0.1 + random() * 0.5),
        delay: random(),
        offset: new Vector3(),
        velocity: new Vector3(),
      });
    }

    this.setTheme();
    this.resize();
  }

  /** Menggambar ulang kertas dan mengatur cahaya sesuai tema yang sedang dipakai. */
  setTheme() {
    const root = document.documentElement;
    const isDark = root.dataset.theme === "dark";
    const palette = readPalette();
    this.scene.fog = new Fog(new Color(getComputedStyle(root).getPropertyValue("--bg").trim()), CAMERA_DISTANCE - 1, CAMERA_DISTANCE + 9);
    this.warmLight.color.set(palette.glow);
    this.coolLight.color.set(palette.cool);
    this.ambientLight.intensity = isDark ? 1.9 : 1;
    this.keyLight.intensity = isDark ? 1.7 : 0.85;
    this.warmLight.intensity = isDark ? 12 : 5;
    this.coolLight.intensity = isDark ? 9 : 4;
    this.meshes.forEach((mesh, index) => {
      const material = mesh.material as MeshStandardMaterial;
      material.map?.dispose();
      const texture = new CanvasTexture(drawPaper(KINDS[index], pageFont(), palette));
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 4;
      material.map = texture;
      // Di mode terang kertas ikut memancarkan warnanya, supaya sisi yang membelakangi cahaya tidak kusam.
      material.emissiveMap = texture;
      material.emissiveIntensity = isDark ? 0 : 0.4;
      material.needsUpdate = true;
    });
    this.renderOnce();
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas;
    if (clientWidth === 0 || clientHeight === 0) return;
    this.renderer.setSize(clientWidth, clientHeight, false);
    this.camera.aspect = clientWidth / clientHeight;
    this.camera.updateProjectionMatrix();
    this.view.height = 2 * Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * CAMERA_DISTANCE;
    this.view.width = this.view.height * this.camera.aspect;
    this.renderOnce();
  }

  movePointer(x: number, y: number) {
    const box = this.canvas.getBoundingClientRect();
    this.pointer.set(((x - box.left) / box.width - 0.5) * this.view.width, -((y - box.top) / box.height - 0.5) * this.view.height, 0);
  }

  /** Titik tengah dan ukuran nama dalam piksel kanvas. */
  setClearing(centerX: number, centerY: number, width: number, height: number) {
    const scale = this.view.height / this.canvas.clientHeight;
    this.clearing = {
      x: centerX * scale - this.view.width / 2,
      y: this.view.height / 2 - centerY * scale,
      width: (width / 2) * scale,
      height: (height / 2) * scale,
    };
    this.renderOnce();
  }

  /** Menggeser kertas keluar dari ruang nama. Kertas yang jauh di belakang boleh lewat. */
  private keepClear(position: Vector3) {
    const { clearing } = this;
    const strength = smooth((position.z + 5) / 2);
    if (clearing.width === 0 || strength === 0) return;
    // Dihitung di layar, karena kertas yang dekat kamera tampak lebih besar dan lebih ke pinggir.
    const zoom = CAMERA_DISTANCE / (CAMERA_DISTANCE - position.z);
    const reachX = clearing.width + 0.35 * zoom;
    const reachY = clearing.height + 0.6 * zoom;
    const x = position.x * zoom - clearing.x;
    const y = position.y * zoom - clearing.y || 0.01;
    const distance = Math.hypot(x / reachX, y / reachY);
    if (distance >= CLEAR_EDGE) return;
    // Jarak 0 sampai CLEAR_EDGE dipetakan ke 1 sampai CLEAR_EDGE, jadi kertas menyebar dan tidak menumpuk di tepi.
    const wanted = 1 + (distance * (CLEAR_EDGE - 1)) / CLEAR_EDGE;
    const push = 1 + (wanted / Math.max(distance, 0.05) - 1) * strength;
    position.x = (x * push + clearing.x) / zoom;
    position.y = (y * push + clearing.y) / zoom;
  }

  /** Embusan angin saat diklik. */
  blow() {
    this.gust = 1;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    this.isRunning = false;
    cancelAnimationFrame(this.frame);
  }

  renderOnce() {
    if (this.isStill) this.progress = this.targetProgress;
    this.update(0);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.stop();
    this.meshes.forEach((mesh) => {
      (mesh.material as MeshStandardMaterial).map?.dispose();
      (mesh.material as MeshStandardMaterial).dispose();
      mesh.dispose();
    });
    this.meshes[0].geometry.dispose();
    this.renderer.dispose();
  }

  private tick = (now: number) => {
    const seconds = Math.min((now - this.lastTime) / 1000, 0.1);
    this.lastTime = now;
    this.progress += (this.targetProgress - this.progress) * (1 - Math.exp(-seconds * 6));
    this.update(this.isStill ? 0 : seconds);
    this.renderer.render(this.scene, this.camera);
    if (this.isRunning) this.frame = requestAnimationFrame(this.tick);
  };

  /** Semua kertas jatuh jadi satu gundukan di bawah layar, berapa pun jumlah proyeknya. */
  private pilePosition(index: number, count: number, out: Vector3) {
    const distance = Math.sqrt((index + 0.5) / count);
    const angle = index * 2.4;
    const reach = Math.min(this.view.width * 0.42, 4.6);
    out.set(Math.cos(angle) * distance * reach, -this.view.height / 2 + 0.05 + (1 - distance) * 0.75, Math.sin(angle) * distance * 1.6);
  }

  private update(seconds: number) {
    this.time += seconds;
    const wind = this.pointer.clone().sub(this.previousPointer);
    if (this.previousPointer.z < -50) wind.set(0, 0, 0);
    this.previousPointer.copy(this.pointer);
    const isNarrow = this.view.width < 6;
    const spread = isNarrow ? 0.62 : 1;
    const pile = new Vector3();
    const { helper } = this;

    this.sheets.forEach((sheet) => {
      const angle = sheet.start + this.time * sheet.speed;
      const z = Math.sin(angle) * sheet.radius * 0.72 - 1.4;
      helper.position.set(
        Math.cos(angle) * sheet.radius * spread,
        sheet.height + Math.sin(this.time * 0.7 + sheet.wobble) * 0.35,
        Math.min(z, 2.6),
      );
      this.keepClear(helper.position);

      const settled = smooth(this.progress * 1.55 - sheet.delay * 0.55);
      if (seconds > 0) {
        const dx = helper.position.x + sheet.offset.x - this.pointer.x;
        const dy = helper.position.y + sheet.offset.y - this.pointer.y;
        const reach = Math.exp(-(dx * dx + dy * dy) / 2.6) * (1 - settled);
        sheet.velocity.addScaledVector(wind, reach * 7);
        const push = (reach * 5 + this.gust * 9 * Math.exp(-(dx * dx + dy * dy) / 12)) * seconds;
        const distance = Math.hypot(dx, dy) || 1;
        sheet.velocity.x += (dx / distance) * push * 3;
        sheet.velocity.y += (dy / distance) * push * 3;
        sheet.velocity.addScaledVector(sheet.offset, -5 * seconds);
        sheet.velocity.multiplyScalar(Math.exp(-2.4 * seconds));
        sheet.offset.addScaledVector(sheet.velocity, seconds);
      }
      helper.position.addScaledVector(sheet.offset, 1 - settled);

      const count = this.meshes[sheet.group].count;
      this.pilePosition(sheet.layer * KINDS.length + sheet.group, count * KINDS.length, pile);
      helper.position.lerp(pile, settled);
      const loose = 1 - settled;
      // Di gundukan, kertas rebah dengan arah acak.
      const restTurn = Math.sin(sheet.wobble * 7) * 1.5;
      helper.rotation.set(
        (this.time * sheet.spin.x + sheet.wobble) * loose - 1.05 * settled,
        (this.time * sheet.spin.y + sheet.wobble * 2) * loose + Math.sin(sheet.wobble * 3) * 0.25 * settled,
        (this.time * sheet.spin.z) * loose + restTurn * settled,
      );
      const size = isNarrow ? 0.78 : 1;
      helper.scale.set(size, size, 1 - 0.5 * settled);
      helper.updateMatrix();
      this.meshes[sheet.group].setMatrixAt(sheet.layer, helper.matrix);
    });
    this.meshes.forEach((mesh) => { mesh.instanceMatrix.needsUpdate = true; });
    this.gust = Math.max(0, this.gust - seconds * 2.5);

    this.camera.position.x += ((this.pointer.z < -50 ? 0 : this.pointer.x * 0.07) - this.camera.position.x) * 0.05;
    this.camera.lookAt(0, 0, 0);
  }
}
