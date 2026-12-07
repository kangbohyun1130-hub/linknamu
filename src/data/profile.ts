// TODO: 아래 값은 보여 주기용 더미입니다. 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 id (바꾸면 기존 클릭 수와 따로 집계됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로. 실제 사진을 public/에 넣고 경로를 바꿔 주세요. */
  imageUrl: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "클로드",
  bio: "세계 최강 바이브코더",
  imageUrl: "/profile-placeholder.svg",
  links: [
    { id: "youtube", title: "YouTube", url: "https://www.youtube.com" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
    { id: "blog", title: "Blog", url: "https://example.com" },
  ],
};
