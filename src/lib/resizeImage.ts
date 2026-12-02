// 올리기 전에 사진을 줄여 JPEG 로 다시 그립니다 (브라우저 전용).
// 다시 그리면 사진 속 위치 정보(GPS) 같은 숨은 정보도 함께 사라집니다.
import { centerCrop } from "@/lib/fabric";
import { LIMITS, fitSize } from "@/lib/galleryRules";

/**
 * 내 옷 사진을 옷감으로: 한가운데를 aspect 비율로 잘라 작은 JPEG 데이터 주소로 만듭니다.
 * (데이터 주소여야 인증 카드 · 티셔츠 시안을 그릴 때도 그대로 옮겨져요)
 */
export async function fabricFromFile(file: Blob, aspect: number, width = 480): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("사진을 읽지 못했어요."));
      i.src = url;
    });
    const c = centerCrop(img.naturalWidth, img.naturalHeight, aspect);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = Math.round(width / aspect);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("이 브라우저는 사진 자르기를 지원하지 않아요.");
    ctx.drawImage(img, c.sx, c.sy, c.sw, c.sh, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function resizeForUpload(src: Blob, max: number = LIMITS.side): Promise<Blob> {
  const url = URL.createObjectURL(src);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("사진을 읽지 못했어요."));
      i.src = url;
    });
    const { w, h } = fitSize(img.naturalWidth, img.naturalHeight, max);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("이 브라우저는 사진 줄이기를 지원하지 않아요.");
    ctx.fillStyle = "#ffffff"; // 투명한 PNG 도 흰 바탕으로
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("사진을 줄이지 못했어요."))), "image/jpeg", 0.86),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}
