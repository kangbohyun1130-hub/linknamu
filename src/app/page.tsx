import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pt-16 pb-10">
      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        imageUrl={profile.imageUrl}
      />

      {/* 링크 카드 목록 (세로 배치) */}
      <ul className="mt-8 flex flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard id={link.id} title={link.title} url={link.url} />
          </li>
        ))}
      </ul>

      {/* 하단 구분선 */}
      <footer className="mt-auto flex justify-center pt-12">
        <span aria-hidden className="h-1 w-16 rounded-full bg-stone-300" />
      </footer>
    </main>
  );
}
