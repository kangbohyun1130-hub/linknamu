import Image from "next/image";

type Props = {
  name: string;
  studio: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, studio, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 프로필 사진: 그라데이션 테두리 + 은은한 후광 + 떠 있는 효과 */}
      <div className="float relative">
        <div
          aria-hidden
          className="absolute -inset-4 rounded-full bg-sea-500/20 blur-2xl"
        />
        <div className="relative rounded-full bg-gradient-to-br from-sea-200 via-white to-sea-500 p-[3px] shadow-lg shadow-sea-700/15">
          <Image
            src={imageUrl}
            alt={`${name} 프로필 사진`}
            width={128}
            height={128}
            priority
            unoptimized={imageUrl.endsWith(".svg")}
            className="h-28 w-28 rounded-full bg-white object-cover sm:h-32 sm:w-32"
          />
        </div>
      </div>

      <h1
        className="rise mt-6 font-display text-4xl font-bold tracking-wide text-sea-700"
        style={{ animationDelay: "0.1s" }}
      >
        {name}
      </h1>

      <p
        className="rise mt-2 flex items-center gap-3 font-display text-xs font-semibold tracking-[0.35em] text-sea-700/80"
        style={{ animationDelay: "0.2s" }}
      >
        <span aria-hidden className="h-px w-6 bg-sea-700/40" />
        {studio}
        <span aria-hidden className="h-px w-6 bg-sea-700/40" />
      </p>

      <p
        className="rise mt-5 font-serif-ko text-[15px] leading-relaxed text-sea-900/80"
        style={{ animationDelay: "0.3s" }}
      >
        {bio}
      </p>
    </header>
  );
}
