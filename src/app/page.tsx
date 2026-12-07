import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import SeaWaves from "@/components/SeaWaves";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <SeaWaves />

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(3.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-20">
        {/* 상단: 프로필 사진 + 이름 + 스튜디오명 + 한 줄 소개 */}
        <ProfileHeader
          name={profile.name}
          studio={profile.studio}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />

        {/* 링크 카드 목록 (세로 배치, 순차 등장) */}
        <ul className="mt-9 flex flex-col gap-3.5">
          {profile.links.map((link, i) => (
            <li
              key={link.id}
              className="rise"
              style={{ animationDelay: `${0.4 + i * 0.08}s` }}
            >
              <LinkCard
                id={link.id}
                title={link.title}
                url={link.url}
                emoji={link.emoji}
              />
            </li>
          ))}
        </ul>

        {/* 하단: 시리즈 소개 + 모토 */}
        <footer
          className="rise mt-auto flex flex-col items-center gap-1 pt-14 text-center font-display text-sea-700/70"
          style={{ animationDelay: "0.8s" }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase">
            {profile.tagline}
          </p>
          <p className="text-lg italic">{profile.motto}</p>
        </footer>
      </main>
    </>
  );
}
