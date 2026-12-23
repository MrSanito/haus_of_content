import { SCALE_CATEGORIES } from '@/data/content';

export function ScaleSection() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="grid grid-cols-3 text-ink font-bold">
        <div className="col-span-2 row-span-2 bg-pink text-white flex flex-col justify-center p-6">
          <b className="text-6xl md:text-8xl">50k+</b>
          growing creator network
        </div>
        {SCALE_CATEGORIES.map((category) => (
          <div key={category.label} className={category.className}>
            {category.label}
          </div>
        ))}
      </div>
      <div className="p-8 md:p-14 self-center">
        <h2 className="h">Creator campaigns, executed at scale</h2>
        <p className="mt-6 text-lg">
          We manage large-scale creator campaigns through efficient sourcing,
          onboarding, coordination and execution systems.
        </p>
      </div>
    </section>
  );
}
