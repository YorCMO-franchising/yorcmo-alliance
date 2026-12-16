import Link from 'next/link';

export const metadata = { title: 'A different job' };

export default function OperatingCMO() {
  return (
    <>
      <section className="hero page-hero">
        <div className="wrap">
          <div className="kicker">A different job</div>
          <h1>Not a better fractional. <em>A different job.</em></h1>
          <p className="lede">This is the role certified CMOs are built for. Operating is what that CMO does: own the decisions, build the team and the system, and answer for the work every week.</p>
        </div>
      </section>
      <section className="white">
        <div className="wrap split">
          <div>
            <div className="kicker">What you walk into</div>
            <h2>The marketing reset.</h2>
            <p className="lede">When the person running marketing leaves, the owner's marketing starts over.</p>
            <p style={{ marginTop: 16 }}>A certified CMO is built to end the reset. You take a seat at the leadership table, build the work on the 6 Fundamentals of Marketing so it holds when people change, and run it every week. We're calling that the Operating CMO for now.</p>
          </div>
          <div className="grid">
            <div className="card"><span className="tag">01</span><h3>You lead at the table</h3><p>Own the decisions and answer for the results.</p></div>
            <div className="card"><span className="tag">02</span><h3>You build systems that hold</h3><p>Put the work on the 6 Fundamentals of Marketing, so it outlasts any one person.</p></div>
            <div className="card"><span className="tag">03</span><h3>You run it every week</h3><p>Build the team and keep the cadence that keeps marketing moving.</p></div>
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <p className="quote">We were never really fractional. We sat at the leadership table. We built the systems. We showed up every week. <em>We just never had a name for it.</em></p>
        </div>
      </section>
      <section className="center">
        <div className="wrap">
          <h2>This isn't for everyone.</h2>
          <p className="lede">It's for CMOs ready to stop competing on hours and price and start leading. If that's you, come help us write the rules.</p>
          <p style={{ marginTop: 26 }}><Link className="btn dark" href="/apply">Apply for Certification</Link></p>
        </div>
      </section>
    </>
  );
}
