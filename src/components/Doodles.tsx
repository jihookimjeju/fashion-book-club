// 패션독서노트 표지처럼 캐릭터 둘레에 흩어진 옷 · 책 선 그림.
// 꾸밈용이라 화면 읽기 프로그램에는 숨깁니다.

const stroke = { fill: "#fff", stroke: "#161616", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

function Tee() {
  return <path d="M30,20 L62,8 Q75,22 88,8 L120,20 L132,55 L110,62 L108,120 L42,122 L40,62 L18,55 Z" {...stroke} />;
}
function Shorts() {
  return <path d="M15,15 L120,10 L128,105 L88,110 L70,50 L52,112 L10,108 Z" {...stroke} />;
}
function Boots() {
  return (
    <g>
      <path d="M20,10 L55,8 L58,90 L85,100 Q92,118 70,120 L18,118 Z" {...stroke} />
      <path d="M70,18 L105,14 L110,88 L132,96 Q138,114 118,116 L72,116" {...stroke} />
    </g>
  );
}
function Book() {
  return (
    <g>
      <path d="M15,30 L80,10 L130,60 L65,82 Z" {...stroke} />
      <path d="M80,10 L86,18 L136,66 L130,60" {...stroke} />
      <path d="M15,30 L65,82 L70,92 L20,40 Z" {...stroke} />
    </g>
  );
}

const PIECES = [
  { C: Tee, cls: "left-0 top-[18%] -rotate-12" },
  { C: Book, cls: "right-0 top-[12%] rotate-12" },
  { C: Shorts, cls: "left-[2%] bottom-[14%] rotate-6" },
  { C: Boots, cls: "right-[2%] bottom-[10%] -rotate-6" },
];

export default function Doodles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
      {PIECES.map(({ C, cls }, i) => (
        <svg key={i} viewBox="0 0 145 130" className={`absolute w-[22%] max-w-[120px] ${cls}`}>
          <C />
        </svg>
      ))}
    </div>
  );
}
