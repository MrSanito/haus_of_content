import { HERO_MOSAIC } from '@/data/content';
import { ArtTile } from './ArtTile';

export function Hero() {
  return (
    <header id="top" className="bg-pink text-white grid lg:grid-cols-2">
      <div className="p-8 md:p-16 self-center">
        <h1 className="font-extrabold leading-none text-6xl md:text-8xl">
          Haus of Content
        </h1>
        <p className="text-xl mt-6 max-w-md">
          Influencer marketing and creator campaign execution for beauty,
          skincare, lifestyle and Gen Z brands.
        </p>
        <a
          href="#contact"
          className="btn mt-8 rounded-full border-0 bg-sun text-ink hover:bg-white"
        >
          Start a campaign
        </a>
      </div>
      <div className="grid grid-cols-5">
        {HERO_MOSAIC.map((name, index) => (
          <ArtTile key={`${name}-${index}`} name={name} />
        ))}
      </div>
    </header>
  );
}
