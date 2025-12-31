const opportunities = [
  {
    id: 'learn-to-earn',
    title: 'Monetize Your Language Skills',
    description:
      'Use bilingual strengths to offer translation sprints, transcription bundles, or curated language-learning cohorts for expats and remote teams.',
    signals: ['Launch in 14 days', 'Monthly retainers', 'Tooling: Notion + Loom']
  },
  {
    id: 'ai-service',
    title: 'AI Ops Concierge for Local Businesses',
    description:
      'Build no-code automation that handles customer replies, invoicing, and reporting. Charge per automation delivered plus a maintenance retainer.',
    signals: ['High ROI < 6 weeks', 'Bundles from ৳25k', 'Partner with 3 SMEs']
  },
  {
    id: 'knowledge-product',
    title: 'Launch the Earn-in-90 Playbook',
    description:
      'Document your best-performing income experiments, then sell a premium guide with templates, launch checklists, and accountability calls.',
    signals: ['Passive 60%', 'Digital product + up-sells', 'Audience: 1K followers']
  },
  {
    id: 'community',
    title: 'Accountability Micro-Community',
    description:
      'Charge a recurring membership for a focused group where members share wins, templates, and weekly sprint plans to hit earning milestones.',
    signals: ['High retention', 'Recurring revenue', 'Light facilitation']
  }
];

export function OpportunityList() {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
      {opportunities.map((item) => (
        <article key={item.id} className="strategy-card">
          <div className="tag">Validated</div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="strategy-meta">
            {item.signals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
