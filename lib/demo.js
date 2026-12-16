import 'server-only';
import { cookies } from 'next/headers';

// DEMO MODE — only active when DEMO_MODE=1. Serves fictional sample data so the
// app can be previewed (and snapshotted to static pages) without Supabase.
// A request is "signed in" as the sample admin member when the cookie demo=member is set.

export const DEMO = process.env.DEMO_MODE === '1';

const DEMO_VIEWER = {
  id: 'demo-viewer', email: 'Demo viewer', full_name: 'Demo viewer', firm: null, title: null, city: null,
  niche: [], bio: null, website: null, linkedin: null, role: 'admin', membership_status: 'active',
  directory_visible: false, stripe_customer_id: null,
};

const day = (n) => new Date(Date.UTC(2026, 10, 26) - n * 86400000).toISOString();
const ME = 'd0000000-0000-0000-0000-000000000001';

const PROFILES = [];

const L = (id, seller, o) => ({ id: `e0000000-0000-0000-0000-00000000000${id}`, seller_id: seller, status: 'approved', description: null, tags: [], review_note: null, created_at: day(id), updated_at: day(id), ...o });
const P = (n) => PROFILES[n - 1].id;

const LISTINGS = [];

const INQUIRIES = [];

const SERVICES = [];

const CONTACTS = [];

const A = (n, o) => ({ id: `a0000000-0000-0000-0000-00000000000${n}`, status: 'submitted', firm: null, city: null, website: null, linkedin: null, ref1_relationship: 'Client', ref2_relationship: 'Peer', samples_reviewed: false, interview_done: false, references_checked: false, review_notes: null, refunded_at: null, decided_at: null, ...o });
const APPLICATIONS = [];

const TABLES = { profiles: PROFILES, listings: LISTINGS, inquiries: INQUIRIES, member_services: SERVICES, contact_requests: CONTACTS, applications: APPLICATIONS };
const byId = (rows, id) => rows.find((r) => r.id === id) || null;

// Minimal, read-only imitation of the supabase-js query builder.
class Query {
  constructor(table) { this.table = table; this.filters = []; this.cols = '*'; this.head = false; this.countMode = null; }
  select(cols = '*', opts = {}) { this.cols = cols; this.head = !!opts.head; this.countMode = opts.count || null; return this; }
  eq(k, v) { this.filters.push((r) => r[k] === v); return this; }
  neq(k, v) { this.filters.push((r) => r[k] !== v); return this; }
  in(k, vs) { this.filters.push((r) => vs.includes(r[k])); return this; }
  is(k, v) { this.filters.push((r) => (r[k] ?? null) === v); return this; }
  ilike(k, v) { const s = v.replace(/%/g, '').toLowerCase(); this.filters.push((r) => String(r[k] || '').toLowerCase().includes(s)); return this; }
  or(expr) {
    const parts = expr.split(',').map((p) => { const [k, op, ...rest] = p.split('.'); return { k, op, v: rest.join('.') }; });
    this.filters.push((r) => parts.some(({ k, op, v }) => op === 'eq' ? r[k] === v : String(r[k] || '').toLowerCase().includes(v.replace(/%/g, '').toLowerCase())));
    return this;
  }
  order(k, { ascending = true } = {}) { this.sort = { k, ascending }; return this; }
  limit(n) { this.max = n; return this; }
  single() { this.one = true; return this; }
  maybeSingle() { this.one = true; return this; }
  update() { this.write = true; return this; }
  insert() { this.write = true; return this; }
  upsert() { this.write = true; return this; }
  delete() { this.write = true; return this; }
  run() {
    if (this.write) return { data: null, error: null };
    let rows = (TABLES[this.table] || []).filter((r) => this.filters.every((f) => f(r)));
    if (this.sort) {
      const { k, ascending } = this.sort;
      rows = [...rows].sort((a, b) => (String(a[k] ?? '') < String(b[k] ?? '') ? -1 : 1) * (ascending ? 1 : -1));
    }
    if (this.max) rows = rows.slice(0, this.max);
    rows = rows.map((r) => this.join(r));
    const count = rows.length;
    if (this.head) return { data: null, count, error: null };
    if (this.one) return { data: rows[0] || null, error: null };
    return { data: rows, count, error: null };
  }
  join(r) {
    const out = { ...r };
    if (this.cols.includes('seller:')) out.seller = byId(PROFILES, r.seller_id);
    if (this.cols.includes('listing:')) out.listing = byId(LISTINGS, r.listing_id);
    return out;
  }
  then(resolve, reject) { try { resolve(this.run()); } catch (e) { reject(e); } }
}

export const demoClient = { from: (t) => new Query(t) };

export function demoCounts() {
  return {
    members: PROFILES.filter((p) => p.membership_status === 'active').length,
    listings: LISTINGS.filter((l) => l.status === 'approved').length,
  };
}

export async function demoSession() {
  const c = await cookies();
  if (c.get('demo')?.value !== 'member') return null;
  // Placeholder viewer, not a stored member: it is not in PROFILES, so it never
  // appears in the directory or in any member count. Admin role lets admin views render.
  const profile = { ...DEMO_VIEWER };
  return { supabase: demoClient, user: { id: profile.id, email: profile.email }, profile };
}
