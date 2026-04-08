export default function Dashboard() {
  return (
    <section className="card">
      <h2>Your Dashboard</h2>
      <div className="grid-cards">
        <article className="mini-card">
          <h3>Upcoming Sessions</h3>
          <p>2 live skill swaps scheduled this week.</p>
        </article>
        <article className="mini-card">
          <h3>Messages</h3>
          <p>5 unread collaboration requests.</p>
        </article>
        <article className="mini-card">
          <h3>Progress</h3>
          <p>Completed 8 exchanges this month.</p>
        </article>
      </div>
    </section>
  );
}
