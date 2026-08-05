import Image from "next/image";

interface PuppyPlaceholderImageProps {
  breed: string;
  breedSlug: string;
  image?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-40",
  md: "h-52",
  lg: "h-72 md:h-[28rem]",
};

export function PuppyPlaceholderImage({
  breed,
  image,
  size = "md",
  className = "",
}: PuppyPlaceholderImageProps) {
  return (
    <div className={`${sizeMap[size]} w-full relative overflow-hidden bg-snuf-surface ${className}`}>
      {image ? (
        <Image
          src={image}
          alt={breed}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes={size === "lg" ? "(max-width: 768px) 100vw, 720px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-30">🐾</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
    </div>
  );
}
