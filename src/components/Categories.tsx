import { useEffect, useState } from "react";
import type { InferEntrySchema } from "astro:content";

export default function Categories({
  categories,
  activities,
  initialCategory,
  initialSearch,
}: {
  categories: InferEntrySchema<"categories">[];
  activities: InferEntrySchema<"activities">[];
  initialCategory?: string;
  initialSearch?: string;
}) {
  const [isReady, setIsReady] = useState(false);

  const findCategoryNameBySlug = (slug: string) => {
    const category = categories.find((cat) => cat.slug === slug);
    return category?.name || "Sve";
  };

  const [activeCategory, setActiveCategory] = useState<string>("Sve");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let categoryToUse = "Sve";
    const categorySlugFromBody = document.body.getAttribute("data-category-slug");

    if (categorySlugFromBody) {
      categoryToUse = findCategoryNameBySlug(categorySlugFromBody);
      document.body.removeAttribute("data-category-slug");
    } else if (initialCategory) {
      categoryToUse = findCategoryNameBySlug(initialCategory);
    }

    if (initialSearch) setSearchQuery(initialSearch);
    setActiveCategory(categoryToUse);
    setIsReady(true);
  }, []);

  const categoriesWithCounts = categories.map((category) => ({
    id: category.id,
    name: category.name,
    count: activities.filter(
      (activity) => activity.category && activity.category.id === category.id.toString()
    ).length,
  }));

  const filteredItems =
    activeCategory === "Sve"
      ? activities
      : activities.filter((activity) => {
          const categoryObj = categories.find((cat) => cat.name === activeCategory);
          return categoryObj && activity.category && activity.category.id === categoryObj.id.toString();
        });

  const searchedItems = filteredItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateUrlParams = (category: string, search: string) => {
    const url = new URL(window.location.href);
    if (category && category !== "Sve") {
      const categoryObj = categories.find((cat) => cat.name === category);
      if (categoryObj) url.searchParams.set("category", categoryObj.slug);
    } else {
      url.searchParams.delete("category");
    }

    if (search) url.searchParams.set("search", search);
    else url.searchParams.delete("search");

    window.history.pushState({}, "", url);
  };

  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    updateUrlParams(categoryName, searchQuery);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    updateUrlParams(activeCategory, value);
  };

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="w-9 h-9 border-2 border-[#02C9BF]/30 border-t-[#02C9BF] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="relative pt-[102px] md:pt-[128px] pb-20 overflow-hidden">
      <div className="hive-ambient hive-ambient-magenta w-[380px] h-[380px] -right-[220px] top-[80px]" />
      <div className="hive-shell relative z-10">
        <header className="max-w-3xl" data-reveal>
          <span className="hive-eyebrow mb-3">HIVE AKTIVNOSTI</span>
          <h1 className="hive-heading text-white font-semibold text-[40px] md:text-[52px] lg:text-[64px] leading-none">
            Istražite aktivnosti
          </h1>
          <p className="hive-muted mt-5 text-base md:text-lg">
            Pogledajte dostupne ili preporučene tim bilding aktivnosti.
          </p>
        </header>

        <div className="mt-8 md:mt-10 max-w-3xl" data-reveal>
          <div className="relative">
            <input
              type="text"
              placeholder="Pretraži aktivnosti"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full h-[58px] bg-white/[0.045] border border-white/10 rounded-full px-6 pr-14 text-white text-base placeholder:text-white/35 focus:outline-none focus:border-[#02C9BF]/45 focus:ring-4 focus:ring-[#02C9BF]/[0.06] transition-all"
            />
            <svg
              className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/55"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto py-2 mt-5 md:mt-7 scrollbar-none" data-reveal>
          <button
            onClick={() => handleCategoryClick("Sve")}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm border transition-all ${
              activeCategory === "Sve"
                ? "bg-white text-[#111315] border-white"
                : "bg-white/[0.035] text-white/75 border-white/10 hover:border-white/20 hover:text-white"
            }`}
          >
            Sve <span className="ml-1.5 opacity-55">{activities.length}</span>
          </button>
          {categoriesWithCounts.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm border transition-all ${
                activeCategory === category.name
                  ? "bg-white text-[#111315] border-white"
                  : "bg-white/[0.035] text-white/75 border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {category.name} <span className="ml-1.5 opacity-55">{category.count}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mt-8 mb-4">
          <p className="text-sm text-white/45 font-mono">
            {searchedItems.length} {searchedItems.length === 1 ? "rezultat" : "rezultata"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {searchedItems.map((item) => (
            <a
              href={`/activities/${item.id}`}
              key={item.id}
              data-spotlight
              className="hive-card hive-beam group rounded-[24px] overflow-hidden no-underline p-3.5"
            >
              {item.picture && (
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[18px]">
                  <img
                    src={item.picture}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="hive-media w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="hive-arrow absolute top-3 right-3 h-10 w-10 rounded-full border border-white/15 bg-black/35 backdrop-blur-md flex items-center justify-center text-white">
                    ↗
                  </span>
                </div>
              )}
              <div className="p-2 pt-4 flex flex-col min-h-[180px]">
                <h3 className="text-white text-[20px] font-semibold leading-tight tracking-[-0.02em]">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {activeCategory === "Sve" && (() => {
                    if (!item.category) return null;
                    const category = categories.find((cat) => cat.id.toString() === item.category.id);
                    return category ? <span className="hive-pill">{category.name}</span> : null;
                  })()}
                  <span className="hive-pill"><span className="hive-pill-dot" />{item.outdoor ? "Outdoor" : "Indoor"}</span>
                </div>
                <p className="hive-muted text-sm leading-relaxed line-clamp-3 mt-4">
                  {item.description}
                </p>
                <div className="mt-auto pt-4 flex flex-wrap gap-2 text-[11px] text-white/50 font-mono">
                  <span>{item.duration}</span><span>•</span><span>{item.audience}</span><span>•</span><span>{item.number_of_participatns} učesnika</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
