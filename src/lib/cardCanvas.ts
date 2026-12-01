// 패션독서 인증 카드(1080 × 1350, 인스타그램 세로 비율)를 캔버스에 그립니다. 브라우저에서만 씁니다.
// 사진 · 글은 이 기기 안에서만 그림으로 합쳐지고, 어디에도 올라가지 않습니다.

import { ART_H, ART_W } from "@/components/clothes";
import { formatTimer, todayLabel, wrapText } from "@/lib/proof";

export const CARD_W = 1080;
export const CARD_H = 1350;

// 패션독서노트의 노랑
const LIME = "#fcca3f";
const INK = "#161616";
const PAPER = "#fffdf5";

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`그림을 불러오지 못했어요: ${src}`));
    img.src = src;
  });
}

/** 화면에 그려진 svg 를 그림으로 바꿉니다. (mask · 무늬 정의가 svg 안에 있어서 그대로 옮겨집니다) */
async function svgToImage(svg: SVGSVGElement): Promise<HTMLImageElement> {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(ART_W));
  copy.setAttribute("height", String(ART_H));
  copy.removeAttribute("style");
  copy.removeAttribute("class");
  const text = new XMLSerializer().serializeToString(copy);
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  try {
    return await loadImage(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("이 브라우저는 그림 만들기를 지원하지 않아요.");
  return [c, ctx];
}

/**
 * 화면의 캐릭터(root 안의 그림들)를 화면과 같은 순서로 겹쳐 한 장으로 만듭니다.
 * 1) 몸 안쪽 흰색 → 2) 원본 선 그림(곱하기) → 3) 몸 모양으로 자른 옷(곱하기) → 4) 직접 그린 선(곱하기) → 5) 모자 · 소품
 */
export async function renderCharacter(root: HTMLElement, baseSrc: string, maskUrl: string, scale = 0.5) {
  const w = Math.round(ART_W * scale);
  const h = Math.round(ART_H * scale);
  const [out, ctx] = canvas(w, h);
  const [mask, base] = await Promise.all([loadImage(maskUrl), loadImage(baseSrc)]);
  const layer = (name: string) => root.querySelector<SVGSVGElement>(`svg[data-layer="${name}"]`);
  const [fit, draw, over] = await Promise.all(
    ["fit", "draw", "over"].map((n) => {
      const el = layer(n);
      return el ? svgToImage(el) : Promise.resolve(null);
    }),
  );

  ctx.drawImage(mask, 0, 0, w, h);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = "multiply";
  ctx.drawImage(base, 0, 0, w, h);

  if (fit) {
    const [clothes, cctx] = canvas(w, h);
    cctx.drawImage(fit, 0, 0, w, h);
    cctx.globalCompositeOperation = "destination-in";
    cctx.drawImage(mask, 0, 0, w, h);
    ctx.drawImage(clothes, 0, 0);
  }

  // 직접 그린 선 (곱하기)
  if (draw) ctx.drawImage(draw, 0, 0, w, h);

  ctx.globalCompositeOperation = "source-over";
  if (over) ctx.drawImage(over, 0, 0, w, h);
  return out;
}

/** 손글씨 그림을 원하는 색으로 칠해서 그립니다. */
export async function drawLettering(ctx: CanvasRenderingContext2D, src: string, x: number, y: number, h: number, color: string) {
  const img = await loadImage(src);
  const w = (img.width / img.height) * h;
  const [tmp, tctx] = canvas(Math.ceil(w), Math.ceil(h));
  tctx.drawImage(img, 0, 0, w, h);
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = color;
  tctx.fillRect(0, 0, w, h);
  ctx.drawImage(tmp, x, y);
}

/** 사진을 상자에 꽉 차게(넘치는 부분은 잘라서) 그립니다. */
export function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s;
  const sh = h / s;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

function roundBox(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke = INK) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

export type CardData = {
  photo: HTMLImageElement | null;
  character: HTMLCanvasElement;
  title: string;
  sentence: string;
  seconds: number;
  outfitText: string;
  palette: string[];
  fonts: { display: string; body: string };
};

export async function drawProofCard(data: CardData): Promise<HTMLCanvasElement> {
  const [card, ctx] = canvas(CARD_W, CARD_H);
  const { display, body } = data.fonts;

  // 바탕은 흰 종이, 머리띠는 검정 (노랑은 글씨 · 강조에만)
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, CARD_W, 120);
  await drawLettering(ctx, "/lettering/club.png", 56, 26, 68, LIME);
  ctx.fillStyle = LIME;
  ctx.font = `700 30px ${body}`;
  ctx.textAlign = "right";
  ctx.fillText(`패션독서 인증 · ${todayLabel()}`, CARD_W - 56, 74);
  ctx.textAlign = "left";

  // 내 책 사진
  const px = 56, py = 160, pw = 470, ph = 640;
  roundBox(ctx, px, py, pw, ph, 32, PAPER);
  if (data.photo) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(px + 3, py + 3, pw - 6, ph - 6, 30);
    ctx.clip();
    drawCover(ctx, data.photo, px, py, pw, ph);
    ctx.restore();
    ctx.lineWidth = 6;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 32);
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.font = `48px ${display}`;
    ctx.textAlign = "center";
    ctx.fillText("내 책 자리", px + pw / 2, py + ph / 2);
    ctx.textAlign = "left";
  }

  // 오늘의 나 (캐릭터)
  const ch = 680;
  const cw = (data.character.width / data.character.height) * ch;
  ctx.drawImage(data.character, 560 + (470 - cw) / 2, 140, cw, ch);

  // 아래 글 상자
  const bx = 56, by = 840, bw = CARD_W - 112, bh = 410;
  roundBox(ctx, bx, by, bw, bh, 32, "#ffffff");
  ctx.fillStyle = INK;
  ctx.font = `64px ${display}`;
  const title = data.title.trim() || "오늘 읽은 책";
  ctx.fillText(wrapText(`『${title}』`, bw - 80, (s) => ctx.measureText(s).width, 1)[0], bx + 40, by + 90);

  ctx.font = `500 34px ${body}`;
  const quote = data.sentence.trim() || "한 장만 읽어도 OK. 오늘도 패션독서 성공!";
  const lines = wrapText(`“${quote}”`, bw - 80, (s) => ctx.measureText(s).width, 3);
  lines.forEach((l, i) => ctx.fillText(l, bx + 40, by + 150 + i * 48));

  // 읽은 시간 · 입은 옷 · 표지 색
  const sy = by + 310;
  roundBox(ctx, bx + 40, sy, 260, 64, 32, INK, INK);
  ctx.fillStyle = LIME;
  ctx.font = `700 30px ${body}`;
  ctx.fillText(`⏱ ${formatTimer(data.seconds)} 읽음`, bx + 66, sy + 43);

  ctx.fillStyle = INK;
  ctx.font = `500 26px ${body}`;
  // 오른쪽 색 동그라미(최대 5개, 약 280px)와 겹치지 않게 너비를 제한합니다.
  ctx.fillText(wrapText(data.outfitText, 300, (s) => ctx.measureText(s).width, 1)[0], bx + 330, sy + 42);

  data.palette.slice(0, 5).forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(bx + bw - 60 - i * 52, sy + 32, 22, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = INK;
    ctx.stroke();
  });

  // 꼬리말
  ctx.fillStyle = INK;
  ctx.font = `700 30px ${body}`;
  ctx.fillText("#패션독서모임 #패션독서   @fashion_bookclub", 56, CARD_H - 36);
  return card;
}

export function canvasToBlob(c: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("그림 저장 실패"))), "image/png"));
}
