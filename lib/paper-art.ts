/** Gambar kertas untuk adegan 3D dan game. Semuanya digambar dengan canvas, jadi tidak ada berkas gambar yang diunduh. */
export type PaperKind = "order" | "laundry" | "price" | "report";

export const PAPER_COLORS: Record<PaperKind, string> = {
  order: "#c9d2ff",
  laundry: "#fbf3df",
  price: "#ffd873",
  report: "#a9b0fb",
};

const INK = "#17133f";

function lines(context: CanvasRenderingContext2D, x: number, y: number, widths: number[], gap: number) {
  widths.forEach((width, index) => context.fillRect(x, y + index * gap, width, 10));
}

const drawings: Record<PaperKind, (context: CanvasRenderingContext2D, font: string) => void> = {
  order(context, font) {
    context.fillStyle = INK;
    context.font = `800 54px ${font}`;
    context.fillText("Order ekspor", 46, 92);
    context.font = `600 36px ${font}`;
    context.fillText("Briket, 26 ton", 46, 150);
    lines(context, 46, 190, [300, 220], 28);
    // Rute kapal
    context.strokeStyle = INK;
    context.lineWidth = 9;
    context.setLineDash([20, 15]);
    context.beginPath();
    context.moveTo(80, 440);
    context.quadraticCurveTo(250, 270, 430, 330);
    context.stroke();
    context.setLineDash([]);
    [[80, 440], [430, 330]].forEach(([x, y]) => {
      context.fillStyle = "#4338ca";
      context.beginPath();
      context.arc(x, y, 20, 0, Math.PI * 2);
      context.fill();
    });
    context.fillStyle = INK;
    context.font = `700 34px ${font}`;
    context.fillText("Semarang", 46, 510);
    context.fillText("Hamburg", 326, 400);
    lines(context, 46, 560, [420, 300], 30);
  },
  laundry(context, font) {
    context.fillStyle = INK;
    context.textAlign = "center";
    context.font = `800 56px ${font}`;
    context.fillText("Nota laundry", 256, 96);
    context.textAlign = "left";
    context.font = `600 34px ${font}`;
    [["Cuci 4,2 kg", "29.400"], ["Setrika", "12.600"]].forEach(([name, price], index) => {
      const y = 182 + index * 58;
      context.fillText(name, 46, y);
      context.textAlign = "right";
      context.fillText(price, 466, y);
      context.textAlign = "left";
    });
    context.fillRect(46, 278, 420, 6);
    // Kaus
    context.fillStyle = "#dfe4ff";
    context.beginPath();
    context.moveTo(200, 326);
    context.quadraticCurveTo(256, 396, 312, 326);
    [[356, 342], [436, 412], [396, 462], [352, 434], [352, 594], [160, 594], [160, 434], [116, 462], [76, 412], [156, 342]].forEach(([x, y]) => context.lineTo(x, y));
    context.closePath();
    context.fill();
    context.strokeStyle = INK;
    context.lineWidth = 9;
    context.lineJoin = "round";
    context.stroke();
    context.fillStyle = "#4338ca";
    context.fillRect(165, 470, 182, 24);
    context.fillRect(165, 510, 182, 24);
  },
  price(context, font) {
    context.fillStyle = INK;
    context.font = `800 58px ${font}`;
    context.fillText("Susu segar", 46, 100);
    context.font = `600 34px ${font}`;
    context.fillText("Kedaluwarsa besok", 46, 152);
    context.font = `700 62px ${font}`;
    context.globalAlpha = 0.6;
    context.fillText("20.000", 46, 272);
    context.fillRect(40, 246, 226, 9);
    context.globalAlpha = 1;
    context.font = `800 128px ${font}`;
    context.fillText("14.000", 38, 408);
    for (let x = 46; x < 460; x += 15) context.fillRect(x, 490, (x * 7) % 11 > 5 ? 9 : 5, 110);
  },
  report(context, font) {
    context.fillStyle = INK;
    context.font = `800 72px ${font}`;
    context.fillText("Rapor", 46, 112);
    context.font = `600 36px ${font}`;
    [["Matematika", 92], ["Fisika", 88], ["Bahasa Inggris", 85], ["Kimia", 90]].forEach(([subject, score], index) => {
      const y = 206 + index * 84;
      context.fillText(String(subject), 46, y);
      context.textAlign = "right";
      context.fillText(String(score), 466, y);
      context.textAlign = "left";
      context.globalAlpha = 0.2;
      context.fillRect(46, y + 16, 420, 14);
      context.globalAlpha = 1;
      context.fillRect(46, y + 16, 420 * (Number(score) / 100), 14);
    });
    context.strokeStyle = "#4338ca";
    context.lineWidth = 20;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(330, 570);
    context.lineTo(368, 610);
    context.lineTo(448, 512);
    context.stroke();
  },
};

export const PAPER_WIDTH = 512;
export const PAPER_HEIGHT = 660;

export function drawPaper(kind: PaperKind, font: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = PAPER_WIDTH;
  canvas.height = PAPER_HEIGHT;
  const context = canvas.getContext("2d")!;
  context.fillStyle = PAPER_COLORS[kind];
  context.fillRect(0, 0, PAPER_WIDTH, PAPER_HEIGHT);
  drawings[kind](context, font);
  return canvas;
}

/** Nama font yang dibuat next/font baru diketahui saat halaman berjalan. */
export function pageFont() {
  return getComputedStyle(document.body).fontFamily;
}
