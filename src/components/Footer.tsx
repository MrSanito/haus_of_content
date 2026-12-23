import Image from 'next/image';
import { CONTACT, FOOTER_STRIP } from '@/data/content';
import { ArtTile } from './ArtTile';

export function Footer() {
  return (
    <footer id="contact" className="bg-pink text-white">
      <div className="wrap flex flex-wrap justify-between items-center gap-10">
        <div>
          <h2 className="h">Let’s run your next campaign</h2>
          <p className="mt-8">
            Email
            <br />
            <a
              className="text-xl md:text-2xl font-bold break-all underline underline-offset-4 hover:text-sun transition-colors"
              href={`mailto:${CONTACT.email}`}
            >
              {CONTACT.email}
            </a>
          </p>
          <p className="mt-4">
            Phone
            <br />
            <a
              className="text-2xl font-bold underline underline-offset-4 hover:text-sun transition-colors"
              href={`tel:${CONTACT.phoneHref}`}
            >
              {CONTACT.phoneDisplay}
            </a>
          </p>
        </div>
        <Image
          src="/images/haus-logo.svg"
          alt="Haus of Content logo"
          width={344}
          height={344}
          unoptimized
          className="w-64 h-auto"
        />
      </div>
      <div className="grid grid-cols-8">
        {FOOTER_STRIP.map((name, index) => (
          <ArtTile key={`${name}-${index}`} name={name} />
        ))}
      </div>
    </footer>
  );
}
