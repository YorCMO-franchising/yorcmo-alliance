import Link from 'next/link';
import { OFFERINGS } from '@/lib/config';
import { JOE_PHOTO } from '@/lib/founder';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="kicker">The yorCMO Alliance</div>
          <h1>Earn the Credential <em>Behind yorCMO Client Work.</em></h1>
          <p className="lede">
            Get certified in the 6 Fundamentals of Marketing, the standard behind yorCMO client work since 2017 and the upcoming book Foundation First. Join a community of certified CMOs who refer clients to each other and keep their firms and clients their own.
          </p>
          <div className="ctas">
            <Link className="btn" href="/apply">Apply for Certification</Link>
          </div>
        </div>
      </section>

      <section id="why">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Why certification matters</div>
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
              Foundation First, our upcoming book for business owners, is built on them.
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

      <section id="how">
        <div className="wrap split">
          <div>
            <div className="kicker">How you earn it</div>
            <h2>What it takes to earn it.</h2>
            <p className="lede">Certification isn't handed out with a sign-up. Here is the path as it stands today.</p>
            <p className="small muted" style={{ marginTop: 16 }}>
              Want to talk before you apply? <Link href="/talk">Request a 20-minute call</Link>.
            </p>
          </div>
          <ol className="steps">
            <li><strong>Apply</strong><span>Tell us about your experience, share work samples and give two references, and pay the application fee.</span></li>
            <li><strong>Work review</strong><span>The yorCMO team reviews your application and work samples.</span></li>
            <li><strong>Interview</strong><span>A 30-minute call about fit, values and your work as a CMO.</span></li>
            <li><strong>References</strong><span>We speak with the two client or peer references you provide.</span></li>
            <li><strong>Decision</strong><span>You hear from us within 10 business days.</span></li>
            <li><strong>Certification</strong><span>Once you're a member, membership includes self-paced, online certification in the 6 Fundamentals of Marketing.</span></li>
          </ol>
        </div>
      </section>

      <section className="white" id="who">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">What certified members get</div>
          <h2>What membership includes.</h2>
          <p className="lede">
            More than 25 yorCMO CMOs have run the 6 Fundamentals with clients. Once you're certified, membership brings you:
          </p>
          <ul className="checks" style={{ marginTop: 18 }}>
            <li>
              <strong>CORE.</strong> The yorCMO CORE Marketing System was built from 10 years of the 6 Fundamentals in client work. CORE helps a certified CMO
              run the standard with clients week after week. The moat is the standard and the CMOs certified in it. CORE is how they deliver it.
            </li>
            <li>
              <strong>The member marketplace.</strong> List your services, delivery capacity, playbooks and products for other members, and buy from members who deliver the work the way you would. Members refer clients to each other.
            </li>
            <li>
              <strong>The community.</strong> In the Alliance, certified CMOs learn from each other,
              deliver together when a client needs more than one calendar, and share what works.
            </li>
            <li>
              <strong>Your firm and clients stay yours.</strong> Build under your own name. Your firm, your self-sourced clients and your intellectual property belong to you.
            </li>
            <li>
              <strong>One flat membership.</strong> {OFFERINGS.membership.price} a month. No royalties and no cut of your client work.
            </li>
            <li>
              <strong>Month to month.</strong> No long-term agreement. Manage or cancel your membership from your account anytime.
            </li>
          </ul>
          <p style={{ marginTop: 22 }}>Membership is by application. Every new member is vetted through a review of their work, an interview and two references.</p>
        </div>
      </section>

      <section>
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Foundation First</div>
          <h2>Foundation First</h2>
          <p className="lede">
            Foundation First, our upcoming book on the 6 Fundamentals of Marketing, launches at the yorCMO Summit and 10-year celebration in Dallas, March 14 to 16, 2027. It gives owners the standard in plain words. Alliance members take part in the book campaign.
          </p>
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
              founded the Fractional Professionals Association and serves as
              President of EO Nebraska.
            </p>
            <blockquote className="founder-quote">
              "What you know should build something you own, in your own firm."
            </blockquote>
            <p style={{ marginTop: 22 }}><Link href="/story#joe" style={{ color: '#dfe5ee', textDecoration: 'underline' }}>More about Joe</Link></p>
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
              <h3 style={{ fontSize: 19 }}>Do I keep my own firm and clients?</h3>
              <p>Yes. You build under your own name, and your firm, your self-sourced clients and your intellectual property stay yours.</p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
              <h3 style={{ fontSize: 19 }}>What does membership cost?</h3>
              <p>$350 a month, month to month.</p>
            </div>
          </div>
          <p className="quote" style={{ margin: '56px auto 0' }}>
            We are not freelancers. <em>We are firm owners.</em>
          </p>
          <p className="muted small" style={{ marginTop: 10 }}>From The Fractional Firm Manifesto by Joe Frost</p>
        </div>
      </section>

      <section className="dark center">
        <div className="wrap narrow" style={{ maxWidth: 820 }}>
          <div className="kicker">Certification</div>
          <h2>Ready to earn the credential?</h2>
          <p style={{ marginTop: 26 }}><Link className="btn" href="/apply">Apply for Certification</Link></p>
        </div>
      </section>
    </>
  );
}
