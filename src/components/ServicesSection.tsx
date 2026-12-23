import { SERVICES } from '@/data/content';
import { ArtTile } from './ArtTile';

export function ServicesSection() {
  return (
    <section id="services">
      <div className="wrap !pb-10">
        <h2 className="h">Four services for creator campaigns</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <div key={service.title} className={service.skin}>
            <div className="max-w-[12rem] mx-auto p-6">
              <ArtTile name={service.icon} />
            </div>
            <h3 className="text-xl font-bold p-6">{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
