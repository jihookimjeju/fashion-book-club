// 손그림에서 '몸 안쪽'을 찾아내는 순수 함수.
//
// 왜 필요한가: 옷 그림을 몸 모양에 딱 맞게 손으로 그리기는 어렵습니다.
// 그래서 옷은 넉넉하게 그리고, 그림의 검은 선 바깥(배경)을 지워서
// 몸 테두리에 맞게 잘라 냅니다. 배경은 그림 가장자리에서 출발해
// 검은 선을 넘지 않고 닿는 곳(flood fill)으로 찾습니다.

export type Grid = { width: number; height: number; data: Uint8Array };

/** RGBA 픽셀에서 '선'인 곳을 1 로 표시합니다. (투명 PNG, 흰 배경 PNG 모두 지원) */
export function toWalls(rgba: Uint8ClampedArray, width: number, height: number, threshold = 140): Grid {
  const data = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const r = rgba[i * 4], g = rgba[i * 4 + 1], b = rgba[i * 4 + 2], a = rgba[i * 4 + 3];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    data[i] = a > 128 && lum < threshold ? 1 : 0;
  }
  return { width, height, data };
}

/** 선을 radius 만큼 두껍게 합니다. 손그림 선의 작은 틈으로 색이 새지 않게 하려는 것. */
export function dilate(grid: Grid, radius: number): Grid {
  const { width, height, data } = grid;
  if (radius <= 0) return { width, height, data: data.slice() };
  const out = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!data[y * width + x]) continue;
      for (let dy = -radius; dy <= radius; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = x + dx;
          if (xx >= 0 && xx < width) out[yy * width + xx] = 1;
        }
      }
    }
  }
  return { width, height, data: out };
}

/** seeds 에서 시작해 벽(1)을 넘지 않고 닿는 칸을 1 로 표시합니다. */
export function floodFill(walls: Grid, seeds: Array<[number, number]>): Grid {
  const { width, height, data } = walls;
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  for (const [x, y] of seeds) {
    if (x < 0 || y < 0 || x >= width || y >= height) continue;
    const i = y * width + x;
    if (!data[i] && !seen[i]) {
      seen[i] = 1;
      stack.push(i);
    }
  }
  while (stack.length) {
    const i = stack.pop()!;
    const x = i % width;
    const neighbors = [
      x > 0 ? i - 1 : -1,
      x < width - 1 ? i + 1 : -1,
      i - width,
      i + width,
    ];
    for (const n of neighbors) {
      if (n < 0 || n >= width * height || seen[n] || data[n]) continue;
      seen[n] = 1;
      stack.push(n);
    }
  }
  return { width, height, data: seen };
}

/** 그림 가장자리의 모든 칸 */
export function borderSeeds(width: number, height: number): Array<[number, number]> {
  const seeds: Array<[number, number]> = [];
  for (let x = 0; x < width; x++) seeds.push([x, 0], [x, height - 1]);
  for (let y = 0; y < height; y++) seeds.push([0, y], [width - 1, y]);
  return seeds;
}

/**
 * 몸 안쪽(선 포함)을 1 로 표시한 격자.
 * exclude 에 준 점에서 시작하는 닫힌 칸(예: 손에 든 책)은 빼 줍니다.
 */
export function bodyMask(walls: Grid, radius = 1, exclude: Array<[number, number]> = []): Grid {
  const thick = dilate(walls, radius);
  const outside = floodFill(thick, borderSeeds(walls.width, walls.height));
  // 두껍게 한 만큼 바깥을 다시 넓혀서, 몸이 실제 선보다 커지지 않게 합니다.
  const outsideWide = dilate(outside, radius);
  const holes = exclude.length ? floodFill(thick, exclude) : null;
  const out = new Uint8Array(walls.width * walls.height);
  for (let i = 0; i < out.length; i++) {
    out[i] = !outsideWide.data[i] && !(holes && holes.data[i]) ? 1 : 0;
  }
  return { width: walls.width, height: walls.height, data: out };
}
