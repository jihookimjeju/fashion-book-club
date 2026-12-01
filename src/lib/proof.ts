// '나도 패션독서' 체험에 쓰는 계산: 읽은 시간, 응원 문구, 인증 카드 글 줄바꿈.

/** 초 → "03:07" */
export function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/** 읽은 시간에 맞는 응원 한 줄. 패독모 규칙대로 조금만 읽어도 칭찬합니다. */
export function cheer(seconds: number): string {
  if (seconds <= 0) return "펼치기만 해도 반은 읽은 거예요.";
  if (seconds < 60) return "한 장만 읽어도 OK! 이미 패션독서 중이에요.";
  if (seconds < 300) return "멋져요. 읽는 척이 진짜 독서가 됐어요.";
  if (seconds < 1200) return "오늘의 독서왕! 이 정도면 뽐낼 자격 충분해요.";
  return "진심 독서가 등장… 패독모 모임장 감이에요.";
}

/** 오늘 날짜 "2026. 12. 1." */
export function todayLabel(now: Date = new Date()): string {
  return `${now.getFullYear()}. ${now.getMonth() + 1}. ${now.getDate()}.`;
}

/** 저장할 파일 이름 "패션독서-20261201.png" */
export function proofFileName(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `패션독서-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}.png`;
}

/**
 * 글을 maxWidth 안에 들어가게 줄을 나눕니다. 한국어는 띄어쓰기가 없을 수도 있어서
 * 단어가 너무 길면 글자 단위로 자릅니다. measure 는 글 너비를 재는 함수(캔버스의 measureText).
 * maxLines 를 넘으면 마지막 줄 끝을 "…"으로 줄입니다.
 */
export function wrapText(text: string, maxWidth: number, measure: (s: string) => number, maxLines = Infinity): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/(\s+)/)) {
      if (!word) continue;
      const next = line + word;
      if (measure(next) <= maxWidth) {
        line = next;
        continue;
      }
      if (line.trim()) lines.push(line.trimEnd());
      line = word.trimStart();
      // 한 단어가 한 줄보다 길면 글자 단위로 나눕니다.
      while (measure(line) > maxWidth && line.length > 1) {
        let cut = line.length - 1;
        while (cut > 1 && measure(line.slice(0, cut)) > maxWidth) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    }
    lines.push(line.trimEnd());
  }
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last && measure(last + "…") > maxWidth) last = last.slice(0, -1);
  kept[maxLines - 1] = last + "…";
  return kept;
}
