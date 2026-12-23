import Image from 'next/image';
import { CREATORS } from '@/data/content';

export function CreatorsSection() {
  return (
    <section id="creators" className="wrap !pt-0">
      <h2 className="h">Creators who work with us constantly</h2>
      <p className="mt-4">
        From nano creators to million+ influencers, with 33,769 followers on our
        WhatsApp channel.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        {CREATORS.map((creator) => (
          <a
            key={creator.handle}
            href={`https://instagram.com/${creator.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card bg-base-100 text-base-content shadow-md p-4 items-center text-center hover:-translate-y-1 transition"
          >
            <Image
              src={creator.image}
              alt={creator.name}
              width={96}
              height={96}
              className="w-24 h-24 rounded-full object-cover border-4"
              style={{ borderColor: creator.borderColor }}
            />
            <b className="mt-3">{creator.name}</b>
            <span className="text-rose text-sm font-semibold break-all">
              @{creator.handle}
            </span>
            <span className="text-sm">{creator.followers} followers</span>
          </a>
        ))}
      </div>
    </section>
  );
}
