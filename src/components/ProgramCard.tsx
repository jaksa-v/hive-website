import cardImage from "../assets/program-card-image.png";

interface Activity {
  title: string;
  picture?: string;
}

interface ProgramCardProps {
  item: {
    title: string;
    participants: string;
    duration: string;
    picture?: string;
    activities: Activity[];
    id: number;
  };
}

export default function ProgramCard({ item }: ProgramCardProps) {
  const { title, participants, duration, activities, picture } = item;
  const imageUrl = picture || cardImage.src;

  return (
    <a
      href={`/programs/${item.id}`}
      data-spotlight
      className="hive-card hive-beam group block rounded-[24px] p-3.5 h-full overflow-hidden no-underline"
    >
      <div className="relative rounded-[18px] overflow-hidden h-[260px] md:h-[280px]">
        <img
          className="hive-media absolute inset-0 w-full h-full object-cover"
          src={imageUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = cardImage.src;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute top-3 right-3 hive-arrow h-10 w-10 rounded-full border border-white/15 bg-black/35 backdrop-blur-md flex items-center justify-center text-white text-lg">
          ↗
        </div>

        <div className="absolute bottom-0 inset-x-0 p-4 z-10">
          <h3 className="text-white font-semibold text-[22px] md:text-[24px] leading-tight tracking-[-0.02em] line-clamp-2">
            {title}
          </h3>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="hive-pill !bg-black/35 !border-white/10">{participants} učesnika</span>
            <span className="hive-pill !bg-black/35 !border-white/10">{duration}</span>
          </div>
        </div>
      </div>

      {activities.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5 mt-3">
          {activities.slice(0, 3).map((activity) => (
            <div
              key={activity.title}
              className="relative h-[78px] rounded-[14px] overflow-hidden border border-white/[0.06] bg-white/[0.03]"
            >
              <img
                className="hive-media absolute inset-0 w-full h-full object-cover opacity-70"
                src={activity.picture || cardImage.src}
                alt={activity.title}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = cardImage.src;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute bottom-2 left-2 right-2 text-[10px] md:text-[11px] font-medium leading-tight text-white line-clamp-2">
                {activity.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </a>
  );
}
