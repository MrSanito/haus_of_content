import { BRANDS, WALL_COLORS } from '@/data/content';

export function BrandWall() {
  return (
    <section id="brands">
      <div className="wrap !pb-10">
        <h2 className="h">Brands and campaigns we’ve worked with</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 text-center font-bold text-xl">
        {BRANDS.map((brand, index) => (
          <div
            key={brand}
            className={`${WALL_COLORS[index % WALL_COLORS.length]} py-10 px-3`}
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}
