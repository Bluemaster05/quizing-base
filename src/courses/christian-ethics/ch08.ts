import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch08',
  number: 8,
  title: 'Bioethics & Biomedical Technology',
  summary:
    'Evaluating reproductive, genetic, stem-cell, and cloning technologies through Norman Geisler\'s Humanist vs. Christian bioethics and Dr. Bauer\'s 4 Key Questions and 3-Step Christian Template.',

  terms: [
    {
      id: 'ch08-bioethics',
      term: 'Bioethics',
      definition:
        'The study of **medically related issues interfacing with human life issues** — broadly spanning reproduction (AI, IVF, surrogacy, cloning), organ harvesting, genetic technology, human–animal hybrids, and longevity/end-of-life care.',
      example:
        'Bioethics asks not only how to cure disease, but whether practices like commercial surrogacy, embryo destruction, or human–chimpanzee hybrids honor God\'s design and human dignity.',
      aliases: ['biomedical ethics'],
      tags: ['bioethics', 'foundations'],
    },
    {
      id: 'ch08-humanist-bioethics',
      term: 'Humanist Approach to Bioethics',
      definition:
        'Norman Geisler\'s category for secular bioethics marked by **hubris**, high optimism in human control over nature, **engineering/redesigning humans** toward a **genetic utopia**, and the maxim **"If it CAN be done, DO it"** — summarized as **"Playing God."**',
      example:
        'Julian Huxley\'s eugenics program and reports of atheistic China using CRISPR to genetically edit human babies illustrate the Humanist "Playing God" mindset.',
      aliases: ['Playing God approach', 'secular humanist bioethics'],
      tags: ['exam-key', 'geisler', 'bioethics'],
    },
    {
      id: 'ch08-christian-bioethics',
      term: 'Christian Approach to Bioethics',
      definition:
        'Norman Geisler\'s category for biblical bioethics marked by **humility** (humans as God\'s **stewards**), **cooperation with divine design**, **maintenance and repair** only, and the **principle of prudence** ("Just because it CAN be done does NOT mean it OUGHT to be done") — summarized as **"Serving God, not playing God."**',
      example:
        'Using gene therapy or adult stem cells to restore insulin production in a diabetic cooperates with God\'s created design without attempting to engineer a superior human.',
      aliases: ['Serving God approach', 'biblical bioethics'],
      tags: ['exam-key', 'geisler', 'bioethics'],
    },
    {
      id: 'ch08-luddite',
      term: 'Luddite',
      definition:
        'A person who is reflexively resistant or suspicious toward new technology, uncritically assuming **"If it\'s new, it\'s bad."**',
      example:
        'Dr. Bauer cites 1980s religious leaders who knee-jerk condemned early IVF "test-tube babies" as "of the devil" to show why Christians need principles that avoid both **Ludditism** and a **new Tower of Babel** ("If it\'s new, it\'s good").',
      aliases: ['Ludditism', 'anti-technology knee-jerk'],
      tags: ['bioethics', 'methodology'],
    },
    {
      id: 'ch08-aih',
      term: 'Artificial Insemination by Husband (AIH)',
      definition:
        'A reproductive procedure in which a **husband\'s own sperm** is medically introduced into his **wife** to overcome biological barriers to conception within the marital bond.',
      example:
        'The majority of Evangelical Theological Society (ETS) ethicists — and Dr. Bauer, via his **broken-arm analogy** — are cautiously open to AIH because it assists God\'s marital design damaged by sin.',
      aliases: ['AIH', 'homologous artificial insemination'],
      tags: ['reproduction', 'artificial-insemination'],
    },
    {
      id: 'ch08-aid',
      term: 'Artificial Insemination by Donor (AID)',
      definition:
        'A reproductive procedure in which sperm from a **non-husband male donor** is used to impregnate a married or single woman.',
      example:
        'While Geisler and Bauer agree AID is **not adultery**, the majority of SDA and evangelical ethicists reject it because it introduces a third party, undermines marital oneness (Magnuson), lets fathers bypass moral duties, and intentionally creates fatherlessness.',
      aliases: ['AID', 'heterologous artificial insemination', 'donor insemination'],
      tags: ['reproduction', 'artificial-insemination', 'exam-key'],
    },
    {
      id: 'ch08-ivf',
      term: 'In Vitro Fertilization (IVF)',
      definition:
        'A reproductive technology ("test-tube" or petri-dish fertilization) in which eggs and sperm are fertilized outside the body to create zygotes/embryos that are then implanted into a woman\'s uterus.',
      example:
        'Though cautiously accepted today by many Christians when kept spouse-to-spouse, IVF raises the **"monster issue"** of **leftover frozen embryos**, clinic mix-ups (Carolyn Savage), and non-spouse/third-party cascading dilemmas.',
      aliases: ['IVF', 'test-tube baby'],
      tags: ['reproduction', 'ivf'],
    },
    {
      id: 'ch08-embryo-adoption',
      term: 'Embryo Adoption (Snowflake Babies)',
      definition:
        'A pro-life Christian response to leftover frozen IVF embryos in which adoptive couples have another couple\'s unused frozen embryos implanted in the adoptive mother\'s womb to rescue them from destruction or perpetual freezing.',
      example:
        '**Hannah Strege** (born 2000, America\'s first "Snowflake Baby") and **Aaron & Rachel Halbert** (white evangelical couple who birthed black triplets from adopted African-American embryos) illustrate Christians acting to save embryonic life.',
      aliases: ['Snowflake Babies', 'snowflake baby'],
      tags: ['ivf', 'pro-life', 'bioethics'],
    },
    {
      id: 'ch08-surrogacy',
      term: 'Surrogacy',
      definition:
        'An arrangement in which a woman carries and births a pregnancy for another individual or couple — either **commercial** (paid) or **altruistic** (unpaid, such as a relative).',
      example:
        'Both Christians and feminists critique commercial surrogacy as **"rent-a-womb"** commodification and economic coercion — especially in India and Thailand, where a surrogate can earn **7–10× her husband\'s lifetime wages**.',
      aliases: ['surrogate pregnancy', 'rent-a-womb'],
      tags: ['reproduction', 'surrogacy'],
    },
    {
      id: 'ch08-stem-cells',
      term: 'Embryonic vs. Adult Stem Cells',
      definition:
        'The bioethical contrast between **embryonic stem cells** (harvested by **destroying human embryos**, theoretically totipotent) and **adult stem cells** (obtained **non-destructively** from a living person\'s blood or tissues, more specialized and clinically successful early on).',
      example:
        'Roman Catholics, Evangelicals, and Dr. Bauer strongly support **adult stem cells** while rejecting **embryonic stem cell** harvesting as killing human life (whether via ensoulment or Biblical Holism).',
      aliases: ['embryonic stem cells', 'adult stem cells', 'stem cell research'],
      tags: ['stem-cells', 'bioethics'],
    },
    {
      id: 'ch08-bush-compromise',
      term: 'George W. Bush Stem-Cell Compromise',
      definition:
        'The pragmatic U.S. federal policy under President **George W. Bush** allowing researchers to use the **~50–80 already-existing cloned embryonic stem cell lines** ("the damage is already done") while **prohibiting federal funding for destroying any new human embryos**.',
      example:
        'Dr. Bauer views using existing lines as pragmatically permissible while standing firmly against killing new embryos for stem-cell harvesting.',
      aliases: ['Bush stem-cell policy', 'Bush compromise'],
      tags: ['stem-cells', 'policy'],
    },
    {
      id: 'ch08-cloning',
      term: 'Reproductive vs. Research Cloning',
      definition:
        'The distinction between **research (therapeutic) cloning** — creating and **destroying human embryos** for cells/experimentation — and **reproductive cloning** — inserting an adult\'s genetic material into an egg to gestate a **later-born identical twin**.',
      example:
        'Research cloning raises the same embryo-destruction objection as embryonic stem cells, while reproductive cloning triggers **Dolly the sheep\'s shortened telomeres** (premature aging), identity/expectation burdens (Emily/"Suzy", Michael Jordan), and commodification.',
      aliases: ['therapeutic cloning', 'reproductive cloning', 'human cloning'],
      tags: ['cloning', 'bioethics'],
    },
    {
      id: 'ch08-titanic-mentality',
      term: 'Titanic Mentality',
      definition:
        'Dr. Bauer\'s term for **technological and genetic hubris** — mimicking the industrial arrogance that declared the *Titanic* "unsinkable" right before disaster by assuming humanity can safely engineer DNA into a flawless **genetic utopia**.',
      example:
        'Combined with **C.S. Lewis\'s** warning (*The Abolition of Man*) and the **Tower of Babel**, the Titanic Mentality cautions against crossing from therapeutic maintenance/repair into human engineering.',
      aliases: ['genetic hubris', 'unsinkable mentality'],
      tags: ['genetics', 'hubris', 'exam-key'],
    },
  ],

  topics: [
    {
      id: 'ch08-geisler-and-template',
      title: 'Geisler\'s Two Approaches & Bauer\'s 4-Question Christian Template',
      summary:
        'Surveying bioethics\' scope and 1980s origins, contrasting Geisler\'s Humanist vs. Christian bioethics, and applying Bauer\'s 4 Key Questions and 3-Step Template.',
      relatedTermIds: [
        'ch08-bioethics',
        'ch08-humanist-bioethics',
        'ch08-christian-bioethics',
        'ch08-luddite',
        'ch02-stewardship',
        'appendix-deontology',
        'appendix-teleology',
      ],
      tags: ['exam-key', 'geisler', 'methodology'],
      blocks: [
        {
          type: 'heading',
          text: 'Scope of Bioethics & 1980s Pastoral Origins',
        },
        {
          type: 'paragraph',
          text: '**Bioethics** encompasses medically related issues interfacing with human life — far beyond curing disease. Dr. Bauer surveys five major arenas: (1) **reproduction** (IVF, AI, surrogacy, cloning); (2) **organ harvesting** (fetal tissue from abortions, accident victims with/without consent, living donors, secular proposals to euthanize handicapped "defectives" for organs, and **selling body parts** — which Bauer rejects via late-1980s post-Soviet kidney-theft stories because paying for organs commodifies the body like valuables in a safety deposit box and invites family coercion); (3) **genetic technology** (therapeutic repair, designer humans, 3-parent mitochondrial DNA transfer); (4) **human–animal hybrids** ("humanzee," "oranguman" — where Bauer connects **Ellen White\'s** warnings on *"amalgamation of man and beast"* to late-90s/2000s evolutionary proposals aimed at smashing human *imago Dei* specialness into the dust, echoing Stage 3 evolutionary ethics); and (5) **cryogenics** (wealthy people freezing their bodies in liquid nitrogen as a secular substitute for eternal life).',
        },
        {
          type: 'paragraph',
          text: 'Modern bioethics exploded into pastoral ministry right after the first IVF babies: **Louise Brown** (July 25, 1978, England) and **Elizabeth Carr** (December 28, 1981, USA). In **November 1982**, a single woman asked a fellow pastor about reproductive technology, sparking debate at a conference workers\' meeting. At the time, major religious leaders (from the Archbishop of New York to Jerry Falwell) had a knee-jerk **Luddite** reaction calling "test-tube babies" *"of the devil"* — yet 40 years later Christians routinely use IVF. Christians must avoid *both* uncritical ditches: **Ludditism** ("If it\'s new, it\'s bad") and a **new Tower of Babel** ("If it\'s new, it\'s good").',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Explicit Quiz & Exam Target: Norman Geisler\'s Two Approaches',
          text: 'Dr. Bauer explicitly flagged Geisler\'s contrast of **Humanist vs. Christian bioethics** as prime quiz and exam material — be ready to **define** and **contrast** every dimension below.',
        },
        {
          type: 'table',
          headers: ['Dimension', 'Humanist Approach (Secular)', 'Christian Approach (Favored in RELT 373)'],
          rows: [
            [
              '**Core Attitude**',
              '**Hubris** / high optimism in human ability to manage all of nature.',
              '**Humility** — humans are God\'s accountable **stewards**, not owners.',
            ],
            [
              '**Stance Toward Nature**',
              'Gain **human power and control over nature** (even human nature and weather).',
              '**Cooperation with Divine Design** inferred from creation.',
            ],
            [
              '**Medical / Genetic Goal**',
              '**Engineering / redesigning humans** (Julian Huxley eugenics, master race, 900-year lifespans, **genetic utopia**).',
              '**Maintenance and Repair only** (correcting abnormalities like diabetes or sickle cell anemia to restore normal function).',
            ],
            [
              '**Guiding Maxim**',
              '**"If it CAN be done, DO it"** (no restraint; display human prowess — e.g., atheistic China using CRISPR on babies).',
              '**Principle of Prudence:** **"Just because it CAN be done does NOT mean it OUGHT to be done."**',
            ],
            [
              '**Geisler\'s Punchline**',
              '**"Playing God"**',
              '**"Serving God, not playing God"**',
            ],
          ],
          caption: 'Norman Geisler\'s Humanist vs. Christian Approaches to Bioethics.',
        },
        {
          type: 'heading',
          text: 'Bauer\'s 4 Key Questions & 3-Step Christian Template',
        },
        {
          type: 'paragraph',
          text: 'To stay *"open, but not so open that our brains fall out,"* Dr. Bauer equips Christians with **4 Key Questions**:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Prudence & Unintended Consequences:** *Just because we can do something, does that mean we ought to do it?* (Accounts for the **Law of Unintended Consequences** and human ignorance.)',
            '**Human Dignity vs. Animals:** *What are the implications for human dignity in relation to animals?* (Does it blur the *imago Dei* boundary?)',
            '**Human Dignity vs. Commodification:** *Does it treat humans as commodities to be owned, bought, sold, subdivided, or commercially traded?*',
            '**Cooperation vs. Undermining Divine Design:** *How can this technology cooperate with Divine Design, and how might it undermine it?* (**Bauer\'s Internet Analogy:** Like the internet — usable to preach the gospel or spread pornography — most technologies have a moral "fair use" and an immoral misuse, though a few like engineering a "Superman" align with virtually no divine design.)',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Bauer\'s 3-Step Christian Template (For Any Unnamed Technology)',
          text: '**Step 1:** What is **God\'s design** for X (reproduction, marriage, health)?\n**Step 2:** How might this new technology work **harmoniously** with divine design? *(Start positive first so you don\'t "poison yourself" with negativity!)*\n**Step 3:** How might this new technology work **contrary** to divine design?',
        },
      ],
    },
    {
      id: 'ch08-artificial-insemination',
      title: 'Artificial Insemination: AIH vs. AID',
      summary:
        'Contrasting ETS majority/minority views on AIH, diagnosing teleological vs. deontological AID arguments, distinguishing AID from adoption, and unpacking Magnuson\'s and Geisler\'s critiques.',
      relatedTermIds: [
        'ch08-aih',
        'ch08-aid',
        'appendix-deontology',
        'appendix-teleology',
        'ch01-egoism',
        'ch01-utilitarianism',
        'ch02-eugenics',
        'appendix-paternalism',
      ],
      tags: ['artificial-insemination', 'exam-key', 'magnuson'],
      blocks: [
        {
          type: 'heading',
          text: 'AIH (Husband): Majority vs. Minority Evangelical Views',
        },
        {
          type: 'paragraph',
          text: 'In bioethics, "AI" has meant **Artificial Insemination** for decades (and involves only male sperm, since the woman carries her own biological child). When the sperm comes from the **husband (AIH)**, Evangelical Theological Society (ETS) ethicists split into two camps:',
        },
        {
          type: 'list',
          items: [
            '**Majority ETS View (Cautiously Open — Dr. Bauer leans here):** God designed husband and wife to conceive within marriage, and **sin has damaged human biology**. AIH simply assists a divinely ordained marital process. **Bauer\'s Broken-Arm Analogy:** If God in His providence allows me to break my arm, I don\'t leave it crippled as "God\'s will" — I use medical care therapeutically to repair the effects of sin.',
            '**Minority ETS View (Opposed):** Holds a more micromanaging view of providence — if God has not granted conception, couples should **adopt** rather than "play God." Bauer credits this view for two valid reminders: (1) adoption is a deeply moral option, and (2) financial **stewardship** (weighing costly fertility treatments against adoption).',
          ],
        },
        {
          type: 'heading',
          text: 'AID (Non-Husband Donor): Ethical Diagnostics & AID vs. Adoption',
        },
        {
          type: 'table',
          headers: ['Position / Question', 'Ethical Framework', 'Core Reasoning'],
          rows: [
            [
              '**Pro AID** (Progressive Christians & Secular)',
              '**Teleological** — mostly **Egoist** (personal fulfillment) or **Utilitarian** (Julian Huxley\'s eugenics: *"breeding people like breeding cows"*)',
              'Lets a single woman pass on her genes, beat a ticking biological clock when "Mr. Right" isn\'t found, fulfill emotional needs, guarantee a "wanted" child, and reproduce **without sexual sin**.',
            ],
            [
              '**Con AID** (Majority SDA & Evangelical)',
              '**Deontological** (divine design for family/procreation) & **Paternalistic** (duties to the child)',
              'Violates God\'s husband–wife design; introduces a third party (*"you\'re not my dad"*); intentionally creates fatherlessness; treats the child as an emotional crutch; denies the child\'s right to a father and cross-gender relational modeling (boys learn emotional trust from mothers, girls from fathers).',
            ],
            [
              '**Common Question: AID vs. Adoption**',
              'Remedying vs. Creating Moral Harm',
              '**Adoption** takes an *already existing bad situation* (a child with 0 parents) and moves it closer to God\'s design (2 > 1 > 0). **AID** *intentionally deviates* from God\'s pattern to *create* fatherlessness or genetic identity confusion.',
            ],
          ],
          caption: 'Diagnostic breakdown of AID and the crucial distinction between AID and adoption.',
        },
        {
          type: 'heading',
          text: 'Going Beyond Typical Christian Arguments Against AID',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Kenneth Magnuson\'s ETS Paper (Asbury Theological Seminary):** Dr. Bauer calls this *"a very powerful theological argument."* Donor DNA (in AID or IVF) **undermines marital oneness** by **isolating infertility onto the infertile spouse** (*"your problem, not our problem"*) instead of the couple bearing it as one flesh. **Denver-area studies** cited by Magnuson showed that even among consenting couples, many infertile husbands developed severe **emasculation**, a deep **sense of violation** over another man\'s sperm/child in their wife\'s womb, and psychological distress — driving **roughly one-third or more to divorce**.',
            '**OT Father\'s Moral Duties & Child Identity Crises:** Old Testament concern for the fatherless presupposes a father\'s moral duty to provide, lead, and instruct his child; AID encourages men to father children while signing away those duties. Donor-conceived children often face painful identity crises — illustrated by the girl devastated to discover her biological father was paid **$25** for his sample, cheapening her sense of personal worth.',
            '**Norman Geisler\'s Nuance — NOT Adultery:** Geisler rightly warns that obsession with the product (*"making a baby"* — teleology taking over) blinds couples to spiritual and relational harm. Crucially, Bauer **agrees with Geisler that AID is NOT adultery** (nor "adultery by proxy") because there is no sexual infidelity; calling it adultery is inaccurate when its true wrongs lie in marital oneness, divine design, and parental duty.',
            '**Practical Genetic Risk (Unwitting Incest):** Anonymous sperm donors have been documented fathering **70–80 children** (one unverified claim of ~200) within a single region and time window — creating a real danger of half-siblings meeting at school or college, marrying, and committing **unwitting incest**.',
          ],
        },
        {
          type: 'example',
          title: 'Testing the "AID Is Just Like Adoption" Claim',
          problem:
            'A friend says: "Single-parent adoption is morally good, so why would Christian ethicists object to a single woman using AID to have a baby?" How does Dr. Bauer answer?',
          solution:
            '**Adoption** steps into an **already existing broken situation** (an orphan or child removed from abuse with *zero* parents) and moves it closer to God\'s ideal (2 parents > 1 parent > 0 parents). **AID**, by contrast, **intentionally creates** a departure from God\'s design by deliberately producing a fatherless child and encouraging a biological father to bypass his OT moral duties.',
        },
      ],
    },
    {
      id: 'ch08-ivf-and-snowflakes',
      title: 'IVF, Unintended Consequences & Snowflake Babies',
      summary:
        'Examining leftover embryos, IVF mix-ups (Carolyn Savage), moral domino effects (Josephine Skriver), and the pro-life Christian witness of Embryo Adoption.',
      relatedTermIds: [
        'ch08-ivf',
        'ch08-embryo-adoption',
        'ch07-biblical-holism',
        'ch02-stewardship',
      ],
      tags: ['ivf', 'snowflake-babies', 'unintended-consequences'],
      blocks: [
        {
          type: 'heading',
          text: 'Spouse vs. Non-Spouse IVF & The "Monster Issue" of Leftover Embryos',
        },
        {
          type: 'paragraph',
          text: 'Although many Christians have moved past 1980s panic to cautious acceptance of **spouse-to-spouse IVF**, non-spouse IVF magnifies every AID concern — because donor genetics can enter on **both** sides (donor egg + donor sperm) alongside a third-party **surrogate**. Even within marriage, IVF creates what Dr. Bauer calls a **"monster issue": leftover frozen embryos.** Under both popular Christian ensoulment and Bauer\'s **holistic zygote-to-person identity**, each frozen embryo is a distinct human life.',
        },
        {
          type: 'list',
          items: [
            '**Mix-Up Case 1 — Carolyn Savage (*Inconceivable*):** A staunch conservative Christian mother with older teens had a surprise baby in her early 40s and used IVF so the child wouldn\'t grow up alone. Months into pregnancy, the clinic revealed an **embryo mix-up** — the baby belonged genetically to another couple ~1.5–2 hours away. Refusing abortion, Carolyn became a **non-voluntary surrogate**, carried the baby to term, and handed him to his genetic parents.',
            '**Mix-Up Case 2 — The 2019 Aborted Mix-Up:** *"Our world was shattered"* — a couple\'s **last remaining embryo** was mistakenly implanted into another woman, who **aborted it**. Secular rights claims ("her body" vs. the genetic parents\' child) collided head-on.',
          ],
        },
        {
          type: 'heading',
          text: 'Moral Domino Effects & The Law of Unintended Consequences',
        },
        {
          type: 'list',
          items: [
            '**Abortion Temptations:** Mix-ups tempt convenience abortion, and couples who invest huge sums into IVF are reportedly more tempted to abort if prenatal screening detects a birth defect.',
            '**Enabling Same-Sex Reproduction & Legal Chaos:** Traditional Christians note that IVF/AID enables same-sex couples to produce children biologically impossible through their sexual union, psychologically legitimizing an unbiblical lifestyle — and triggering cascading legal battles. In a **2012 lesbian custody battle ("Who is the mom?")**, Woman A donated an egg fertilized by a gay male friend and implanted into Woman B; when they split ~1.5–2 years later, genetic mother and gestational mother fought in court (the court sided with the genetic mother).',
            '**Josephine Skriver ("Rainbow Kid"):** A Victoria\'s Secret model conceived via IVF by a single lesbian mother (who placed an ad in an LGBT magazine seeking a gay dad) and a gay father. She spoke out against severe playground taunts and social-media bullying (*"she\'s not made the natural way, she shouldn\'t even be here"*), pleading: *"I am not a science experiment, I am not synthetic, I am a real human being."* Dr. Bauer flags her story as a stark lesson in the **Law of Unintended Consequences**.',
          ],
        },
        {
          type: 'heading',
          text: 'Christians in Action: Embryo Adoption ("Snowflake Babies")',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Redeeming Broken Situations: Snowflake Babies',
          text: 'Rather than merely criticizing IVF\'s leftover embryos, Christians pioneered **Embryo Adoption ("Snowflake Babies")** — adopting frozen embryos to rescue them from destruction or perpetual storage:\n• **Hannah Strege (born 2000):** Celebrated as **"America\'s first snowflake baby,"** adopted by devout Christian parents after her mother\'s premature ovary failure; Hannah shared her pro-life testimony on YouTube at age 12.\n• **Aaron & Rachel Halbert (2016):** A white evangelical couple who adopted leftover African-American IVF embryos and joyfully gave birth to **black triplets**.',
        },
      ],
    },
    {
      id: 'ch08-surrogacy-and-genes',
      title: 'Surrogacy & "Immortality Through the Genes"',
      summary:
        'Evaluating commercial and altruistic surrogacy through converging Christian and feminist critiques, and countering Darwinian genetic anxiety with the biblical eunuch\'s eternal heritage.',
      relatedTermIds: [
        'ch08-surrogacy',
        'ch02-self-ownership',
        'ch02-stewardship',
        'ch01-utilitarianism',
        'appendix-deontology',
      ],
      tags: ['surrogacy', 'feminism', 'theology'],
      blocks: [
        {
          type: 'heading',
          text: 'Traditional Christian Objections to Surrogacy',
        },
        {
          type: 'paragraph',
          text: 'Dr. Bauer (who authored a chapter on surrogacy for a General Conference book) summarizes six major Christian concerns:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Violates God\'s design** for family and procreation by inserting a third party into gestation.',
            '**Commercial surrogacy = "buying a baby":** Unlike **adoption** (where parents pay legal and agency fees, never paying a parent to sell a child), commercial surrogacy directly pays for a gestated baby.',
            '**Altruistic surrogacy (e.g., sister or mother):** Even without payment, Bauer notes a subtle **quid pro quo exchange of services** (*"I get a grandchild or niece in return for carrying this pregnancy"*) that still edges toward commodification.',
            '**Abortion clauses & legal coercion:** Contracts frequently let paying parents **order an abortion** for birth defects (Down syndrome, cleft palate). When surrogates refuse and offer to cancel the contract and keep the baby, contracting parents often fight to force abortion out of fear of future **child-support lawsuits**.',
            '**Bonding hormones, custody flights & postpartum trauma:** Pregnancy releases powerful bonding hormones (especially if the surrogate is also the genetic mother). One East Coast surrogate changed her mind and fled to **Michigan**, where state law recognized the birth mother as legal mother. Even when handovers go smoothly, surrogates frequently experience under-discussed **postpartum depression**.',
            '**Biblical precedent:** As Bauer\'s slide quips, ***"It didn\'t work for Abraham and Sarah"*** — ancient sexual surrogacy via Hagar required polygamy, damaged their marriage, and left geopolitical scars lasting to this day.',
          ],
        },
        {
          type: 'heading',
          text: 'Feminist & Christian Convergence: "Rent-a-Womb" & Economic Coercion',
        },
        {
          type: 'paragraph',
          text: 'Christians and feminists reach rare agreement condemning commercial surrogacy for depersonalizing women into a **"rent-a-womb"** (especially noted when wealthy men or gay male couples hire surrogates). Because hiring a U.S. surrogate costs **$78,000–$100,000+**, middle-class Westerners turned to **surrogacy tourism in India and Thailand**. There, an impoverished woman can earn **7–10 times her husband\'s lifetime earnings** from a single pregnancy — triggering intense **economic coercion** where husbands and families pressure women to "volunteer" in a twisted utilitarian "greatest good for the family."',
        },
        {
          type: 'callout',
          variant: 'important',
          title: '"Immortality Through the Genes" vs. The Biblical Eunuch',
          text: 'Dr. Bauer traces modern obsession with biological "reproductive rights" to Darwinian evolution — seeking **"immortality through the genes"** because death otherwise erases you. Scripture flips this: biological reproduction is a **privilege, not an absolute right**, and in **Isaiah 56** God promises the childless **eunuch** an **eternal heritage and legacy**. Because Christ conquered death through resurrection, even a childless believer has everlasting existence — lifting the desperate pressure to reproduce at any moral cost.',
        },
      ],
    },
    {
      id: 'ch08-stem-cells-and-cloning',
      title: 'Stem Cell Research & Cloning',
      summary:
        'Contrasting embryonic vs. adult stem cells, the George W. Bush compromise, Dolly\'s telomeres, identity burdens, mix-ups, and the "Clones Unlimited" toothbrush joke.',
      relatedTermIds: [
        'ch08-stem-cells',
        'ch08-bush-compromise',
        'ch08-cloning',
        'ch07-biblical-holism',
        'ch02-eugenics',
      ],
      tags: ['stem-cells', 'cloning', 'bioethics'],
      blocks: [
        {
          type: 'heading',
          text: 'Embryonic vs. Adult Stem Cells & The Bush Compromise',
        },
        {
          type: 'table',
          headers: ['Stem Cell Type', 'Source & Clinical Track Record', 'Christian & Bauer Evaluation'],
          rows: [
            [
              '**Embryonic Stem Cells**',
              'Harvested by **destroying human embryos**. Theoretically **totipotent** (able to become any cell), though early clinical results (~first 10 years) were poor compared to adult stem cells before evening out.',
              '**Rejected:** Considered **murder** (like abortion), dehumanizing, and commercializing life — under both traditional ensoulment and Bauer\'s **holistic zygote-to-person identity**.',
            ],
            [
              '**Adult Stem Cells**',
              'Harvested **non-destructively** (e.g., blood/tissue draw from a living person); more specialized and outperformed embryonic cells in early clinical therapies.',
              '**Approved** by the Roman Catholic Church, many Evangelicals, and Dr. Bauer — no embryo is destroyed.',
            ],
          ],
          caption: 'Comparison of embryonic and adult stem cell research.',
        },
        {
          type: 'paragraph',
          text: '**The George W. Bush Compromise:** Leaning toward evangelical convictions, President Bush permitted federal funding only for the **~50–80 already-existing cloned embryonic stem cell lines** (*"the damage is already done"*) while **banning federal funding to destroy any new embryos**. Dr. Bauer views using already-existing lines as pragmatically permissible while firmly rejecting killing new embryos.',
        },
        {
          type: 'heading',
          text: 'Cloning: Research vs. Reproductive Cloning',
        },
        {
          type: 'paragraph',
          text: '**Research (therapeutic) cloning** raises the exact same moral objection as embryonic stem cells: creating and destroying human embryos. **Reproductive cloning** — splicing an adult\'s genetic material into an egg to gestate a **later-born identical twin** — adds four distinct ethical crises:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Premature Aging & Shortened Telomeres (Dolly the Sheep):** Dolly (the first cloned mammal) and other cloned mammals aged prematurely and died young. Under the **telomere hypothesis**, chromosome ends (**telomeres**) shorten with each cell division; cloning an adult starts the clone biologically older (e.g., starting at age 35 on a 75-year scale and dying around age 40 with aging diseases). Is it moral to knowingly doom a human to premature aging?',
            '**Identity, Expectation Burdens & Gene-Pool Dilution:** A grieving mother saved cells from her teenage daughter **Emily** killed in a car crash to clone "Suzy" — raising crushing expectations (*"Emily liked pink; why do you like green?"*). Similarly, society would demand a **Michael Jordan clone** play basketball even if **epigenetics and environment** inclined him toward the violin. Cloning also blurs family roles (child vs. twin sibling), and a wealthy egomaniac creating 50–100 clones of himself threatens uniqueness and **gene-pool diversity**.',
            '**Mix-Ups — "Brazilian Cow Clone Proves to Be All Bull" (2002):** Scientists attempting to clone a prize female cow accidentally pulled frozen tissue of a long-dead bull from the freezer and birthed a **bull calf**. Bauer\'s presenter note asks what happens when a human clone mix-up produces the wrong sex or race — warning it opens the door to **Peter Singer\'s** infanticide/euthanasia logic.',
            '**"Clones Unlimited" Toothbrush Joke:** A prank letter claiming a company scraped DNA from a houseguest\'s bathroom toothbrush to manufacture a clone ("easy payment plan attached!") exposes three real dangers: (1) **commercialization/commodification** of humans, (2) **non-consensual cloning / privacy violations**, and (3) **criminal-justice DNA framing** when your unauthorized clone commits a crime 20–30 years later.',
          ],
        },
      ],
    },
    {
      id: 'ch08-maintenance-vs-engineering',
      title: 'Genetic Technology: Maintenance & Repair vs. Engineering',
      summary:
        'Drawing the Christian boundary between therapeutic repair and genetic utopia, illustrated by the Titanic Mentality, C.S. Lewis, and the Tower of Babel.',
      relatedTermIds: [
        'ch08-titanic-mentality',
        'ch08-humanist-bioethics',
        'ch08-christian-bioethics',
        'ch08-luddite',
        'ch07-level-a-vs-level-b',
        'ch02-eugenics',
        'ch02-stewardship',
      ],
      tags: ['genetics', 'cs-lewis', 'tower-of-babel'],
      blocks: [
        {
          type: 'heading',
          text: 'Drawing the Christian Line in Genetic Technology',
        },
        {
          type: 'table',
          headers: ['Category', 'Concrete Examples', 'Christian & Bauer Evaluation'],
          rows: [
            [
              '**Maintenance & Repair (Therapeutic)**',
              'Curing **diabetes**; relinking neurons for **paraplegics / quadriplegics**; growing replacement **organs or tissues** (a new nose/ear for burn victims, or a replacement liver/pancreas for cancer patients) from a patient\'s *own* stem cells — enabling self-transplants with **no anti-rejection drugs**.',
              '**Cautiously Open / Biblically Sound** — restores God\'s normal created design — **WITH ONE ASTERISK:** must *not* require killing new human embryos (using existing Bush lines is possibly acceptable pragmatically).',
            ],
            [
              '**Engineering (Enhancement / Genetic Utopia)**',
              'Redesigning humanity for superior traits, "Superman," or a **Julian Huxley** master race.',
              '**Rejected** — violates divine design, human dignity, and stewardship.',
            ],
          ],
          caption: 'Bauer\'s synthesis of therapeutic genetic medicine vs. eugenic engineering.',
        },
        {
          type: 'heading',
          text: 'Three Warnings Against Genetic Hubris',
        },
        {
          type: 'list',
          items: [
            '**The Titanic Mentality:** Just as industrial arrogance proclaimed the *Titanic* "unsinkable" right before catastrophe, genetic hubris assumes humanity can rewrite DNA to build a flawless **genetic utopia** without disastrous unintended consequences.',
            '**C.S. Lewis\'s Critique (*The Abolition of Man*):** The more one group of humans gains power to engineer future humans into whatever the conditioners desire, the less genuine humanity remains — we **abolish the human race** as we know it.',
            '**A New Tower of Babel:** Like Babel of old rejecting God and declaring *"nothing will be impossible for them,"* genetic engineering puts humanity in God\'s throne. Using Bauer\'s **4 Key Questions** and **3-Step Christian Template** keeps Christians faithfully in the middle — **preventing both Luddites and alliance with a new Tower of Babel.**',
          ],
        },
        {
          type: 'example',
          title: 'Applying Bauer\'s Asterisk to Organ-Growth Technology',
          problem:
            'A biomedical lab proposes growing a replacement liver for a cancer patient so the patient needs no anti-rejection drugs. Under Dr. Bauer\'s bioethical framework, what determines whether this is ethically permissible?',
          solution:
            'Growing a replacement liver falls squarely under **Maintenance and Repair** (restoring God\'s normal created design, cooperating with divine design — Step 2 of Bauer\'s template). However, **Bauer\'s Asterisk** applies: if the liver is grown from the patient\'s own **adult stem cells**, it is biblically sound and cautiously welcomed; if it requires creating and **destroying new human embryos**, Christians must reject the method because human life cannot be killed or commodified even for a good medical outcome.',
        },
      ],
    },
  ],

  problems: [
    {
      id: 'ch08-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'According to **Norman Geisler\'s** two approaches to bioethics (explicitly flagged by Dr. Bauer for quizzes/exams), how do the **Humanist** and **Christian** approaches contrast?',
      choices: [
        'Humanist = "Serving God" through maintenance and repair; Christian = "Playing God" through genetic utopia.',
        'Humanist = "Playing God" (hubris, power over nature, engineering humans, "If it CAN be done, DO it"); Christian = "Serving God, not playing God" (humility, stewardship, maintenance & repair, prudence).',
        'Humanist = Luddite rejection of all new technology; Christian = uncritical embrace of every new technology.',
        'Humanist = deontological reliance on Scripture; Christian = utilitarian focus on CRISPR enhancement.',
      ],
      answer: 1,
      hint: 'Recall Geisler\'s two signature punchlines: "Playing God" vs. "Serving God, not playing God."',
      explanation:
        'Geisler contrasts the Humanist approach ("Playing God" — hubris, power over nature, genetic utopia, "If it CAN be done, DO it") with the Christian approach ("Serving God, not playing God" — humility, stewardship, cooperation with divine design, maintenance & repair only, and prudence).',
      tags: ['exam-key', 'geisler', 'bioethics'],
    },
    {
      id: 'ch08-p2',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'To avoid both **Ludditism** ("new = bad") and a **new Tower of Babel** ("new = good"), which of the following are part of **Dr. Bauer\'s 4 Key Questions**? (Select all that apply.)',
      choices: [
        'Just because we can do something, does that mean we ought to do it? (Prudence / unintended consequences)',
        'What are the implications for our view of human dignity in relation to animals?',
        'Will this technology lower human dignity by turning humans into a commodity to be bought, sold, or traded?',
        'How can this technology cooperate with Divine Design, and how might it undermine it?',
        'Will this technology generate maximum corporate profit for medical investors?',
      ],
      answers: [0, 1, 2, 3],
      explanation:
        'Bauer\'s 4 Key Questions test (1) prudence/unintended consequences, (2) human dignity vs. animals (*imago Dei*), (3) human dignity vs. commodification, and (4) cooperation vs. undermining divine design (modeled by his internet analogy). Corporate profit is not one of the four questions.',
      tags: ['methodology', '4-key-questions', 'exam-key'],
    },
    {
      id: 'ch08-p3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'How does Dr. Bauer\'s **broken-arm analogy** support the **Majority ETS view** on Artificial Insemination by Husband (**AIH**)?',
      choices: [
        'It shows that infertile couples should refuse medical help and accept infertility as unchangeable providence.',
        'It shows that just as we use medical technology to repair a broken arm caused in a fallen world rather than leaving it crippled, AIH therapeutically assists God\'s marital design damaged by sin.',
        'It argues that AIH should be banned because arms and reproductive organs are unrelated.',
        'It proves that donor sperm (AID) is morally identical to husband sperm (AIH).',
      ],
      answer: 1,
      explanation:
        'The Minority ETS view urges couples to accept infertility as providence and adopt. Bauer leans toward the Majority ETS view: sin damaged biology, and just as repairing a broken arm is not "playing God," AIH assists a divinely ordained marital process (while adoption and financial stewardship remain valid considerations).',
      tags: ['artificial-insemination', 'aih'],
    },
    {
      id: 'ch08-p4',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'How does Dr. Bauer diagnose the ethical schools behind **AID**, and how does he answer the common question **"How is AID different from adoption?"**',
      choices: [
        'Pro-AID is deontological and Con-AID is egoist; AID and adoption are morally identical.',
        'Pro-AID is teleological (mostly egoist, or utilitarian in Huxley\'s eugenics) and Con-AID is deontological (divine design); **adoption remedies an already existing bad situation**, whereas **AID intentionally creates fatherlessness/deviation from God\'s design**.',
        'Both Pro-AID and Con-AID are utilitarian; adoption is inferior because the child shares no DNA with the parents.',
        'Pro-AID is biblical absolutism; adoption violates divine providence.',
      ],
      answer: 1,
      explanation:
        'Pro-AID arguments are teleological (individual egoist fulfillment or Huxleyan utilitarian eugenics), while Con-AID arguments are deontological (divine design). Adoption moves an existing broken situation (0 parents) closer to God\'s ideal (2 > 1 > 0), whereas AID deliberately creates a fatherless/non-marital situation.',
      tags: ['artificial-insemination', 'aid', 'adoption', 'exam-key'],
    },
    {
      id: 'ch08-p5',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'True or False: Both **Norman Geisler** and **Dr. Bauer** argue that Artificial Insemination by Donor (**AID**) is morally wrong primarily because it constitutes **"adultery by proxy."**',
      answer: false,
      hint: 'Does AID involve sexual infidelity or union with another partner?',
      explanation:
        'False! Dr. Bauer explicitly **agrees with Norman Geisler that AID is NOT adultery** (nor "adultery by proxy"), because there is no sexual union or infidelity. Calling it adultery is inaccurate; its genuine moral wrongs lie in undermining marital oneness, bypassing fatherly duties, violating divine design, and risking identity crises and unwitting incest.',
      tags: ['exam-key', 'aid', 'geisler'],
    },
    {
      id: 'ch08-p6',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'What core argument did **Kenneth Magnuson** (Asbury Theological Seminary) present in his ETS paper that Dr. Bauer called *"a very powerful theological argument"* against AID and donor IVF?',
      choices: [
        'Donor sperm always causes shortened telomeres in offspring.',
        'Donor DNA **undermines marital oneness** by isolating infertility onto one spouse (*"your problem, not our problem"*), with Denver studies showing infertile husbands frequently suffer emasculation, a sense of violation, and high rates of divorce (~1/3+).',
        'Donor sperm is acceptable only when the donor is paid at least $25 per sample.',
        'Anonymous donors can never father more than two children in a single city.',
      ],
      answer: 1,
      explanation:
        'Magnuson showed that introducing third-party DNA breaks the "one flesh" sharing of infertility, isolating the infertile spouse; Denver studies documented severe male emasculation, feeling violated, and ~1/3+ divorce rates. (Bauer separately adds the $25 donor story showing how casual donation cheapens a child\'s worth, and notes single donors have fathered 70–80+ children, risking unwitting incest.)',
      tags: ['aid', 'magnuson', 'marital-oneness'],
    },
    {
      id: 'ch08-p7',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which of the following accurately pair an **IVF case study** from Dr. Bauer\'s slides with its ethical significance? (Select all that apply.)',
      choices: [
        '**Carolyn Savage (*Inconceivable*):** Conservative Christian mom who received the wrong couple\'s embryo, refused abortion, served as a non-voluntary surrogate, and gave the baby to the genetic parents.',
        '**Josephine Skriver ("Rainbow Kid"):** Conceived via IVF by a lesbian mother and gay father; severe bullying (*"I am not a science experiment"*) illustrating the **Law of Unintended Consequences**.',
        '**Hannah Strege (born 2000):** America\'s first **"Snowflake Baby"** (embryo adoption), rescued from leftover frozen embryos by Christian parents.',
        '**Aaron & Rachel Halbert (2016):** White evangelical couple who adopted leftover African-American IVF embryos and birthed black triplets.',
        '**Louise Brown (1978):** The first child ever born through reproductive human cloning in England.',
      ],
      answers: [0, 1, 2, 3],
      hint: 'Check what Louise Brown (1978) was actually the first baby of!',
      explanation:
        'Choices A, B, C, and D accurately match Bauer\'s IVF and Snowflake Baby cases. Choice E is false: **Louise Brown (July 25, 1978)** was the world\'s first **IVF** baby (followed by Elizabeth Carr in the U.S. in 1981), not a clone.',
      tags: ['ivf', 'snowflake-babies', 'cases'],
    },
    {
      id: 'ch08-p8',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Where do **traditional Christians** and **feminists** converge in their critique of commercial **surrogacy**?',
      choices: [
        'Both argue that surrogacy works well as long as abortion clauses are strictly enforced.',
        'Both condemn depersonalizing women into a **"rent-a-womb"** and exploiting poor women through surrogacy tourism (e.g., in India and Thailand, where earning 7–10× a husband\'s lifetime wages creates severe economic coercion).',
        'Both endorse commercial surrogacy while opposing altruistic surrogacy.',
        'Both point to Abraham, Sarah, and Hagar as a successful model of modern surrogacy.',
      ],
      answer: 1,
      explanation:
        'Christians and feminists unite against turning women into a "rent-a-womb" and exploiting impoverished women in India/Thailand under massive financial coercion (7–10× a husband\'s lifetime earnings). Bauer also quips *"It didn\'t work for Abraham and Sarah,"* and criticizes defect-abortion clauses and bonding/postpartum trauma.',
      tags: ['surrogacy', 'feminism', 'exploitation'],
    },
    {
      id: 'ch08-p9',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'To counter the Darwinian obsession with **"immortality through the genes,"** what biblical figure — promised an eternal heritage and legacy in Isaiah 56 despite being unable to reproduce — does Dr. Bauer highlight?',
      acceptedAnswers: [
        'eunuch',
        'eunuchs',
        'the eunuch',
        'biblical eunuch',
        'biblical eunuchs',
      ],
      hint: 'Think of Isaiah 56\'s promise to someone physically unable to have biological children.',
      explanation:
        'Dr. Bauer points to the biblical **eunuch** (Isaiah 56), to whom God promises an eternal heritage and legacy. Because Christ conquered death through resurrection, biological reproduction is a privilege rather than a desperate route to "immortality through the genes."',
      tags: ['surrogacy', 'theology', 'eunuch'],
    },
    {
      id: 'ch08-p10',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Which statement accurately describes **Embryonic vs. Adult Stem Cells** and the **George W. Bush Compromise**?',
      choices: [
        'Catholics and Evangelicals reject both adult and embryonic stem cells.',
        'Adult stem cells are harvested non-destructively (approved by Catholics, Evangelicals, and Bauer), embryonic stem cells require destroying embryos (rejected), and the **Bush compromise** allowed federal funding only for the ~50–80 already-existing embryonic lines while barring funding to destroy new embryos.',
        'The Bush compromise banned all adult stem cell research in favor of newly created embryonic lines.',
        'Embryonic stem cells outperformed adult stem cells from day one without destroying any embryos.',
      ],
      answer: 1,
      explanation:
        'Adult stem cells require no embryo destruction and are broadly supported by Christians (and actually outperformed embryonic cells during the first ~10 years). Embryonic stem cell harvesting destroys human embryos and is rejected. President Bush\'s pragmatic compromise allowed work on ~50–80 existing lines ("damage already done") while refusing federal funding to kill new embryos.',
      tags: ['stem-cells', 'bush-compromise'],
    },
    {
      id: 'ch08-p11',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which ethical problems are illustrated by Dr. Bauer\'s **reproductive cloning** cases (**Dolly the sheep**, **Emily/"Suzy"**, **2002 Brazilian cow/bull**, and the **"Clones Unlimited" toothbrush joke**)? (Select all that apply.)',
      choices: [
        'Premature aging and early death from **shortened telomeres** (Dolly).',
        'Crushing identity and expectation burdens placed on a clone (Emily/"Suzy", Michael Jordan) despite epigenetics and environment.',
        'Catastrophic lab mix-ups (2002 Brazilian cow clone turning out to be a bull calf) that in humans could open the door to Peter Singer\'s infanticide/euthanasia logic.',
        'Commodification, non-consensual cloning/privacy violations, and criminal-justice **DNA framing** ("Clones Unlimited" toothbrush joke).',
        'Proof that cloning increases genetic diversity across the human gene pool.',
      ],
      answers: [0, 1, 2, 3],
      hint: 'Check what mass cloning actually does to the diversity of the human gene pool.',
      explanation:
        'Choices A, B, C, and D are all explicit ethical issues Bauer highlights in his cloning lecture. Choice E is backwards: mass cloning *dilutes* rather than increases human gene-pool diversity.',
      tags: ['cloning', 'dolly', 'clones-unlimited'],
    },
    {
      id: 'ch08-p12',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Suppose a biotech startup announces two CRISPR therapies: **(1)** editing a patient\'s own adult stem cells to grow a replacement pancreas curing Type 1 diabetes, and **(2)** editing human embryos to boost memory and IQ by 40 points. Evaluate both using **Dr. Bauer\'s 3-Step Christian Template**, **Maintenance/Repair vs. Engineering**, and the **Titanic Mentality / C.S. Lewis / Tower of Babel** warnings.',
      modelAnswer:
        '**Step 1 (God\'s Design):** God designed the human body to function healthily (including insulin production) and created every human as a free, unique bearer of the *imago Dei* — not an engineered product controlled by other humans.\n**Step 2 (Harmonious Use — Therapy 1, Pancreas Repair):** Growing a replacement pancreas from the patient\'s own **adult stem cells** fits **Maintenance and Repair** and Geisler\'s **Christian ("Serving God")** approach. It restores God\'s normal created design without anti-rejection drugs, AND satisfies **Bauer\'s Asterisk** because it does **not** destroy new human embryos. Avoiding knee-jerk **Ludditism**, Christians can cautiously welcome it.\n**Step 3 (Contrary Use — Therapy 2, IQ Enhancement):** Editing embryos to boost IQ crosses into **Engineering / Genetic Utopia** (Geisler\'s **Humanist "Playing God"** approach). It risks embryo destruction, commodifies children, reflects the **Titanic Mentality** (arrogantly ignoring the Law of Unintended Consequences), triggers **C.S. Lewis\'s warning** (*The Abolition of Man* — one group engineering future humans abolishes genuine humanity), and repeats the hubris of a **new Tower of Babel**.',
      rubric: [
        'Applies all 3 steps of Bauer\'s Christian Template (God\'s design → harmonious use first → contrary use).',
        'Correctly classifies Therapy 1 as Maintenance & Repair (citing Bauer\'s Asterisk: permissible because it uses adult stem cells without destroying new embryos) while avoiding Ludditism.',
        'Correctly classifies Therapy 2 as Engineering / Humanist "Playing God" (contrasted with Christian "Serving God").',
        'Incorporates at least two of Bauer\'s three hubris warnings: Titanic Mentality, C.S. Lewis\'s *Abolition of Man* critique, or the Tower of Babel.',
      ],
      explanation:
        'This synthesis demonstrates the exact goal of Ch 8: navigating real biomedical innovations with prudence — welcoming embryo-safe therapeutic maintenance/repair without falling into Ludditism, while firmly rejecting eugenic engineering and Tower-of-Babel hubris.',
      tags: ['bioethics', 'template', 'free-response'],
    },
  ],

  flashcards: [
    {
      id: 'ch08-f1',
      front: 'Explicit Quiz Target: Contrast **Norman Geisler\'s Humanist vs. Christian** approaches to bioethics (attitude, nature, goal, maxim, punchline).',
      back: '**Humanist ("Playing God"):** Hubris; power/control over nature; engineering humans / genetic utopia (eugenics, CRISPR); **"If it CAN be done, DO it."**\n**Christian ("Serving God, not playing God"):** Humility / stewardship; cooperation with divine design; **maintenance and repair** only; **prudence** ("Just because it CAN be done does NOT mean it OUGHT to be done").',
      tags: ['exam-key', 'geisler'],
    },
    {
      id: 'ch08-f2',
      front: 'List **Dr. Bauer\'s 4 Key Questions** and **3-Step Christian Template** (preventing both Ludditism and a new Tower of Babel).',
      back: '**4 Key Questions:** (1) Prudence / unintended consequences (can ≠ ought); (2) Human dignity vs. animals (*imago Dei*); (3) Human dignity vs. commodification; (4) Cooperate with vs. undermine Divine Design (Internet analogy).\n**3-Step Template:** (1) What is God\'s design for X? (2) How might this tech work *harmoniously* with divine design? (start positive!); (3) How might it work *contrary* to divine design?',
      tags: ['methodology', '4-key-questions'],
    },
    {
      id: 'ch08-f3',
      front: 'Contrast **AIH Majority vs. Minority ETS views** and explain the moral difference between **AID and Adoption**.',
      back: '**AIH:** Majority ETS (and Bauer\'s **broken-arm analogy**) = cautiously open because sin broke biology; Minority ETS = providence → adopt.\n**AID vs. Adoption:** **Adoption** takes an *already existing bad situation* (0 parents) and moves it closer to God\'s design (2 > 1 > 0). **AID** *intentionally deviates* from God\'s design to *create* fatherlessness/identity confusion.',
      tags: ['artificial-insemination', 'adoption'],
    },
    {
      id: 'ch08-f4',
      front: 'Summarize **Kenneth Magnuson\'s ETS critique of AID** and **Norman Geisler\'s nuance on adultery**.',
      back: '**Magnuson:** Donor DNA **undermines marital oneness** by isolating infertility onto one spouse (*"your problem, not ours"*); Denver studies showed infertile husbands felt **emasculated** and **violated**, with **~1/3+ divorcing**.\n**Geisler (& Bauer):** AID is **NOT adultery** (no sexual union), though teleological obsession with "making a baby" blinds couples to severe spiritual, relational, and unwitting-incest (70–80+ siblings) harms.',
      tags: ['aid', 'magnuson', 'geisler'],
    },
    {
      id: 'ch08-f5',
      front: 'What are the converging **Christian + Feminist critiques of Surrogacy**, and how does Scripture answer **"immortality through the genes"**?',
      back: '**Critiques:** "Rent-a-womb" commodification; buying babies (commercial) or *quid pro quo* (altruistic); India/Thailand surrogacy tourism (**7–10× husband\'s lifetime wages** = economic coercion); defect-abortion clauses; bonding/postpartum trauma; *"It didn\'t work for Abraham & Sarah."*\n**Biblical Rebuttal:** Reproduction is a privilege, not a right; God gives the childless **eunuch** (Isa 56) an **eternal heritage**, and Christ\'s resurrection removes Darwinian panic over biological lineage.',
      tags: ['surrogacy', 'eunuch'],
    },
    {
      id: 'ch08-f6',
      front: 'State **Dr. Bauer\'s Asterisk** on genetic Maintenance & Repair, and name the **three warnings** against genetic Engineering.',
      back: '**Maintenance & Repair** (curing diabetes, paralysis, growing self-derived organs without rejection drugs) is cautiously open **WITH ONE ASTERISK: it must NOT require killing new human embryos** (existing Bush lines possibly acceptable).\n**Three Warnings Against Engineering:** (1) **Titanic Mentality** (genetic hubris); (2) **C.S. Lewis** (*The Abolition of Man* — conditioning humans abolishes humanity); (3) **New Tower of Babel**.',
      tags: ['genetics', 'titanic-mentality', 'cs-lewis'],
    },
  ],
});
