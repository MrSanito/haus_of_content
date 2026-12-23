import { WORKFLOW_STEPS } from '@/data/content';

export function WorkflowSection() {
  return (
    <section className="wrap">
      <h2 className="h">One workflow, from sourcing to live links</h2>
      <div className="grid md:grid-cols-4 mt-10">
        {WORKFLOW_STEPS.map((step, index) => (
          <div
            key={step.title}
            className={`${step.skin} p-8 md:rounded-r-[6rem] relative ${
              index === 0 ? 'md:ml-0' : 'md:-ml-6 md:pl-14'
            }`}
            style={{ zIndex: WORKFLOW_STEPS.length - index }}
          >
            <b className="text-2xl">{step.number}</b>
            <h3 className="text-xl font-bold my-2">{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
