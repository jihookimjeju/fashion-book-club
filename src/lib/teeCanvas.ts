// 티셔츠 시안 그리기 (브라우저 전용). 배치는 lib/tee.ts 에 있습니다.

import { canvas, drawCover } from "@/lib/cardCanvas";
import { shade, textOn } from "@/lib/palette";
import { TEE_PATH, TEE_SIZE, teeGlyphs } from "@/lib/tee";

/** 그림 둘레에 흰 테두리를 둘러 스티커처럼 (실제 티셔츠의 흰 테두리 인쇄처럼) */
function sticker(src: CanvasImageSource & { width: number; height: number }, border: number) {
  const w = src.width + border * 2;
  const h = src.height + border * 2;
  const [out, ctx] = canvas(w, h);
  const [white, wctx] = canvas(src.width, src.height);
  wctx.drawImage(src, 0, 0);
  wctx.globalCompositeOperation = "source-in";
  wctx.fillStyle = "#ffffff";
  wctx.fillRect(0, 0, src.width, src.height);
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
    ctx.drawImage(white, border + Math.cos(a) * border, border + Math.sin(a) * border);
  }
  ctx.drawImage(src, border, border);
  return out;
}

export type TeeData = {
  character: HTMLCanvasElement;
  photo: HTMLImageElement | null;
  shirt: string;
  fonts: { display: string; body: string };
};

export async function drawTeeMockup({ character, photo, shirt, fonts }: TeeData): Promise<HTMLCanvasElement> {
  const [out, ctx] = canvas(TEE_SIZE, TEE_SIZE);
  ctx.fillStyle = "#f3f4f6";
  ctx.fillRect(0, 0, TEE_SIZE, TEE_SIZE);

  // 티셔츠 몸판
  const body = new Path2D(TEE_PATH);
  ctx.fillStyle = shirt;
  ctx.fill(body);
  ctx.lineWidth = 4;
  ctx.strokeStyle = shade(shirt, -0.18);
  ctx.stroke(body);
  // 목둘레 시보리와 소매 박음질 선
  ctx.beginPath();
  ctx.moveTo(372, 150);
  ctx.quadraticCurveTo(540, 270, 708, 150);
  ctx.lineWidth = 14;
  ctx.strokeStyle = shade(shirt, -0.08);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = shade(shirt, -0.25);
  ctx.beginPath();
  ctx.moveTo(40, 440);
  ctx.lineTo(205, 508);
  ctx.moveTo(1040, 440);
  ctx.lineTo(875, 508);
  ctx.stroke();
  ctx.setLineDash([]);

  // 내 캐릭터 (흰 테두리 스티커)
  const ch = 430;
  const scale = ch / character.height;
  const [small, sctx] = canvas(Math.round(character.width * scale), ch);
  sctx.drawImage(character, 0, 0, small.width, small.height);
  const charSticker = sticker(small, 8);
  ctx.drawImage(charSticker, 600 - charSticker.width - 10, 420);

  // 내 책 (기울어진 스티커) — 실제 티셔츠의 노란 책 친구 자리
  if (photo) {
    const [book] = canvas(130, 170);
    drawCover(book.getContext("2d")!, photo, 0, 0, 130, 170);
    const bookSticker = sticker(book, 8);
    ctx.save();
    ctx.translate(700, 830);
    ctx.rotate(-0.22);
    ctx.drawImage(bookSticker, -bookSticker.width / 2, -bookSticker.height / 2);
    ctx.restore();
  }

  // 손글씨 Fashion BOOK CLUB.
  ctx.fillStyle = textOn(shirt) === "#ffffff" ? "#ffffff" : "#1d1d1d";
  ctx.font = `44px ${fonts.display}`;
  ctx.textBaseline = "alphabetic";
  for (const g of teeGlyphs()) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(g.rot);
    ctx.fillText(g.ch, 0, 0);
    ctx.restore();
  }
  return out;
}
