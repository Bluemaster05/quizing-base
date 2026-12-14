import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch10',
  number: 10,
  title: "Someone Else's Rows",
  summary:
    "Keeping one customer's data out of another's hands in multi-tenant systems — fail-closed authorization, verified token claims, credential blast radius, PostgreSQL row-level security, connection-pool traps, and adversarial isolation tests.",

  terms: [
    {
      id: 'ch10-tenant',
      term: 'Tenant',
      definition:
        "One customer organization's users, data, and settings inside a system that serves many organizations.",
      example:
        'In Microsoft Entra ID, each university or company has its own tenant directory; in the booking service, Maple Street Dental (clinic 12) is one tenant.',
      tags: ['multi-tenancy'],
    },
    {
      id: 'ch10-actor-token',
      term: 'Actor token',
      definition:
        'A signed token Microsoft issues to one of its own services (such as Exchange Online) so that service can call another Microsoft service on behalf of a user.',
      example:
        'In CVE-2025-55241, Azure AD Graph accepted a signed actor token from an attacker-owned tenant wrapped inside an unsigned impersonation token naming a victim tenant.',
      tags: ['auth', 'postmortem'],
    },
    {
      id: 'ch10-multi-tenant',
      term: 'Multi-tenant',
      definition:
        'Describes an architecture in which one running copy of the application and its database serves many customer organizations.',
      example:
        'A clinic booking service serving 400 clinics out of shared `patients` and `appointments` tables.',
      tags: ['multi-tenancy'],
    },
    {
      id: 'ch10-authentication',
      term: 'Authentication',
      definition:
        'Establishing who is making a request, typically by verifying a password or a signed token issued at sign-in.',
      example:
        'Confirming that a request belongs to Priya (user 77 at Maple Street Dental) answers authentication, not whether she may view appointment 5002.',
      aliases: ['AuthN'],
      tags: ['auth'],
    },
    {
      id: 'ch10-authorization',
      term: 'Authorization',
      definition:
        'Deciding whether an authenticated caller is permitted to perform a specific action on a specific record.',
      example:
        'Refusing user 77 (clinic 12) when she requests appointment 5002 (clinic 31).',
      aliases: ['AuthZ'],
      tags: ['auth'],
    },
    {
      id: 'ch10-object-level-authorization',
      term: 'Object-level authorization',
      definition:
        'Checking that the exact record or object a request reaches belongs to, or is explicitly shared with, the caller.',
      example:
        'Adding `AND clinic_id = $2` (from the verified token) when loading `/appointments/:id`. Missing it is OWASP API #1 (BOLA).',
      aliases: ['BOLA', 'Broken Object Level Authorization'],
      tags: ['auth', 'multi-tenancy'],
    },
    {
      id: 'ch10-middleware',
      term: 'Middleware',
      definition:
        'Application framework code that runs on a request before it reaches the target page or route handler.',
      example:
        'Next.js middleware can turn away unauthenticated users early, but relying on it alone failed in CVE-2025-29927 when an attacker spoofed `x-middleware-subrequest`.',
      tags: ['architecture', 'auth'],
    },
    {
      id: 'ch10-fail-closed',
      term: 'Fail closed',
      definition:
        'Refusing a request with an error whenever a required security value is missing or the check itself fails, rather than letting the request proceed (failing open).',
      example:
        'Throwing an error when `clinicId` is `undefined` instead of omitting the `WHERE clinic_id = $1` clause and returning all 400 clinics.',
      aliases: ['fail-closed', 'default deny'],
      tags: ['security', 'patterns'],
    },
    {
      id: 'ch10-access-token',
      term: 'Access token',
      definition:
        'Cryptographically signed data issued after sign-in and sent with each request to prove who is calling and which attributes apply.',
      example:
        'A signed JSON Web Token (JWT) carrying `iss`, `aud`, `sub`, `exp`, and `clinic_id`.',
      aliases: ['JWT', 'JSON Web Token'],
      tags: ['auth'],
    },
    {
      id: 'ch10-claim',
      term: 'Claim',
      definition:
        'A single named fact asserted inside a token, such as the user ID (`sub`), issuer (`iss`), intended audience (`aud`), expiry (`exp`), or tenant ID.',
      example:
        'Trusting `"clinic_id": 12` only after verifying the token signature, algorithm, `iss`, `aud`, and `exp`.',
      tags: ['auth'],
    },
    {
      id: 'ch10-blast-radius',
      term: 'Blast radius',
      definition:
        'Everything someone holding a stolen or misused credential can read, change, or trigger before it expires or is revoked.',
      example:
        'A one-clinic, three-field, 1-hour reminder key has a tiny blast radius compared to a non-expiring key that reads every field across all 400 clinics.',
      tags: ['security'],
    },
    {
      id: 'ch10-tenant-scoped-data-model',
      term: 'Tenant-scoped data model',
      definition:
        'A shared-table database design in which every table storing tenant data includes the tenant ID column on every row.',
      example:
        'Carrying `clinic_id` directly on `appointments` (even though `patients` already has it) so every query and RLS policy can filter locally.',
      tags: ['database', 'multi-tenancy'],
    },
    {
      id: 'ch10-composite-foreign-key',
      term: 'Composite foreign key',
      definition:
        'A foreign key constraint built from two or more columns so the database enforces that related rows match on all of them.',
      example:
        '`FOREIGN KEY (clinic_id, patient_id) REFERENCES patients (clinic_id, id)` blocks booking clinic 31’s patient into clinic 12’s appointment.',
      tags: ['database', 'multi-tenancy'],
    },
    {
      id: 'ch10-rls',
      term: 'Row-level security',
      definition:
        'A database feature that attaches a policy condition to a table so the database filters reads (`USING`) and validates writes (`WITH CHECK`) on every query.',
      example:
        'Enabling RLS on `appointments` ensures even a new handler that forgets `WHERE clinic_id = $2` only sees rows matching `app.clinic_id`.',
      aliases: ['RLS'],
      tags: ['database', 'security'],
    },
    {
      id: 'ch10-central-authorization',
      term: 'Central authorization',
      definition:
        'Placing every intra-tenant permission rule in one shared module that every handler calls before reading, listing, or modifying records.',
      example:
        'Calling `can(user, "read", appointment)` for single-record checks and asking the same module for list-query filters.',
      tags: ['auth', 'patterns'],
    },
    {
      id: 'ch10-rebac',
      term: 'Relationship-based access control',
      definition:
        'Deriving permissions dynamically from stored relationships (tuples like `object#relation@user`) rather than duplicating static permissions on every object.',
      example:
        'Storing `appointment:5001#patient@patient:880` and `patient:880#dentist@user:84` so reassigning patient 880 updates access to all their appointments at once.',
      aliases: ['ReBAC'],
      tags: ['auth', 'patterns'],
    },
    {
      id: 'ch10-isolation-test',
      term: 'Isolation test',
      definition:
        'An automated adversarial test seeded with at least two tenants that authenticates as one tenant and asserts it cannot read, alter, or list another tenant’s rows.',
      example:
        'Signing in as Priya (clinic 12), verifying `200` on her own appointment 5001, and asserting `404` on clinic 31’s appointments 5002 and 5004.',
      tags: ['testing', 'multi-tenancy'],
    },
    {
      id: 'ch10-negative-requirement',
      term: 'Negative requirement',
      definition:
        'A specification stating what a system must never allow, rather than what a feature should do.',
      example:
        '"A user from one clinic must never see or modify another clinic’s appointments."',
      tags: ['testing', 'security'],
    },
    {
      id: 'ch10-sql-injection',
      term: 'SQL injection',
      definition:
        'An attack in which untrusted input is concatenated into SQL query text, letting an attacker alter the query — or even overwrite session variables like `app.clinic_id`.',
      example:
        'Using parameterized `set_config(\'app.clinic_id\', $1, true)` instead of interpolating a request value into SQL text.',
      aliases: ['SQLi'],
      tags: ['database', 'security'],
    },
    {
      id: 'ch10-security-invoker',
      term: 'security_invoker',
      definition:
        'A PostgreSQL view option that makes a view evaluate table permissions and row-level security policies using the querying caller’s role instead of the view owner’s role.',
      example:
        'Without `security_invoker`, a reporting view created by a superuser or table owner silently bypasses RLS policies for ordinary callers.',
      tags: ['database', 'security'],
    },
  ],

  topics: [
    {
      id: 'ch10-entra-authn-authz',
      title: 'Entra ID Postmortem, AuthN vs. AuthZ & Bypassable Layers',
      summary:
        'How one missing tenant comparison enabled global tenant takeover, why route checks miss object-level access, and why checks must sit close to data and fail closed.',
      relatedTermIds: [
        'ch10-tenant',
        'ch10-actor-token',
        'ch10-multi-tenant',
        'ch10-authentication',
        'ch10-authorization',
        'ch10-object-level-authorization',
        'ch10-middleware',
        'ch10-fail-closed',
        'ch05-postmortem',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'The Entra ID postmortem (CVE-2025-55241)',
        },
        {
          type: 'paragraph',
          text: 'When Exchange Online called another Microsoft service on a user’s behalf, it wrapped a **signed inner actor token** (naming Exchange and the issuing tenant) inside an **unsigned outer impersonation token** (naming the target user). In July 2025, researcher Dirk-jan Mollema discovered that legacy **Azure AD Graph** never checked whether the outer user belonged to the inner token’s tenant.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'An admin in *any* tenant obtained a valid actor token from their own tenant (valid 24 hours, unrevocable, and unlogged).',
            'They discovered a victim’s public tenant ID and guessed one incremental `netId` to read the directory and list every Global Administrator.',
            'They sent a second request impersonating a victim Global Admin — completely bypassing Conditional Access (no sign-in occurred) and leaving zero read logs (only writes appeared, attributed to the impersonated admin).',
          ],
        },
        {
          type: 'heading',
          text: 'Authentication vs. object-level authorization',
        },
        {
          type: 'paragraph',
          text: 'In a multi-tenant app like a 400-clinic booking service, **authentication** checks who Priya is (user 77, clinic 12). A route check ("is this a signed-in clinic user?") passes even when Priya changes `/appointments/5001` to `/appointments/5002` (clinic 31). **Object-level authorization** checks whether the specific record belongs to her clinic — missing it is **#1 on the OWASP API Security Top 10 (BOLA)**.',
        },
        {
          type: 'heading',
          text: 'A check a request can go around is only advice',
        },
        {
          type: 'table',
          headers: ['Layer', 'How a request can bypass it', 'Role in defense'],
          rows: [
            ['Browser UI', 'Attacker calls the HTTP endpoint directly.', 'UX only — never a security boundary.'],
            ['API Gateway', 'Direct internet exposure or internal SSRF server reaches the backend.', 'Useful perimeter, not sole protection.'],
            ['Framework Middleware', 'CVE-2025-29927 (Next.js): sending `x-middleware-subrequest` 5× skipped all middleware on self-hosted apps.', 'Early rejection, never sole protection.'],
            ['Query & Database', 'Runs on every data read/write regardless of how the request arrived.', 'Primary enforcement boundary.'],
          ],
        },
        {
          type: 'code',
          language: 'javascript',
          caption: 'Fail open vs. fail closed when clinicId is missing (e.g., misconfigured job or token)',
          code: `// FAILS OPEN — missing clinicId drops the WHERE clause and returns all 400 clinics
function appointmentsForOpen(clinicId) {
  let sql = "SELECT * FROM appointments";
  const args = [];
  if (clinicId) {
    sql += " WHERE clinic_id = $1";
    args.push(clinicId);
  }
  return db.query(sql, args);
}

// FAILS CLOSED — missing clinicId raises an error and returns zero rows
function appointmentsForClosed(clinicId) {
  if (!clinicId) throw new Error("no clinic id");
  return db.query("SELECT * FROM appointments WHERE clinic_id = $1", [clinicId]);
}`,
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Default deny beyond one function',
          text: 'Fail-closed design means missing context surfaces loudly as an error instead of silently returning other tenants’ rows, and new roles start with **zero permissions** until explicitly granted.',
        },
      ],
    },

    {
      id: 'ch10-verified-claims-blast-radius',
      title: 'Verified Claims & Credential Blast Radius',
      summary:
        'The 5-step JWT verification checklist, why tenant IDs come only from verified tokens, 403 vs. 404 responses, and shrinking blast radius across four dials.',
      relatedTermIds: [
        'ch10-access-token',
        'ch10-claim',
        'ch10-blast-radius',
        'ch10-fail-closed',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Five checks before trusting any JWT claim',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Verify the cryptographic signature** using the sign-in service’s public key.',
            '**Pin the expected signing algorithm** — never obey the unverified token header (which an attacker can set to `alg: none` or a weaker algorithm).',
            '**Check `iss` (issuer)** matches your trusted sign-in service.',
            '**Check `aud` (audience)** names *this* service — and reject tokens with no `aud` claim.',
            '**Check `exp` (expiration)** has not passed.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Even after verification, refuse any token missing `clinic_id` with **`403 Forbidden`** before running a query. Always source the caller’s tenant from the verified token — never from a URL segment or request body.',
        },
        {
          type: 'table',
          headers: ['Scenario (Priya is clinic 12)', 'Response', 'Why'],
          rows: [
            ['`GET /clinics/31/appointments`', '`403 Forbidden`', 'URL explicitly names another clinic; reject immediately before querying.'],
            ['Token lacks `clinic_id` claim', '`403 Forbidden`', 'Fail closed before any database access.'],
            ['`GET /appointments/5002` (belongs to clinic 31)', '`404 Not Found`', 'Hides whether appointment 5002 exists in another clinic (unlike `403`, which confirms existence).'],
          ],
        },
        {
          type: 'heading',
          text: 'The four dials of credential blast radius',
        },
        {
          type: 'paragraph',
          text: 'Token validation cannot distinguish a thief from the legitimate holder. Every credential’s **blast radius** is set by four dials:',
        },
        {
          type: 'table',
          headers: ['Dial', 'Entra ID actor token (worst case)', 'Scoped reminder key (best practice)'],
          rows: [
            ['**Tenants**', 'Every tenant in Entra ID (due to missing check).', '1 clinic only.'],
            ['**Data**', 'Entire directory (users, roles, policies).', 'Only 3 fields (name, phone, time) — not visit reason.'],
            ['**Actions**', 'Full Global Administrator read + write.', 'Read-only (or push reminders from your server so the vendor holds **no key at all**).'],
            ['**Time**', '24 hours, unrevocable.', '1-hour lifetime minted nightly (or revocable short-lived token).'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Brief: Salesloft Drift (August 2025)',
          text: 'Attackers stole OAuth tokens that Drift held for many customers’ Salesforce instances and exported entire tables of cases, accounts, and opportunities — then mined support-case text for secrets (Cloudflare had to replace **104 API tokens**). Broad integration tokens plus secrets pasted into tickets multiplied the blast radius.',
        },
      ],
    },

    {
      id: 'ch10-multi-tenant-layouts',
      title: 'Multi-Tenant Data Layouts & Non-DB Scoping',
      summary:
        'Comparing database-per-tenant, schema-per-tenant, and shared-table architectures, preventing cross-tenant links with composite foreign keys, and scoping caches and files.',
      relatedTermIds: [
        'ch10-multi-tenant',
        'ch10-tenant-scoped-data-model',
        'ch10-composite-foreign-key',
        'ch08-connection-pool',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Layout', 'Migration cost (400 clinics)', 'Primary isolation boundary', 'Key failure trap'],
          rows: [
            ['**Database per tenant**', '400 migrations to run and keep in sync.', 'Code that selects the tenant’s DB.', 'Routing bug connects to wrong DB; high operational overhead.'],
            ['**Schema per tenant**', '400 schema changes inside one DB.', '`search_path` setting on the connection.', 'Fallback to `public` schema exposes shared tables (e.g., `public.invoices`), or reused pooled connection retains previous clinic’s `search_path`.'],
            ['**Shared tables (`clinic_id`)**', '1 migration & 1 shared pool.', 'Every query filter and/or DB RLS policy.', 'One forgotten `WHERE` clause exposes every clinic unless backed by RLS.'],
          ],
        },
        {
          type: 'heading',
          text: 'Tenant-scoped data model & composite foreign keys',
        },
        {
          type: 'paragraph',
          text: 'In shared tables, put `clinic_id` on **every** tenant table — even child tables like `appointments` that already reference `patients`. Then use a **composite foreign key** so PostgreSQL rejects cross-clinic links at the schema level:',
        },
        {
          type: 'code',
          language: 'sql',
          caption: 'Composite foreign key blocks booking clinic 31’s patient under clinic 12',
          code: `CREATE TABLE patients (
  clinic_id int NOT NULL REFERENCES clinics (id),
  id int NOT NULL,
  name text,
  phone text,
  PRIMARY KEY (clinic_id, id)
);

CREATE TABLE appointments (
  id int PRIMARY KEY,
  clinic_id int NOT NULL,
  patient_id int NOT NULL,
  starts_at timestamptz,
  reason text,
  FOREIGN KEY (clinic_id, patient_id)
    REFERENCES patients (clinic_id, id)
);`,
        },
        {
          type: 'example',
          title: 'Why a plain foreign key on patient_id is not enough',
          problem:
            'Suppose `appointments.patient_id` references `patients(id)` alone, and clinic 12 sends `INSERT INTO appointments VALUES (5005, 12, 914, ...)` where patient 914 belongs to clinic 31. What happens with a single-column FK vs. a composite FK?',
          solution:
            'With a single-column FK, patient `914` exists in `patients`, so the insert **succeeds** and leaks patient 914 into clinic 12’s schedule. With `FOREIGN KEY (clinic_id, patient_id) REFERENCES patients (clinic_id, id)`, pair `(12, 914)` does not exist, so the database **rejects the insert** with a foreign-key violation.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Scope every non-database store too',
          text: 'Database filters do nothing for keys or files stored outside SQL. Prefix **cache keys** (`clinic:31:appointment:5002`), **file paths** (`clinic/31/xray-914.png`), **search indexes**, **logs**, and **nightly exports** with the tenant ID — and verify the caller’s tenant before reading them.',
        },
      ],
    },

    {
      id: 'ch10-rls-and-pooling',
      title: 'PostgreSQL Row-Level Security (RLS) & Pool Traps',
      summary:
        'Enforcing tenant isolation inside PostgreSQL, avoiding the four RLS bypasses, safely scoping `app.clinic_id` on pooled connections, and why policy existence ≠ policy correctness.',
      relatedTermIds: [
        'ch10-rls',
        'ch10-security-invoker',
        'ch10-sql-injection',
        'ch10-fail-closed',
        'ch05-transaction',
        'ch08-connection-pool',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Once `ENABLE ROW LEVEL SECURITY` is turned on for a table, PostgreSQL defaults to **deny all** until policies are added (tables *without* RLS enabled stay wide open). A policy’s **`USING`** clause silently hides non-matching rows on reads, whereas **`WITH CHECK`** raises an error if a write violates the condition.',
        },
        {
          type: 'code',
          language: 'sql',
          caption: 'Fail-closed RLS policy + parameterized transaction-scoped setting',
          code: `-- Migration (repeat for every table carrying clinic_id)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments FORCE ROW LEVEL SECURITY;

CREATE POLICY clinic_isolation ON appointments
  USING      (clinic_id = current_setting('app.clinic_id')::int)
  WITH CHECK (clinic_id = current_setting('app.clinic_id')::int);

-- Per-request transaction ($1 = verified clinic_id from JWT)
BEGIN;
SELECT set_config('app.clinic_id', $1, true);
SELECT id, reason FROM appointments;
COMMIT;`,
        },
        {
          type: 'paragraph',
          text: 'Calling `current_setting(\'app.clinic_id\')::int` **fails closed** in both missing-value cases: on a fresh connection, `current_setting` raises an error because the setting does not exist; after a prior transaction-local setting committed, PostgreSQL leaves an empty string `""`, which fails the `::int` cast.',
        },
        {
          type: 'heading',
          text: 'Four ways queries bypass RLS (plus SQL injection)',
        },
        {
          type: 'list',
          items: [
            '**Superuser role** — always bypasses RLS.',
            '**`BYPASSRLS` role attribute** — always bypasses RLS.',
            '**Table owner (or a role inheriting from the owner)** — bypasses RLS unless `FORCE ROW LEVEL SECURITY` is enabled on the table.',
            '**Views without `security_invoker`** — by default, PostgreSQL views query underlying tables with the *view owner’s* rights, silently skipping RLS when created by a privileged role.',
            '**SQL injection** — if an attacker can execute arbitrary SQL, they can simply change `app.clinic_id` themselves.',
          ],
        },
        {
          type: 'heading',
          text: 'Connection pooling: `SET` vs. `SET LOCAL` vs. `set_config`',
        },
        {
          type: 'table',
          headers: ['Command', 'Scope inside a transaction', 'Scope outside a transaction', 'Accepts query parameter (`$1`)?'],
          rows: [
            ['`SET app.clinic_id = ...`', 'Whole session (leaks on pooled connections!)', 'Whole session', 'No'],
            ['`set_config(..., false)`', 'Whole session (leaks on pooled connections!)', 'Whole session', 'Yes'],
            ['`SET LOCAL app.clinic_id = ...`', 'Current transaction only', 'Not set (warning)', 'No'],
            ['`set_config(..., $1, true)`', '**Current transaction only (safe)**', 'Current statement only', '**Yes**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'PgBouncer transaction pooling & Supabase / Lovable brief',
          text: 'PgBouncer in transaction mode lends a connection for one transaction and does not run `DISCARD ALL` by default, so plain `SET` leaks clinic 31 onto the next request.\nIn browser-direct architectures like **Supabase**, anyone can read the **publishable key** (only RLS protects tables; the **secret key** skips every policy). In the **Lovable** brief (2025), 170 of 1,645 showcased apps exposed user data or keys because RLS was missing or overly permissive — and a pre-publish scan checking only whether *any* policy existed failed to catch policies like `USING (true)` that admitted everyone.',
        },
      ],
    },

    {
      id: 'ch10-intra-tenant-authz',
      title: 'Intra-Tenant Authorization: Central Modules & ReBAC',
      summary:
        'Enforcing role- and relationship-based rules inside a single tenant without duplicating permission logic across handlers.',
      relatedTermIds: [
        'ch10-authorization',
        'ch10-central-authorization',
        'ch10-rebac',
        'ch10-rls',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'RLS separates Maple Street Dental from Riverside Physical Therapy, but rules *inside* one clinic depend on roles and relationships:',
        },
        {
          type: 'table',
          headers: ['Clinic role', 'May read', 'May change'],
          rows: [
            ['**Front desk**', 'Every appointment in the clinic', 'Every appointment in the clinic'],
            ['**Dentist**', 'Only appointments of patients assigned to them', 'Nothing'],
            ['**Patient**', 'Only their own appointments', 'Nothing'],
          ],
        },
        {
          type: 'heading',
          text: 'Central authorization module',
        },
        {
          type: 'paragraph',
          text: 'Scattering `if (user.role === ...)` checks across routes invites drift whenever a new handler is added. **Central authorization** puts every rule in one module exposing `can(user, action, record)` for single-record checks and returning query filters for list endpoints (so unauthorized rows are never even loaded), while RLS stays active underneath.',
        },
        {
          type: 'heading',
          text: 'Relationship-based access control (ReBAC)',
        },
        {
          type: 'paragraph',
          text: 'Following Google’s **Zanzibar** model, ReBAC stores relationships as tuples of the form `object#relation@user` (easily kept in an ordinary relational table at small/medium scale) and derives permissions by traversing those links:',
        },
        {
          type: 'code',
          language: 'text',
          caption: 'Zanzibar-style tuples deriving appointment access from dentist assignment',
          code: `appointment:5001#patient@patient:880
patient:880#dentist@user:84

Rule: the dentist of an appointment's patient may read it.
→ user:84 reading appointment:5001: ALLOWED
→ user:84 reading appointment:5003 (patient:881): REFUSED`,
        },
        {
          type: 'example',
          title: 'Why ReBAC avoids stale per-record permissions',
          problem:
            'Patient 880 has 14 historical and upcoming appointments and switches from Dr. Alvarez (`user:84`) to Dr. Chen (`user:92`). What changes under ReBAC?',
          solution:
            'Only **one tuple** changes (`patient:880#dentist@user:92` replaces `user:84`). Because appointment access is derived through the patient link rather than copied onto every appointment row, Dr. Alvarez immediately loses access and Dr. Chen gains access to all 14 appointments.',
        },
      ],
    },

    {
      id: 'ch10-isolation-tests-ai',
      title: 'Negative Requirements, Isolation Tests & The AI Angle',
      summary:
        'Why single-tenant tests and LLM-generated handlers quietly miss isolation bugs, and how dual-database adversarial tests prove defense in depth.',
      relatedTermIds: [
        'ch10-isolation-test',
        'ch10-negative-requirement',
        'ch10-rls',
        'ch02-memory-file',
        'ch03-hook',
        'ch08-connection-pool',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Tenant isolation is a **negative requirement** — it states what must *never* happen. Feature prompts usually describe only what one clinic’s screen should show, and if a test database holds only one clinic, a handler with **no clinic filter at all** still passes every test.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'BaxBench (2025): Why AI-generated backends need adversarial tests',
          text: 'Across 392 server tasks and 11 models, even the best model produced a program that was both **functionally correct and secure** on just over **one-third** of attempts. Among working programs where the flaw could occur, improper access control appeared in **4–19%** (plus incorrect authorization in **0–14%**) and XSS in **70–100%**.',
        },
        {
          type: 'heading',
          text: 'Anatomy of a two-tenant isolation test',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Seed the test database with **at least two tenants** (clinic 12 and clinic 31) and connect as the **production application role** (never a superuser or table owner without `FORCE`).',
            'Authenticate as Priya (clinic 12) and confirm `GET /appointments/5001` returns `200` (proving the route works).',
            'Attack clinic 31’s IDs (`5002`, `5004`) via `GET` and `PUT` — assert `404` and verify via a separate clinic-31 transaction that row `5002` was unchanged.',
            'Call the list endpoint (`GET /appointments?date=...`) and assert only `[5001, 5003]` return.',
            'Send a valid token **missing `clinic_id`** and assert `403 Forbidden`. Also run a direct DB test (with `app.clinic_id` set and with it unset) to verify RLS independently.',
          ],
        },
        {
          type: 'heading',
          text: 'Dual-database verification (RLS-on + RLS-off)',
        },
        {
          type: 'table',
          headers: ['Test database', 'What it catches'],
          rows: [
            ['**Usual DB (RLS enabled)**', 'Catches a handler that keeps its `WHERE` filter but accidentally grabs a raw pool connection where `app.clinic_id` was never set (raises an error).'],
            ['**Second DB (RLS deliberately off)**', 'Catches a handler that forgot its own `WHERE clinic_id = $2` filter (which RLS alone would have masked).'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Pool hygiene & agent guardrails',
          text: 'Never use plain `SET` or leave open transactions in tests sharing a pool — a leftover `app.clinic_id` can make a broken handler falsely pass.\nWhen working with coding agents, remember that prompts and `CLAUDE.md` are advisory, and an edit-only hook does not inspect shell commands (which could rewrite tests or point them at the RLS-on DB). Real assurance comes from **running the dual-DB isolation suite independently** in CI or on a clean reviewer clone.',
        },
      ],
    },
  ],

  problems: [
    {
      id: 'ch10-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'In the Microsoft Entra ID vulnerability (CVE-2025-55241), what missing check let an attacker holding an actor token from their own test tenant act as a Global Administrator in any victim tenant?',
      choices: [
        'Azure AD Graph never verified the cryptographic signature on the inner actor token.',
        'Azure AD Graph never checked whether the user named in the unsigned outer impersonation token belonged to the tenant named in the signed inner actor token.',
        'Entra ID allowed any unauthenticated user on the internet to request a Global Admin actor token.',
        'Conditional Access policies had been accidentally disabled globally across Microsoft 365.',
      ],
      answer: 1,
      hint: 'Compare what the inner token proved vs. what the outer token claimed.',
      explanation:
        'The inner actor token was validly signed by Microsoft for the attacker’s own tenant, while the outer impersonation token naming the victim user was unsigned. Azure AD Graph accepted the pair without comparing their tenants.',
      tags: ['postmortem', 'authorization'],
    },
    {
      id: 'ch10-p2',
      type: 'true-false',
      difficulty: 'easy',
      prompt:
        'Placing authentication and tenant authorization checks in framework middleware (such as Next.js middleware) is sufficient as the sole defense for protected routes because middleware runs before every route handler.',
      answer: false,
      explanation:
        'False. In CVE-2025-29927, sending the internal `x-middleware-subrequest` header five times caused self-hosted Next.js apps to skip middleware entirely. Middleware is useful for early rejection, but authorization must be enforced at the query/database layer.',
      tags: ['middleware', 'defense-in-depth'],
    },
    {
      id: 'ch10-p3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'A nightly reminder job calls `appointmentsFor(undefined)` using the function below. What happens?',
      context: [
        {
          type: 'code',
          language: 'javascript',
          code: `function appointmentsFor(clinicId) {
  let sql = "SELECT * FROM appointments";
  const args = [];
  if (clinicId) {
    sql += " WHERE clinic_id = $1";
    args.push(clinicId);
  }
  return db.query(sql, args);
}`,
        },
      ],
      choices: [
        'PostgreSQL throws a syntax error because `args` is empty.',
        'The function fails closed and returns an empty array.',
        'The function fails open, omits the `WHERE` clause, and returns every appointment across all 400 clinics with no error.',
        'The database automatically restricts the query to the caller’s default clinic.',
      ],
      answer: 2,
      explanation:
        'Because `if (clinicId)` is skipped when `clinicId` is `undefined`, the function executes `SELECT * FROM appointments` with no filter — a classic fail-open bug. A fail-closed version throws immediately when `clinicId` is missing.',
      tags: ['fail-closed'],
    },
    {
      id: 'ch10-p4',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Before trusting any claim (such as `clinic_id`) inside a JWT access token, which checks MUST the booking service perform?',
      choices: [
        'Verify the token’s cryptographic signature with the sign-in service’s public key.',
        'Enforce the expected signing algorithm and reject unexpected values such as `alg: none`.',
        'Verify `iss` (trusted issuer), `aud` (names this service and is not missing), and `exp` (not expired).',
        'Fall back to the `clinic_id` parameter in the URL if the JWT omits a `clinic_id` claim.',
        'Automatically trust whichever signing algorithm is declared in the token’s own header.',
      ],
      answers: [0, 1, 2],
      hint: 'Recall the 5-step JWT verification checklist and the rule against trusting client-supplied URL values.',
      explanation:
        'A service must verify the signature, pin the expected algorithm (never obeying an unverified header like `alg: none`), and validate `iss`, `aud` (rejecting missing `aud`), and `exp`. A token missing `clinic_id` must be rejected with `403`, never filled in from the URL.',
      tags: ['jwt', 'claims'],
    },
    {
      id: 'ch10-p5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Priya (verified `clinic_id: 12`) requests `GET /appointments/5002`, which belongs to clinic 31. Why should the handler return `404 Not Found` rather than `403 Forbidden`, whereas `GET /clinics/31/appointments` returns `403 Forbidden`?',
      choices: [
        '`404` is faster for PostgreSQL to compute than `403`.',
        'Returning `403` on a single-record ID lookup leaks that appointment 5002 exists in another clinic, whereas `GET /clinics/31/...` already reveals only the mismatch between her token and the URL she typed.',
        'HTTP forbids returning `403` on `GET` requests.',
        'Returning `404` tells the browser to clear Priya’s access token automatically.',
      ],
      answer: 1,
      explanation:
        'Filtering `WHERE id = $1 AND clinic_id = $2` naturally yields zero rows and returns `404 Not Found`, hiding whether ID 5002 exists in another tenant. On `/clinics/31/appointments`, comparing the URL’s `31` against the token’s `12` fails before any query and returns `403 Forbidden`.',
      tags: ['bola', 'http'],
    },
    {
      id: 'ch10-p6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A clinic booking service integrates with an external SMS vendor that needs patient name, phone number, and appointment time for nightly reminders. Applying the four blast-radius dials (and the Salesloft Drift lesson), which design minimizes blast radius best?',
      choices: [
        'Give the vendor one non-expiring read-all API key covering all 400 clinics so fewer keys need management.',
        'Give the vendor one non-expiring key per clinic that can read every patient and appointment column.',
        'Push only the three needed reminder fields for each clinic from the booking service to the vendor (so the vendor holds no database/API read key at all), or issue a per-clinic, 3-field, 1-hour read token.',
        'Store the vendor’s credentials inside support tickets so customer support can rotate them easily.',
      ],
      answer: 2,
      explanation:
        'Shrinking blast radius dials down Tenants (1 clinic), Data (3 fields, excluding sensitive visit reasons), Actions (read-only or zero-key push), and Time (1 hour). Broad vendor tokens holding access to whole Salesforce tables caused widespread exposure in the Salesloft Drift breach.',
      tags: ['blast-radius', 'integrations'],
    },
    {
      id: 'ch10-p7',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A multi-tenant PostgreSQL service uses schema-per-tenant with `search_path = clinic_12, public`. A request from clinic 12 runs `SELECT * FROM invoices`, but `clinic_12` has no `invoices` table yet while `public.invoices` still holds legacy rows for every clinic. What happens?',
      choices: [
        'PostgreSQL refuses the query because `clinic_12.invoices` does not exist.',
        'PostgreSQL falls through `search_path` to `public.invoices` and returns every clinic’s invoices.',
        'PostgreSQL creates an empty `clinic_12.invoices` table automatically.',
        'PostgreSQL automatically filters `public.invoices` by `clinic_id = 12`.',
      ],
      answer: 1,
      explanation:
        'Unqualified table names resolve to the first schema on `search_path` that contains that table. Falling back to `public` silently leaks every tenant’s rows in `public.invoices` — and pooled connections that forget to reset `search_path` can also expose the previous request’s schema.',
      tags: ['multi-tenancy', 'database'],
    },
    {
      id: 'ch10-p8',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'In a shared-table multi-tenant schema, what database constraint (referencing `(clinic_id, id)` instead of `id` alone) stops clinic 12 from inserting an appointment linked to clinic 31’s patient?',
      context: [
        {
          type: 'code',
          language: 'sql',
          code: `FOREIGN KEY (clinic_id, patient_id)
  REFERENCES patients (clinic_id, id)`,
        },
      ],
      acceptedAnswers: [
        'composite foreign key',
        'a composite foreign key',
        'composite fk',
        'composite foreign key constraint',
        'multi-column foreign key',
      ],
      hint: 'It is a two-word modifier in front of "foreign key".',
      explanation:
        'A **composite foreign key** requires the `(clinic_id, patient_id)` pair in `appointments` to match a `(clinic_id, id)` pair in `patients`, making cross-tenant references impossible at the database level.',
      tags: ['database', 'multi-tenancy'],
    },
    {
      id: 'ch10-p9',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'A PostgreSQL table `appointments` has `ENABLE ROW LEVEL SECURITY` and a valid `clinic_isolation` policy, but does **not** have `FORCE ROW LEVEL SECURITY`. Which of the following will bypass the policy and see every clinic’s rows?',
      choices: [
        'A database `superuser` role.',
        'A role granted the `BYPASSRLS` attribute.',
        'A role `booking_app` that is a member of (and inherits from) the table’s owning role `booking_owner`.',
        'A view owned by a superuser that was created without `security_invoker`.',
        'A dedicated non-owner, non-superuser role without `BYPASSRLS` querying `appointments` directly.',
      ],
      answers: [0, 1, 2, 3],
      hint: 'Check all four RLS bypass mechanisms: privileged roles, ownership/inheritance without FORCE, and default view ownership.',
      explanation:
        'Superusers and `BYPASSRLS` roles always skip RLS; table owners (and roles inheriting from them) skip RLS unless `FORCE ROW LEVEL SECURITY` is enabled; and views default to the view owner’s rights unless created with `security_invoker`. Only a dedicated unprivileged non-owner role is bound by the policy.',
      tags: ['rls', 'postgresql'],
    },
    {
      id: 'ch10-p10',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Your Node.js API runs behind PgBouncer in **transaction pooling** mode and enforces PostgreSQL RLS using `current_setting(\'app.clinic_id\')::int`. Why is `SELECT set_config(\'app.clinic_id\', $1, true)` inside `BEGIN ... COMMIT` strongly preferred over both plain `SET` and `SET LOCAL`?',
      choices: [
        'Plain `SET` persists for the whole session (leaking `app.clinic_id` to the next pooled request), while `SET LOCAL` cannot accept a query parameter (`$1`), risking SQL injection if string-interpolated.',
        'Plain `SET` only lasts for one statement, whereas `set_config(..., true)` persists forever across connections.',
        '`SET LOCAL` bypasses `FORCE ROW LEVEL SECURITY`, while `set_config` enforces it.',
        'PgBouncer blocks all `SELECT` statements unless wrapped in `set_config`.',
      ],
      answer: 0,
      hint: 'Compare lifetime on a pooled connection AND parameterizability (`$1`).',
      explanation:
        'Plain `SET` (and `set_config(..., false)`) sticks to the session and leaks across requests in PgBouncer transaction pooling. `SET LOCAL` scopes to the transaction, but PostgreSQL’s `SET` statements cannot take `$1` bind parameters; `set_config(\'app.clinic_id\', $1, true)` is both transaction-scoped and safely parameterized.',
      tags: ['rls', 'connection-pool', 'sql-injection'],
    },
    {
      id: 'ch10-p11',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'As shown in the Lovable / Supabase brief, running an automated pre-publish scan that verifies every exposed table has at least one RLS policy attached guarantees that users cannot read other users’ rows.',
      answer: false,
      explanation:
        'False. Checking only that a policy *exists* cannot distinguish an isolating policy (`user_id = auth.uid()`) from a permissive one (like `USING (true)`) that lets every visitor read the whole table. Only adversarial isolation tests prove the policy actually blocks cross-user access.',
      tags: ['rls', 'testing', 'briefs'],
    },
    {
      id: 'ch10-p12',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Design an automated isolation test strategy for a new `GET /appointments/today` handler in the 400-clinic booking service so that **both** the handler’s `WHERE clinic_id` filter and the database’s RLS policy are proven to work.',
      modelAnswer:
        '1) Seed at least two clinics (e.g., clinic 12 and clinic 31) with appointments in the test DB — never one clinic, or a missing filter still passes. 2) Run the app under the production non-owner, non-superuser DB role (no `BYPASSRLS`), authenticate as Priya (clinic 12), confirm her own appointments return `200`, assert clinic 31’s rows are absent from list results and return `404` on single-record `GET`/`PUT` (verifying row unchanged via a separate clinic-31 transaction), and assert a token missing `clinic_id` gets `403`. 3) Run the suite against **two databases**: a second DB with RLS deliberately turned *off* (which fails if the handler forgets its own `WHERE clinic_id` filter) and the usual DB with RLS *on* (which fails if the handler borrows a raw pool connection without `app.clinic_id` set). 4) Ensure every test closes its transaction and never uses session-scoped `SET` so pooled connections don’t leak clinic state between tests.',
      rubric: [
        'Seeds at least two tenants (explaining why a 1-tenant DB hides missing filters).',
        'Verifies both positive access (`200` on own data) and negative isolation (`404` on other tenant’s IDs, clean list response, `403` on missing `clinic_id` claim).',
        'Uses dual-DB testing (RLS-off catches missing handler filter; RLS-on catches un-scoped pool connections) while connecting as the production unprivileged role.',
        'Addresses test pool hygiene (transaction-local `set_config` only, ending transactions cleanly).',
      ],
      explanation:
        'When both application filters and RLS exist, testing only with RLS on lets a missing handler filter slip past unnoticed, and testing with a superuser or single-tenant dataset masks broken RLS policies. Dual-DB two-tenant tests verify both defense layers independently.',
      tags: ['isolation-test', 'rls', 'ai-angle'],
    },
  ],

  flashcards: [
    {
      id: 'ch10-f1',
      front:
        'Compare **Authentication**, **Authorization**, and **Object-Level Authorization (BOLA)** using Priya (clinic 12) requesting `/appointments/5002` (clinic 31).',
      back:
        '- **Authentication:** Confirms who is calling (Priya, user 77, clinic 12).\n- **Authorization:** Decides whether she may perform this action on this record.\n- **Object-Level Authorization:** Verifies row `5002` specifically belongs to clinic 12 (missing this is OWASP API #1).',
      tags: ['auth'],
    },
    {
      id: 'ch10-f2',
      front: 'What are the **5 checks** a service must run before trusting any claim in a JWT access token?',
      back:
        '1. Verify cryptographic **signature** with the issuer’s public key.\n2. Pin the expected **algorithm** (never trust `alg` from the header; block `alg: none`).\n3. Verify **`iss`** (trusted issuer).\n4. Verify **`aud`** names this service (and reject missing `aud`).\n5. Verify **`exp`** has not passed.',
      tags: ['jwt', 'checklist'],
    },
    {
      id: 'ch10-f3',
      front: 'What are the **four dials** that control a credential’s blast radius?',
      back:
        '1. **Tenants** (how many orgs it reaches)\n2. **Data** (which tables/fields it can read)\n3. **Actions** (read vs. write/admin — or hold no key at all via push)\n4. **Time** (expiration window & revocability)',
      tags: ['blast-radius'],
    },
    {
      id: 'ch10-f4',
      front: 'Compare the **3 multi-tenant database layouts** and the main failure trap of each.',
      back:
        '- **DB per tenant:** High migration cost (N DBs); trap = wrong-DB routing code.\n- **Schema per tenant:** High schema count; trap = `search_path` fallback to `public` or stale pooled `search_path`.\n- **Shared tables (`tenant_id`):** 1 migration/pool; trap = forgotten `WHERE` clause (mitigate with composite FKs + RLS).',
      tags: ['database', 'tradeoffs'],
    },
    {
      id: 'ch10-f5',
      front: 'What are the **4 PostgreSQL RLS bypasses**, plus the application-layer bug that defeats RLS anyway?',
      back:
        '1. `superuser` role\n2. Role with `BYPASSRLS`\n3. Table owner (or role inheriting from owner) without `FORCE ROW LEVEL SECURITY`\n4. Views owned by a privileged role without `security_invoker`\n*Plus:* **SQL injection** lets an attacker rewrite `app.clinic_id` directly.',
      tags: ['rls', 'postgresql'],
    },
    {
      id: 'ch10-f6',
      front: 'In a pooled PostgreSQL app (e.g., PgBouncer transaction mode), why use `set_config(\'app.clinic_id\', $1, true)` inside a transaction instead of `SET` or `SET LOCAL`?',
      back:
        '- Plain `SET` persists for the **session** and leaks the clinic ID to the next pooled request.\n- `SET LOCAL` is transaction-scoped but **cannot take `$1` bind parameters**.\n- `set_config(..., $1, true)` inside `BEGIN...COMMIT` is both **transaction-scoped** and **safely parameterized**.',
      tags: ['rls', 'connection-pool'],
    },
  ],
});
