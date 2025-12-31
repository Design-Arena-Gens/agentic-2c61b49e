'use client';

import { useMemo, useState } from 'react';

const hoursOptions = [10, 15, 20, 30, 40];

const effortLabels: Record<string, string> = {
  passive: 'Build once · Earn on autopilot',
  active: 'Steady weekly effort',
  intense: 'Full dedication for rapid growth'
};

type StrategyVector = {
  id: string;
  title: string;
  focus: 'passive' | 'active' | 'intense';
  avgRate: number;
  rampWeeks: number;
};

const STRATEGIES: StrategyVector[] = [
  {
    id: 'micro-products',
    title: 'Launch Micro Digital Products',
    focus: 'passive',
    avgRate: 28,
    rampWeeks: 4
  },
  {
    id: 'freelance-sprints',
    title: 'Freelance Sprint Packages',
    focus: 'active',
    avgRate: 42,
    rampWeeks: 2
  },
  {
    id: 'skill-cohort',
    title: 'Teach a Paid Skill Cohort',
    focus: 'intense',
    avgRate: 55,
    rampWeeks: 3
  }
];

function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}

export function IncomePlanner() {
  const [targetMonthly, setTargetMonthly] = useState(60000);
  const [hours, setHours] = useState(20);
  const [focus, setFocus] = useState<'passive' | 'active' | 'intense'>('active');

  const projection = useMemo(() => {
    const strategy = STRATEGIES.find((item) => item.focus === focus) ?? STRATEGIES[1];
    const hourlyValue = strategy.avgRate;
    const weeklyCapacity = hours;
    const weeklyIncome = hourlyValue * weeklyCapacity;
    const monthlyIncome = weeklyIncome * 4.3; // average weeks per month
    const gap = Math.max(targetMonthly - monthlyIncome, 0);
    const weeksToGoal = gap <= 0 ? strategy.rampWeeks : strategy.rampWeeks + Math.ceil(gap / weeklyIncome);

    const rampTimeline = Array.from({ length: strategy.rampWeeks }, (_, index) => ({
      week: index + 1,
      focus: index === 0 ? 'Validate demand with 5 beta users' : index === 1 ? 'Package your offer & pricing' : index === 2 ? 'Launch pilot & collect testimonials' : 'Automate onboarding + upsells'
    }));

    return {
      strategy,
      weeklyIncome: roundCurrency(weeklyIncome),
      monthlyIncome: roundCurrency(monthlyIncome),
      gap: roundCurrency(gap),
      weeksToGoal,
      rampTimeline
    };
  }, [focus, hours, targetMonthly]);

  return (
    <div className="planner">
      <div className="planner-card">
        <div className="planner-header">
          <span className="tag">Income Planner</span>
          <h3>Design an earning runway tailored to your time</h3>
          <p>
            Adjust your target income, available hours, and execution style to reveal the mix of offers that can bridge your
            earning gap.
          </p>
        </div>
        <div className="planner-grid">
          <div className="planner-inputs">
            <label>
              <span>Target monthly take-home (৳)</span>
              <input
                type="number"
                min={10000}
                max={250000}
                value={targetMonthly}
                onChange={(event) => {
                  const nextValue = Number(event.target.value);
                  setTargetMonthly(Number.isNaN(nextValue) ? 0 : nextValue);
                }}
              />
            </label>
            <label>
              <span>Weekly hours you can dedicate</span>
              <div className="hours-selector">
                {hoursOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={option === hours ? 'active' : ''}
                    onClick={() => setHours(option)}
                  >
                    {option}h
                  </button>
                ))}
              </div>
            </label>
            <fieldset>
              <legend>Energy profile</legend>
              <div className="focus-selector">
                {(['passive', 'active', 'intense'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={option === focus ? 'active' : ''}
                    onClick={() => setFocus(option)}
                  >
                    <strong>{option}</strong>
                    <span>{effortLabels[option]}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="planner-results">
            <div className="plan-card">
              <div>
                <h3>Projected Monthly</h3>
                <strong>৳{projection.monthlyIncome.toLocaleString('en-US')}</strong>
                <span>
                  {projection.gap > 0
                    ? `৳${projection.gap.toLocaleString('en-US')} short of your goal`
                    : 'Goal reached with current configuration'}
                </span>
              </div>
              <div>
                <h3>Weekly Output</h3>
                <strong>৳{projection.weeklyIncome.toLocaleString('en-US')}</strong>
                <span>{hours} focused hours per week</span>
              </div>
              <div>
                <h3>Runway</h3>
                <strong>{projection.weeksToGoal} weeks</strong>
                <span>{projection.strategy.title}</span>
              </div>
            </div>
            <div className="insight-card">
              <strong>Execution timeline</strong>
              <ul>
                {projection.rampTimeline.map((item) => (
                  <li key={item.week}>
                    <span>Week {item.week}</span>
                    <p>{item.focus}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
