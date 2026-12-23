import { PARTNER_REASONS, SKINS } from '@/data/content';

export function PartnerSection() {
  return (
    <section className="wrap grid md:grid-cols-2 gap-12">
      <div>
        <h2 className="h">A B2B execution partner for agencies</h2>
        <p className="mt-6">
          We primarily work on a B2B execution model, supporting agencies and
          campaign partners with sourcing, onboarding, coordination and
          execution.
        </p>
      </div>
      <ul className="space-y-4 font-semibold">
        {PARTNER_REASONS.map((reason, index) => (
          <li key={reason} className="flex gap-4 items-center">
            <span
              aria-hidden="true"
              className={`${SKINS[index % SKINS.length]} w-10 h-10 shrink-0 grid place-items-center`}
            >
              ✦
            </span>
            {reason}
          </li>
        ))}
      </ul>
    </section>
  );
}
