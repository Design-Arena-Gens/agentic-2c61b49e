import { ActionBoard } from '@/components/ActionBoard';
import { IncomePlanner } from '@/components/IncomePlanner';
import { OpportunityList } from '@/components/OpportunityList';
import { ResourceSpotlight } from '@/components/ResourceSpotlight';

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="tag">Earn smarter, not harder</div>
          <h1>Unlock resilient income streams in 90 days</h1>
          <p>
            Build a personal earning machine with proven offers, automation blueprints, and community-backed accountability.
            EarnFlow calibrates your time, skills, and goals into a repeatable plan that compounds every month.
          </p>
          <div className="hero-cta">
            <a className="button primary" href="#planner">
              Generate income runway
            </a>
            <a className="button secondary" href="#playbooks">
              Explore playbooks
            </a>
          </div>
          <div className="hero-metrics">
            <div>
              <strong>৳3.2M+</strong>
              <span>earned by the EarnFlow community</span>
            </div>
            <div>
              <strong>4.6★</strong>
              <span>average project satisfaction</span>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <div>
            <h3>Momentum dashboard</h3>
            <p>Weekly targets that keep you closing clients and stacking recurring revenue.</p>
          </div>
          <ul>
            <li>
              <span>Pipeline health</span>
              <span className="status positive">+18%</span>
            </li>
            <li>
              <span>Offer close rate</span>
              <span className="status neutral">42%</span>
            </li>
            <li>
              <span>Recurring revenue</span>
              <span className="status positive">৳128k</span>
            </li>
            <li>
              <span>Automation coverage</span>
              <span className="status warning">60%</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="playbooks">
        <div className="section-header">
          <span>Momentum Blueprints</span>
          <h2>Pick the earning lane that fits your energy</h2>
          <p>Combine lightweight digital products, service sprints, and leverage-based offers to reach your next income tier.</p>
        </div>
        <OpportunityList />
      </section>

      <section id="planner">
        <IncomePlanner />
      </section>

      <section>
        <ActionBoard />
      </section>

      <section>
        <div className="section-header">
          <span>Resource Vault</span>
          <h2>Plug-and-play assets to accelerate every launch</h2>
          <p>
            Swipe the docs, scripts, and automations that top performers use to validate demand, close clients, and retain them
            effortlessly.
          </p>
        </div>
        <ResourceSpotlight />
      </section>

      <footer className="footer">
        <div>
          <strong>EarnFlow Collective</strong>
        </div>
        <p>Weekly strategy calls, on-demand playbooks, and operator-grade support. Join the earning movement.</p>
        <div className="footer-links">
          <a href="#playbooks">Opportunity map</a>
          <a href="#planner">Income planner</a>
          <a href="mailto:hello@earnflow.club">Partner with us</a>
        </div>
      </footer>
    </main>
  );
}
