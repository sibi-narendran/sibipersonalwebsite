const birthdays = [
  {
    age: 'AGE 22 · KULASAMY KOVIL',
    title: 'I can afford to dream again.',
    note: 'Went to Kulasamy Kovil with Mom. Morally, my highest point. I had less money than before vanavasam, yet the most happiness and true financial freedom I have felt since leaving my dad’s company. Right before this, Dooza hit $4K MRR at 90% margin. Moving up in ticket size, finally figuring out US sales, and aiming big again — targeting $100K MRR by June 2027. For the first time in a long time, I can afford to dream again.',
    media: [
      {
        type: 'image',
        src: '/birthdays-22-kulasamy-kovil.jpg',
        alt: 'Sibi at Kulasamy Kovil on his 22nd birthday',
      },
    ],
  },
  {
    age: 'AGE 21 · LILLE & SIX COUNTRIES',
    title: 'Six countries, then the lowest point of my life.',
    note: 'Flew back to France to celebrate with friends in Lille and traveled across 6 countries. Right after that trip, my “vanavasam” began after leaving my father’s business. No money, no business, no job — nothing except perseverance and the belief that I was on the right path, and that AI would be an incomparable turning point in history. Better to play and die rather than spectate. Business-wise and emotionally, my lowest point of all time.',
    media: [
      {
        type: 'video',
        src: '/birthdays/highlight_3_age21_349d.mp4',
      },
    ],
  },
  {
    age: 'AGE 20 · GOA',
    title: 'Goa with family.',
    note: 'Went to Goa with family because Dad wanted to give me a treat.',
    media: [
      {
        type: 'video',
        src: '/birthdays/highlight_1_age20_733d.mp4',
      },
      {
        type: 'video',
        src: '/birthdays/highlight_2_age20_730d.mp4',
      },
    ],
  },
  {
    age: 'AGE 19 · PARIS',
    title: 'On a boat on the Seine.',
    note: 'Celebrated on a boat on the Seine River in Paris during my BBA.',
    media: [],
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
        Snapshots, milestones, and notes from each birthday — tracking where I was, what I was building, and where life was headed.
      </p>
      <div className="blog-post-list">
        {birthdays.map((entry) => (
          <article className="blog-card" key={entry.age}>
            <p>{entry.age}</p>
            <h2>{entry.title}</h2>
            <p className="blog-card__excerpt">{entry.note}</p>
            {entry.media.length > 0 && (
              <div className="birthday-media" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: '1.25rem' }}>
                {entry.media.map((item) => (
                  item.type === 'video' ? (
                    <video key={item.src} src={item.src} poster={item.poster} controls playsInline style={{ width: '100%', borderRadius: '6px' }} />
                  ) : (
                    <img key={item.src} src={item.src} alt={item.alt || entry.title} loading="lazy" style={{ width: '100%', borderRadius: '6px', objectFit: 'cover' }} />
                  )
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  </div>
);

export default BirthdaysPage;
