const resources = [
  {
    id: 'pricing',
    title: 'Pricing Narrative Templates',
    description: 'Swipe copywriting angles that anchor your offer value at 3× the market average.',
    link: 'https://www.notion.so'
  },
  {
    id: 'automation',
    title: 'Automation Stack Checklist',
    description: 'No-code toolkit for onboarding, reporting, payment recovery, and community touchpoints.',
    link: 'https://zapier.com/blog'
  },
  {
    id: 'growth',
    title: 'Weekday Growth Routines',
    description: 'A 5-day execution cadence that balances creation, outreach, and fulfillment.',
    link: 'https://www.notion.so/product'
  }
];

export function ResourceSpotlight() {
  return (
    <div className="resource-grid">
      {resources.map((item) => (
        <a key={item.id} href={item.link} target="_blank" rel="noreferrer" className="resource-card">
          <span>Playbook</span>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
          <div className="resource-cta">Open resource →</div>
        </a>
      ))}
    </div>
  );
}
