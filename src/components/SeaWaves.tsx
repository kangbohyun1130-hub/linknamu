// 화면 하단에 고정된 은은한 물결 장식 (로고의 물결 모티브)
const WAVE_PATH =
  "M0 40 C 150 10, 350 70, 600 40 S 1050 10, 1200 40 L 1200 120 L 0 120 Z";

export default function SeaWaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-40 overflow-hidden"
    >
      <svg
        viewBox="0 0 2400 120"
        preserveAspectRatio="none"
        className="sea-wave-slow absolute bottom-0 h-32 w-[200%] fill-sea-200/50"
      >
        <path d={WAVE_PATH} />
        <path d={WAVE_PATH} transform="translate(1200 0)" />
      </svg>
      <svg
        viewBox="0 0 2400 120"
        preserveAspectRatio="none"
        className="sea-wave absolute bottom-0 h-24 w-[200%] fill-sea-500/15"
      >
        <path d={WAVE_PATH} />
        <path d={WAVE_PATH} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}
