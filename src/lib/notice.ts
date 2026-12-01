// 모집 배너를 보여 줄지 정하는 순수 함수.
// 날짜를 인자로 받아서, 화면 없이도 테스트할 수 있게 했어요.

/** until(YYYY-MM-DD) 날짜가 끝날 때까지(그날 포함) true */
export function isNoticeOpen(until: string, now: Date = new Date()): boolean {
  const [y, m, d] = until.split("-").map(Number);
  if (!y || !m || !d) return false;
  // 마감일 당일 밤 11시 59분까지 열어 둡니다 (사용자의 시간대 기준)
  const end = new Date(y, m - 1, d, 23, 59, 59, 999);
  return now.getTime() <= end.getTime();
}

/** 마감까지 남은 날 수. 오늘이 마감일이면 0, 지났으면 음수 */
export function daysLeft(until: string, now: Date = new Date()): number {
  const [y, m, d] = until.split("-").map(Number);
  const end = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((end.getTime() - today.getTime()) / 86_400_000);
}
