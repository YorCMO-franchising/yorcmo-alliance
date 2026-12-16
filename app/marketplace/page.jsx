import Link from 'next/link';

export const metadata = { title: 'Member marketplace' };

export default function Marketplace() {
  return (
    <>
      <section className="hero page-hero">
        <div className="wrap">
          <div className="kicker">The member marketplace</div>
          <h1>Available to certified members.</h1>
          <p className="lede">A members-only market where Alliance members sell services, delivery capacity, playbooks and products to each other. The marketplace is included with Alliance membership.</p>
        </div>
      </section>

      <section className="center">
        <div className="wrap">
          <h2>Get certified to join the Alliance.</h2>
          <p style={{ marginTop: 26 }}><Link className="btn dark" href="/apply">Apply for Certification</Link></p>
          <p className="small muted" style={{ marginTop: 14 }}>Members: <Link href="/login?next=/member/marketplace">sign in</Link> to open the marketplace.</p>
        </div>
      </section>
    </>
  );
}
