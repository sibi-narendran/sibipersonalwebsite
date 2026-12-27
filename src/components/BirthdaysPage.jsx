import Footer from './Footer';

const birthdays = [
  {
    id: 'age-22',
    age: '22',
    kicker: 'AGE 22 · DEC 2026 · KULASAMY KOVIL',
    title: 'I can afford to dream again.',
    theme: 'featured',
    stats: [
      { value: '$4K MRR', label: '90% margin before 22' },
      { value: '$100K MRR', label: 'Target by June 2027' },
    ],
    paragraphs: [
      'Went to Kulasamy Kovil with Mom. Morally, my highest point.',
      'I had less money than before vanavasam, yet the most happiness and true financial freedom I have felt since leaving my dad’s company.',
      'Right before this, Dooza hit $4K MRR at 90% margin. Moving up in ticket size, finally figuring out US sales, and aiming big again — targeting $100K MRR by June 2027. For the first time in a long time, I can afford to dream again.',
    ],
    mediaLayout: 'photo',
    media: [
      {
        type: 'image',
        src: '/birthdays-22-kulasamy-kovil.jpg',
        alt: 'Sibi at Kulasamy Kovil on his 22nd birthday',
        caption: 'Kulasamy Kovil with Mom · Age 22',
      },
    ],
  },
  {
    id: 'age-21',
    age: '21',
    kicker: 'AGE 21 · DEC 2025 · LILLE & SIX COUNTRIES',
    title: 'Better to play and die rather than spectate.',
    theme: 'dark',
    quote: 'No money, no business, no job — just perseverance and the belief that AI would be an incomparable turning point in history.',
    paragraphs: [
      'My “vanavasam” had already begun after leaving my father’s business. Business-wise and emotionally, it was my lowest point of all time.',
      'Right in the middle of that chapter, I went back to France to meet and celebrate my birthday with friends in Lille, and traveled across 6 countries.',
      'I had no money, no business, and no job — only perseverance and the conviction that I was on the right path. Better to play and die rather than spectate.',
    ],
    mediaLayout: 'reel-pair',
    media: [
      {
        type: 'image',
        frame: 'portrait',
        src: '/birthdays/lille-age21.jpg',
        alt: 'Sibi celebrating his 21st birthday in Lille, France',
        caption: 'Lille, France · Age 21',
      },
      {
        type: 'video',
        src: '/birthdays/highlight_3_age21_349d.mp4',
        caption: 'France & Lille · Clip',
      },
    ],
  },
  {
    id: 'age-20',
    age: '20',
    kicker: 'AGE 20 · DEC 2024 · GOA',
    title: 'Goa with family.',
    theme: 'light',
    paragraphs: [
      'Went to Goa with family because Dad wanted to give me a treat.',
    ],
    mediaLayout: 'reel-pair',
    media: [
      {
        type: 'video',
        src: '/birthdays/highlight_1_age20_733d.mp4',
        caption: 'Goa · Clip 01',
      },
      {
        type: 'video',
        src: '/birthdays/highlight_2_age20_730d.mp4',
        caption: 'Goa · Clip 02',
      },
    ],
  },
  {
    id: 'age-19',
    age: '19',
    kicker: 'AGE 19 · DEC 2023 · PARIS',
    title: 'On a boat on the Seine.',
    theme: 'light',
    paragraphs: [
      'Celebrated on a boat on the Seine River in Paris during my BBA.',
    ],
    mediaLayout: 'placeholder',
    placeholderLabel: 'Paris · Dec 2023 — Photos & video coming soon',
    media: [],
  },
];

const BirthdaysPage = () => (
  <div className="birthdays-page">
    <header className="birthdays-header">
      <div className="birthdays-header__inner">
        <a className="birthdays-brand" href="/">Sibi Narendran<span>.</span></a>
        <nav className="birthdays-nav" aria-label="Primary">
          <a href="/">Portfolio</a>
          <a href="/blog">Blog</a>
        </nav>
      </div>
    </header>

    <section className="birthdays-hero">
      <div className="birthdays-hero__inner">
        <p className="section-kicker">Birthdays · 19 to 22</p>
        <h1>One year at a time<span>.</span></h1>
        <p className="birthdays-hero__intro">
          Every birthday is a checkpoint — where I was, what I was building, how low it got, and how far I could see ahead.
        </p>
        <div className="birthdays-jump" role="navigation" aria-label="Jump to birthday">
          {birthdays.map((entry) => (
            <a key={entry.id} href={`#${entry.id}`} className="birthdays-jump__pill">
              <strong>{entry.age}</strong>
              <span>{entry.kicker.split('·').pop().trim()}</span>
            </a>
          ))}
        </div>
      </div>
    </section>

    <main className="birthdays-timeline">
      {birthdays.map((entry) => (
        <section
          key={entry.id}
          id={entry.id}
          className={`birthday-chapter birthday-chapter--${entry.theme}`}
        >
          <div className="birthday-chapter__inner">
            <div className="birthday-chapter__copy">
              <div className="birthday-chapter__eyebrow">
                <span className="birthday-chapter__num">{entry.age}</span>
                <p className="birthday-chapter__kicker">{entry.kicker}</p>
              </div>
              <h2>{entry.title}</h2>

              {entry.stats && (
                <div className="birthday-stats">
                  {entry.stats.map((stat) => (
                    <div className="birthday-stat" key={stat.value}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="birthday-chapter__body">
                {entry.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              {entry.quote && (
                <blockquote className="birthday-quote">
                  “{entry.quote}”
                </blockquote>
              )}
            </div>

            <div className={`birthday-chapter__media birthday-chapter__media--${entry.mediaLayout}`}>
              {entry.media.length > 0 ? (
                entry.media.map((item) => (
                  <figure
                    key={item.src}
                    className={`birthday-media-card birthday-media-card--${item.type}`}
                  >
                    {item.type === 'video' ? (
                      <div className="birthday-reel-frame">
                        <video
                          src={item.src}
                          controls
                          playsInline
                          preload="metadata"
                        />
                      </div>
                    ) : item.frame === 'portrait' ? (
                      <div className="birthday-reel-frame">
                        <img
                          src={item.src}
                          alt={item.alt || entry.title}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="birthday-photo-frame">
                        <img
                          src={item.src}
                          alt={item.alt || entry.title}
                          loading="lazy"
                        />
                      </div>
                    )}
                    {item.caption && <figcaption>{item.caption}</figcaption>}
                  </figure>
                ))
              ) : (
                <div className="birthday-media-placeholder">
                  <span>{entry.placeholderLabel}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </main>

    <Footer />
  </div>
);

export default BirthdaysPage;
