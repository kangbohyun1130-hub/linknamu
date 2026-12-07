"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

export default function LinkCard({ id, title, url, emoji }: Props) {
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon 사용
  const recordClick = () => {
    const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="shine group flex min-h-14 w-full items-center rounded-2xl border border-white/80 bg-white/70 px-4 py-3.5 text-sea-900 shadow-sm shadow-sea-700/5 backdrop-blur-md transition duration-300 select-none [-webkit-tap-highlight-color:transparent] hover:-translate-y-0.5 hover:border-sea-500/40 hover:bg-white/90 hover:shadow-lg hover:shadow-sea-700/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-500"
    >
      {/* 왼쪽: 이모지 배지 */}
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sea-50 text-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]"
      >
        {emoji}
      </span>

      {/* 가운데: 제목 (양옆 균형을 위해 flex-1 + 중앙 정렬) */}
      <span className="flex-1 text-center font-medium tracking-wide">
        {title}
      </span>

      {/* 오른쪽: 호버 시 나타나는 화살표 */}
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center text-sea-500 opacity-40 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path
            d="M6 14L14 6M14 6H7.5M14 6v6.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
