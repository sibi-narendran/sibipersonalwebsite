const birthdays = [
  {
    year: '23 DEC 2026',
    title: 'Turning a year older with Dooza at $5K MRR',
    note: 'Building Dooza in Chennai with an AI-native team, planning the push to $100K MRR by June 2027.',
  },
];

const BirthdaysPage = () => (
  <div className="blog-index">
    <header className="blog-index__header">
      <a className="blog-index__brand" href="/">Sibi Narendran<span>.</span></a>
      <a className="blog-index__back" href="/">← Portfolio</a>
    </header>
    <main className="blog-index__content">
      <p className="section-kicker">Birthdays</p>
      <h1>One year at a time.</h1>
      <p className="blog-index__intro">
        Snapshots, milestones, and notes from each birthday — tracking what I was building and where life was headed.
      </p>
      <div className="blog-post-list">
        {birthdays.map((entry) => (
          <article className="blog-card" key={entry.year}>
            <p>{entry.year}</p>
            <h2>{entry.title}</h2>
            <p className="blog-card__excerpt">{entry.note}</p>
          </article>
        ))}
      </div>
    </main>
  </div>
);

export default BirthdaysPage;
