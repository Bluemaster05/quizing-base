import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch04',
  number: 4,
  title: 'Code to Production',
  summary:
    'Layered automated verification gates, test quality beyond coverage, supply-chain and CI security, isolated agent review, probabilistic evals, and risk-tiered human approval.',
  terms: [
    {
      id: 'ch04-human-in-the-loop',
      term: 'Human in the loop',
      definition:
        'A design in which an automated system must stop for a person’s decision before taking a specified action.',
      example:
        'Configuring an agent to edit code and run tests autonomously, while requiring a human confirmation before adding a dependency or pushing a branch.',
      aliases: ['HITL'],
      tags: ['guardrails', 'permissions'],
    },
    {
      id: 'ch04-allow-rules',
      term: 'Allow rules',
      definition:
        'Permission rules that let a coding agent use a matching tool without manual approval; evaluated **last**, after deny and ask rules.',
      example: 'Allowing the agent to edit service source files and run the local test suite uninterrupted.',
      tags: ['guardrails', 'permissions'],
    },
    {
      id: 'ch04-ask-rules',
      term: 'Ask rules',
      definition:
        'Permission rules that pause the agent and prompt a person to confirm before executing a matching tool; evaluated after deny rules and before allow rules.',
      example: 'Requiring confirmation whenever the agent attempts to install a package or push a Git branch.',
      tags: ['guardrails', 'permissions'],
    },
    {
      id: 'ch04-deny-rules',
      term: 'Deny rules',
      definition:
        'Permission rules that prevent an agent from using a matching tool at all; evaluated **first**, so no narrow allow rule can override a broad deny.',
      example: 'Blocking any tool call that reads production credentials or triggers a production deployment.',
      tags: ['guardrails', 'permissions'],
    },
    {
      id: 'ch04-coverage',
      term: 'Coverage',
      definition:
        'A measure of which lines or branches of code a test suite executed while running; it reveals under-tested areas but does **not** prove tests would detect a bug.',
      example: 'An assertionless test can yield 100% branch coverage while never checking the returned shipping price.',
      aliases: ['code coverage', 'test coverage'],
      tags: ['testing'],
    },
    {
      id: 'ch04-unknown-test',
      term: 'Unknown Test',
      definition:
        'A test smell in which a test contains **no assertion at all**, executing code and inflating coverage without verifying any result.',
      example: 'Calling `quote(2.0, (60, 60, 60), 4)` and discarding the return value with only a comment.',
      aliases: ['assertionless test'],
      tags: ['testing', 'ai-risks'],
    },
    {
      id: 'ch04-mutation-testing',
      term: 'Mutation testing',
      definition:
        'Grading a test suite by introducing small synthetic edits (**mutants**) into the code and checking whether at least one test fails (**kills** the mutant) or all tests still pass (the mutant **survives**).',
      example: 'Flipping `if dim > weight` to `if dim >= weight` to check whether any test distinguishes the boundary case.',
      tags: ['testing'],
    },
    {
      id: 'ch04-mutation-score',
      term: 'Mutation score',
      definition:
        'The share of valid mutants a test suite kills; it measures the fault-detection sensitivity of the **test suite**, not the correctness of the underlying code.',
      example: 'Killing 3 of 4 mutants produces a 75% mutation score, pointing to one surviving code change no test caught.',
      tags: ['testing'],
    },
    {
      id: 'ch04-property',
      term: 'Property',
      definition:
        'A universal rule about a function’s input-output relationship that must hold for every input in a described range, verified by a library that generates diverse inputs automatically.',
      example: 'For every package, billable weight equals `max(actual_weight, dim_weight)`, and a heavier package in the same box never costs less.',
      aliases: ['property-based testing', 'invariant'],
      tags: ['testing'],
    },
    {
      id: 'ch04-shrinking',
      term: 'Shrinking',
      definition:
        'The process in property-based testing of automatically simplifying a randomly generated failing input into the smallest, clearest counterexample that still breaks the property.',
      example: 'Reducing a random 47-field failing package payload down to a single 0-weight box that triggers the same bug.',
      tags: ['testing'],
    },
    {
      id: 'ch04-contract-testing',
      term: 'Contract testing',
      definition:
        'Testing an integration boundary by verifying consumer and provider independently against a shared recorded agreement (a **contract** or **pact**), avoiding slow end-to-end coupling.',
      example: 'Recording the rate quote’s expected HTTP requests against a mock carrier, then replaying that pact file against the real carrier service in its own CI.',
      tags: ['testing', 'boundaries'],
    },
    {
      id: 'ch04-can-i-deploy',
      term: 'can-i-deploy',
      definition:
        'The pre-deployment contract gate that verifies whether the service version about to ship is compatible with the exact versions of its consumers or providers already running in the target environment.',
      example: 'Blocking a rate-quote deploy that expects a carrier response field the production carrier has not shipped yet.',
      tags: ['testing', 'boundaries', 'deployment'],
    },
    {
      id: 'ch04-push-protection',
      term: 'Push protection',
      definition:
        'A server-side repository control that scans incoming commits and blocks any push containing detected credentials before they land in the remote repository.',
      example: 'Restricting GitHub push protection bypasses so a reviewer must approve exceptions instead of letting any committer skip with a reason.',
      tags: ['security', 'secrets'],
    },
    {
      id: 'ch04-slopsquatting',
      term: 'Slopsquatting',
      definition:
        'Registering a non-existent package name that language models repeatedly hallucinate, so that installing the model’s suggested dependency quietly succeeds and executes the attacker’s code.',
      example: 'A researcher registered an empty PyPI package under a model-invented name and logged over 30,000 authentic downloads in three months.',
      tags: ['security', 'supply-chain', 'ai-risks'],
    },
    {
      id: 'ch04-oidc',
      term: 'OpenID Connect',
      definition:
        'An identity federation protocol allowing a CI job to prove its repository, branch, and workflow claims to a cloud provider and receive a **short-lived token** scoped to that single job, eliminating static stored secrets.',
      example: 'Scoping an AWS IAM trust policy’s `sub` claim to a specific GitHub repository and branch so no external repo can assume the deploy role.',
      aliases: ['OIDC'],
      tags: ['security', 'ci-cd'],
    },
    {
      id: 'ch04-pull-request-target',
      term: 'pull_request_target',
      definition:
        'A GitHub Actions workflow trigger that runs with the **base repository’s** `GITHUB_TOKEN` and secrets even for pull requests from external forks; checking out and building untrusted fork code inside it leaks those secrets.',
      example: 'A fork PR running a malicious build script after a workflow under `pull_request_target` checks out the contributor’s branch.',
      tags: ['security', 'ci-cd'],
    },
    {
      id: 'ch04-self-correction-blind-spot',
      term: 'Self-correction blind spot',
      definition:
        'A language model’s tendency to catch and fix an error attributed to a user while leaving the identical error untouched when it appears in the model’s own prior output.',
      example: 'Non-reasoning open-source models exhibited a 64.5% blind-spot rate on identical injected errors when attributed internally rather than externally.',
      tags: ['review', 'ai-risks'],
    },
    {
      id: 'ch04-eval',
      term: 'Eval',
      definition:
        'A graded measurement of a probabilistic component’s output across a held-out set of test cases, reporting a pass rate as a pipeline gate where deterministic exact-match assertions cannot work.',
      example: 'Grading an LLM address corrector nightly over held-out messy addresses to verify apartment numbers are not dropped.',
      aliases: ['evaluation'],
      tags: ['evals', 'ai-risks'],
    },
    {
      id: 'ch04-llm-as-judge',
      term: 'LLM-as-judge',
      definition:
        'Using a language model to grade another model’s outputs at scale in an eval pipeline; strong judges match human-to-human agreement (~80%+) but must be calibrated closely against human experts.',
      example: 'Calibrating an automated judge against expert-scored address corrections before using its pass rate to gate releases.',
      tags: ['evals'],
    },
    {
      id: 'ch04-risk-tier',
      term: 'Risk tier',
      definition:
        'A classification assigned to a change according to what a mistake would cost in production, determining which automated gates and human approvals it must clear.',
      example: 'Requiring full mutation, property, contract, and outside-reviewer approval for pricing logic, while letting a button-label tweak pass on static checks alone.',
      tags: ['review', 'governance'],
    },
    {
      id: 'ch04-code-owner',
      term: 'Code owner',
      definition:
        'A person or team designated in repository configuration (such as `CODEOWNERS`) as responsible for specific paths, automatically requested for review and optionally required to approve changes before merge.',
      example: 'Assigning the pricing team as code owner of the billable-weight directory so unrelated reviewers cannot approve pricing changes.',
      aliases: ['CODEOWNERS'],
      tags: ['review', 'governance'],
    },
  ],
  topics: [
    {
      id: 'ch04-review-gap-guardrails',
      title: 'The Review Gap & Pre-PR Agent Guardrails',
      summary:
        'Why most agent PRs receive no human review and how harness-enforced permission rules and hooks constrain actions before a PR exists.',
      relatedTermIds: [
        'ch04-human-in-the-loop',
        'ch04-deny-rules',
        'ch04-ask-rules',
        'ch04-allow-rules',
        'ch01-agent',
        'ch02-memory-file',
        'ch03-hook',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Agentic coding generates pull requests faster than humans can inspect them. A 2026 study of 33,596 agent-authored PRs in popular repositories found **61%** had no recorded review activity at all, **23%** were reviewed only by other agents, and only **16%** drew a recorded review from a person (**84%** unreviewed by any human).',
        },
        {
          type: 'heading',
          text: 'Permission Precedence & Harness Enforcement',
        },
        {
          type: 'paragraph',
          text: 'Before a pull request is ever opened, teams establish **human-in-the-loop** boundaries in version-controlled permission rules (e.g., `.claude/settings.json`). The harness enforces these rules **outside the model**, meaning prompts or `CLAUDE.md` instructions cannot weaken or override them.',
        },
        {
          type: 'table',
          headers: ['Order', 'Rule Kind', 'Behavior', 'Example Action'],
          rows: [
            ['1 (First)', '**Deny**', 'Never runs; blocks tool outright', 'Read production credentials; deploy to production'],
            ['2', '**Ask**', 'Pauses and prompts a person to confirm', 'Install a new dependency; push a branch'],
            ['3 (Last)', '**Allow**', 'Runs without manual approval', 'Edit service code; run local tests'],
          ],
          caption: 'Evaluation order is strictly deny → ask → allow; rule specificity never overrides this order.',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Layered Pre-PR Controls',
          text: 'Combine permission rules with **`PreToolUse` hooks** (deterministic scripts that can block commands like pushing to `main`) and, when prompt fatigue sets in, an **auto-mode classifier** that removes routine prompts while blocking escalations, unrecognized infrastructure, or prompt-injected actions. Explicit `ask` rules still force a human prompt even in auto mode.',
        },
      ],
    },
    {
      id: 'ch04-green-suite-mutation',
      title: 'Why Green Tests Lie: Coverage, Unknown Tests & Mutation Testing',
      summary:
        'Why passing suites and high coverage miss real defects, and how diff-scoped mutation testing exposes weak assertions—along with its buggy-code blind spot.',
      relatedTermIds: [
        'ch04-coverage',
        'ch04-unknown-test',
        'ch04-mutation-testing',
        'ch04-mutation-score',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'A green test suite proves only that no assertion failed. When the same agent writes both implementation and tests, the tests often mirror the code’s mistaken assumptions. Research across 31,000+ Java suites confirmed that **coverage** correlates only low-to-moderately with fault detection once suite size is held constant—it records *executed lines*, not whether outputs were checked.',
        },
        {
          type: 'list',
          items: [
            '**Unknown Tests (no assertions):** Found in **8%–77%** of LLM-generated suites across benchmarks (vs. ≤7% for EvoSuite, whose design enforces assertions). They execute branches and inflate coverage while being unable to fail.',
            '**Wrong assertions:** In the first systematic ChatGPT unit-test study, **every** inspected assertion failure came from an incorrect model-written assertion rather than a real bug in the code under test.',
          ],
        },
        {
          type: 'heading',
          text: 'Scaling Mutation Testing',
        },
        {
          type: 'paragraph',
          text: '**Mutation testing** introduces small edits (**mutants**) into code and reruns tests. If a test fails, the mutant is **killed**; if all pass, it **survives**. Mutating an entire codebase is prohibitively expensive, so production pipelines scope it tightly:',
        },
        {
          type: 'table',
          headers: ['Strategy (Google Study)', 'Median Mutants / Change', 'Key Mechanism'],
          rows: [
            ['Traditional mutagenesis (on changed lines)', '820', 'Exhaustive operators create noise and high compute cost'],
            ['Diff-only, 1 mutant per line', '77', 'Restricts mutations to changed lines at most once per line'],
            ['+ Unproductive mutant suppression', '7 (capped ≤7/file)', 'Filters non-actionable code (e.g., logging); raised developer-judged usefulness from **15% → 89%**'],
          ],
          caption: 'Tools like Stryker support diff-only mutation (`since` git target); avoid chasing 100% and focus on high-cost business logic.',
        },
        {
          type: 'example',
          title: 'The Buggy-Code Mutation Paradox',
          problem:
            'An agent writes buggy shipping logic `if dim < weight: billable = dim` (picking the *lesser* weight instead of the greater). It then generates a test asserting `billable(2.0, (60, 60, 60)) == 2.0` from the buggy output. What happens when mutation testing flips `<` to `>`?',
          solution:
            'The mutant (`if dim > weight`) is actually the **correct fix**—and the agent’s test **kills it** because the mutant returns the larger dimensional weight instead of `2.0`. The mutation score goes *up* while every large, light box stays undercharged. Coverage and mutation score measure suite sensitivity against *existing* behavior; neither is reliable when tests are derived from already-buggy code.',
        },
      ],
    },
    {
      id: 'ch04-properties-contracts',
      title: 'Property-Based Testing & Two-Stage Contract Testing',
      summary:
        'Testing universal invariants with automatic input generation and shrinking, and isolating service boundaries without coupled release trains.',
      relatedTermIds: [
        'ch04-property',
        'ch04-shrinking',
        'ch04-contract-testing',
        'ch04-can-i-deploy',
        'ch03-implementation-plan',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Properties Instead of Hand-Picked Examples',
        },
        {
          type: 'paragraph',
          text: 'Example-based tests only check inputs the author imagined—missing unstated assumptions (like a box whose dimensional weight exactly equals its actual weight). In **property-based testing** (QuickCheck, Hypothesis, fast-check), you encode rules directly from the implementation plan; the library generates hundreds of edge-case inputs and **shrinks** any failure to its smallest counterexample.',
        },
        {
          type: 'table',
          headers: ['Rate-Quote Property (from Plan)', 'Bug Class It Rules Out'],
          rows: [
            ['Quoted price is never negative', 'Discount or rounding logic running past zero'],
            ['Heavier package in the same box never costs less', 'Rate table lookup read in the wrong direction'],
            ['`billable == max(actual_weight, dim_weight)`', 'Inverted comparison (`<` instead of `>`)'],
            ['Unservable destination returns no price', 'Silent fallback pricing an unsupported zone'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Production Impact',
          text: 'Amazon paired property-based checks against executable reference models with stateless model checking in CI for S3’s **ShardStore**, preventing 16 production issues including subtle crash-consistency and concurrency bugs.',
        },
        {
          type: 'heading',
          text: 'Two-Stage Contract Testing (Pact)',
        },
        {
          type: 'paragraph',
          text: 'When a service calls an independently deployed service (e.g., rate quote → carrier service), **contract testing** splits slow integration tests into two fast, isolated unit-speed checks plus a deployment gate:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Stage 1 (Pull Request):** The consumer runs against a mock provider and records expected requests/responses in a **pact file**. The provider replays that pact file against its real service. Neither side needs the other running.',
            '**Stage 2 (Pre-Deploy — `can-i-deploy`):** Checks whether the version *about to ship* is verified compatible with the version *already running* in production—avoiding slow all-at-once **release trains**.',
            '**`pending pacts` safeguard:** Prevents a consumer’s brand-new, unimplemented expectation from breaking the provider’s build; the provider build only fails when it breaks an expectation it *previously* supported.',
          ],
        },
      ],
    },
    {
      id: 'ch04-types-static-security',
      title: 'Types & Static Security Scanning',
      summary:
        'What static type checkers and diff-aware vs. full security scans catch, what escapes them, and why developer trust requires ≥90% actionable findings.',
      relatedTermIds: ['ch04-coverage'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Static gates inspect code without running it, giving the fastest feedback before a PR even opens. Empirical studies in both JavaScript (Flow/TypeScript) and Python (`mypy`) found type checkers catch roughly **15% (~1 in 7)** of already-committed bugs—valuable, cheap, and far from complete.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Defaults Are Mild & Escape Hatches Exist',
          text: 'Strict checking usually requires opt-in (e.g., Pyright defaults to `standard`, not `strict`). Even in strict mode, agents struggling to satisfy a type checker can silence it with `# type: ignore` or an explicit `cast(...)`, so a green type check never guarantees sound types.',
        },
        {
          type: 'heading',
          text: 'Static Security Gates & Their Blind Spots',
        },
        {
          type: 'table',
          headers: ['Static Gate', 'What It Catches', 'What It Misses'],
          rows: [
            ['**Strict types**', '~15% of public bugs before execution', 'Anything silenced by `# type: ignore` or casts; logic bugs'],
            ['**Diff-aware PR scan** (e.g., Semgrep)', 'Vulnerabilities contained within modified files on the PR', '**Cross-file source-to-sink paths** (e.g., untrusted input in `quote_api.py` reaching raw SQL in unchanged `rates.py`)'],
            ['**Full repository scan**', 'Cross-file taint paths across the entire codebase', 'Too slow for every PR; must run on a schedule'],
            ['**Merge protection**', 'Blocks PRs carrying flagged vulnerabilities from merging', 'Findings with no blocking rule configured (advisory findings get scrolled past)'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Static tools survive only while developers trust them. Google’s admission criterion for review-time static analyzers requires that developers judge findings to be actual issues **at least 90% of the time**; noisy or unacted-upon alerts erode trust regardless of technical accuracy.',
        },
      ],
    },
    {
      id: 'ch04-secrets-slopsquatting-oidc',
      title: 'Secrets, Slopsquatting & Pipeline Credentials',
      summary:
        'Stopping leaked keys server-side, defending against hallucinated package attacks, and replacing static CI secrets with scoped OIDC and safe fork triggers.',
      relatedTermIds: [
        'ch04-push-protection',
        'ch04-slopsquatting',
        'ch04-oidc',
        'ch04-pull-request-target',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Secrets in the Diff: Block on the Server, Revoke First',
        },
        {
          type: 'paragraph',
          text: 'Agents writing tests frequently paste real credentials into fixtures (28.65M secrets leaked to public GitHub in 2025; private repos are ~6× more likely to contain hardcoded secrets). Local `pre-commit` hooks are fast but trivially skipped with `git commit --no-verify` by humans or agents.',
        },
        {
          type: 'list',
          items: [
            '**Server-side push protection:** Blocks secrets before commits land in the remote. Restrict bypass permissions so a reviewer must approve exceptions (by default, anyone with write access can bypass by typing a reason).',
            '**Incident response rule — revoke/rotate FIRST:** Once a secret leaves your machine, force-pushing a history rewrite only scrubs your copy—forks, clones, caches, and event streams still hold a working key. Revoking at the provider invalidates every copy immediately.',
          ],
        },
        {
          type: 'heading',
          text: 'Hallucinated Dependencies & Slopsquatting',
        },
        {
          type: 'paragraph',
          text: 'Across 576,000 samples, commercial models hallucinated ≥**5.2%** of recommended packages (open-source: **21.7%**; 2026 frontier models still **4.6%–6.1%**), and **43%** of invented names repeated in 10/10 retries. Attackers exploit this repeatability via **slopsquatting**.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Why "Check If It Exists on the Registry" Fails',
          text: 'Checking whether a model-suggested package exists on npm or PyPI is **not** a defense: the moment an attacker registers the hallucinated name, the check passes and installs their malware. Instead: (1) enforce **frozen installs** (`npm ci`, which errors if `package.json` and the lockfile disagree), and (2) treat every new dependency as a human decision verified against the official project’s own documentation.',
        },
        {
          type: 'heading',
          text: 'Pipeline Credentials: OIDC & `pull_request_target`',
        },
        {
          type: 'list',
          items: [
            '**Eliminate static repo secrets:** Anyone with write access to a GitHub repo can read every secret configured in it. Use **OpenID Connect (OIDC)** so CI requests a single-job, auto-expiring token from the cloud provider.',
            '**Lock down the OIDC `sub` claim:** The cloud role’s trust policy is now the security boundary. Failing to restrict `token.actions.githubusercontent.com:sub` to a specific organization/repository lets external GitHub Actions jobs assume your cloud role.',
            '**Never build fork code under `pull_request_target`:** That trigger runs with the base repo’s `GITHUB_TOKEN` and repository/organization secrets. Checking out and building a contributor’s branch runs untrusted commands with full access to those secrets.',
          ],
        },
      ],
    },
    {
      id: 'ch04-isolated-review-evals',
      title: 'Isolated Agent Review & Probabilistic Evals',
      summary:
        'Overcoming the self-correction blind spot with fresh read-only review subagents, and gating non-deterministic AI features with calibrated evals and error bars.',
      relatedTermIds: [
        'ch04-self-correction-blind-spot',
        'ch04-eval',
        'ch04-llm-as-judge',
        'ch02-subagent',
        'ch02-context-window',
        'ch03-implementation-plan',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Isolated Review Subagents',
        },
        {
          type: 'paragraph',
          text: 'Models suffer from a **self-correction blind spot** (64.5% on non-reasoning models): they fix errors attributed to a user but miss the exact same error attributed to themselves. Controlled studies confirm that reviewing in a **fresh context** outperforms same-session review, repeated same-session review (worst), and subagents handed the full production conversation.',
        },
        {
          type: 'list',
          items: [
            '**Input hygiene:** Give a read-only review subagent **only the plan and the diff**—never the false starts or prior reasoning that created the diff.',
            '**Multi-agent verification & advisory posture:** Production systems (like Anthropic’s Code Review) fan out specialized reviewers (logic, security, edge cases, regressions) and run a verification pass against actual code behavior to cut false positives. By default its check completes **neutral** (advisory); teams wanting merge blocking must parse its severity output in CI.',
            '**UX lesson (Google & Meta):** Measure reviewer value by action rate (Google saw ~7.5% resolved via suggested edits, ~54% usefulness plateau). Meta found showing AI-suggested patches to *reviewers* slowed reviews by >5%; showing them only to *authors* eliminated the regression.',
          ],
        },
        {
          type: 'heading',
          text: 'Evals for Probabilistic Components',
        },
        {
          type: 'paragraph',
          text: 'Deterministic code (like the rate-quote formula) returns one answer and uses exact assertions. Probabilistic components (like an LLM address corrector) vary across runs and require **evals**—graded pass rates over held-out cases.',
        },
        {
          type: 'table',
          headers: ['Eval Practice', 'Purpose & Guardrail'],
          rows: [
            ['**Capability eval → Regression suite**', 'Start with hard capability evals to measure what the feature can do; once pass rates are high, graduate them into continuous regression suites to catch drift.'],
            ['**Calibrated LLM-as-judge**', 'Strong model judges reach >80% agreement with humans (matching human-to-human agreement), which is a ceiling—always calibrate against human experts first.'],
            ['**Error bars & sample sizing**', 'Evals are statistical experiments; a 91% → 89% dip may be pure sampling noise unless sample size and confidence intervals are set in advance.'],
            ['**Scheduled nightly evals**', 'A pinned model ID does **not** guarantee pinned behavior—provider infrastructure updates can silently shift outputs with zero code deploys.'],
          ],
        },
      ],
    },
    {
      id: 'ch04-risk-tiers-enforcement',
      title: 'Risk Tiers & Enforcing Human Review',
      summary:
        'Why human review degrades past 400–450 LOC/hr, how to ration attention by risk tier at plan approval, and the GitHub protections that prevent rubber-stamped agent merges.',
      relatedTermIds: ['ch04-risk-tier', 'ch04-code-owner', 'ch03-implementation-plan', 'ch03-plan-check'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Human approval is the only pipeline gate that depends on limited human attention. Cisco’s 2,500-review study showed reviewers slower than **400 LOC/hr** caught above-average defects, while faster than **450 LOC/hr** produced below-average defect density in **87%** of reviews. Google’s guideline calls ~100 LOC reasonable and ~1,000 LOC usually too large. Yet AI PRs arrive large, wait longer to open, and are skimmed roughly twice as fast—creating rubber stamps.',
        },
        {
          type: 'heading',
          text: 'Rationing Attention by Risk Tier',
        },
        {
          type: 'paragraph',
          text: 'Instead of reviewing every change equally, classify changes by **what a mistake costs**—and settle the **risk tier when the plan is approved** (before a diff exists) so the pipeline knows which gates apply:',
        },
        {
          type: 'table',
          headers: ['Rate-Quote Area', 'Failure Cost', 'Required Gates'],
          rows: [
            ['Billable-weight pricing rule', 'Directly mischarges customers', 'Mutation + properties + contract + domain reviewer + outside reviewer'],
            ['Carrier integration', 'Quietly breaks downstream', 'Contract + `can-i-deploy` + reviewer'],
            ['LLM address corrector', 'Fails probabilistically', 'Eval suite clears bar + reviewer'],
            ['UI button wording', 'Trivial text fix', 'Static checks only; no human approval needed'],
          ],
        },
        {
          type: 'heading',
          text: 'Repository Controls That Enforce Human Approval',
        },
        {
          type: 'list',
          items: [
            '**`CODEOWNERS` + required owner approval:** Routes high-risk directories (e.g., pricing) to domain experts rather than whoever happens to be free.',
            '**Do not allow bypassing settings:** Prevents repository admins or owners from merging without required approvals.',
            '**Dismiss stale approvals on new pushes + require approval of most recent push:** Crucial for agents that keep pushing commits *after* a human already clicked Approve.',
            '**Protected deployment environments + Prevent self-review:** Requires separate human approval before a workflow job deploys sensitive changes.',
          ],
        },
      ],
    },
  ],
  problems: [
    {
      id: 'ch04-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'A team’s `.claude/settings.json` has a broad **deny** rule blocking reads of `.env*`, a narrow **allow** rule permitting reads of `.env.production`, and a line in `CLAUDE.md` telling the agent to verify production credentials. What happens when the agent tries to read `.env.production`?',
      choices: [
        'The narrow allow rule overrides the broad deny rule, so the read succeeds.',
        'The `CLAUDE.md` instruction authorizes the read without prompting.',
        'The harness prompts the human for confirmation because the rules conflict.',
        'The harness blocks the read outright because deny rules are evaluated first and `CLAUDE.md` cannot change permissions.',
      ],
      answer: 3,
      hint: 'Recall both the evaluation order of permission rules and what component enforces them.',
      explanation:
        'Permission rules are evaluated strictly in the order **deny → ask → allow**, and rule specificity never overrides that order. Because the harness enforces rules independently of the model, nothing in `CLAUDE.md` or prompts can weaken a deny rule.',
      tags: ['permissions', 'guardrails'],
    },
    {
      id: 'ch04-p2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'An agent opens a PR for the shipping rate quote reporting **100% branch coverage** and all green tests. Inspecting the diff reveals `test_oversize_box()` calls `quote(2.0, (60, 60, 60), 4)` and ends with a comment instead of an assertion. What best describes this situation?',
      choices: [
        'The test is harmless because executing the branch guarantees no runtime logic errors exist.',
        'The test is an **Unknown Test** that actively misleads reviewers by inflating coverage without checking the returned price.',
        'High branch coverage proves the test suite will detect any fault in the dimensional-weight calculation.',
        'The test will automatically fail in CI because coverage tools exclude assertionless tests.',
      ],
      answer: 1,
      explanation:
        'An assertionless test is an **Unknown Test** (observed in 8%–77% of LLM-generated suites). It is harmful because it passes and marks the branch as covered even though no output value is verified.',
      tags: ['testing', 'coverage'],
    },
    {
      id: 'ch04-p3',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'True or False: If an LLM-generated test suite achieves a high **mutation score** on a newly written function, you can rely on that score to prove the function itself is free of logic bugs.',
      answer: false,
      hint: 'Think about what happens when tests are generated from code that is *already* wrong.',
      explanation:
        'False. Mutation score measures whether tests detect *changes* from the current code, not whether the code matches the spec. As the University of Toronto study showed, if tests are derived from already-buggy code (e.g., `dim < weight`), a mutant that introduces the *correct* fix (`dim > weight`) is killed by the buggy test—raising the mutation score while the bug remains.',
      tags: ['mutation-testing', 'testing'],
    },
    {
      id: 'ch04-p4',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which of the following are valid **properties** (universal invariants suitable for property-based testing) for the shipping rate-quote service? Select all that apply.',
      choices: [
        'For every valid package, the quoted price is never negative.',
        'For a 10 × 7 × 6 in box weighing 14 lb shipped to Zone 4, the quote equals `$18.40`.',
        'A heavier package in the exact same box and destination zone never costs less than a lighter one.',
        'For every package, `billable_weight == max(actual_weight, dimensional_weight)`.',
      ],
      answers: [0, 2, 3],
      hint: 'Distinguish universal rules that hold across all inputs from single hand-picked example pairs.',
      explanation:
        'Choices A, C, and D state universal input-output relationships that a property-based library (like Hypothesis or fast-check) can test across hundreds of generated packages. Choice B is a single example-based test case, not a property.',
      tags: ['property-based-testing', 'testing'],
    },
    {
      id: 'ch04-p5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Your rate-quote service (consumer) adds a new field expectation to its Pact contract before the carrier service (provider) has implemented it. How do **`can-i-deploy`** and **`pending pacts`** work together here?',
      choices: [
        '`pending pacts` forces both services into a synchronized release train, while `can-i-deploy` generates mock responses.',
        '`pending pacts` stops the unimplemented expectation from breaking the carrier’s existing CI build, while `can-i-deploy` blocks the rate quote from deploying until production’s carrier satisfies the new contract.',
        '`can-i-deploy` runs only on pull requests to merge the pact file, while `pending pacts` skips all verification in production.',
        'Both tools allow the rate quote to deploy immediately and roll it back if runtime errors occur.',
      ],
      answer: 1,
      explanation:
        'Enabling **`pending pacts`** ensures a provider’s build only fails on breaking changes to *previously supported* expectations, not brand-new consumer requests. Before deployment, **`can-i-deploy`** checks the exact version about to ship against the version running in production, blocking an incompatible rate-quote deploy without requiring a coupled release train.',
      tags: ['contract-testing', 'deployment'],
    },
    {
      id: 'ch04-p6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A pull request edits `quote_api.py` to pass `request.args["zone"]` into `lookup_rate(zone)`. In an **unchanged** file `rates.py`, `lookup_rate` interpolates `zone` directly into a SQL string. Your PR pipeline runs a diff-aware Semgrep scan and reports **0 findings**. Why?',
      context: [
        {
          type: 'code',
          language: 'python',
          code: '# quote_api.py (modified in PR)\nzone = request.args["zone"]\nreturn lookup_rate(zone)\n\n# rates.py (unchanged)\ndef lookup_rate(zone):\n    return db.execute(f"SELECT rate FROM zones WHERE zone=\'{zone}\'")',
          caption: 'Source sits in the modified file; SQL sink sits in an unchanged file.',
        },
      ],
      choices: [
        'Semgrep cannot detect SQL injection in Python f-strings.',
        'Diff-aware scans only analyze changes within modified files and do not trace cross-file source-to-sink paths.',
        'The PR lacked GitHub merge protection, which disables taint tracking.',
        'Python type checkers (`mypy`) automatically suppress security scanners when `# type: ignore` is absent.',
      ],
      answer: 1,
      explanation:
        'Diff-aware scans trade depth for PR speed by inspecting only modified files without cross-file analysis. To catch cross-file source-to-sink vulnerabilities, teams must pair diff-aware PR checks with a **scheduled full-repository scan**.',
      tags: ['static-analysis', 'security'],
    },
    {
      id: 'ch04-p7',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'An agent bypassed a local pre-commit hook using `--no-verify` and pushed a live carrier API key to a GitHub repository. What MUST be the team’s **first** remediation step?',
      choices: [
        'Rewrite Git history and force-push the branch immediately so the key disappears from the log.',
        'Revoke and rotate the API key at the carrier provider immediately.',
        'Add the key pattern to `.gitignore` and commit a follow-up removal.',
        'Enable local pre-commit hooks on every developer’s machine before touching the key.',
      ],
      answer: 1,
      explanation:
        'Any credential that leaves a local machine must be treated as compromised. Force-pushing only scrubs the repository you control—forks, clones, caches, and event streams keep a working copy. **Revoking/rotating the key at the provider first** invalidates every leaked copy at once.',
      tags: ['secrets', 'security'],
    },
    {
      id: 'ch04-p8',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'True or False: Adding an automated CI step that verifies every LLM-suggested package name currently exists on npm or PyPI is an effective defense against **slopsquatting**.',
      answer: false,
      hint: 'What happens the moment an attacker registers the hallucinated package name?',
      explanation:
        'False. Once an attacker registers a repeatedly hallucinated package name on the public registry, the package *does* exist—so an existence check passes and installs the attacker’s code. Effective defenses are **frozen installs** (`npm ci`) plus human review verifying package names directly from the upstream project’s official documentation.',
      tags: ['slopsquatting', 'supply-chain'],
    },
    {
      id: 'ch04-p9',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'Which of the following CI pipeline configurations create a critical credential-exfiltration vulnerability? Select all that apply.',
      choices: [
        'An AWS OIDC trust policy that omits a restriction on `token.actions.githubusercontent.com:sub` to a specific organization or repository.',
        'A workflow triggered by `pull_request_target` that checks out and runs build scripts from an external contributor’s fork branch.',
        'A workflow triggered by `pull_request` using a short-lived OIDC token whose AWS trust policy restricts `sub` to `repo:acme/rates:ref:refs/heads/main`.',
        'Storing a long-lived production cloud key in repository secrets where any user with repo write access can trigger workflows that read it.',
      ],
      answers: [0, 1, 3],
      hint: 'Check what happens when an untrusted repo/fork or broad write access can reach cloud credentials.',
      explanation:
        'An unscoped OIDC `sub` claim lets *external* repositories assume your AWS role (A). Checking out and building fork code inside `pull_request_target` executes untrusted code with base-repo secrets (B). Static repository secrets are readable by any user with write access to the repo (D). Choice C properly uses short-lived OIDC tokens tightly scoped to `main`.',
      tags: ['oidc', 'ci-cd', 'security'],
    },
    {
      id: 'ch04-p10',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'What is the name of the phenomenon in which a language model fixes an error when told a user made it, yet leaves the identical error standing when it is attributed to the model’s own output?',
      acceptedAnswers: [
        'self-correction blind spot',
        'the self-correction blind spot',
        'self correction blind spot',
      ],
      hint: 'It explains why reviewing a diff in a fresh read-only subagent beats asking the authoring session to check its own work.',
      explanation:
        'The **self-correction blind spot** (measured at 64.5% on non-reasoning models in Self-Correction Bench) proves models possess the capability to spot the error but fail to activate it on their own prior output—which is why review subagents should start in a fresh context with only the plan and diff.',
      tags: ['review', 'ai-risks'],
    },
    {
      id: 'ch04-p11',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Your team pins an exact model ID for the LLM address corrector and ships **zero code changes** all week. On Thursday morning, the nightly regression eval drops from 96% to 84% (well outside statistical error bars) because apartment numbers are suddenly being dropped. What is the most accurate diagnosis?',
      choices: [
        'The eval framework must have a bug because a pinned model ID guarantees identical outputs forever.',
        'A pinned model ID does not guarantee pinned behavior—silent provider infrastructure updates can shift observable outputs even when model ID and weights are unchanged.',
        'Deterministic unit tests would have caught this shift on pull requests without needing nightly evals.',
        'The drop is normal sampling noise and can be ignored because no commit was deployed.',
      ],
      answer: 1,
      explanation:
        'Providers document that infrastructure updates can produce observable behavior differences even with an unchanged model ID and weights. Because no repository commit occurs, PR gates never run—only **scheduled nightly regression evals** with pre-sized error bars catch silent drift.',
      tags: ['evals', 'monitoring'],
    },
    {
      id: 'ch04-p12',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'An agent is implementing a change to the **billable-weight pricing rule**. Design the **risk-tier & GitHub repository enforcement setup** so that (1) the right humans review it, (2) neither an admin nor the author can rubber-stamp or bypass the gate, and (3) the agent cannot smuggle unreviewed code in *after* a reviewer clicks Approve.',
      modelAnswer:
        'Settle the change as a **high-risk tier** at **plan approval** (requiring mutation testing, property tests, contract tests, and outside/domain review) before any diff exists. In GitHub: (1) assign the pricing team in `CODEOWNERS` and require code-owner approval via branch protection; (2) enable **"Do not allow bypassing the above settings"** so admins/owners cannot bypass review; (3) enable **"Dismiss stale pull request approvals when new commits are pushed"** and **"Require approval of the most recent reviewable push"** so any post-approval commit pushed by the agent invalidates approval and requires a different person to re-approve; and (4) gate the production deploy job behind a **protected environment** with required reviewers and **"Prevent self-review"** enabled.',
      rubric: [
        'Assigns the high-risk tier at plan approval (before the diff) and matches heavy automated gates to pricing impact.',
        'Uses `CODEOWNERS` with required code-owner approval and disables admin bypass ("Do not allow bypassing").',
        'Addresses post-approval agent pushes using "Dismiss stale approvals" and "Require approval of the most recent reviewable push".',
        'Protects the production deployment job with a protected environment and "Prevent self-review".',
      ],
      explanation:
        'Rationing human review via risk tiers only holds if repository controls mechanically prevent bypasses and post-approval drift—especially when coding agents routinely push follow-up commits after initial review.',
      tags: ['risk-tiers', 'governance', 'review'],
    },
  ],
  flashcards: [
    {
      id: 'ch04-f1',
      front: 'In what order are coding-agent permission rules evaluated, and can specificity or `CLAUDE.md` override that order?',
      back: '**Deny → Ask → Allow** (first match wins).\n\nNeither rule specificity nor instructions in prompts/`CLAUDE.md` can override it—rules are enforced by the harness outside the model.',
      tags: ['permissions', 'guardrails'],
    },
    {
      id: 'ch04-f2',
      front: 'Contrast **Coverage**, **Mutation Score**, and **Property-Based Testing** on what each actually proves.',
      back: '- **Coverage:** Which lines/branches *executed* (blind to assertionless Unknown Tests).\n- **Mutation score:** Whether tests fail when code *changes* (blind if tests were derived from already-buggy code).\n- **Properties:** Whether universal spec invariants hold across randomly generated inputs (shrunk to minimal counterexamples).',
      tags: ['testing'],
    },
    {
      id: 'ch04-f3',
      front: 'Compare **diff-aware** vs. **full** static security scans, and state Google’s trust bar for static review findings.',
      back: '- **Diff-aware (PR):** Fast, inspects only modified files, **misses cross-file source-to-sink taint paths**.\n- **Full scan (scheduled):** Traces cross-file paths across the whole repo, too slow for every PR.\n- **Google’s trust bar:** Developers should consider findings real issues **≥90%** of the time, or trust erodes.',
      tags: ['static-analysis', 'security'],
    },
    {
      id: 'ch04-f4',
      front: 'A credential was pushed to a remote Git repository. Why must you **revoke/rotate first** instead of force-pushing a history rewrite first?',
      back: 'A history rewrite only removes the secret from **your** repository; forks, clones, caches, and event streams still hold a working copy.\n\n**Revoking at the provider** invalidates every copy immediately.',
      tags: ['secrets', 'security'],
    },
    {
      id: 'ch04-f5',
      front: 'What is the difference between a **capability eval** and a **regression eval suite**, and why run regression evals nightly?',
      back: '- **Capability eval:** Starts hard to measure what a probabilistic component can do.\n- **Regression suite:** Graduated high-pass-rate cases run continuously to catch drift.\n- **Why nightly:** Silent provider infrastructure updates can shift outputs even with a pinned model ID and zero code deploys.',
      tags: ['evals'],
    },
    {
      id: 'ch04-f6',
      front: 'Name the 4 GitHub controls that prevent unreviewed or post-approval agent changes from reaching production.',
      back: '1. `CODEOWNERS` with required owner approval\n2. **Do not allow bypassing** branch protection (blocks admin bypass)\n3. **Dismiss stale approvals** + **Require approval of most recent push** (stops post-approval agent commits)\n4. **Protected environments** with required reviewers + **Prevent self-review**',
      tags: ['governance', 'review'],
    },
  ],
});
