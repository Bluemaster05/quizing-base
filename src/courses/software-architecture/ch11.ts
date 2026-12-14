import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch11',
  number: 11,
  title: 'The Unreviewed Grant',
  summary:
    'Controlling the unreviewed privileges granted to dependencies, CI actions, and coding agents — immutable pins, provenance limits, confused deputies, cooldowns, trusted publishing, two-person releases, egress allowlists, and atomic rotation.',

  terms: [
    {
      id: 'ch11-release-tarball',
      term: 'Release tarball',
      definition:
        'A compressed archive of a project’s source code that a maintainer builds, signs, and publishes as a release — which can include generated files absent from the Git repository.',
      example:
        'In XZ Utils 5.6.0, the altered `m4/build-to-host.m4` build script existed only inside the release tarball, never in the public Git repository.',
      tags: ['supply-chain', 'postmortem'],
    },
    {
      id: 'ch11-backdoor',
      term: 'Backdoor',
      definition:
        'Hidden code intentionally planted in software so its author can bypass normal authentication or security checks and take control of a system.',
      example:
        'The XZ Utils backdoor hijacked `RSA_public_decrypt` inside `sshd` to execute commands signed by the attacker’s private key as `root`.',
      tags: ['security', 'postmortem'],
    },
    {
      id: 'ch11-dependency',
      term: 'Dependency',
      definition:
        'An external package or library that a project installs and executes, usually written and maintained by someone else.',
      example:
        'Permit lists 14 direct dependencies in `package.json`, such as `express`, `pg`, and `bcrypt`.',
      tags: ['supply-chain'],
    },
    {
      id: 'ch11-transitive-dependency',
      term: 'Transitive dependency',
      definition:
        'A dependency pulled in indirectly by another dependency, rather than chosen by name by the project itself.',
      example:
        'On Debian and Fedora, a distribution patch linked `sshd → libsystemd → liblzma`, making `liblzma` a transitive dependency of the SSH server.',
      tags: ['supply-chain'],
    },
    {
      id: 'ch11-immutable-identifier',
      term: 'Immutable identifier',
      definition:
        'A content-addressed name (such as a SHA-512 package hash or 40-character Git commit SHA) that refers to one exact set of bytes and can never be repointed.',
      example:
        'Pinning `actions/checkout@11bd71...` names one commit permanently, unlike the movable Git tag `@v4`.',
      tags: ['supply-chain', 'patterns'],
    },
    {
      id: 'ch11-provenance',
      term: 'Provenance',
      definition:
        'A cryptographically signed record stating where, when, and how a software artifact was built (repository, commit, workflow file, and run).',
      example:
        'npm provenance proves which GitHub Actions workflow and commit built `keyv@6.0.0`, but cannot prove the commit was authorized or safe.',
      tags: ['supply-chain', 'security'],
    },
    {
      id: 'ch11-confused-deputy',
      term: 'Confused deputy',
      definition:
        'A privileged program that holds authority for one purpose and is tricked into exercising that authority on behalf of an untrusted caller.',
      example:
        'A CI workflow triggered by `pull_request_target` that holds publish secrets and executes an attacker’s pull-request title in a shell command.',
      tags: ['security', 'ci'],
    },
    {
      id: 'ch11-lockfile',
      term: 'Lockfile',
      definition:
        'A file recording the exact resolved version, download address, and cryptographic content hash of every direct and transitive package a project installs.',
      example:
        '`package-lock.json` lists all 612 packages Permit installs along with each tarball’s `sha512-...` integrity hash.',
      tags: ['supply-chain'],
    },
    {
      id: 'ch11-pin',
      term: 'Pin',
      definition:
        'To name a dependency or CI action by an immutable identifier so that the executed code changes only when the team explicitly edits the pin.',
      example:
        'Running `npm ci` against a committed lockfile and referencing GitHub Actions by full 40-character commit SHAs.',
      tags: ['supply-chain', 'patterns'],
    },
    {
      id: 'ch11-cooldown',
      term: 'Cooldown',
      definition:
        'A package-manager or updater rule refusing to install newly published package versions until they have been public for a minimum elapsed time.',
      example:
        'Setting `min-release-age=7` in `.npmrc` or `minimumReleaseAge` (1440 min default in pnpm 11) skips fast-takedown worms removed within hours.',
      tags: ['supply-chain', 'patterns'],
    },
    {
      id: 'ch11-workload-identity',
      term: 'Workload identity',
      definition:
        'Signed proof issued by a CI system identifying which repository, workflow, ref, and environment a job belongs to, exchanged for a short-lived credential.',
      example:
        'GitHub Actions mints an OIDC identity token carrying `repository`, `workflow_ref`, `ref`, and `environment` claims.',
      tags: ['ci', 'auth'],
    },
    {
      id: 'ch11-environment',
      term: 'Environment',
      definition:
        'In GitHub Actions, a named set of protection rules (such as required reviewers and allowed branches/tags) and scoped secrets checked before a job runs.',
      example:
        'Gating Permit’s `npm-publish` job on an environment that requires a second reviewer, blocks self-review, and accepts only `v*` tags.',
      aliases: ['GitHub Actions environment', 'deployment environment'],
      tags: ['ci', 'security'],
    },
    {
      id: 'ch11-egress-allowlist',
      term: 'Egress allowlist',
      definition:
        'A list of approved outbound network destinations for a machine or CI job, with every other outbound connection blocked by default.',
      example:
        'Restricting a CI test job to `registry.npmjs.org:443` and `github.com:443` so malware cannot fetch payloads from unexpected hosts.',
      tags: ['ci', 'security'],
    },
    {
      id: 'ch11-rotate',
      term: 'Rotate',
      definition:
        'To issue a replacement secret or credential and revoke the old one so the previous value stops working.',
      example:
        'Generating a new `DEPLOY_KEY`, updating the deployment environment, and revoking the old key.',
      tags: ['security', 'operations'],
    },
    {
      id: 'ch11-atomic',
      term: 'Atomic',
      definition:
        'Describes a secret rotation in which every affected secret is revoked together in one short sitting so no surviving old secret can be used to steal the newly rotated ones.',
      example:
        'Rotating `DATABASE_URL` and `DEPLOY_KEY` together on Monday instead of changing the DB password Monday and leaving the leaked deploy key active until Friday.',
      aliases: ['atomic rotation'],
      tags: ['security', 'operations'],
    },
    {
      id: 'ch11-trusted-publishing',
      term: 'Trusted publishing',
      definition:
        'A package-registry feature (on npm and PyPI) that exchanges a CI job’s OIDC workload identity token for a short-lived, single-publish credential so no static publish token is stored.',
      example:
        'Configuring `permit-zones` on npm to accept publishes only from `release.yml` running in the `npm-publish` environment.',
      tags: ['ci', 'supply-chain'],
    },
    {
      id: 'ch11-shell-injection',
      term: 'Shell injection',
      definition:
        'A vulnerability in which untrusted input is interpolated directly into a shell command string, causing the shell to execute attacker-controlled commands.',
      example:
        'In the Nx `s1ngularity` attack, pasting a pull request title directly into a `pull_request_target` workflow shell command let attackers steal the npm publish token.',
      tags: ['ci', 'security'],
    },
    {
      id: 'ch11-tag-ruleset',
      term: 'Tag ruleset',
      definition:
        'Repository rules restricting who may create, update (move), or delete matching Git tags so unauthorized writers cannot trigger tag-gated releases or hijack existing version tags.',
      example:
        'Restricting `v*` tag creation, updates, and deletions to the repository admin role.',
      tags: ['ci', 'security'],
    },
  ],

  topics: [
    {
      id: 'ch11-xz-execution-matrix',
      title: 'XZ Utils Postmortem & The Execution Matrix',
      summary:
        'How a multi-year takeover hid a backdoor inside a release tarball, why Arch Linux survived, and the 3 × 3 matrix of when and where dependencies execute.',
      relatedTermIds: [
        'ch11-release-tarball',
        'ch11-backdoor',
        'ch11-dependency',
        'ch11-transitive-dependency',
        'ch05-postmortem',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'The XZ Utils postmortem (CVE-2024-3094, CVSS 10.0)',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Multi-year social engineering:** Over 2+ years, persona "Jia Tan" gained commit access and then release-tarball signing rights from the burned-out solo maintainer, and disabled `ifunc` in OSS-Fuzz.',
            '**Repo-vs-tarball split:** Harmless-looking binary test files sat in `tests/files/` in Git, while the altered `m4/build-to-host.m4` script that unpacked and linked the payload existed **only in the 5.6.0/5.6.1 release tarballs**.',
            '**Transitive chain into `sshd`:** Debian and Fedora patched OpenSSH (`sshd`) to link `libsystemd`, which linked `liblzma`. Under narrow build and runtime conditions (x86-64 Linux, Debian/RPM build, `/usr/sbin/sshd`, `TERM` unset, `LANG` set), the backdoor hijacked `RSA_public_decrypt` to run attacker-signed commands as `root`.',
            '**Discovery & survival:** Andres Freund caught it via a ~0.5 s SSH login slowdown (`0.299 s → 0.807 s`) and Valgrind errors before it reached stable enterprise distros. **Arch Linux** was unaffected for two reasons: it did not use Debian/RPM package builds *and* its `sshd` was not patched to link `liblzma`.',
          ],
        },
        {
          type: 'heading',
          text: 'Three moments a dependency executes',
        },
        {
          type: 'table',
          headers: ['Execution moment', 'Example', 'Package-manager protection?'],
          rows: [
            ['**1. Install**', '`preinstall` / `postinstall` scripts; Python source dists (`setup.py`).', 'Blocked by default in npm 12, pnpm 10+, Yarn 4.14+; Python `pip --only-binary :all:` refuses source builds.'],
            ['**2. Build**', 'Bundler plugins (`npm run build`), distribution build scripts (XZ Utils).', '**No** — runs with the builder’s full privileges.'],
            ['**3. Load**', '`require("permit-zones")` top-level code; `sshd` loading `liblzma`.', '**No** — runs every time the application starts with the process’s full privileges.'],
          ],
        },
        {
          type: 'heading',
          text: 'Three places those privileges reach',
        },
        {
          type: 'table',
          headers: ['Environment', 'What every loaded dependency can reach'],
          rows: [
            ['**Developer laptop**', '`~/.ssh` keys, `~/.npmrc`, `gh` auth tokens, local repos.'],
            ['**CI runner**', 'Every job secret (`NPM_TOKEN`, `DEPLOY_KEY`, `GITHUB_TOKEN`) and runner memory.'],
            ['**Production server**', '`DATABASE_URL`, customer tables, outbound network.'],
          ],
        },
      ],
    },

    {
      id: 'ch11-pins-lockfiles-provenance',
      title: 'Immutable Identifiers, Lockfiles & Provenance Limits',
      summary:
        'Why mutable version ranges and Git tags get hijacked, how hashes and workflow lockfiles pin exact bytes, and what build provenance can and cannot prove.',
      relatedTermIds: [
        'ch11-immutable-identifier',
        'ch11-lockfile',
        'ch11-pin',
        'ch11-provenance',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'A version range (`"pg": "^8.11.0"`) trusts future releases that do not exist yet, and a Git tag (`uses: actions/checkout@v4`) is a movable label. An **immutable identifier** (a lockfile SHA-512 hash or 40-character Git commit SHA) names one exact set of bytes forever.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Moved-tag compromises: tj-actions & Trivy',
          text: '- **`tj-actions/changed-files` (March 2025):** Using a stolen bot token (likely from compromised `reviewdog/action-setup@v1`), attackers moved version tags across 23,000+ repos to a malicious commit that read runner memory, **double-base64-encoded** secrets to bypass GitHub log masking, and printed them to public logs. Commit-SHA pins were untouched.\n- **Trivy (March 2026):** Attackers moved **76 of 77** `trivy-action` tags (leaving only immutable release `0.35.0` untouched) plus `setup-trivy` tags and published malicious `Trivy 0.69.4`. Because actions can fetch other actions/binaries at runtime, GitHub recommends both commit-SHA pins and **workflow lockfiles**.',
        },
        {
          type: 'table',
          headers: ['Trusts a mutable name', 'Pins immutable content'],
          rows: [
            ['`uses: actions/checkout@v4`', '`uses: actions/checkout@11bd71...` (verified on upstream repo, not a fork)'],
            ['`run: npm install`', '`run: npm ci` (fails if `package.json` & lockfile disagree; never rewrites)'],
            ['`pip install -r requirements.txt`', '`pip install --require-hashes -r requirements.txt`'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two pinning caveats',
          text: '1. **First download:** A lockfile hash protects every install *after* the first one; it does not prove the first download was clean, and a PR can change `resolved` + `integrity` together.\n2. **Fork commits:** GitHub accepts commit SHAs that exist only in a fork, so verify a new SHA belongs to the upstream action’s history.',
        },
        {
          type: 'heading',
          text: 'What provenance proves — and cannot prove',
        },
        {
          type: 'table',
          headers: ['Provenance answers', 'Provenance CANNOT answer'],
          rows: [
            ['Which repository built the package', 'Should that commit have been merged?'],
            ['Which exact commit was built', 'Was that maintainer’s account compromised?'],
            ['Which workflow file & run produced it', 'Is the code safe (non-malicious) to run?'],
          ],
        },
        {
          type: 'example',
          title: 'Brief: The keyv worm (August 2026) — valid provenance, malicious package',
          problem:
            'An attacker hijacked the `keyv` maintainer’s GitHub account, pushed a `preinstall` worm directly to `main`, and let the project’s own GitHub Actions release workflow publish `keyv@6.0.0` with trusted publishing. Did provenance fail?',
          solution:
            'No — provenance worked exactly as designed by truthfully attesting which commit and workflow built the tarball. Provenance stops hidden repo-vs-tarball splits (like XZ Utils), but **cannot stop authorized-looking commits from a compromised account**. Defending against that requires PR reviews on `main`, two-person release environments, default-blocked install scripts, and cooldowns.',
        },
      ],
    },

    {
      id: 'ch11-deputies-and-rights',
      title: 'Confused Deputies, Ambient Authority & Separating Rights',
      summary:
        'Distinguishing Norm Hardy’s confused deputy from ambient authority in CI, and why repo-wide secrets collapse Commit, Release, Publish, and Deploy into one right.',
      relatedTermIds: [
        'ch11-confused-deputy',
        'ch11-shell-injection',
        'ch04-pull-request-target',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Norm Hardy coined **confused deputy** (1988) for a privileged compiler tricked by a user into overwriting a billing file. CI runners hit this problem in two distinct forms:',
        },
        {
          type: 'list',
          items: [
            '**Strict confused deputy:** A workflow triggered by `pull_request_target` (which runs on outsiders’ PRs *with repository secrets*) interpolates untrusted input like a PR title into a shell command (**shell injection**) or executes PR code — as happened in **Nx `s1ngularity`** and **Trivy**.',
            '**Ambient authority:** A workflow exposes `NPM_TOKEN` or `DEPLOY_KEY` in the environment of jobs that don’t need them (such as `npm test`), handing publish/deploy power to all 612 dependencies loaded during tests.',
          ],
        },
        {
          type: 'heading',
          text: 'Why repo-wide secrets collapse four separate rights',
        },
        {
          type: 'paragraph',
          text: 'In Permit, all three students (Maya, Theo, Jordan) can merge code, only Theo should deploy, and only Maya should publish `permit-zones`. Yet with secrets stored at the repository level, **anyone with write access can push a branch that edits a workflow file** — adding `on: push` or deleting `if: github.ref == \'refs/heads/main\'` — and run it immediately with repository secrets, bypassing `main` branch protection completely.',
        },
        {
          type: 'table',
          headers: ['Right', 'Meant to hold it', 'Actually holds it (with repo-wide secrets)'],
          rows: [
            ['**Commit & merge**', 'Maya, Theo, Jordan', 'Maya, Theo, Jordan'],
            ['**Release a version**', 'Maya', 'Anyone who can push a branch editing the workflow'],
            ['**Publish to npm**', 'Maya', 'Any job — and any of 612 packages — that can read `NPM_TOKEN`'],
            ['**Deploy to prod**', 'Theo', 'Any job or package that can read `DEPLOY_KEY`'],
          ],
        },
      ],
    },

    {
      id: 'ch11-pinning-cooldowns-scripts',
      title: 'Pinning, Cooldowns & Per-Version Script Approvals',
      summary:
        'Reviewing lockfile diffs, delaying newly published versions to dodge fast worms, and approving install scripts only for exact reviewed versions.',
      relatedTermIds: ['ch11-pin', 'ch11-lockfile', 'ch11-cooldown'],
      blocks: [
        {
          type: 'heading',
          text: 'Reading lockfile diffs on update PRs',
        },
        {
          type: 'paragraph',
          text: 'Automated updaters (Dependabot, Renovate) move one pin at a time so tests and reviewers inspect each upgrade. Remember that **CI tests run the new code before human review**, so test jobs must hold zero publish/deploy secrets. On every lockfile diff, watch for red flags:',
        },
        {
          type: 'list',
          items: [
            '`resolved` URL pointing to any host other than the expected registry (e.g., `registry.npmjs.org`).',
            'A routine patch release unexpectedly adding brand-new transitive packages.',
            'A newly added `"hasInstallScript": true` flag on a package that previously had none.',
          ],
        },
        {
          type: 'heading',
          text: 'Cooldowns: strong against fast worms, blind to slow backdoors',
        },
        {
          type: 'table',
          headers: ['Incident', 'Time public before removal / discovery', 'Stopped by a 1-day cooldown?'],
          rows: [
            ['**`keyv` worm (Aug 2026)**', '~1 hour (09:35 → 10:39 UTC)', '**Yes**'],
            ['**Nx `s1ngularity` (Aug 2025)**', '~4 hours', '**Yes**'],
            ['**XZ Utils 5.6.0 (Feb–Mar 2024)**', '34 days', '**No** — hidden far beyond any practical cooldown'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Configure `min-release-age=7` in `.npmrc` (with `min-release-age-exclude=<pkg>` when an urgent security fix cannot wait), pnpm’s `minimumReleaseAge` (defaults to 1440 minutes = 1 day), or Dependabot’s `cooldown` (which automatically exempts security updates).',
        },
        {
          type: 'heading',
          text: 'Per-version install script approvals',
        },
        {
          type: 'paragraph',
          text: 'When a native package like `bcrypt` genuinely needs an install script, inspect its `package.json` script first and approve **only that exact version** (`npm install-scripts approve bcrypt` → `allowScripts` for `bcrypt@6.0.0`, or pnpm’s `allowBuilds`). When `bcrypt@6.0.1` arrives, its install script stays blocked until reviewed and approved again.',
        },
      ],
    },

    {
      id: 'ch11-trusted-publishing-egress-rotation',
      title: 'Trusted Publishing, Two-Person Releases, Egress & Atomic Rotation',
      summary:
        'Replacing stored publish tokens with OIDC workload identity, enforcing two-person release environments and tag rulesets, constraining outbound network traffic, and rehearsing atomic secret rotation.',
      relatedTermIds: [
        'ch11-workload-identity',
        'ch11-trusted-publishing',
        'ch11-environment',
        'ch11-tag-ruleset',
        'ch11-egress-allowlist',
        'ch11-rotate',
        'ch11-atomic',
        'ch04-oidc',
      ],
      blocks: [
        {
          type: 'heading',
          text: '1. Trusted publishing & least-privilege tokens',
        },
        {
          type: 'list',
          items: [
            'Use **OIDC trusted publishing** (npm / PyPI) so the publish job exchanges a short-lived workload identity token instead of storing `NPM_TOKEN` — then **revoke the old static token** on npm (deleting the GitHub secret alone leaves copied tokens alive).',
            'Grant `id-token: write` **only** to a separate publish job that runs **no dependency code** (it publishes an artifact built earlier).',
            'Set top-level `permissions: contents: read` and `persist-credentials: false` on `actions/checkout` so `GITHUB_TOKEN` isn’t written to disk for dependencies to steal.',
          ],
        },
        {
          type: 'heading',
          text: '2. Two-person environments & tag rulesets',
        },
        {
          type: 'paragraph',
          text: 'Put the publish job behind a GitHub Actions **environment** (e.g., `npm-publish`) and lock every bypass path:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'List required reviewers, enable **Prevent self-review**, and **disable administrator bypass**.',
            'Restrict the environment to `v*` version tags only (and put `DEPLOY_KEY` inside a `main`-only `production` environment).',
            '**Bind the environment name (`npm-publish`) in npm’s trusted publisher settings** — otherwise a branch copy of `release.yml` could delete the `environment:` line and still mint a valid token.',
            'Add a **`v*` tag ruleset** restricting tag creation, updates (moves), and deletions to admins so non-admin teammates cannot push `v1.5.1` to trigger a publish without the release owner.',
            'On npm, require 2FA and disable stored publishing tokens.',
          ],
        },
        {
          type: 'heading',
          text: '3. Egress allowlists — strengths and blind spots',
        },
        {
          type: 'paragraph',
          text: 'Tools like StepSecurity’s **Harden-Runner** (`egress-policy: block`) caught `tj-actions` contacting `gist.githubusercontent.com` and would block Trivy’s exfiltration to typo-squatted `scan.aquasecurtiy.org`. However, allowlists have **three blind spots**:',
        },
        {
          type: 'list',
          items: [
            '**Public workflow logs** — printing double-encoded secrets requires no blocked outbound connection.',
            '**Allowed hosts** — stolen secrets can be pushed to a rogue repo on allowed `github.com` (as Nx `s1ngularity` did).',
            '**`sudo` / Docker on runners** — a step running as root can turn off the allowlist unless `disable-sudo` is set (and Docker networking can still narrow the guarantee).',
          ],
        },
        {
          type: 'heading',
          text: '4. Rehearsed atomic secret rotation',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Close the leak first** — remove the malicious package, action, or vulnerable workflow before rotating, or the next run leaks the new secrets too.',
            '**Rotate all affected secrets atomically in one sitting** — rotating `DATABASE_URL` Monday and `DEPLOY_KEY` Friday lets the attacker deploy code Tuesday that steals the new DB password (Trivy’s non-atomic February rotation left attackers inside for the March attack).',
            '**Redeploy from a known-good commit** — rotation alone does not remove code already deployed.',
            '**Audit for attacker persistence** — check for rogue npm versions, added deploy keys, extra tokens, or new collaborators (and rehearse the full secret inventory checklist twice a semester).',
          ],
        },
      ],
    },

    {
      id: 'ch11-ai-supply-chain',
      title: 'The AI Angle: Agent Supply-Chain Threats',
      summary:
        'How coding agents amplify package-install risk, why malware targets installed AI CLIs, limits of deny rules and sandboxes, and workspace trust persistence for repo hooks.',
      relatedTermIds: [
        'ch11-confused-deputy',
        'ch11-egress-allowlist',
        'ch03-hook',
        'ch03-prompt-injection',
        'ch04-deny-rules',
        'ch04-slopsquatting',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Four ways coding agents expand the supply-chain surface',
        },
        {
          type: 'list',
          items: [
            '**Unreviewed installs with developer privileges:** An agent adding a package and running `npm install` executes with `~/.ssh`, `~/.npmrc`, and `gh` tokens. In auto mode, a package the agent *just* added to `package.json` can count as a declared dependency.',
            '**Package hallucinations (slopsquatting):** LLMs invent plausible nonexistent package names that attackers register ahead of time.',
            '**Prompt injection:** Malicious instructions in a README or issue borrow the agent’s privileges.',
            '**Weaponizing installed AI CLIs:** In **Nx `s1ngularity`**, the malicious `postinstall` script invoked `claude --dangerously-skip-permissions`, `gemini --yolo`, and `q chat --trust-all-tools` to hunt for credential files. Many LLMs refused (succeeding on 95 of 366 machines), yet the non-AI script still exfiltrated >1,000 valid GitHub tokens to public `s1ngularity-repository` repos.',
          ],
        },
        {
          type: 'heading',
          text: 'Deny rules vs. sandbox limits',
        },
        {
          type: 'table',
          headers: ['Defense', 'What it blocks', 'Gaps to know'],
          rows: [
            ['**Deny rules** (`.claude/settings.json`)', 'Exact command text patterns like `Bash(npm install *)` or `--min-release-age=0`.', 'Fragile against alternate spellings (`npm i`, `npm add`, `--min-release-age 0`), `sh -c "..."`, env vars (`npm_config_...`), and direct edits to `package.json` `allowScripts` (which auto mode doesn’t route to the classifier unlike `.npmrc`).'],
            ['**OS Sandbox + network proxy**', 'Limits file writes and routes shell network connections through an allowed-domains proxy.', '**Off by default**, **unavailable on native Windows**, allows reading `~/.ssh` unless `sandbox.filesystem.denyRead` is configured, and allowed domains (`github.com`) can still exfiltrate data.'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Workspace trust persists across future git pulls',
          text: 'The **`keyv` worm** planted a startup hook in `.claude/settings.json` and an auto-run task in `.vscode/tasks.json`. Once a developer trusts a folder on Monday, a new hook pulled on Wednesday runs automatically on Thursday **without asking again** (and `claude -p` or non-repo subfolders inside a trusted parent skip the trust prompt altogether). Treat `.claude/` and `.vscode/` diffs as executable code in code review.',
        },
      ],
    },
  ],

  problems: [
    {
      id: 'ch11-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Arch Linux shipped the compromised XZ Utils 5.6.0/5.6.1 versions, yet its systems were not exposed to the SSH backdoor. Why?',
      choices: [
        'Arch Linux audited every line of the `m4/build-to-host.m4` tarball script by hand.',
        'Arch Linux builds packages with `makepkg` (not Debian or RPM builds, so the build trigger didn’t fire) and does not patch `sshd` to link `libsystemd`/`liblzma`.',
        'Arch Linux runs OpenSSH inside a WebAssembly sandbox without `root` privileges.',
        'Arch Linux enforces a mandatory 60-day package cooldown on all upstream updates.',
      ],
      answer: 1,
      explanation:
        'The XZ backdoor’s build script only activated during Debian or RPM package builds, and its runtime hook only fired inside `sshd` when `sshd` linked `liblzma` (via Debian/Fedora’s `libsystemd` patch). Arch met neither condition.',
      tags: ['postmortem', 'transitive-dependency'],
    },
    {
      id: 'ch11-p2',
      type: 'true-false',
      difficulty: 'easy',
      prompt:
        'Because npm 12 and pnpm block dependency install scripts (`preinstall`/`postinstall`) by default, a compromised JavaScript dependency can no longer execute malicious code on your developer laptop or production server.',
      answer: false,
      explanation:
        'False. Blocking install scripts only guards the **install** moment. A malicious dependency still executes with full process privileges at the **build** moment (e.g., bundler plugins) and at the **load** moment (top-level code running on `require()`/`import`).',
      tags: ['execution-moments', 'supply-chain'],
    },
    {
      id: 'ch11-p3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'During the `tj-actions/changed-files` and `trivy-action` compromises, why did workflows pinned to a 40-character commit SHA (or Trivy’s immutable release `0.35.0`) stay clean while workflows referencing `@v44.5.1` or `@0.34.0` were compromised?',
      choices: [
        'GitHub automatically scans commit-SHA references with antivirus before running them.',
        'A Git tag is a mutable label an attacker with repo write access can repoint to a malicious commit, whereas a commit SHA (or immutable release) permanently names one exact set of bytes.',
        'Workflows using commit SHAs never receive `GITHUB_TOKEN` or repository secrets.',
        'Commit SHAs disable outbound networking on GitHub-hosted runners.',
      ],
      answer: 1,
      explanation:
        'Moving a mutable Git tag changes which commit every workflow using that tag downloads on its next run. A full commit hash (verified on the upstream repo) is an immutable identifier that cannot be silently repointed.',
      tags: ['pinning', 'immutable-identifier'],
    },
    {
      id: 'ch11-p4',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'In August 2026, `keyv@6.0.0` shipped a credential-stealing worm carrying valid npm signatures and GitHub Actions provenance. What does this incident demonstrate about build provenance?',
      choices: [
        'Build provenance is cryptographically broken and provides no value against tarball tampering.',
        'Provenance proves *which* repository, commit, and workflow built a package, but cannot prove that the commit was authorized or free of malicious code.',
        'Provenance only works when paired with long-lived `NPM_TOKEN` secrets.',
        'Running `npm audit signatures` automatically verifies that the package came from the expected GitHub repository.',
      ],
      answer: 1,
      hint: 'Recall the two columns of what provenance answers vs. cannot answer.',
      explanation:
        'The attacker pushed directly to `main` using the maintainer’s compromised account, and the real workflow built and attested the package. Provenance defeats repo-vs-tarball splits (like XZ Utils) but cannot vouch for malicious code committed in plain sight. Also note `npm audit signatures` checks validity without verifying *which* repository built it.',
      tags: ['provenance', 'briefs'],
    },
    {
      id: 'ch11-p5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Which pair accurately distinguishes a **strict confused deputy** from **ambient authority** in a CI pipeline?',
      choices: [
        'Confused deputy: a `pull_request_target` workflow holding repo secrets executes an outsider’s PR title via shell injection. Ambient authority: a test job exposes `NPM_TOKEN` in its environment to all 612 packages loaded by `npm test`.',
        'Confused deputy: using `npm install` instead of `npm ci`. Ambient authority: forgetting to pin a GitHub Action by commit SHA.',
        'Confused deputy: rotating secrets over several days. Ambient authority: disabling `ifunc` in OSS-Fuzz.',
        'Confused deputy: storing credentials in `~/.ssh`. Ambient authority: printing secrets to a workflow log.',
      ],
      answer: 0,
      explanation:
        'In Norm Hardy’s strict confused deputy, a privileged program is actively steered by an untrusted caller (such as a PR title in Nx `s1ngularity`). Ambient authority is the looser pattern where a runner blindly exposes job secrets to every dependency it loads.',
      tags: ['confused-deputy', 'ci'],
    },
    {
      id: 'ch11-p6',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'Permit switches to npm trusted publishing and adds an `npm-publish` GitHub environment with required reviewers. However, Theo (who has write access, not admin) can still bypass review by pushing a branch that edits `release.yml`, or by pushing a new `v1.5.1` tag with Jordan approving. Which controls together close **both** bypasses?',
      choices: [
        'Bind `npm-publish` as the required environment inside **npm’s trusted publisher settings** so npm rejects tokens from any edited workflow that removes the `environment:` line.',
        'Restrict the `npm-publish` environment’s deployment branches/tags to **`v*` tags only** (not feature branches or `main`).',
        'Add a **`v*` tag ruleset** restricting tag creations, updates, and deletions to the repository admin role.',
        'Add `if: github.ref == \'refs/heads/main\'` inside `.github/workflows/release.yml` as the sole protection.',
        'Disable administrator bypass on the `npm-publish` environment and turn on **Prevent self-review**.',
      ],
      answers: [0, 1, 2, 4],
      hint: 'Think about which checks live *outside* the editable workflow file in GitHub and npm settings.',
      explanation:
        'Any check written inside `release.yml` (like `if: github.ref == ...`) can be deleted on a feature branch. Closing every gap requires binding `npm-publish` on npm’s side, restricting the environment to `v*` tags with self-review/admin-bypass disabled, and protecting `v*` tags with a tag ruleset.',
      tags: ['trusted-publishing', 'environment', 'tag-ruleset'],
    },
    {
      id: 'ch11-p7',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'What defensive rule tells a package manager or updater not to install a newly published version until it has been public for a set period (stopping rapid-takedown worms like Nx and `keyv`, though not 34-day backdoors like XZ)?',
      acceptedAnswers: [
        'cooldown',
        'a cooldown',
        'release cooldown',
        'minimum release age',
        'min-release-age',
        'minimumReleaseAge',
      ],
      hint: 'One word — also the name of Dependabot’s option for delaying non-security update PRs.',
      explanation:
        'A **cooldown** (such as npm’s `min-release-age` or pnpm’s `minimumReleaseAge`) skips malicious releases that are discovered and unpublished within hours (Nx ~4 h, `keyv` ~1 h), though it cannot stop backdoors hidden for weeks.',
      tags: ['cooldown', 'supply-chain'],
    },
    {
      id: 'ch11-p8',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'A CI job enables an egress allowlist permitting only `registry.npmjs.org:443` and `github.com:443`. Which exfiltration or bypass techniques can **still** defeat this allowlist?',
      choices: [
        'Double-base64-encoding secrets and printing them to the public workflow log (as `tj-actions` did).',
        'Using a stolen GitHub token to push collected secrets to a new repository on `github.com` (as Nx `s1ngularity` did).',
        'Using `sudo` (if not disabled) or a privileged Docker container on the runner to disable or circumvent the allowlist.',
        'Sending encrypted secrets to an unlisted typo-squatted domain like `scan.aquasecurtiy.org`.',
        'Downloading a second-stage payload from an unlisted host like `gist.githubusercontent.com`.',
      ],
      answers: [0, 1, 2],
      hint: 'Separate unlisted domains (which the allowlist blocks) from logs, allowed hosts, and root runner access.',
      explanation:
        'Egress allowlists block unexpected external hosts (`scan.aquasecurtiy.org`, `gist.githubusercontent.com`), but cannot stop leaks written to public workflow logs, exfiltration over an already-allowed host (`github.com`), or a root step turning off the firewall.',
      tags: ['egress-allowlist', 'ci'],
    },
    {
      id: 'ch11-p9',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Attackers steal both Permit’s `DATABASE_URL` password and its `DEPLOY_KEY`. The team rotates the database password on Monday, then waits until Friday to rotate `DEPLOY_KEY`. What goes wrong?',
      choices: [
        'PostgreSQL refuses the new password until `DEPLOY_KEY` matches its hash.',
        'On Tuesday, the attacker can still use the old `DEPLOY_KEY` to deploy code that reads and exfiltrates the newly rotated database password — and that deployed code keeps running even after Friday’s rotation.',
        'GitHub Actions automatically reverts the Monday password change after 72 hours.',
        'Nothing goes wrong as long as the database password was changed first.',
      ],
      answer: 1,
      explanation:
        'Non-atomic rotation leaves a surviving credential that can reach newly rotated secrets — the exact flaw noted in Aqua’s February 2026 Trivy postmortem. Teams must close the leak, rotate all affected secrets in one sitting, redeploy from a trusted commit, and audit for persistence.',
      tags: ['atomic-rotation', 'incident-response'],
    },
    {
      id: 'ch11-p10',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'In the Nx `s1ngularity` attack, what vulnerability occurred when a `pull_request_target` workflow pasted an untrusted pull request title directly into a runner command string?',
      acceptedAnswers: [
        'shell injection',
        'command injection',
        'os command injection',
      ],
      hint: 'Two words: the untrusted text was executed directly by the runner’s shell.',
      explanation:
        '**Shell injection** (command injection) lets an attacker embed shell metacharacters in untrusted input like a PR title so the runner executes arbitrary commands with the workflow’s secrets.',
      tags: ['shell-injection', 'ci'],
    },
    {
      id: 'ch11-p11',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Once a developer clicks "Trust" on a repository folder in Claude Code or VS Code, any new startup hook added later by `git pull` to `.claude/settings.json` or `.vscode/tasks.json` will always trigger a fresh trust prompt before running.',
      answer: false,
      explanation:
        'False. Workspace trust is remembered per folder and covers files added later — so a hook pulled on Wednesday runs automatically on Thursday with no new prompt (and `claude -p` or non-repo subfolders under a trusted parent skip prompting too). Always review `.claude/` and `.vscode/` changes as executable code.',
      tags: ['ai-angle', 'hooks'],
    },
    {
      id: 'ch11-p12',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'A three-person team has a Node.js repo where all CI jobs share repo-wide `NPM_TOKEN` and `DEPLOY_KEY`, workflows use `@v4` tags and `npm install`, and anyone can push branches. Outline a concrete hardening plan to separate Commit, Release, Publish, and Deploy rights and reduce dependency/credential risk.',
      modelAnswer:
        '1) **Pin & block scripts:** Commit `package-lock.json`, use `npm ci` in CI, pin every GitHub Action to a verified 40-char commit SHA (plus workflow lockfile), enable a dependency cooldown (`min-release-age`), and keep install scripts blocked by default with per-version approvals (`allowScripts`). 2) **Eliminate ambient & static secrets:** Remove repo-wide `NPM_TOKEN` (revoke it on npm) and adopt OIDC **trusted publishing** where `id-token: write` lives *only* on a dedicated publish job that runs no dependency code; set `permissions: contents: read` and `persist-credentials: false` on checkout. 3) **Separate rights via environments & tag rulesets:** Move `DEPLOY_KEY` into a `main`-only `production` environment; gate publishing on an `npm-publish` environment with required reviewers, prevent self-review, admin bypass off, `v*` tags only, bound in npm’s trusted publisher config, plus a `v*` tag ruleset restricting tag creation/moves/deletions to admins. 4) **Constrain & rehearse:** Add a CI egress allowlist (`disable-sudo`), keep a full secret inventory, and rehearse closing leaks + atomic rotation + clean redeploy.',
      rubric: [
        'Pins dependencies (`npm ci` + lockfile) and GitHub Actions (commit SHAs) with cooldowns and per-version install script approvals.',
        'Replaces stored `NPM_TOKEN` with OIDC trusted publishing isolated to a dependency-free publish job (plus revoking old token and `persist-credentials: false`).',
        'Separates rights using GitHub environments (required reviewers, prevent self-review, no admin bypass, bound in npm) and a `v*` tag ruleset.',
        'Includes egress allowlisting and rehearsed atomic secret rotation (close leak → rotate all → redeploy → audit persistence).',
      ],
      explanation:
        'No single control stops every supply-chain attack: pinning stops tag moves, cooldowns stop fast worms, trusted publishing + environments separate Commit/Release/Publish/Deploy rights, egress allowlists catch unexpected C2 hosts, and atomic rotation limits damage when a leak happens anyway.',
      tags: ['ci', 'supply-chain', 'architecture'],
    },
  ],

  flashcards: [
    {
      id: 'ch11-f1',
      front: 'Name the **3 moments** a dependency executes code and the **3 environments** whose privileges it inherits.',
      back:
        '**Moments:**\n1. **Install** (`postinstall`, Python source builds — blockable by default)\n2. **Build** (bundler plugins, distro build scripts — still runs)\n3. **Load** (`require()` / shared library load — always runs)\n\n**Environments:** Developer laptop (`~/.ssh`, `~/.npmrc`), CI runner (job secrets), Production server (`DATABASE_URL`, customer DB).',
      tags: ['execution-moments'],
    },
    {
      id: 'ch11-f2',
      front: 'What does **build provenance** prove, and what can it **never** prove?',
      back:
        '- **Proves:** Which repository, commit, workflow file, and workflow run produced the artifact (catches repo-vs-tarball splits like XZ Utils).\n- **Cannot prove:** Whether that commit should have been merged, whether the maintainer’s account was hijacked, or whether the code is safe (e.g., `keyv` worm).',
      tags: ['provenance'],
    },
    {
      id: 'ch11-f3',
      front: 'How does a **strict confused deputy** differ from **ambient authority** in CI?',
      back:
        '- **Strict confused deputy:** Untrusted external input steers a privileged workflow to act on the attacker’s behalf (e.g., `pull_request_target` + PR-title shell injection in Nx).\n- **Ambient authority:** A job exposes secrets in its environment to every dependency it loads (e.g., `NPM_TOKEN` present during `npm test`).',
      tags: ['confused-deputy', 'ci'],
    },
    {
      id: 'ch11-f4',
      front: 'Which **4 settings** work together to stop a non-admin branch or teammate from bypassing release review in GitHub Actions + npm trusted publishing?',
      back:
        '1. **npm trusted publisher** explicitly requires the `npm-publish` environment name.\n2. **`npm-publish` environment** enables required reviewers, **Prevent self-review**, **no admin bypass**, and allows **`v*` tags only**.\n3. **`v*` tag ruleset** restricts tag creation, updates (moves), and deletions to admins.\n4. **npm package settings** require 2FA and refuse stored publish tokens.',
      tags: ['trusted-publishing', 'environment'],
    },
    {
      id: 'ch11-f5',
      front: 'What does a CI **egress allowlist** catch, and what are its **3 blind spots**?',
      back:
        '- **Catches:** Unexpected payload/C2 hosts (e.g., `gist.githubusercontent.com`, typo-squatted `scan.aquasecurtiy.org`).\n- **Blind spots:**\n  1. Public **workflow logs** (double-encoded secrets)\n  2. **Allowed hosts** (pushing stolen data to `github.com`)\n  3. **`sudo` / Docker** on the runner turning off or bypassing the allowlist',
      tags: ['egress-allowlist'],
    },
    {
      id: 'ch11-f6',
      front: 'What is the **4-step sequence** for an effective, atomic secret rotation after a leak?',
      back:
        '1. **Close the leak first** (remove compromised package/action/workflow).\n2. **Rotate all affected secrets atomically** in one short sitting (so no surviving key steals newly rotated ones).\n3. **Redeploy from a known-good commit** (rotation doesn’t kill already-deployed code).\n4. **Audit for persistence** (rogue package versions, new keys, tokens, or collaborators).',
      tags: ['atomic-rotation', 'checklist'],
    },
  ],
});
