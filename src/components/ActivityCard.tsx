import defaultCardImage from "../assets/program-card-image.png";

interface ActivityCardProps {
  item: {
    id: number;
    title: string;
    category: any;
    outdoor: boolean;
    description: string;
    duration: string;
    audience: string;
    number_of_participatns: string;
    picture?: string;
  };
}

export default function ActivityCard({ item }: ActivityCardProps) {
  const { title, number_of_participatns, duration, picture, outdoor } = item;
  const imageUrl = picture || defaultCardImage.src;

  return (
    <a
      href={`/activities/${item.id}`}
      data-spotlight
      className="hive-card hive-beam group block rounded-[24px] p-3.5 h-full overflow-hidden no-underline"
    >
      <div className="relative rounded-[18px] overflow-hidden h-[285px] md:h-[305px]">
        <img
          className="hive-media absolute inset-0 w-full h-full object-cover"
          src={imageUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = defaultCardImage.src;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

        <div className="absolute top-3 left-3">
          <span className="hive-pill !bg-black/40 !border-white/15 backdrop-blur-md">
            <span className="hive-pill-dot" />
            {outdoor ? "Outdoor" : "Indoor"}
          </span>
        </div>
        <div className="absolute top-3 right-3 hive-arrow h-10 w-10 rounded-full border border-white/15 bg-black/35 backdrop-blur-md flex items-center justify-center text-white text-lg">
          ↗
        </div>

        <div className="absolute bottom-0 inset-x-0 p-4">
          <h3 className="text-white font-semibold text-[20px] md:text-[22px] leading-tight tracking-[-0.02em] line-clamp-2">
            {title}
          </h3>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="hive-pill !bg-black/35 !border-white/10">{number_of_participatns} učesnika</span>
            <span className="hive-pill !bg-black/35 !border-white/10">{duration}</span>
          </div>
        </div>
      </div>
    </a>
  );
}
