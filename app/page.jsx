import Link from 'next/link';
import { OFFERINGS } from '@/lib/config';
import { JOE_PHOTO } from '@/lib/founder';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="kicker">The yorCMO Alliance</div>
          <h1>Earn the Credential <em>Owners Will Ask For.</em></h1>
          <p className="lede">
            Get certified in the 6 Fundamentals of Marketing, the standard behind yorCMO client work since 2017 and the book
            Foundation First. Certified CMOs earn trust faster, get referrals from each other, and keep their firms and clients their own.
          </p>
          <div className="ctas">
            <Link className="btn" href="/apply">Apply for Certification</Link>
            <Link className="btn ghost" href="/talk">Talk to us first</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Why a standard matters</div>
          <h2>Earn trust before the work begins.</h2>
          <p className="lede">
            An owner can't judge a marketing plan before buying it. Most owners aren't marketers, and a good pitch and a good
            plan can look the same on paper. What an owner can judge is a standard, and the person who took the trouble to earn it.
            Certification in the 6 Fundamentals of Marketing gives a CMO that standard to stand on.
          </p>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">The 6 Fundamentals</div>
            <h2>One standard, six fundamentals, 10 years of client work.</h2>
            <p className="lede">
              The 6 Fundamentals of Marketing are the system yorCMO CMOs have run with clients since 2017.
              Foundation First, our book for business owners, is built on them.
            </p>
          </div>
          <div className="grid g3">
            <div className="card"><span className="tag">01</span><h3>Know Where You're Going</h3><p>Set the destination before the tactics.</p></div>
            <div className="card"><span className="tag">02</span><h3>Understand Your Buyer</h3><p>Know who buys, and why.</p></div>
            <div className="card"><span className="tag">03</span><h3>Position Your Offer</h3><p>Be the clear choice for that buyer.</p></div>
            <div className="card"><span className="tag">04</span><h3>Align Sales and Marketing</h3><p>Make marketing answer to sales.</p></div>
            <div className="card"><span className="tag">05</span><h3>Cadence for Planning and Accountability</h3><p>Plan, check and adjust on a set rhythm.</p></div>
            <div className="card"><span className="tag">06</span><h3>Structured Approach to Marketing Campaigns</h3><p>Run campaigns with a plan and a measure.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <div className="kicker">The path to certification</div>
            <h2>What it takes to earn it.</h2>
            <p className="lede">Certification isn't handed out with a sign-up. Here is the path as it stands today.</p>
            <p style={{ marginTop: 16 }}>
              Already a yorCMO CMO? If you've completed yorCMO training, you're already certified, and Alliance membership is
              included in your current agreement.
            </p>
          </div>
          <ol className="steps">
            <li><strong>Apply</strong><span>Tell us about your experience, share work samples and give two references, and pay the application fee.</span></li>
            <li><strong>Work review</strong><span>The yorCMO team reviews your application and work samples.</span></li>
            <li><strong>Interview</strong><span>A 30-minute call about fit, values and what you want to build.</span></li>
            <li><strong>References</strong><span>We speak with the two client or peer references you provide.</span></li>
            <li><strong>Decision</strong><span>You hear from us within 10 business days.</span></li>
            <li><strong>Certification</strong><span>Once you're a member, membership includes self-paced, online certification in the 6 Fundamentals of Marketing.</span></li>
          </ol>
        </div>
      </section>

      <section className="white" id="who">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">The community</div>
          <h2>Work alongside CMOs held to the same standard.</h2>
          <p className="lede">
            More than 25 yorCMO CMOs have run the 6 Fundamentals with clients. In the Alliance, certified CMOs learn from each other,
            deliver together when a client needs more than one calendar, and share what works. Members refer clients to each other.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Foundation First</div>
          <h2>Foundation First</h2>
          <p className="lede">
            Foundation First, our book on the 6 Fundamentals of Marketing, launches at the yorCMO Summit and 10-year celebration in
            Dallas, March 14 to 16, 2027. It gives owners the standard in plain words. Alliance members take part in the book campaign.
          </p>
        </div>
      </section>

      <section className="white">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">CORE</div>
          <h2>How certified CMOs deliver the standard.</h2>
          <p className="lede">
            The yorCMO CORE Marketing System was built from 10 years of the 6 Fundamentals in client work. CORE helps a certified CMO
            run the standard with clients week after week. The moat is the standard and the CMOs certified in it. CORE is how they deliver it.
          </p>
        </div>
      </section>

      <section className="independence">
        <div className="wrap">
          <div className="kicker">Membership</div>
          <h2>What membership includes.</h2>
          <div className="grid g4" style={{ marginTop: 26 }}>
            <div className="card"><h3>Your firm and clients stay yours</h3><p>Build under your own name. Your firm, your self-sourced clients and your intellectual property belong to you.</p></div>
            <div className="card"><h3>The member marketplace</h3><p>List your services, delivery capacity, playbooks and products for other members, and buy from members who deliver the work the way you would.</p></div>
            <div className="card"><h3>One flat membership</h3><p>{OFFERINGS.membership.price} a month. No royalties and no cut of your client work. Included for current yorCMO CMOs.</p></div>
            <div className="card"><h3>Month to month</h3><p>No long-term agreement. Manage or cancel your membership from your account anytime.</p></div>
          </div>
          <p style={{ marginTop: 22 }}>Membership is by application. Every new member is vetted through a review of their work, an interview and two references.</p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap founder">
          <img className="founder-photo" src={JOE_PHOTO} alt="Joe Frost" width="320" height="320" />
          <div>
            <div className="kicker">Founder</div>
            <h2>Joe Frost</h2>
            <p style={{ marginTop: 14 }}>
              Joe founded yorCMO in 2017, and yorCMO CMOs have run the 6 Fundamentals of Marketing with clients ever since. He also
              founded the Fractional Professionals Association, the country's largest community of fractional executives, and serves as
              President of EO Nebraska.
            </p>
            <blockquote className="founder-quote">
              "What you know should build something you own, in your own firm."
            </blockquote>
            <p style={{ marginTop: 22 }}><Link className="btn" href="/story#joe">More about Joe</Link></p>
          </div>
        </div>
      </section>

      <section className="center">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Questions</div>
          <h2>Common questions from CMOs</h2>
          <div style={{ textAlign: 'left' }}>
            <div style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
              <h3 style={{ fontSize: 19 }}>Who can apply?</h3>
              <p>CMOs, fractional or operating. Every new member is vetted through a review of their work, an interview and two references.</p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
              <h3 style={{ fontSize: 19 }}>I'm already a yorCMO CMO. Am I certified?</h3>
              <p>If you've completed yorCMO training, you're already certified, and Alliance membership is included in your current agreement.</p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
              <h3 style={{ fontSize: 19 }}>Do I keep my own firm and clients?</h3>
              <p>Yes. You build under your own name, and your firm, your self-sourced clients and your intellectual property stay yours.</p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
              <h3 style={{ fontSize: 19 }}>What does membership cost?</h3>
              <p>$350 a month, month to month.</p>
            </div>
          </div>
          <p style={{ marginTop: 26, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn dark" href="/apply">Apply for Certification</Link>
            <Link className="btn outline" href="/talk">Talk to us first</Link>
          </p>
          <p className="quote" style={{ margin: '56px auto 0' }}>
            We are not freelancers. <em>We are firm owners.</em>
          </p>
          <p className="muted small" style={{ marginTop: 10 }}>From The Fractional Firm Manifesto by Joe Frost</p>
        </div>
      </section>
    </>
  );
}
