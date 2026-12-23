import { BRANDS, WALL_COLORS } from '@/data/content';

export function BrandWall() {
  return (
    <section id="brands">
      <div className="wrap !pb-10">
        <h2 className="h">Brands and campaigns we’ve worked with</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {BRANDS.map((brand, index) => (
          <div
            key={brand.name}
            className={`${WALL_COLORS[index % WALL_COLORS.length]} p-5 md:p-6 flex items-center justify-center`}
          >
            <div className="w-full h-24 md:h-28 bg-white rounded-2xl ring-1 ring-ink/10 shadow-sm px-5 py-4 flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                title={brand.name}
                loading="lazy"
                decoding="async"
                className={`${brand.className ?? 'max-h-11 md:max-h-12'} max-w-full w-auto h-auto object-contain`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
