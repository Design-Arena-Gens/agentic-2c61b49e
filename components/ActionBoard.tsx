const actionBoard = [
  {
    id: 'audience',
    title: 'Audience Engine',
    metric: '3 new leads/day',
    tasks: ['Publish 2 value threads/week', 'Add CTA to lead magnet', 'Host 1 live Q&A session']
  },
  {
    id: 'offer',
    title: 'Offer Lab',
    metric: '৳45k avg package',
    tasks: ['Bundle outcome + deadline', 'Record 2 proof videos', 'Design 3-tier pricing']
  },
  {
    id: 'retention',
    title: 'Retention Loop',
    metric: '75% repurchase',
    tasks: ['Automate success survey', 'Ship referral incentive', 'Deliver weekly win recap']
  }
];

export function ActionBoard() {
  return (
    <div className="board">
      <div className="section-header">
        <span>Execution Map</span>
        <h2>Ship consistent value, convert, and retain</h2>
        <p>
          Focus on momentum: fill the top of the funnel, close the right clients, and transform wins into social proof that keeps
          demand compounding.
        </p>
      </div>
      <div className="board-row">
        {actionBoard.map((column) => (
          <div key={column.id} className="board-card">
            <span>{column.metric}</span>
            <strong>{column.title}</strong>
            <ul>
              {column.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
