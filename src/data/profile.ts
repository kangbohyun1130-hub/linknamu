export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 id (바꾸면 기존 클릭 수와 따로 집계됩니다) */
  id: string;
  title: string;
  url: string;
  /** 카드 제목 앞에 붙는 이모지 (선택) */
  emoji?: string;
};

export type Profile = {
  name: string;
  /** 이름 아래 작은 영문 문구 */
  studio: string;
  bio: string;
  /** 하단 시리즈 소개 */
  tagline: string;
  /** 하단 모토 (이탤릭) */
  motto: string;
  /** public/ 기준 경로. 실제 사진을 public/에 넣고 경로를 바꿔 주세요. */
  imageUrl: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "SÉA",
  studio: "AI BL STUDIO",
  bio: "사랑하고, 웃고, 자신이 되어가는 이야기.",
  tagline: "AI BL Original Series.",
  motto: "Être et devenir.",
  imageUrl: "/profile.png",
  links: [
    {
      id: "youtube",
      emoji: "🎬",
      title: "YouTube",
      url: "https://www.youtube.com/channel/UCfx09987hz5UbvFJf2jXbMg",
    },
    {
      id: "instagram",
      emoji: "📸",
      title: "Instagram",
      url: "https://www.instagram.com/sea.ai.studio/",
    },
    {
      id: "tiktok",
      emoji: "🎵",
      title: "TikTok",
      url: "https://www.tiktok.com/@sea.ai.studio?lang=ko-KR",
    },
    {
      id: "x",
      emoji: "🐦",
      title: "X",
      url: "https://x.com/sea_ai_studio",
    },
  ],
};
