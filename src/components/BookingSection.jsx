import { useMemo, useRef, useState } from 'react';
import { bookingConfig, siteInfo } from '../data/portfolioData';
import RiseHeading from './RiseHeading';

const fmtDate = (iso, opts) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(new Date(`${iso}T00:00:00Z`));

const fmtTime = (t) => {
  const h = Number(t.slice(0, 2));
  return `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? 'am' : 'pm'}`;
};

export default function BookingSection({ topicOverride, onClearTopicOverride }) {
  const todayPKT = useMemo(
    () =>
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Karachi',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date()),
    []
  );

  const daysList = useMemo(() => {
    return Array.from({ length: bookingConfig.days }, (_, idx) => {
      const d = new Date(`${todayPKT}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + idx + 1);
      return d.toISOString().slice(0, 10);
    });
  }, [todayPKT]);

  const [topic, setTopic] = useState(bookingConfig.topics[0]);
  const [day, setDay] = useState(daysList[1] || daysList[0]);
  const [time, setTime] = useState(bookingConfig.times[3] || bookingConfig.times[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [invalidField, setInvalidField] = useState('');
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const tickRef = useRef(null);
  const nameInputRef = useRef(null);

  const activeTopic = topicOverride || topic;

  const selectedDateObj = new Date(`${day}T${time}:00+05:00`);
  const isPKT = -selectedDateObj.getTimezoneOffset() === 300;
  const localLabel = isPKT
    ? 'Pakistan time'
    : `Pakistan time, ${new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(selectedDateObj)} for you`;

  const buildMessage = () =>
    [
      'Hi Imran,',
      '',
      'I would like to book a free consultation.',
      '',
      `Topic: ${activeTopic}`,
      `When: ${fmtDate(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${fmtTime(time)} Pakistan time`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      ...(note.trim() ? ['', note.trim()] : []),
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setInvalidField('name');
      setError('Add your name so I know who is calling.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setInvalidField('email');
      setError('Add a full email address, like name@example.com.');
      return;
    }
    setInvalidField('');
    setError('');
    setFlipped(true);
    if (window.innerWidth <= 960 && tickRef.current) {
      tickRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const resetFlipOnEdit = () => {
    if (flipped) setFlipped(false);
    if (onClearTopicOverride) onClearTopicOverride();
  };

  const handlePointerMove = (e) => {
    const el = tickRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ty = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const tx = -((e.clientY - rect.top) / rect.height - 0.5) * 12;
    el.style.setProperty('--ty', `${ty}deg`);
    el.style.setProperty('--tx', `${tx}deg`);
  };

  const handlePointerLeave = () => {
    const el = tickRef.current;
    if (!el) return;
    el.style.removeProperty('--ty');
    el.style.removeProperty('--tx');
  };

  const encoded = encodeURIComponent;
  const gDate = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const endDate = new Date(selectedDateObj.getTime() + bookingConfig.minutes * 60000);
  const subject = `Free consultation: ${activeTopic}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encoded(siteInfo.email)}&su=${encoded(subject)}&body=${encoded(buildMessage())}`;
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encoded(`${subject}, ${name.trim()} and ${siteInfo.fullName}`)}&dates=${gDate(selectedDateObj)}/${gDate(endDate)}&details=${encoded(buildMessage())}&add=${encoded(siteInfo.email)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${buildMessage()}\n\nSend to: ${siteInfo.email}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(`Copy failed — email ${siteInfo.email} directly.`);
    }
  };

  return (
    <section className="book studio flat lap" id="book" data-ground="light">
      <div className="wrap">
        <div className="bhead">
          <RiseHeading text="Book your free consultation" />
          <p>
            Bring a Laravel API, a full-stack web idea, a database bottleneck, or a role you are hiring for.
            We talk it through on a quick call — completely free.
          </p>
        </div>

        <form id="bform" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>What is it about?</legend>
            <div className="chips">
              {bookingConfig.topics.map((t) => (
                <label key={t}>
                  <input
                    type="radio"
                    name="topic"
                    value={t}
                    checked={activeTopic === t}
                    onChange={() => {
                      resetFlipOnEdit();
                      setTopic(t);
                    }}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Which day suits you?</legend>
            <div className="days">
              {daysList.map((d) => (
                <label key={d}>
                  <input
                    type="radio"
                    name="day"
                    value={d}
                    checked={day === d}
                    onChange={() => {
                      resetFlipOnEdit();
                      setDay(d);
                    }}
                  />
                  <span>
                    {fmtDate(d, { weekday: 'short' })}
                    <b>{fmtDate(d, { day: 'numeric' })}</b>
                    {fmtDate(d, { month: 'short' })}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              What time? <span>Pakistan time</span>
            </legend>
            <div className="chips">
              {bookingConfig.times.map((tm) => (
                <label key={tm}>
                  <input
                    type="radio"
                    name="time"
                    value={tm}
                    checked={time === tm}
                    onChange={() => {
                      resetFlipOnEdit();
                      setTime(tm);
                    }}
                  />
                  <span>{fmtTime(tm)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="two">
            <label htmlFor="bName">
              Your name
              <input
                ref={nameInputRef}
                id="bName"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={name}
                aria-invalid={invalidField === 'name'}
                onChange={(e) => {
                  resetFlipOnEdit();
                  setName(e.target.value);
                  if (invalidField === 'name') setInvalidField('');
                }}
              />
            </label>
            <label htmlFor="bMail">
              Your email
              <input
                id="bMail"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                value={email}
                aria-invalid={invalidField === 'email'}
                onChange={(e) => {
                  resetFlipOnEdit();
                  setEmail(e.target.value);
                  if (invalidField === 'email') setInvalidField('');
                }}
              />
            </label>
          </div>

          <label htmlFor="bNote">
            What should I know before we talk?
            <textarea
              id="bNote"
              name="note"
              rows="3"
              maxLength={900}
              value={note}
              onChange={(e) => {
                resetFlipOnEdit();
                setNote(e.target.value);
              }}
            />
          </label>

          <p className="err" role="alert">
            {error}
          </p>
          <button className="pill dark" type="submit">
            Prepare my booking
          </button>
        </form>

        {/* 3D Flip Ticket */}
        <div
          ref={tickRef}
          className={`tick${flipped ? ' done' : ''}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="flip">
            <div className="front" aria-hidden={flipped}>
              <b className="tl">Free consultation</b>
              <p className="big">{fmtDate(day, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
              <p className="big or">{fmtTime(time)}</p>
              <p style={{ color: '#f4d2d2', fontSize: '15px' }}>{localLabel}</p>
              <div className="cut" />
              <p style={{ fontWeight: 600 }}>{activeTopic}</p>
              <p style={{ color: '#f4d2d2', fontSize: '15px' }}>
                {name.trim() ? `${name.trim()} ` : ''}with {siteInfo.brandLeft}
                {siteInfo.brandAccent}
              </p>
            </div>
            <div className="back" aria-hidden={!flipped}>
              <b className="tl">Ready to send</b>
              <p>Pick one and press send there. I&apos;ll reply to confirm the time.</p>
              <a className="pill dark" href={gmailUrl} target="_blank" rel="noopener noreferrer">
                Send with Gmail
              </a>
              <a className="pill line" href={calUrl} target="_blank" rel="noopener noreferrer">
                Invite me in Google Calendar
              </a>
              <button className="pill line" type="button" onClick={handleCopy}>
                {copied ? 'Copied request!' : 'Copy the request'}
              </button>
              <button
                className="plain"
                type="button"
                onClick={() => {
                  setFlipped(false);
                  nameInputRef.current?.focus();
                }}
              >
                Change something
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
