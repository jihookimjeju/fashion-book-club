// 패독모 손글씨 그림을 글자처럼 씁니다.
// 그림을 mask 로 써서 글자색(currentColor)으로 칠하기 때문에, 라임 바탕엔 검정, 검정 바탕엔 라임처럼 바꿀 수 있어요.

const WORDS = {
  club: { src: "/lettering/club.png", ratio: 873 / 240, label: "패션독서모임" },
  branch: { src: "/lettering/branch.png", ratio: 533 / 240, label: "분점모집" },
} as const;

type Props = { word: keyof typeof WORDS; height: number | string; className?: string };

export default function Lettering({ word, height, className = "" }: Props) {
  const w = WORDS[word];
  const mask = `url(${w.src}) center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={w.label}
      className={`inline-block bg-current align-middle ${className}`}
      style={{ height, aspectRatio: String(w.ratio), mask, WebkitMask: mask }}
    />
  );
}
