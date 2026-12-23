import { CreatorDots } from './CreatorDots';

export function GarnierSection() {
  return (
    <section className="bg-ink text-white">
      <div className="wrap grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="h">Garnier: ~2,500 creators in one barter batch</h2>
          <p className="mt-6 flex items-center gap-4">
            <b className="text-8xl text-sun">3</b>
            campaign batches, successfully managed
          </p>
          <p className="mt-4">
            We handled sourcing, onboarding, communication, live link tracking
            and follow-ups through WhatsApp-based creator operations.
          </p>
        </div>
        <CreatorDots />
      </div>
    </section>
  );
}
