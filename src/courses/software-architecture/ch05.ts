import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch05',
  number: 5,
  title: 'Exactly Once',
  summary:
    'Why duplicates are inevitable over networks, building an atomic idempotency ladder with leases and fencing tokens, enforcing multi-row invariants, transactional outboxes, and TOCTOU across layers.',
  terms: [
    {
      id: 'ch05-postmortem',
      term: 'Postmortem',
      definition:
        'The written account a team produces after a production incident, recording what happened, what it cost, and the architectural or process changes that will prevent its recurrence.',
      example: 'CircleCI’s postmortem tracing 33,135 duplicate workflows back to a shutdown race in completion-event publishing.',
      aliases: ['post-incident report'],
      tags: ['reliability', 'incidents'],
    },
    {
      id: 'ch05-race',
      term: 'Race',
      definition:
        'A defect in which a program’s outcome depends on the timing or interleaving of concurrent operations, so the exact same code can succeed on one run and fail on the next.',
      example: 'Two concurrent event copies checking an idempotency table before either inserts, causing both to start a rerun.',
      aliases: ['race condition'],
      tags: ['concurrency'],
    },
    {
      id: 'ch05-continuous-integration',
      term: 'Continuous integration',
      definition:
        'The practice of automatically building and testing every change a developer pushes to a shared repository so mistakes are caught and fixed quickly.',
      example: 'Running a workflow of build, test, and deploy jobs on CircleCI for every commit pushed to a branch.',
      aliases: ['CI'],
      tags: ['delivery'],
    },
    {
      id: 'ch05-completion-event',
      term: 'Completion event',
      definition:
        'A message a system publishes when a unit of work finishes so downstream components can react to the outcome.',
      example: 'A failed workflow publishing a completion event that triggers an automatic rerun.',
      tags: ['messaging'],
    },
    {
      id: 'ch05-at-least-once',
      term: 'At-least-once delivery',
      definition:
        'The messaging guarantee that every message is delivered at least once, accepting that retries after ambiguous network failures may deliver **duplicate copies**.',
      example: 'Amazon SQS standard queues and Stripe webhooks both guarantee at-least-once delivery and require idempotent receivers.',
      tags: ['messaging', 'distributed-systems'],
    },
    {
      id: 'ch05-idempotent',
      term: 'Idempotent',
      definition:
        'Describing an operation whose effect is identical whether performed once or multiple times.',
      example: 'Turning a light switch to ON or issuing HTTP `PUT`/`DELETE` is idempotent; incrementing a counter or starting a rerun is not.',
      aliases: ['idempotency'],
      tags: ['concurrency', 'reliability'],
    },
    {
      id: 'ch05-idempotency-key',
      term: 'Idempotency key',
      definition:
        'A unique identifier attached by a sender to a request and recorded by the receiver so retries return the saved first result instead of repeating non-idempotent work.',
      example: 'Stripe saving the status code and body for a payment request’s idempotency key so network retries never double-charge a card.',
      tags: ['idempotency', 'api-design'],
    },
    {
      id: 'ch05-unique-constraint',
      term: 'Unique constraint',
      definition:
        'A database rule enforcing that no two rows in a table share the same value in specified column(s), turning check-and-record into one atomic write.',
      example: 'Placing a `UNIQUE` constraint on `event_id` so two concurrent inserts cannot both claim the same completion event.',
      tags: ['databases', 'idempotency'],
    },
    {
      id: 'ch05-commit',
      term: 'Commit',
      definition:
        'To make the changes inside a database transaction permanent; before commit, changes are provisional and can be rolled back if the connection drops or fails.',
      example: 'Committing the idempotency claim row *before* triggering an external rerun so a crash produces no rerun rather than two.',
      tags: ['databases'],
    },
    {
      id: 'ch05-lease',
      term: 'Lease',
      definition:
        'A time-bounded claim on a piece of work or resource, after whose expiration another worker may treat the claim as abandoned and take it over.',
      example: 'Recording `claimed_at = now()` using the database clock so an unmarked claim older than 5 minutes can be reclaimed.',
      tags: ['concurrency', 'leases'],
    },
    {
      id: 'ch05-conditional-update',
      term: 'Conditional update',
      definition:
        'A database `UPDATE` whose `WHERE` clause verifies a precondition atomically as part of the write, requiring the caller to inspect the affected row count (`1` vs. `0`) to know if it won.',
      example: 'Taking over a lease with `WHERE id = $1 AND status IS NULL AND claimed_at < now() - interval \'5 minutes\'`.',
      tags: ['databases', 'concurrency'],
    },
    {
      id: 'ch05-transaction',
      term: 'Transaction',
      definition:
        'A group of database operations executed as a single all-or-nothing unit that either commits completely or rolls back completely.',
      example: 'Writing a workflow’s failed status and its outgoing completion event to an outbox table in one transaction.',
      tags: ['databases'],
    },
    {
      id: 'ch05-isolation-level',
      term: 'Isolation level',
      definition:
        'The database setting that controls which changes from concurrent transactions a transaction can observe and how strongly concurrent transactions are shielded from interfering.',
      example: 'PostgreSQL’s default `Read Committed` re-evaluates a waiting `UPDATE`’s `WHERE` clause against the newly committed row.',
      tags: ['databases', 'concurrency'],
    },
    {
      id: 'ch05-serializable',
      term: 'Serializable',
      definition:
        'The strictest SQL isolation level, guaranteeing concurrent transactions produce the same result as running them one at a time by aborting conflicting transactions with a serialization failure that the app must retry.',
      example: 'Preventing two concurrent 100th-redemption coupon checks from both succeeding when redemptions live in separate rows.',
      tags: ['databases', 'concurrency'],
    },
    {
      id: 'ch05-fencing-token',
      term: 'Fencing token',
      definition:
        'A monotonically increasing number (or timestamp) that advances each time a lock or lease changes hands, allowing storage or downstream services to reject stale writes from a previously paused holder.',
      example: 'Requiring a worker’s renewal or final completion `UPDATE` to match the exact `claimed_at` token it originally wrote.',
      tags: ['concurrency', 'leases'],
    },
    {
      id: 'ch05-transactional-outbox',
      term: 'Transactional outbox',
      definition:
        'A pattern in which a service writes outgoing events into an outbox table in the **same database transaction** as the state change, and a separate relay publishes them afterward (still at-least-once).',
      example: 'Committing the failed workflow row and an outbox row together so a crash never produces an orphaned event or a silently unannounced failure.',
      tags: ['messaging', 'databases'],
    },
    {
      id: 'ch05-visibility-timeout',
      term: 'Visibility timeout',
      definition:
        'The period during which a message queue (such as Amazon SQS) hides a received message from other consumers; if the worker does not delete it before expiry, the message becomes visible again for redelivery.',
      example: 'Leaving a conflicting message on the SQS queue rather than deleting it so another worker can reclaim an abandoned lease once the timeout passes.',
      tags: ['messaging', 'leases'],
    },
    {
      id: 'ch05-single-packet-attack',
      term: 'Single-packet attack',
      definition:
        'An HTTP/2 technique that pre-sends almost all of 20–30 requests and releases their final bytes in one TCP packet, compressing arrival jitter to ~1 ms to exploit narrow race windows.',
      example: 'Triggering multiple simultaneous single-use gift card redemptions against a check-then-update endpoint.',
      tags: ['security', 'concurrency'],
    },
    {
      id: 'ch05-toctou',
      term: 'Time-of-check to time-of-use',
      definition:
        'A race condition in which a program verifies a condition (such as a file path or balance) and later acts on it in a separate step, allowing an attacker or concurrent worker to alter state in between.',
      example: 'The `runc` container-breakout flaws, where an attacker redirected a file path via a symlink between verification and mount; fixed by operating through a single opened file descriptor.',
      aliases: ['TOCTOU'],
      tags: ['security', 'concurrency'],
    },
  ],
  topics: [
    {
      id: 'ch05-circleci-duplicates',
      title: 'CircleCI Postmortem & Why Duplicates Are Inevitable',
      summary:
        'How duplicate completion events snowballed into 33,135 reruns, why networks force at-least-once delivery, and what makes an operation idempotent.',
      relatedTermIds: [
        'ch05-postmortem',
        'ch05-race',
        'ch05-continuous-integration',
        'ch05-completion-event',
        'ch05-at-least-once',
        'ch05-idempotent',
      ],
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Incident: CircleCI Duplicate Workflows',
          text: 'A deploy introduced a shutdown **race** when multiple workflow jobs terminated concurrently, publishing duplicate **completion events**. Because automatic reruns trigger per event—and a failed rerun can itself emit duplicates—**38 projects spawned 33,135 duplicate workflows**, exhausting API and runner memory (1,100 jobs failed to start; 8,000 stuck canceling).',
        },
        {
          type: 'heading',
          text: 'Why Duplicates Happen Even Without Bugs',
        },
        {
          type: 'paragraph',
          text: 'Over a network, a sender waiting for an acknowledgment **cannot distinguish a lost request from a lost reply**. To avoid losing messages, senders retry—producing **at-least-once delivery** (explicitly documented by Amazon SQS standard queues and Stripe webhooks).',
        },
        {
          type: 'table',
          headers: ['Operation Type', 'Analogy', 'Effect of Running Twice', 'Examples'],
          rows: [
            ['**Idempotent**', 'Light switch (press ON)', 'Same final state as running once', 'Set `x = 10`; HTTP `PUT`, `DELETE`'],
            ['**Non-idempotent**', 'Click counter', 'Repeats side effect each time', 'Add `10` to balance; start a workflow rerun; charge a card'],
          ],
        },
      ],
    },
    {
      id: 'ch05-idempotency-ladder',
      title: 'The Idempotency & Atomic-Claim Ladder',
      summary:
        'Eliminating check-then-insert races with database unique constraints, choosing the right identifier, and deciding whether to commit before or after side effects.',
      relatedTermIds: [
        'ch05-idempotency-key',
        'ch05-unique-constraint',
        'ch05-commit',
        'ch05-transaction',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Recording handled IDs catches *sequential* duplicates, but **check-then-insert** breaks when two copies arrive together: both read "not found", both run the work, and both insert. The fix is collapsing check and write into one atomic database step using a **`UNIQUE` constraint** (`INSERT ... ON CONFLICT DO NOTHING`).',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Provisional Inserts & Transaction Errors in PostgreSQL',
          text: 'While Copy 1’s insert is uncommitted, PostgreSQL makes Copy 2 wait until Copy 1 commits (refusing Copy 2) or rolls back (letting Copy 2 proceed). Using `ON CONFLICT DO NOTHING` avoids raising a uniqueness error that would otherwise abort the entire PostgreSQL transaction block.',
        },
        {
          type: 'heading',
          text: 'Client Idempotency Key vs. Natural Domain ID',
        },
        {
          type: 'list',
          items: [
            '**Client-supplied idempotency key (e.g., Stripe API):** Distinguishes a network retry of *one* purchase from a customer intentionally buying the same item twice. Fails if a buggy publisher generates a fresh key per duplicate event—or if an attacker sends fresh keys to overrun a limit.',
            '**Natural domain ID (e.g., failed `workflow_run_id` or `gift_card_id`):** Shared across all copies by definition, catching duplicate publications and adversarial fresh-key retries alike.',
          ],
        },
        {
          type: 'heading',
          text: 'Commit-First vs. Work-First Crash Outcomes',
        },
        {
          type: 'table',
          headers: ['Order', 'Crash Between Steps', 'Database State', 'Side-Effect Outcome'],
          rows: [
            ['**Commit claim → Start work**', 'Worker dies before starting work', 'Claim row committed; future copies refused', '**0 executions** (milder: workflow stays failed; requires lease takeover to recover)'],
            ['**Start work → Commit claim**', 'Worker dies before committing', 'Insert rolled back; row vanishes', '**2 executions** (external side effect cannot be rolled back; next copy runs again)'],
          ],
          caption: 'For synchronous API requests (like card charges), also save the final status and body in the row when marking it done so retries receive the original response.',
        },
      ],
    },
    {
      id: 'ch05-leases-fencing-keys',
      title: 'Abandoned Claims, Leases, Fencing Tokens & Downstream Keys',
      summary:
        'Recovering from dead claim-holders safely with database-clock leases, conditional takeovers, queue visibility timeouts, fencing tokens, and end-to-end keys.',
      relatedTermIds: [
        'ch05-lease',
        'ch05-conditional-update',
        'ch05-isolation-level',
        'ch05-visibility-timeout',
        'ch05-fencing-token',
        'ch05-idempotency-key',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Committing a claim row first creates a new hazard: if the claiming worker crashes before marking the row done, the claim stays unmarked forever. Adding a **lease** (a timestamp written and compared using the **database’s clock `now()`**, never drifting worker clocks) lets another worker take over an expired, unmarked claim via a single **conditional update**:',
        },
        {
          type: 'code',
          language: 'sql',
          code: "UPDATE idempotency_record\nSET claimed_at = now()\nWHERE id = '7e0d'\n  AND status IS NULL\n  AND claimed_at < now() - interval '5 minutes'\nRETURNING claimed_at;",
          caption: 'Under PostgreSQL’s Read Committed isolation, a competing takeover waits, re-evaluates WHERE against the newly committed claimed_at, and updates 0 rows—the caller MUST check affected row count (0 is not an error).',
        },
        {
          type: 'list',
          items: [
            '**Never delete a conflicting queue message:** If a worker’s takeover updates `0` rows, it must leave the message on the queue until the row is marked processed. Deleting it destroys the only copy that could return after the SQS **visibility timeout** to recover a crashed claim-holder.',
            '**Lease renewal vs. GC pauses:** Renewing `claimed_at` keeps short leases from expiring on slow work—but a stop-the-world GC pause can outlast the lease. When the paused worker wakes, it still believes it owns the claim.',
            '**Fencing tokens:** Returning and checking the exact `claimed_at` (or monotonic token) on every renewal and final status update rejects stale writes from a paused worker.',
            '**Downstream idempotency keys close the boundary:** A database fencing token only guards your own table. If Worker 1 starts an external rerun and crashes before marking the row, Worker 2’s takeover will call the rerun service again—**only the downstream service honoring the same idempotency key** prevents the second rerun.',
          ],
        },
      ],
    },
    {
      id: 'ch05-multi-row-outbox',
      title: 'Multi-Row Invariants & Transactional Outbox',
      summary:
        'Enforcing limits that span many rows via counters or Serializable isolation, and solving the sender’s dual-write problem with a transactional outbox.',
      relatedTermIds: [
        'ch05-transaction',
        'ch05-conditional-update',
        'ch05-isolation-level',
        'ch05-serializable',
        'ch05-transactional-outbox',
        'ch05-at-least-once',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Beyond One Row: Multi-Row Limits',
        },
        {
          type: 'paragraph',
          text: 'A `UNIQUE` constraint or conditional update guards a **single row**. When a rule spans many rows—such as a coupon limited to 100 total redemptions stored as individual rows—two concurrent requests can both count 99 rows and insert the 100th and 101st.',
        },
        {
          type: 'table',
          headers: ['Pattern', 'How It Enforces the 100-Use Cap', 'Operational Requirement'],
          rows: [
            ['**Counter row + conditional update**', 'Maintain `redemption_count` on the coupon row and run `UPDATE coupons SET redemption_count = redemption_count + 1 WHERE id = $1 AND redemption_count < 100`.', 'Check affected row count (`1` = allowed, `0` = limit reached).'],
            ['**`Serializable` isolation level**', 'Database detects conflicting read/write schedules and aborts one transaction with a serialization error.', 'Application **must implement a retry loop** for serialization failures.'],
          ],
        },
        {
          type: 'heading',
          text: 'The Sender’s Dual-Write Problem: Transactional Outbox',
        },
        {
          type: 'paragraph',
          text: 'A sender updating its database *and* publishing an event performs two separate steps and can crash between them (publishing an event for an uncommitted failure, or committing a failure without ever publishing).',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Transactional Outbox Still Needs Idempotent Receivers',
          text: 'Writing the state change and the outgoing event into an **outbox table in the same database transaction** guarantees atomicity (both commit or neither does). However, the separate **relay** process that reads the outbox and publishes to the queue can crash *after* publishing and *before* marking the outbox row sent—meaning it still delivers **at-least-once**.',
        },
      ],
    },
    {
      id: 'ch05-ai-concurrency-briefs',
      title: 'AI Concurrency Blind Spots & Cross-Layer Briefs',
      summary:
        'Why LLMs miss concurrency hazards unless tested under contention, and how Kraken, the Single-Packet Attack, and runc share the same check-then-act failure shape.',
      relatedTermIds: [
        'ch05-race',
        'ch05-commit',
        'ch05-single-packet-attack',
        'ch05-toctou',
        'ch02-memory-file',
        'ch01-agent',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'In the 2026 CONCUR benchmark across 23 models checked with a model checker, **race conditions and deadlocks** were the most frequent concurrency errors—even when prompts explicitly asked for concurrency. Ordinary queue-consumer prompts rarely mention simultaneous duplicates at all. Put receiver rules (unique constraint, conditional takeover, downstream key) in `CLAUDE.md`, **and** enforce them with automated tests that fire concurrent duplicate events repeatedly while killing workers mid-flight.',
        },
        {
          type: 'heading',
          text: 'Same Shape Across Three Real-World Briefs',
        },
        {
          type: 'table',
          headers: ['Incident / Brief', 'Failure Mechanism', 'Architectural Fix'],
          rows: [
            ['**Kraken** (~$3M withdrawn)', 'Credited deposits *before* completion so users could trade early—and let them withdraw before settlement (no race; acting before commit).', '**Commit before irreversible side effects:** never allow external withdrawal until the backing deposit has cleared.'],
            ['**Single-Packet Attack** (~1 ms HTTP/2 burst)', 'Pre-sends 20–30 HTTP/2 requests and completes them in one TCP packet, hitting ~1 ms check-then-act race windows.', 'Client idempotency keys fail against attackers sending fresh keys; enforce a `UNIQUE` constraint on the **domain ID** (e.g., `gift_card_id`) or a conditional update.'],
            ['**`runc` container breakouts** (filesystem TOCTOU)', 'Checked a file path (e.g., `/dev/null`), then mounted/wrote by path in a second step—letting an attacker swap a symlink in between.', 'Filesystems cannot merge check+mount into SQL; open the file **once** and perform both check and mount through the same **file descriptor**.'],
          ],
        },
      ],
    },
  ],
  problems: [
    {
      id: 'ch05-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'In the CircleCI incident, why did a single workflow shutdown race escalate into **33,135 duplicate workflows** across 38 projects?',
      choices: [
        'CircleCI’s database rolled back all completed jobs and replayed them from backup.',
        'The shutdown race published duplicate completion events, starting a rerun per copy—and each failed rerun could trigger the same race and emit more duplicates.',
        'Customers manually clicked rerun thousands of times because the dashboard lagged.',
        'The message queue lost completion events, causing clients to switch to synchronous polling.',
      ],
      answer: 1,
      explanation:
        'Starting a rerun is **not idempotent**. Each duplicate completion event spawned another workflow, and because a rerun is itself a workflow, any rerun failing under the same shutdown race published fresh duplicate completion events—creating a cascade.',
      tags: ['postmortem', 'idempotency'],
    },
    {
      id: 'ch05-p2',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A worker inserts a row into `idempotency_record`, triggers an external payment charge, and **crashes before committing** the database transaction. What happens next when the message is redelivered?',
      choices: [
        'The database rolls back both the insert and the external payment charge, so the redelivery succeeds cleanly.',
        'The insert remains committed, so the redelivery is rejected and the customer is never charged.',
        'The database rolls back the provisional insert, the external charge still went through, and the redelivered message inserts a fresh row and **charges the customer a second time**.',
        'PostgreSQL converts the uncommitted row into an expired lease automatically.',
      ],
      answer: 2,
      hint: 'Can a database rollback undo a side effect that already happened in another system?',
      explanation:
        'Database rollbacks only undo changes inside the database—never external side effects. Starting external work before committing the claim row causes **duplicate execution** on crash; committing the claim first produces the milder failure (0 executions until lease takeover).',
      tags: ['commit', 'idempotency'],
    },
    {
      id: 'ch05-p3',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Two workers pull duplicate copies of an event from an Amazon SQS queue. Worker 1 inserts the claim row and commits. Worker 2’s `INSERT ... ON CONFLICT DO NOTHING` affects `0` rows, and its conditional takeover also affects `0` rows (claim is still fresh). What should Worker 2 do with its SQS message?',
      choices: [
        'Delete the SQS message immediately so it does not waste compute.',
        'Leave the message on the queue (do not delete it) until the row is marked processed, letting the visibility timeout redeliver it later if Worker 1 dies.',
        'Force-update `status = \'processed\'` so no other worker wastes time on it.',
        'Drop the `UNIQUE` constraint and start the rerun as a backup.',
      ],
      answer: 1,
      explanation:
        'Worker 2 cannot know whether Worker 1 will finish or crash before starting work. Deleting the message permanently removes the trigger needed to take over an abandoned lease after the timeout; leaving it on the queue lets SQS redeliver it once the **visibility timeout** expires.',
      tags: ['visibility-timeout', 'leases'],
    },
    {
      id: 'ch05-p4',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'Two workers race to take over an expired lease using a PostgreSQL conditional `UPDATE` under default **Read Committed** isolation. Which statements are true? Select all that apply.',
      context: [
        {
          type: 'code',
          language: 'sql',
          code: "UPDATE idempotency_record\nSET claimed_at = now()\nWHERE id = '7e0d'\n  AND status IS NULL\n  AND claimed_at < now() - interval '5 minutes';",
        },
      ],
      choices: [
        'The second worker’s `UPDATE` waits for the first worker’s transaction to commit or roll back.',
        'If the first worker commits, PostgreSQL re-evaluates the second worker’s `WHERE` clause against the updated row and updates `0` rows.',
        'Updating `0` rows raises a SQL error in PostgreSQL, automatically aborting the second worker.',
        'Using `now()` inside SQL avoids clock-skew bugs between worker servers.',
      ],
      answers: [0, 1, 3],
      hint: 'Check what PostgreSQL treats as an error when an `UPDATE` matches no rows.',
      explanation:
        'Under Read Committed, the waiting `UPDATE` blocks until the first commits/rolls back, then rechecks `WHERE` against the committed row (A, B). Using the database clock `now()` prevents worker clock skew (D). Updating `0` rows is **not an error** in PostgreSQL (C is false)—application code must explicitly check the affected row count.',
      tags: ['conditional-update', 'isolation-level', 'databases'],
    },
    {
      id: 'ch05-p5',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'A worker holding a renewed lease freezes during a long garbage-collection pause, another worker takes over the lease, and the first worker resumes believing it still holds the claim. What monotonically increasing value (described by Martin Kleppmann) should accompany every write so stale updates from the paused worker are refused?',
      acceptedAnswers: [
        'fencing token',
        'a fencing token',
        'fencing tokens',
      ],
      hint: 'Even `claimed_at` returned by the database can serve this role inside your own table.',
      explanation:
        'A **fencing token** increases every time a lease/lock changes hands so storage or downstream services can reject writes carrying an older token from a paused worker.',
      tags: ['fencing-token', 'leases'],
    },
    {
      id: 'ch05-p6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'An attacker uses an HTTP/2 **single-packet attack** to send 25 simultaneous requests to redeem the same single-use gift card, attaching a brand-new `Idempotency-Key` header to each request. Which defense actually stops the exploit?',
      choices: [
        'Requiring a client-generated `Idempotency-Key` header with a `UNIQUE` constraint on `idempotency_key`.',
        'Enforcing a `UNIQUE` constraint on the **natural domain ID** (`gift_card_id`) in the redemptions table (or a conditional `UPDATE` checking `redeemed = false` and verifying 1 row updated).',
        'Checking `SELECT redeemed FROM gift_cards WHERE id = $1` before running `UPDATE gift_cards SET redeemed = true`.',
        'Switching from HTTP/2 to HTTP/1.1 without changing the database logic.',
      ],
      answer: 1,
      explanation:
        'A client-supplied idempotency key fails against attackers because they simply send a fresh key per request. The constraint must bind to the **natural domain ID** (`gift_card_id`)—or use a single conditional `UPDATE` with row-count check—so the database eliminates the race window completely.',
      tags: ['single-packet-attack', 'idempotency', 'security'],
    },
    {
      id: 'ch05-p7',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'A promotional coupon may be redeemed at most **100 times total**, with each redemption stored as its own row in a `redemptions` table. Which designs reliably prevent 101+ redemptions under concurrent load? Select all that apply.',
      choices: [
        'Adding a `UNIQUE` constraint on `redemptions(redemption_id)`.',
        'Maintaining a `redemption_count` column on the `coupons` row and incrementing it with `WHERE redemption_count < 100` while checking that 1 row changed.',
        'Running the `COUNT(*)` and `INSERT` inside a PostgreSQL `Serializable` transaction paired with an application retry loop on serialization failure.',
        'Running `SELECT COUNT(*)` followed by `INSERT` under default `Read Committed` isolation.',
      ],
      answers: [1, 2],
      hint: 'A single-row `UNIQUE` constraint cannot count across 100 distinct rows.',
      explanation:
        'Multi-row invariants can be enforced either by collapsing the invariant onto one row with a **counter + conditional update** (B), or by running under **`Serializable` isolation with a retry loop** (C). A unique constraint on `redemption_id` (A) only prevents duplicate IDs, not 101 distinct IDs, and `Read Committed` (D) allows two concurrent transactions to both count 99.',
      tags: ['serializable', 'conditional-update', 'concurrency'],
    },
    {
      id: 'ch05-p8',
      type: 'true-false',
      difficulty: 'easy',
      prompt:
        'True or False: Once a sender implements the **transactional outbox** pattern, downstream event receivers no longer need to be idempotent because each event is guaranteed to be delivered exactly once.',
      answer: false,
      hint: 'What happens if the relay process crashes right after publishing to the queue?',
      explanation:
        'False. The transactional outbox guarantees the database change and outbox row commit atomically (eliminating dual-write loss/orphans), but the separate **relay** can crash *after* publishing an event and *before* marking the outbox row sent—so delivery remains **at-least-once** and receivers must still be idempotent.',
      tags: ['transactional-outbox', 'messaging'],
    },
    {
      id: 'ch05-p9',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'The `runc` container-breakout flaws were filesystem **TOCTOU** races where an attacker swapped a path for a symlink between verification and mount. Why did the fix use an opened **file descriptor** instead of a database-style conditional write?',
      choices: [
        'Linux filesystems cannot perform atomic path-check-and-mount in one step, whereas an opened file descriptor remains bound to the exact verified file object even if the path is redirected afterward.',
        'File descriptors automatically roll back failed container startups like SQL transactions.',
        'File descriptors run inside a `Serializable` kernel isolation level.',
        'Path checks only fail when HTTP/2 single-packet attacks are used.',
      ],
      answer: 0,
      explanation:
        'Unlike a database `UNIQUE` constraint or conditional `UPDATE`, a filesystem generally cannot merge checking a path and mounting/writing to it into one call. Opening the file once and both validating and mounting through its **file descriptor** eliminates the TOCTOU window.',
      tags: ['toctou', 'security'],
    },
    {
      id: 'ch05-p10',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Design an **end-to-end idempotent event consumer** that reads failed-workflow completion events from an SQS queue and calls an external Rerun Service. Detail how you prevent duplicate reruns across (1) simultaneous duplicates, (2) a worker crash after claiming, (3) a GC-paused worker waking up late, and (4) a crash right after calling the Rerun Service.',
      modelAnswer:
        '1. **Simultaneous duplicates:** Use the failed `workflow_run_id` (natural domain ID) with a `UNIQUE` constraint in `idempotency_record`. Claim via `INSERT ... ON CONFLICT DO NOTHING` storing `claimed_at = now()` (DB clock) and **commit before calling the Rerun Service**.\n2. **Worker crash after claiming:** Treat `claimed_at` as a **lease**. If `INSERT` affects 0 rows, run a single **conditional `UPDATE`** (`WHERE id = $1 AND status IS NULL AND claimed_at < now() - interval \'5 min\' RETURNING claimed_at`) and check that 1 row changed. If 0 rows changed and `status IS NULL`, **do not delete the SQS message**—let SQS visibility timeout redeliver it later.\n3. **GC-paused worker:** Use the returned `claimed_at` (or monotonic counter) as a **fencing token** on all lease renewals and the final `SET status = \'processed\'` update (`WHERE id = $1 AND claimed_at = $token`), aborting if 0 rows update.\n4. **Crash after calling Rerun Service:** Pass `workflow_run_id` as an **idempotency key** to the Rerun Service so even if a takeover occurs after the first call succeeded, the downstream service refuses a second rerun. Only delete the SQS message once the row is marked processed.',
      rubric: [
        'Uses a natural domain ID + `UNIQUE` constraint (`ON CONFLICT DO NOTHING`) and commits the claim before external work.',
        'Recovers abandoned claims with a DB-clock lease, conditional `UPDATE` checking affected row count, and keeps conflicting messages on the queue (visibility timeout).',
        'Guards renewals and completion marks with a fencing token (`claimed_at` / monotonic token) against GC-paused workers.',
        'Passes the event’s identifier as a downstream idempotency key to the external Rerun Service to close the cross-system gap.',
      ],
      explanation:
        'Every layer closes a specific gap: DB constraints stop concurrent races, leases recover dead workers, fencing tokens block zombies inside your DB, and downstream idempotency keys close the final boundary across systems.',
      tags: ['idempotency', 'leases', 'fencing-token', 'architecture'],
    },
  ],
  flashcards: [
    {
      id: 'ch05-f1',
      front: 'Compare crash outcomes for **commit-first** vs. **work-first** when claiming a non-idempotent job.',
      back: '- **Commit claim → Do work:** Crash leaves claim committed → **0 executions** (milder; recoverable via lease expiration).\n- **Do work → Commit claim:** Crash rolls back DB row, *cannot* undo external work → next copy runs again → **2 executions**.',
      tags: ['commit', 'idempotency'],
    },
    {
      id: 'ch05-f2',
      front: 'When should you deduplicate on a **client idempotency key** vs. a **natural domain ID**?',
      back: '- **Client idempotency key:** Distinguishes a retry from a genuinely distinct repeat (e.g., buying the same item twice on Stripe).\n- **Natural domain ID:** Required when a buggy sender might assign fresh keys to duplicate events, or when an attacker can send fresh keys to bypass a limit (e.g., `workflow_run_id`, `gift_card_id`).',
      tags: ['idempotency'],
    },
    {
      id: 'ch05-f3',
      front: 'Why is **lease renewal** alone insufficient to prevent duplicate work, and what closes the gap?',
      back: 'A stop-the-world **GC pause** can outlast the lease; another worker takes over, and the paused worker resumes believing it still holds the claim.\n\n**Fix:** Pair leases with a **fencing token** (checked on every renewal/mark) inside your DB, plus a **downstream idempotency key** across external service boundaries.',
      tags: ['leases', 'fencing-token'],
    },
    {
      id: 'ch05-f4',
      front: 'What does the **transactional outbox** guarantee, and what does it **not** guarantee?',
      back: '- **Guarantees:** The state change and outgoing event record commit atomically together (no orphaned events or silently dropped announcements).\n- **Does NOT guarantee:** Exactly-once delivery—the separate relay can crash after publishing and before marking sent, so **receivers must still be idempotent**.',
      tags: ['transactional-outbox'],
    },
    {
      id: 'ch05-f5',
      front: 'How do you eliminate check-then-act (TOCTOU) races across 3 layers: single DB row, multi-row invariant, and OS filesystem?',
      back: '1. **Single DB row:** `UNIQUE` constraint (`ON CONFLICT DO NOTHING`) or single conditional `UPDATE` + check affected row count.\n2. **Multi-row cap:** Counter column + conditional `UPDATE`, or `Serializable` isolation + retry loop.\n3. **OS filesystem (`runc`):** Open the file once and perform both validation and mount/write through the **same file descriptor**.',
      tags: ['toctou', 'concurrency'],
    },
  ],
});
