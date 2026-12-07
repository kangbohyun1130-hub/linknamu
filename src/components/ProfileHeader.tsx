import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        unoptimized={imageUrl.endsWith(".svg")}
        className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md"
      />
      <h1 className="mt-5 text-xl font-bold text-stone-900">{name}</h1>
      <p className="mt-1 text-sm text-stone-600">{bio}</p>
    </header>
  );
}
