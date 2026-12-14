import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch06',
  number: 6,
  title: 'Three of Five',
  summary:
    'Correlated failures and Raft quorum placement math, CAP and PACELC tradeoffs, leader election and heartbeat blind spots, read-replica lag and session guarantees, and delete-not-stop drills.',
  terms: [
    {
      id: 'ch06-distributed-system',
      term: 'Distributed system',
      definition:
        'Software that runs across multiple computers coordinating over a network to work together as one system.',
      example: 'A five-node Raft cluster or a primary database paired with read replicas.',
      tags: ['distributed-systems'],
    },
    {
      id: 'ch06-matching-engine',
      term: 'Matching engine',
      definition:
        'The core exchange component that maintains the book of open orders and pairs buy orders with compatible sell orders into trades.',
      example: 'Coinbase running its matching engine on a five-node Raft cluster so open orders stay replicated.',
      tags: ['distributed-systems', 'postmortem'],
    },
    {
      id: 'ch06-cluster',
      term: 'Cluster',
      definition:
        'A group of computers cooperating as a single system, such as five nodes maintaining replicated copies of the same state.',
      example: 'A five-member etcd or Raft cluster storing shared state.',
      tags: ['distributed-systems'],
    },
    {
      id: 'ch06-leader',
      term: 'Leader',
      definition:
        'In Raft, the single elected cluster member that receives every change and replicates it to the followers.',
      example: 'The leader saving a new order to disk and sending it to four followers before committing once a majority agrees.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-follower',
      term: 'Follower',
      definition:
        'In Raft, a cluster member that receives replicated changes from the leader, persists them, and votes in leader elections.',
      example: 'Four followers receiving order updates and heartbeats from the matching-engine leader.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-quorum',
      term: 'Quorum',
      definition:
        'The minimum number of cluster members that must agree before a change takes effect or a new leader is elected; in Raft, a strict majority: `floor(n/2) + 1`.',
      example: 'A 5-node cluster has a quorum of 3, tolerating up to 2 failures; losing 3 nodes halts all writes and self-repair.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-data-hall',
      term: 'Data hall',
      definition:
        'A room inside a data center housing racks of physical servers that share local cooling and infrastructure.',
      example: 'A chiller failure overheating a single data hall in `us-east-1` and triggering safety rack shutdowns.',
      tags: ['infrastructure'],
    },
    {
      id: 'ch06-correlated-failure',
      term: 'Correlated failure',
      definition:
        'A failure in which a single root cause takes down multiple computers simultaneously because they share a building, power, cooling, network, cluster, or software bug.',
      example: 'Co-locating all 5 Raft nodes in one building—or running the same faulty startup code on every node.',
      tags: ['reliability', 'infrastructure'],
    },
    {
      id: 'ch06-availability-zone',
      term: 'Availability zone',
      definition:
        'One or more discrete data centers within a cloud region with independent power, cooling, and networking—far enough apart (up to ~60 miles) to isolate local disasters, yet close enough for single-digit millisecond latency.',
      example: 'Spreading a 5-node Raft cluster 2-2-1 across three availability zones so losing any single zone preserves a quorum of 3.',
      aliases: ['AZ'],
      tags: ['infrastructure', 'placement'],
    },
    {
      id: 'ch06-cap-theorem',
      term: 'CAP theorem',
      definition:
        'The theorem that during a network **partition**, a replicated data system must sacrifice either **consistency** (every read sees the latest completed write) or **availability** (every request to a working node returns a non-error response).',
      example: 'Coinbase’s two surviving nodes refused all orders instead of risking double-filling orders on both sides of a split—choosing consistency over availability.',
      tags: ['consistency', 'distributed-systems'],
    },
    {
      id: 'ch06-partition',
      term: 'Partition',
      definition:
        'A network split that prevents some running computers in a cluster from communicating with the others.',
      example: 'A 43-second East Coast network break isolating GitHub’s East Coast databases from its West Coast Orchestrator nodes.',
      aliases: ['network partition'],
      tags: ['distributed-systems'],
    },
    {
      id: 'ch06-heartbeat',
      term: 'Heartbeat',
      definition:
        'In Raft, a short periodic message sent by the leader to its followers to signal that it is still alive and suppress new elections.',
      example: 'etcd’s leader sending heartbeats every 100 ms by default so followers keep resetting their election timers.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-election-timeout',
      term: 'Election timeout',
      definition:
        'The randomized countdown each Raft follower resets whenever a leader heartbeat arrives; if it expires, the follower votes for itself and starts a leader election.',
      example: 'etcd randomizing each follower’s wait between 1,000 ms and 2,000 ms (`1×`–`2×`) to prevent simultaneous tie votes.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-term',
      term: 'Term',
      definition:
        'In Raft, a monotonically increasing integer identifying an election era with at most one leader; seeing a higher term forces a stale leader to step down.',
      example: 'A briefly cut-off leader discovering a higher term number upon reconnecting and stepping down immediately.',
      tags: ['raft', 'consensus'],
    },
    {
      id: 'ch06-pacelc',
      term: 'PACELC',
      definition:
        'Daniel Abadi’s extension of CAP: if there is a **Partition (P)**, trade **Availability (A)** vs. **Consistency (C)**; **Else (E)**, during normal operation, trade **Latency (L)** vs. **Consistency (C)**.',
      example: 'A synchronous Raft cluster is `PC/EC`: it refuses minority writes during a partition and waits for quorum disk writes on every normal request.',
      tags: ['consistency', 'tradeoffs'],
    },
    {
      id: 'ch06-latency',
      term: 'Latency',
      definition:
        'The elapsed time between sending a request and receiving its answer.',
      example: 'Cross-AZ synchronous replication adds a few milliseconds of latency to every write compared to single-building placement.',
      tags: ['performance', 'tradeoffs'],
    },
    {
      id: 'ch06-primary',
      term: 'Primary',
      definition:
        'The single database copy that accepts all writes in a primary-replica architecture and streams changes to read replicas.',
      example: 'Routing a user’s reads to the primary briefly—or tracking its log position—so they see their own update.',
      aliases: ['primary database'],
      tags: ['databases', 'replication'],
    },
    {
      id: 'ch06-read-replica',
      term: 'Read replica',
      definition:
        'A database copy that asynchronously receives changes from the primary after they occur and serves read queries to offload read traffic.',
      example: 'A lagging read replica returning an old feature-flag value after a customer just saved a change to the primary.',
      aliases: ['replica', 'standby'],
      tags: ['databases', 'replication'],
    },
    {
      id: 'ch06-eventual-consistency',
      term: 'Eventual consistency',
      definition:
        'The guarantee that once writes stop, all replicas will eventually converge to the latest value—with no promise on how quickly.',
      example: 'PostgreSQL hot standbys and Aurora replicas normally lag <100 ms, but can fall minutes or hours behind during heavy write spikes or long queries.',
      tags: ['consistency', 'replication'],
    },
    {
      id: 'ch06-read-your-writes',
      term: 'Read-your-writes',
      definition:
        'A per-user session guarantee ensuring that after a user modifies data, their own subsequent reads always reflect that modification.',
      example: 'A student who drops a class never seeing that class still listed upon reloading the schedule page.',
      aliases: ['read-after-write consistency'],
      tags: ['consistency', 'session-guarantees'],
    },
    {
      id: 'ch06-monotonic-reads',
      term: 'Monotonic reads',
      definition:
        'A per-user session guarantee ensuring that once a user observes a newer value, subsequent reads never jump backward to an older version.',
      example: 'Keeping a user pinned to the same replica (or checking log positions) so a second page refresh never reverts to stale data.',
      tags: ['consistency', 'session-guarantees'],
    },
  ],
  topics: [
    {
      id: 'ch06-coinbase-correlated',
      title: 'Coinbase Postmortem & Correlated Failures',
      summary:
        'How a single-building chiller failure broke a 5-node Raft quorum, exposed a shared startup bug, and illustrates quorum placement math.',
      relatedTermIds: [
        'ch06-matching-engine',
        'ch06-cluster',
        'ch06-leader',
        'ch06-follower',
        'ch06-quorum',
        'ch06-data-hall',
        'ch06-correlated-failure',
        'ch06-availability-zone',
        'ch05-postmortem',
      ],
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Incident: Coinbase Matching Engine (~8 Hours Degraded)',
          text: 'Coinbase deliberately placed all 5 Raft matching-engine VMs inside one `us-east-1` building (an AWS cluster placement group) to avoid cross-AZ latency. A **chiller failure** overheated a data hall: first an AWS managed-Kafka defect stalled fee/quote services; two hours later AWS terminated **3 of the 5** matching-engine nodes, breaking the quorum of 3. Recovery stalled further because **shared startup code** required DNS resolution for all 5 original nodes—requiring an emergency patch before rebuilding quorum by hand.',
        },
        {
          type: 'heading',
          text: 'Quorum & Placement Math',
        },
        {
          type: 'paragraph',
          text: 'A Raft cluster of `n` members requires a strict majority **quorum** of `floor(n/2) + 1` (the leader counts toward the majority). Clusters use **odd sizes** because adding a 4th node raises quorum from 2 to 3, surviving **no more failures** than 3 nodes (both tolerate only 1 failure). Extra copies protect against correlated failures *only* if they do not share the failing boundary.',
        },
        {
          type: 'table',
          headers: ['5-Node Layout', 'Worst Single-AZ Loss', 'Remaining Nodes', 'Quorum (3) Survives?'],
          rows: [
            ['**5 in 1 building** (Coinbase)', 'Up to 5 lost', '0–2', '**No** — single building/hall takes out quorum'],
            ['**3-2 across 2 AZs**', 'AZ with 3 fails', '2', '**No** — losing the larger AZ breaks quorum'],
            ['**2-2-1 across 3 AZs**', 'Any AZ fails (max 2 lost)', '3 or 4', '**Yes** — survives loss of any single AZ'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Brief: Google Cloud Paris Spanner',
          text: 'A cooling leak and battery fire forced an entire Paris data center offline. Google’s regional Spanner metadata store had 3 copies intended to sit 1 per building—but a misconfiguration placed **2 of 3 copies in the same building** (across two different machine clusters). Checking only "different clusters" missed the shared building, costing quorum region-wide.',
        },
      ],
    },
    {
      id: 'ch06-cap-pacelc-placement',
      title: 'CAP, PACELC & Placement Tradeoffs',
      summary:
        'Why "pick 2 of 3" misleads, strict CAP availability, PACELC’s normal-operation latency cost, and the three ways to place a replicated service.',
      relatedTermIds: [
        'ch06-cap-theorem',
        'ch06-partition',
        'ch06-pacelc',
        'ch06-latency',
        'ch06-quorum',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Eric Brewer warned that summing CAP up as "pick two of three" is misleading: networks **will** partition, so you cannot omit P—and when the network is healthy, you do not have to choose between C and A. During a partition, however, a minority side cannot tell dead peers from cut-off peers. In CAP, **Availability** is strict: returning `503 Try again later` means the node is up, **not** available.',
        },
        {
          type: 'paragraph',
          text: 'Daniel Abadi’s **PACELC** adds what happens when the network is *whole*: replicated systems still trade **Latency (L)** against **Consistency (C)**. Coinbase’s Raft cluster is **`PC/EC`**—it sacrifices availability during a split (refusing orders on the minority side so an order cannot be filled twice) and pays quorum-replication latency on every write.',
        },
        {
          type: 'heading',
          text: 'Three Placement Architectures Compared',
        },
        {
          type: 'table',
          headers: ['Architecture', 'Normal Write Latency', 'Survives Building/AZ Loss?', 'Key Failure Risk'],
          rows: [
            ['**1. Single building (5 nodes)**', 'Lowest (sub-ms LAN)', 'No', 'Correlated building failure kills quorum (Coinbase, May 2026)'],
            ['**2. 3-AZ synchronous quorum (2-2-1)**', 'Higher (+few ms cross-AZ hop on every write)', 'Yes (automatic)', 'Paid on every write even when healthy'],
            ['**3. Home cluster + async remote standby**', 'Lowest (home does not wait for remote)', 'Yes (via failover)', '**Split writes / lost tail writes on failover** (GitHub Oct 2018: 43 s split → Orchestrator Raft failover to West Coast → 954 uncopied East writes → 24 h 11 m reconciliation)'],
          ],
        },
      ],
    },
    {
      id: 'ch06-raft-elections-heartbeats',
      title: 'Raft Elections, Heartbeats & Stale Leaders',
      summary:
        'How randomized election timeouts break ties, the two opposite heartbeat blind spots, and how terms plus majority checks prevent stale reads.',
      relatedTermIds: [
        'ch06-leader',
        'ch06-follower',
        'ch06-heartbeat',
        'ch06-election-timeout',
        'ch06-term',
        'ch06-quorum',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Every Raft write flows through the **leader**, which sends periodic **heartbeats** (e.g., every 100 ms in etcd). Followers reset an **election timeout** on each heartbeat. To prevent simultaneous ties, Raft randomizes each follower’s timeout across a range (e.g., `1×`–`2×`, or 1,000–2,000 ms in etcd): one follower times out first, votes for itself, and collects a majority of votes.',
        },
        {
          type: 'heading',
          text: 'Two Opposite Heartbeat Blind Spots',
        },
        {
          type: 'table',
          headers: ['Failure Mode', 'What Happens', 'Why Heartbeats Mislead'],
          rows: [
            ['**Working leader, briefly cut off**', 'Leader’s network drops for 2,500 ms (>2,000 ms max timeout); followers elect a replacement unnecessarily.', 'Followers only observe silence; raising the timeout shields brief blips but **lengthens real failover downtime**.'],
            ['**Stuck leader, still beating**', 'Leader’s disk stalls (1 min/write), making the cluster effectively unavailable—yet followers **never** replace it.', 'Sending heartbeats does not wait on disk I/O. **Raising election timeout does nothing** to fix a stuck leader.'],
          ],
          caption: 'Brief — Roblox (73 h outage): Consul kept a Raft quorum and elected leaders, but resource contention + log free-space bugs made leaders too slow to serve while still sending heartbeats; sharing one Consul cluster across workloads created a correlated failure.',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Preventing Stale Leaders & Stale Reads',
          text: 'Every election increments the **term** number; a deposed leader steps down as soon as it sees a higher term. However, a cut-off leader that has not yet heard a higher term could serve stale data locally—so Raft requires any read that must be current to **confirm leadership with a majority** before answering.',
        },
      ],
    },
    {
      id: 'ch06-replicas-session-guarantees',
      title: 'Primary + Read Replicas & Session Guarantees',
      summary:
        'How asynchronous replica lag breaks read-your-writes and monotonic reads, and how log-position routing outperforms brittle time windows.',
      relatedTermIds: [
        'ch06-primary',
        'ch06-read-replica',
        'ch06-eventual-consistency',
        'ch06-read-your-writes',
        'ch06-monotonic-reads',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Many databases avoid quorum latency by sending all writes to one **primary** and offloading reads to asynchronous **read replicas**. Replicas are **eventually consistent**: lag is normally <100 ms, but spikes under heavy write bursts or long-running queries.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Brief: Harness Feature Flags (39 min)',
          text: 'A long-running query stalled one read replica far behind the primary. Customers saved feature-flag updates successfully, reloaded, and saw the **old values** (losing **read-your-writes**). No replication-lag alert was enabled. In security-sensitive paths (like permission revocation), reading a stale replica can grant revoked access.',
        },
        {
          type: 'heading',
          text: 'Comparing Consistency Defenses',
        },
        {
          type: 'table',
          headers: ['Technique', 'Guarantee Provided', 'Strengths & Weaknesses'],
          rows: [
            ['**Short primary window** (e.g., 5 s after write)', 'Best-effort read-your-writes', 'Simple, but **fragile**: fails whenever lag exceeds the window (e.g., 8 s lag during peak traffic).'],
            ['**Log-position reads** (e.g., wait for change #5,120)', 'Reliable **read-your-writes**', 'Routes to any replica that has applied ≥ the user’s write log position (or waits/falls back to primary); immune to lag spikes.'],
            ['**Sticky replica per user**', '**Monotonic reads**', 'User stays on one replica so time never jumps backward across replicas; does not alone guarantee read-your-writes.'],
            ['**Lag monitoring + eviction** (e.g., `ReplicaLag`)', 'Operational safety net', 'Alerts engineers and removes lagging replicas from read rotation automatically.'],
            ['**Managed strong consistency** (Amazon S3, Google Spanner)', 'Global read-after-write / external consistency', 'Service coordinates copies internally so application code treats it as a single copy.'],
          ],
          caption: 'Note: read-your-writes and monotonic reads are per-user session guarantees—another user (e.g., an advisor) may still see a lagging view.',
        },
      ],
    },
    {
      id: 'ch06-verifying-resilience-ai',
      title: 'Verifying Resilience & The AI Angle',
      summary:
        'Auditing actual runtime placement, why recovery drills must delete rather than stop nodes, and guarding against LLM distributed-systems blind spots.',
      relatedTermIds: [
        'ch06-distributed-system',
        'ch06-correlated-failure',
        'ch06-quorum',
        'ch06-availability-zone',
        'ch03-hook',
        'ch03-skill',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Two Operational Verification Habits',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Verify *actual* runtime placement continuously:** Replacement nodes after failures can land in an already-occupied zone. Run a script at every deploy *and* on a schedule querying the cloud provider for each member’s **zone and physical building**, failing if losing any single zone/building leaves fewer than quorum.',
            '**Drill quorum recovery by *deleting*—not stopping—nodes:** A stopped VM retains its DNS name and disk, so Coinbase’s faulty 5-node startup lookup would have **passed** a stop-only drill. Delete 3 of 5 members (disks included), restore using only written runbooks, and verify the service actually serves traffic afterward.',
          ],
        },
        {
          type: 'heading',
          text: 'The AI Angle: Distributed Systems Expose Model Gaps',
        },
        {
          type: 'paragraph',
          text: 'Strong performance on ordinary coding benchmarks does not predict distributed-systems reliability. In **DDBench** (60 real bugs across 13 open-source distributed systems), six models that clustered within **7 points** on SWE-bench Verified spread across **58 percentage points** (**9.7% to 67.7%**) on the 31 hardest distributed bugs. Agents also routinely write single-machine assumptions (write-then-read expecting zero lag) and edit cluster configs without seeing runtime placement.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Three-Layer Enforcement for Agent Config Edits',
          text: '1. **Project Skill** (advisory): Auto-loads replication/placement rules when editing DB/cluster configs.\n2. **`PreToolUse` Hook** (deterministic on edits): Parses the declared layout before applying an edit and blocks any config that puts ≥3 of 5 nodes in one zone.\n3. **Deploy + Scheduled Pipeline Check** (ground truth): Audits where instances *actually* run in cloud infrastructure—the only check the agent cannot bypass and that catches post-deploy drift.',
        },
      ],
    },
  ],
  problems: [
    {
      id: 'ch06-p1',
      type: 'multi-select',
      difficulty: 'easy',
      prompt:
        'Which of the following statements about Raft **quorums** and **availability-zone placement** are true? Select all that apply.',
      choices: [
        'A 4-node Raft cluster requires a quorum of 3 and tolerates only 1 node failure—the exact same failure tolerance as a 3-node cluster.',
        'A 5-node cluster placed **3-2 across two AZs** keeps its quorum no matter which single AZ fails.',
        'A 5-node cluster placed **2-2-1 across three AZs** keeps its quorum when any single AZ fails.',
        'In a 5-node Raft cluster, the leader counts toward the quorum of 3, so it needs only 2 followers to persist a write.',
      ],
      answers: [0, 2, 3],
      hint: 'Compute `floor(n/2) + 1` and subtract the largest single-zone count.',
      explanation:
        'Quorum is `floor(n/2) + 1`: for `n = 4`, quorum is 3 (tolerates 1 failure, same as `n = 3`, so A is true). Under 2-2-1 across 3 AZs, the worst AZ loss removes 2 nodes, leaving 3 (C is true). The leader counts toward majority (D is true). Under 3-2, losing the zone with 3 leaves only 2 nodes—breaking quorum (B is false).',
      tags: ['quorum', 'placement'],
    },
    {
      id: 'ch06-p2',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Why would a disaster-recovery drill that **stops** 3 of 5 Raft virtual machines have failed to catch Coinbase’s startup recovery bug?',
      choices: [
        'Stopped VMs continue sending Raft heartbeats so the cluster never loses quorum.',
        'Stopped VMs retain their network names/addresses and disks, so startup DNS lookups for all 5 nodes still succeed; only **deleting** the nodes makes lookups fail as happened during the outage.',
        'Cloud providers automatically recreate stopped VMs in a different availability zone.',
        'Raft automatically shrinks the cluster from 5 to 2 when nodes are stopped gracefully.',
      ],
      answer: 1,
      explanation:
        'Coinbase’s startup code resolved all 5 original node addresses and halted if any lookup failed. A stopped instance keeps its DNS entry and disk, letting the faulty code pass; **deleting** 3 nodes (disks included) is required to expose missing-node startup assumptions.',
      tags: ['drills', 'postmortem'],
    },
    {
      id: 'ch06-p3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'Using standard **PACELC** four-letter notation (like `PA/EL` or `PC/EC`), how is a synchronous Raft cluster like Coinbase’s matching engine classified?',
      acceptedAnswers: ['PC/EC', 'PC / EC', 'PCEC'],
      hint: 'During a Partition (P), does Raft choose A or C? Else (E), when whole, does synchronous quorum replication choose L or C?',
      explanation:
        'A Raft cluster is **`PC/EC`**: during a **Partition (P)** it chooses **Consistency (C)** (the minority side refuses requests), and **Else (E)** during normal operation it chooses **Consistency (C)** over minimal Latency by waiting for a majority to save every change.',
      tags: ['pacelc', 'cap-theorem'],
    },
    {
      id: 'ch06-p4',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'In an etcd Raft cluster (heartbeat every 100 ms, election timeout randomized 1,000–2,000 ms), the leader’s disk degrades so severely that saving each write takes **60 seconds**, while its CPU and network stay healthy. What does the cluster do?',
      choices: [
        'Followers immediately detect the slow disk and elect a new leader within 2,000 ms.',
        'The leader keeps sending heartbeats every 100 ms without waiting on disk, so followers **never start an election** and the cluster remains effectively stuck.',
        'The leader automatically increases its term number and steps down after 10 seconds.',
        'Followers switch to eventual consistency and accept writes directly.',
      ],
      answer: 1,
      explanation:
        'Followers judge leader health solely by **heartbeats**, and sending a heartbeat does not wait for disk I/O. A slow, disk-stalled leader keeps beating and is never replaced—the same class of failure behind Roblox’s 73-hour Consul outage.',
      tags: ['raft', 'heartbeat'],
    },
    {
      id: 'ch06-p5',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'True or False: Raising a Raft cluster’s **election timeout** from 1,000 ms to 5,000 ms helps fix a Roblox-style outage where a degraded leader is too slow to process writes.',
      answer: false,
      hint: 'Does a longer wait before starting an election help if heartbeats never stop arriving?',
      explanation:
        'False. Raising the election timeout only prevents false failovers during brief network blips (at the cost of slower recovery after a real crash). Because a degraded leader keeps sending heartbeats on time, followers never time out regardless of the timeout length.',
      tags: ['election-timeout', 'raft'],
    },
    {
      id: 'ch06-p6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'In GitHub’s October 2018 outage, a **43-second** East Coast network break caused **24 hours and 11 minutes** of degradation. What distributed-systems mechanism caused the long recovery?',
      choices: [
        'GitHub’s Raft failover tool had an even number of nodes and deadlocked in a split vote.',
        'A Raft quorum of failover nodes promoted the asynchronous West Coast standby, which accepted new writes for ~40 minutes while the East Coast still held 954 uncopied pre-failover writes—creating divergent histories that had to be reconciled.',
        'All East Coast disks were physically destroyed during the 43-second network break.',
        'GitHub used CAP availability mode on its read replicas, deleting 954 rows automatically.',
      ],
      answer: 1,
      explanation:
        'With asynchronous remote replication, the home cluster does not wait for the far standby. When Orchestrator’s Raft quorum failed over to the West Coast, both coasts ended up holding writes the other lacked (954 on East + 40 minutes of new writes on West), forcing GitHub to sacrifice availability to reconcile every write.',
      tags: ['placement', 'replication', 'postmortem'],
    },
    {
      id: 'ch06-p7',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A student drops a class (recorded as change `#5,120` in the primary’s log) and reloads their schedule page 6 seconds later during peak registration when a read replica lags by **8 seconds**. Why does **log-position reading** prevent the student from seeing the dropped class, whereas a **5-second primary window** fails?',
      choices: [
        'Log-position reading forces every user on the platform to read exclusively from the primary.',
        'A 5-second time window expires before the 8-second lag catches up, routing the 6th-second reload to the stale replica; log-position reading only allows a replica to answer once it has applied change `#5,120` (otherwise waiting or routing elsewhere).',
        'A 5-second window provides monotonic reads, whereas log-position reading disables replication lag.',
        'Log-position reading turns asynchronous replicas into a Raft quorum automatically.',
      ],
      answer: 1,
      explanation:
        'Time-based windows guess how bad lag will be and break whenever lag spikes above the window (e.g., during registration peaks or Harness’s long-running query). Tracking the write’s **log position** (`#5,120`) guarantees **read-your-writes** regardless of how far a replica falls behind.',
      tags: ['read-your-writes', 'read-replica'],
    },
    {
      id: 'ch06-p8',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'In the 2023 Google Cloud Paris outage, why did placing two of three regional Spanner replicas in **two different machine clusters** fail to prevent a quorum loss?',
      choices: [
        'Spanner requires five replicas instead of three to form a quorum.',
        'Both machine clusters sat inside the **same physical building**, so the fire-mandated building power shutdown took out both copies at once.',
        'Different machine clusters cannot communicate over Raft heartbeats.',
        'Eventual consistency prevented the third copy from voting.',
      ],
      answer: 1,
      explanation:
        'Because both clusters shared a physical building, a check verifying only "different clusters" missed the **correlated failure** domain. Placement checks must verify actual **buildings and zones**, not just logical cluster names.',
      tags: ['correlated-failure', 'placement'],
    },
    {
      id: 'ch06-p9',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'Which practices properly guard against AI-authored distributed-systems and placement mistakes? Select all that apply.',
      choices: [
        'Assuming a model that scores well on ordinary bug benchmarks (like SWE-bench Verified) will perform just as reliably on distributed-systems bugs.',
        'Adding a deterministic `PreToolUse` hook that parses declared cluster config edits and blocks layouts that cannot survive losing one zone.',
        'Running a deployment and scheduled pipeline script that queries actual cloud runtime placement (zones and buildings) and fails if a single loss breaks quorum.',
        'Relying exclusively on a project skill or `CLAUDE.md` file to enforce multi-AZ placement.',
      ],
      answers: [1, 2],
      hint: 'Recall the 58-point spread on DDBench and the difference between advisory instructions, edit-time hooks, and runtime checks.',
      explanation:
        'DDBench showed models within 7 points on SWE-bench spread across 58 points (9.7%–67.7%) on hard distributed bugs (A is false). Project skills/`CLAUDE.md` are advisory only (D is false). Combining an edit-time deterministic **hook** (B) with a **runtime placement audit** at deploy and on a schedule (C) enforces both declared and actual resilience.',
      tags: ['ai-risks', 'placement', 'guardrails'],
    },
    {
      id: 'ch06-p10',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Compare the **three placement architectures** for a 5-node replicated matching engine: (1) all 5 in one building, (2) 2-2-1 across 3 AZs, and (3) 5 in one home building + an asynchronous standby in a remote zone. For each, state its **write latency profile**, **behavior on a single building/AZ failure**, and **primary architectural risk**.',
      modelAnswer:
        '1. **All 5 in one building:** Lowest write latency (all quorum hops stay on a single-building LAN). **Fails completely** if that building/hall loses cooling or power (correlated failure breaks the 3-of-5 quorum, as in Coinbase’s May 2026 outage).\n2. **2-2-1 across 3 AZs:** Pays a few milliseconds of cross-AZ network latency on **every write** because no single AZ holds a majority of 3. **Survives any single AZ failure automatically** with 3–4 nodes remaining and zero data loss. Risk: latency budget may be tight for ultra-low-latency workloads.\n3. **Home cluster + async remote standby:** Keeps single-building write latency during normal operation because the home cluster does not wait for the remote copy. **Survives a building loss via failover**, but risks **losing recent uncopied writes or creating split-brain divergent writes** if failover triggers during a partition (as in GitHub’s Oct 2018 Orchestrator incident with 954 uncopied writes).',
      rubric: [
        'Accurately describes single-building placement: lowest latency, vulnerable to correlated building/hall quorum loss.',
        'Accurately describes 2-2-1 across 3 AZs: pays cross-AZ latency on every write, survives any single AZ failure automatically with strong consistency.',
        'Accurately describes home cluster + async remote standby: low normal latency, survives building loss via failover, risks lost tail writes or divergent split writes on failover.',
        'Clearly highlights the core tradeoff triangle: write latency vs. correlated failure survival vs. failover consistency.',
      ],
      explanation:
        'Neither CAP nor PACELC alone captures physical fault-domain placement: every design chooses which price to pay—cross-AZ latency on every write, correlated building risk, or asynchronous failover divergence.',
      tags: ['placement', 'tradeoffs', 'architecture'],
    },
  ],
  flashcards: [
    {
      id: 'ch06-f1',
      front: 'What is the Raft **quorum formula**, and why are Raft clusters almost always **odd-sized**?',
      back: '**Quorum = `floor(n/2) + 1`** (strict majority; leader counts toward it).\n\nOdd sizes win because an even node adds cost without extra fault tolerance: both 3-node (quorum 2) and 4-node (quorum 3) clusters survive at most **1 failure**.',
      tags: ['quorum', 'raft'],
    },
    {
      id: 'ch06-f2',
      front: 'Compare **2-2-1 across 3 AZs**, **3-2 across 2 AZs**, and **5 in 1 building** for a 5-node Raft cluster.',
      back: '- **2-2-1 (3 AZs):** Survives any 1 AZ failure (3+ left); pays cross-AZ hop on every write.\n- **3-2 (2 AZs):** Loses quorum if the 3-node AZ fails (only 2 left).\n- **5 in 1 building:** Lowest latency, but 1 building/hall failure can wipe out quorum.',
      tags: ['placement', 'quorum'],
    },
    {
      id: 'ch06-f3',
      front: 'How does **PACELC** extend the **CAP theorem**, and what does strict CAP **Availability** mean?',
      back: '- **CAP:** During a **Partition (P)**, trade **Availability (A)** vs. **Consistency (C)** (returning `503` is up, *not* available).\n- **PACELC:** Adds **Else (E)**—even with no partition, replicated systems trade **Latency (L)** vs. **Consistency (C)**.',
      tags: ['cap-theorem', 'pacelc'],
    },
    {
      id: 'ch06-f4',
      front: 'What are the **two opposite Raft heartbeat blind spots**?',
      back: '1. **Working, briefly cut off:** Network blip outlasts election timeout → healthy leader replaced unnecessarily.\n2. **Stuck, still beating:** Disk/storage stalls while heartbeats keep sending → cluster hangs and followers **never** replace the leader (Roblox Consul).',
      tags: ['raft', 'heartbeat'],
    },
    {
      id: 'ch06-f5',
      front: 'Why are **log-position reads** more reliable than a **5-second primary window** for `read-your-writes`?',
      back: 'A fixed time window breaks whenever replica lag spikes past 5 seconds (heavy writes or long queries).\n\n**Log-position reads** only let a replica answer once it has applied the user’s exact write sequence number (otherwise waiting or routing elsewhere).',
      tags: ['read-your-writes', 'replication'],
    },
  ],
});
