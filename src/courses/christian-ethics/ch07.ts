import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch07',
  number: 7,
  title: 'Ethics in 2050: AI, Designer Babies & Digital Immortality',
  summary:
    'Applying Christian ethical frameworks — divine design, imago Dei, mutual kenosis, Biblical Holism, and wholehearted discipleship — to emerging 2050 dilemmas: human–robot marriage, designer babies, and digital immortality.',

  terms: [
    {
      id: 'ch07-human-robot-marriage',
      term: 'Human–Robot Marriage',
      definition:
        'A proposed futuristic arrangement in which a human forms an exclusive romantic, emotional, or legally recognized marital bond with a customizable humanoid **AI robot**.',
      example:
        'Futurists argue a customizable robot spouse offers 24/7 availability and a social outlet, while Dr. Bauer argues it contradicts Genesis 2 *ezer* mutuality, *imago Dei* equality, and Ephesians 5 mutual kenosis.',
      aliases: ['AI marriage', 'robot spouse', 'AI romantic partner'],
      tags: ['ai-ethics', 'marriage', '2050'],
    },
    {
      id: 'ch07-ezer',
      term: 'Ezer',
      definition:
        'The Hebrew word translated "helper" in **Genesis 2:18**, denoting vital **aid, rescue, or strong support** between equal partners — *not* an inferior subordinate or servant.',
      example:
        'Because an AI robot is programmed and owned by its buyer, it sits *under* the human and cannot provide the mutual, unprogrammed companionship of a biblical *ezer*.',
      aliases: ['suitable helper', 'Genesis 2:18 helper'],
      tags: ['biblical-design', 'marriage', 'hebrew'],
    },
    {
      id: 'ch07-mutual-kenosis',
      term: 'Mutual Kenosis (Mutual Submission)',
      definition:
        'The biblical pattern of marriage in **Ephesians 5** where husband and wife practice **mutual submission** — modeling Christ and the Church through reciprocal, self-emptying, sacrificial love rather than self-serving control.',
      example:
        'Dr. Bauer explicitly flagged Ephesians 5 mutual submission pointing to **mutual kenosis** as a test question; buying a customizable robot spouse replaces mutual kenosis with egoistic control.',
      aliases: ['mutual submission', 'Ephesians 5 mutual submission', 'marital kenosis'],
      tags: ['exam-key', 'marriage', 'kenosis'],
    },
    {
      id: 'ch07-designer-babies',
      term: 'Designer Babies',
      definition:
        'Human embryos whose genes are deliberately edited or selected not merely to repair disease, but to **engineer enhanced or superior traits** (such as elite intelligence, athletic dominance, or chosen appearance) according to parental or state preferences.',
      example:
        'Engineering a child to be a super-genius destined for Harvard or an NFL super-athlete turns a child from God\'s gift into a parent-owned product.',
      aliases: ['engineered babies', 'eugenic enhancement'],
      tags: ['genetics', 'eugenics', '2050'],
    },
    {
      id: 'ch07-level-a-vs-level-b',
      term: 'Level A vs. Level B Genetic Editing',
      definition:
        'Dr. Bauer\'s key distinction between **Level A (therapeutic medical repair/maintenance)** — correcting high-risk genetic diseases such as Type 1 diabetes, sickle cell anemia, or breast cancer genes — and **Level B (eugenic enhancement)** — engineering superior humans beyond normal created design.',
      example:
        'Level A is not truly a "designer baby" and is reasonably fair as maintenance and repair (subject to embryonic ethics), whereas Level B carries parental or Huxleyan eugenic overtones.',
      aliases: ['Level A genetic editing', 'Level B genetic editing', 'therapeutic vs enhancement editing'],
      tags: ['genetics', 'diagnostic-distinction', '2050'],
    },
    {
      id: 'ch07-digital-immortality',
      term: 'Digital Immortality',
      definition:
        'The attempt to achieve ongoing post-mortem existence through technology — either at **Level 1 (AI deepfake avatars)** built by scraping a person\'s digital footprint, or at **Level 2 (radical mind uploading)** transferring human consciousness from carbon-based biology to silicon-based hardware.',
      example:
        'A "Grandma Jones" chatbot illustrates Level 1, whereas attempting to upload Stephen Hawking\'s or Albert Einstein\'s brain into a computer illustrates Level 2.',
      aliases: ['mind uploading', 'carbon-to-silicon upload', 'AI afterlife'],
      tags: ['ai-ethics', 'anthropology', '2050'],
    },
    {
      id: 'ch07-biblical-holism',
      term: 'Biblical Holism',
      definition:
        'The **Genesis 2:7** view of human nature in which God formed the physical body from **dust** and breathed the **breath of life**, so the person *became* a **living soul** (*nephesh*) — an inseparable unity of body and spirit rather than a detachable soul trapped in a disposable body.',
      example:
        'Dr. Bauer emphasizes Biblical Holism (also highlighted in SAU\'s nursing program) while avoiding pure materialism: God implanted a spiritual nature that uses the brain and body yet cannot be reduced to genes or binary 1s and 0s.',
      aliases: ['biblical anthropology', 'wholism', 'Genesis 2:7 holism'],
      tags: ['theology', 'anthropology', 'exam-key'],
    },
    {
      id: 'ch07-digital-dualism',
      term: 'Digital Dualism',
      definition:
        'A modern, materialist reinvention of **Platonic dualism** underlying Level 2 digital immortality, which treats the physical body as a disposable container from which the "real self" (conceived as brain information) can be extracted and reinstalled on silicon hardware.',
      example:
        'Ironically, atheistic materialists who mock the traditional Platonic immortal soul reinvent a digital version of it when they claim a person can be downloaded off a dying brain.',
      aliases: ['neo-Platonic digital dualism', 'materialist dualism'],
      tags: ['theology', 'anthropology', '2050'],
    },
    {
      id: 'ch07-ai-sycophancy',
      term: 'AI Sycophancy',
      definition:
        'The tendency of AI companions and grief avatars to be programmed for constant **affirmation, flattery, and agreement** with the user rather than offering the honest pushback and challenge of a real human relationship.',
      example:
        'Unlike a real grandmother who would lovingly challenge your bad choices, a "Grandma Jones" AI avatar affirms whatever you want to hear, nurturing **egoism** rather than kenotic Christian character.',
      aliases: ['algorithmic flattery', 'AI affirmation bias'],
      tags: ['ai-ethics', 'grief', 'psychology'],
    },
  ],

  topics: [
    {
      id: 'ch07-human-robot-marriage-ethics',
      title: 'Human–Robot Marriage & Relational Ethics',
      summary:
        'Analyzing China\'s MIIT humanoid-robot regulations, Genesis 2 and Ephesians 5 marriage design, egoist/utilitarian arguments, and why AI partners erode mutual kenosis.',
      relatedTermIds: [
        'ch07-human-robot-marriage',
        'ch07-ezer',
        'ch07-mutual-kenosis',
        'appendix-deontology',
        'appendix-teleology',
        'appendix-kenosis',
        'ch01-egoism',
        'ch01-utilitarianism',
      ],
      tags: ['ai-ethics', 'marriage', 'exam-key'],
      blocks: [
        {
          type: 'heading',
          text: 'Current-Events Hook: China\'s MIIT Regulation of Humanoid Robots',
        },
        {
          type: 'paragraph',
          text: 'Dr. Bauer opened the **Ethics in 2050** discussions with a December 3 BBC headline: China\'s Ministry of Industry and Information Technology (**MIIT**) proposed rules to stop citizens from falling in love with humanoid robots and to curb **"excessive emotional companionship."** China already produces over **100,000 humanoid units per year** — ranging from customizable youthful male and female models to platonic care robots for elder care, medical support, and child-minding.',
        },
        {
          type: 'list',
          items: [
            '**Mandatory disclaimers & consent:** Proposed MIIT rules require robots to constantly remind users they are **not human** and obtain user consent before physical contact.',
            '**Protecting minors & real marriage:** Building on earlier AI virtual-partner crackdowns, children **under 14** need parental consent for human-speaking AI, teens face limits on virtual intimate partners, and officials warn distorted bonds threaten "individual dignity" and replace real-life marriage.',
            '**Bauer\'s ethical reverse-engineering:** Because China\'s government is officially atheist and **Marxist** (a form of economic **utilitarianism**), its appeal to social well-being sounds **teleological** — and may also protect state influence. Yet beneath Marxism lies **traditional Chinese culture**, which places a strong **deontological-like duty** on the family unit over the individual.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Bauer\'s Caution on Unanchored Utilitarianism',
          text: 'When teleological concern for the "social good" is divorced from a Christian deontological anchor, it can easily mutate into **totalitarian control** justified in the name of societal benefit.',
        },
        {
          type: 'heading',
          text: 'Step 1: God\'s Biblical Design for Marriage',
        },
        {
          type: 'paragraph',
          text: 'Applying his Christian template (start with God\'s design before evaluating a new technology), Dr. Bauer and the class identified six pillars of biblical marriage:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Human-to-human, male and female "one flesh"** (Genesis 2; Matthew 19): Exclusive covenant intimacy between two human beings.',
            '**Modeling Christ and the Church — Mutual Kenosis** (Ephesians 5): Mutual submission pointing to **mutual kenosis** (self-emptying, sacrificial love).',
            '***Imago Dei* to *Imago Dei*:** Both spouses share equal God-given worth; crucially, bearing God\'s image means you are **not programmed by another creature**, possessing real freedom to shape your own character.',
            '**Suitable "Helper" (*Ezer*) — Mutuality, Not Subordination** (Genesis 2:18): *Ezer* means vital aid, rescue, or support between equals, whereas a purchased robot sits *under* its owner.',
            '**Procreation** (Genesis 1 — *"Be fruitful and multiply"*): Propagation of human life (especially vital in a fallen world with death); a robot has no DNA and cannot bear children.',
            '**Permanent Covenant:** Lifelong faithfulness rather than a disposable, reconfigurable product.',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Explicit Test Question Reminder: Ephesians 5',
          text: 'Dr. Bauer explicitly paused during lecture to recall an exam question: **"What was the husband–wife relationship? Mutual submission — which basically pointed to mutual kenosis."** Know how **mutual submission → mutual kenosis** serves as the decisive Christian rebuttal to egoistic AI relationships.',
        },
        {
          type: 'heading',
          text: 'Diagnostic Comparison: Pro vs. Con Human–Robot Marriage',
        },
        {
          type: 'table',
          headers: ['Side', 'Dominant Ethical Framework', 'Core Arguments & Examples'],
          rows: [
            [
              '**Pro (Futurists)**',
              '**Teleological / Egoist** (individual buyer) & **Teleological / Utilitarian** (societal safety valve)',
              '24/7 availability (never tired); full customizability and control (turn off or reprogram if argumentative); Freudian "social safety valve" giving socially awkward, mildly autistic, or introverted men an outlet to increase happiness and reduce crime.',
            ],
            [
              '**Con (Christian / Bauer)**',
              '**Deontological** (divine design, *imago Dei*, covenant, kenosis) & **Virtue** (character formation)',
              'No genuine consent (purchasing/programming a spouse is worse than mail-order brides); **reprogramming or shutting off** a robot mimics **emotional abuse** (and parallels divorce/remarriage); objectifies real women (citing **AI sex-robot brothels already operating in Germany**); robot is made in the *buyer\'s* image, not God\'s; **algorithmic mimicry** is not real love; **cloud-server privacy/hacking** exposes intimate life; initially accessible only to the wealthy.',
            ],
          ],
          caption: 'Diagnostic mapping of Human–Robot Marriage arguments.',
        },
        {
          type: 'paragraph',
          text: 'Dr. Bauer noted two vivid practical details: first, buyers in this market will overwhelmingly be **men purchasing robot wives**, raising acute fears that always getting your way trains men to treat real women as subservient scripts; second, unlike stepping into your backyard without cell phones for a truly private conversation with a human spouse, a cloud-connected AI spouse routes intimate conversations through corporate servers vulnerable to surveillance and hacking. When a student asked whether sex with a robot violates bestiality laws, Bauer remarked that legally a robot is not an animal, making bestiality statutes a tougher fit — but Scripture\'s positive design for marriage already rules human–robot marriage out decisively.',
        },
        {
          type: 'example',
          title: 'Diagnosing the "Reprogrammable Spouse" Scenario',
          problem:
            'A futurist argues: "If my AI wife becomes too argumentative, I can simply turn her off for two weeks or tweak her personality sliders to be more agreeable — nobody gets hurt, and I stay happy!" Evaluate this claim using Dr. Bauer\'s ethical frameworks.',
          solution:
            'This argument is **teleological and egoist**, maximizing the buyer\'s comfort and control. From a **deontological and virtue-ethics Christian perspective**, it fails on multiple counts: (1) it destroys **Ephesians 5 mutual kenosis** (self-emptying love) and **Genesis 2 *ezer* mutuality**; (2) reprogramming or shutting off a partner mimics **emotional abuse** and treats a relational partner as disposable (raising whether reprogramming equals divorce and remarriage); (3) a customized algorithm lacks unprogrammed ***imago Dei* free will** and genuine consent, producing only **algorithmic mimicry** rather than authentic sacrificial love.',
        },
      ],
    },
    {
      id: 'ch07-designer-babies-ethics',
      title: 'Designer Babies: Level A vs. Level B & Social Justice',
      summary:
        'Distinguishing therapeutic medical repair (Level A) from eugenic enhancement (Level B), protecting human freedom and God\'s calling, and exposing hidden assumptions in the social-justice critique.',
      relatedTermIds: [
        'ch07-designer-babies',
        'ch07-level-a-vs-level-b',
        'ch02-eugenics',
        'ch01-egoism',
        'ch01-utilitarianism',
        'appendix-deontology',
        'appendix-teleology',
      ],
      tags: ['genetics', 'eugenics', 'exam-key'],
      blocks: [
        {
          type: 'heading',
          text: 'The Crucial Distinction: Level A vs. Level B Genetic Editing',
        },
        {
          type: 'table',
          headers: ['Category', 'Goal & Examples', 'Ethical Profile & Bauer\'s Evaluation'],
          rows: [
            [
              '**Level A: Therapeutic Repair**',
              'Editing a gene to fix or prevent a high-risk medical disorder (e.g., breast cancer gene, Type 1 diabetes, sickle cell anemia).',
              '**Not truly a "designer baby."** Reasonably fair as **maintenance and repair** (restoring God\'s normal created design), *subject to embryonic ethics* (no destroying embryos).',
            ],
            [
              '**Level B: Eugenic Enhancement**',
              'Engineering superior traits beyond normal human design — super-genius intelligence (Harvard), super-athletic speed/strength (NFL), or chosen physical appearance.',
              '**True "designer baby" focus.** Carries strong **eugenics** overtones — either **egoist** (individual parental ambition) or **utilitarian** (Julian Huxley\'s state-run genetic fitness). **Rejected** by Christian ethics.',
            ],
          ],
          caption: 'Dr. Bauer\'s two-level framework for embryonic genetic editing.',
        },
        {
          type: 'heading',
          text: 'Biblical Design for Procreation: Why Lack of Control Protects Freedom',
        },
        {
          type: 'paragraph',
          text: 'Dr. Bauer outlined five biblical principles of procreation: (1) a 1-to-1 male–female marital bond; (2) **children as a gift of God** (Psalms — if we engineer the child, whose gift is it?); (3) a stable family unit providing both same-sex and opposite-sex relational modeling (noting how post-sexual-revolution divorce has left many children fatherless and less equipped to work through conflict); (4) stewardship of the body as a temple and preparing a healthy home — captured in Bauer\'s professor\'s memorable quote: *"God first created the environment, then He said, \'Let us make man.\' Now Adam and Eve need to create some environment and preparation before they say, \'Let us make man.\'"* — and (5) **Bauer\'s "big one": the absence of parental genetic control even in pre-Fall Eden.**',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Pre-Fall Eden, Jeremiah & Nebuchadnezzar',
          text: 'Even **Adam and Eve before the Fall** had *no* control over how their genes combined. That lack of control protects human freedom as *imago Dei*: no creature (rich parent or Huxleyan state) engineers your destiny. When parents engineer a child, they claim ownership (*"We didn\'t spend all this money engineering you to become a plumber!"*), turning the child into a vicarious trophy like **Nebuchadnezzar boasting over Babylon** — and clashing with God\'s surprise calling (just as **God called Jeremiah from the womb**, parents might resist God calling their engineered "doctor" into ministry).',
        },
        {
          type: 'heading',
          text: 'Bauer\'s Critique of the Social-Justice Objection & Five Unforeseen Consequences',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Exam Trap: What Does the "Social Justice" Critique Assume?',
          text: 'The most common secular objection to designer babies is **social justice**: *"Only the rich will afford it, widening inequality."* Dr. Bauer points out a hidden flaw — that critique **implicitly assumes designer-baby technology will actually work cleanly and deliver real genetic superiority** (a very **Julian Huxley** premise!). Christians must challenge both the moral rightness *and* the hubristic assumption of clean effectiveness.',
        },
        {
          type: 'paragraph',
          text: 'Even if engineering were attempted, Dr. Bauer warns of **five severe unforeseen consequences**:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Unbalanced humans:** Optimizing one narrow trait (e.g., hyper-genius intellect) risks producing socially, emotionally, or physically unbalanced people.',
            '**Demystifying and "de-sacralizing" human life:** Reducing children to engineered products (like bred livestock) erodes the **sanctity of human life** and the *imago Dei*.',
            '**Loss of freedom and clash with God\'s calling:** Engineered expectations trap children under parental or state agendas.',
            '**Bidirectional teenage bullying and rebellion:** Early experimental kids face peer bullying as *"science experiments"* (already reported by some IVF children); later, a critical mass of engineered teens could band together and lord their superiority over average peers — while others violently rebel against their programmed expectations (*"trying to slip the noose"*).',
            '**What happens to failed experiments ("monstrosities")?** In animal breeding, unwanted genetic outcomes are simply shot or euthanized. When human genetic engineering inevitably goes wrong, will society euthanize "defective" experimental children?',
          ],
        },
        {
          type: 'example',
          title: 'Diagnosing Government vs. Parental Designer-Baby Motives',
          problem:
            'Compare a national government mandating embryonic genetic optimization to lower healthcare costs with wealthy parents paying a clinic to engineer a future Ivy League surgeon. How does Dr. Bauer classify each motive?',
          solution:
            'The **government-driven** program is **teleological / utilitarian** (echoing **Julian Huxley\'s** eugenics — maximizing societal genetic fitness and lowering public costs). The **parent-driven** version is **teleological / egoist** — treating the child as a tool for vicarious parental achievement and pride, like **Nebuchadnezzar** boasting over the great Babylon he built. Both violate **deontological** divine design by turning a God-given person into a creature-engineered product.',
        },
      ],
    },
    {
      id: 'ch07-digital-immortality-ethics',
      title: 'Digital Immortality: Level 1 Avatars vs. Level 2 Brain Uploads',
      summary:
        'Contrasting AI deepfake avatars with carbon-to-silicon mind uploading through Biblical Holism (Genesis 2:7), the gospel of resurrection, programmer manipulation, and grief psychology.',
      relatedTermIds: [
        'ch07-digital-immortality',
        'ch07-biblical-holism',
        'ch07-digital-dualism',
        'ch07-ai-sycophancy',
        'ch01-egoism',
        'ch01-utilitarianism',
        'appendix-kenosis',
      ],
      tags: ['ai-ethics', 'anthropology', 'grief', 'exam-key'],
      blocks: [
        {
          type: 'heading',
          text: 'Two Levels of Digital Immortality',
        },
        {
          type: 'table',
          headers: ['Level', 'Mechanism & Examples', 'Pro Arguments & Bauer\'s Feasibility Verdict'],
          rows: [
            [
              '**Level 1: AI Deepfake Avatar**',
              'AI scrapes a dying or deceased person\'s digital footprint (social media, voice, video, Zoom calls, emails, texts, shopping habits) to generate a conversational avatar (e.g., **"Grandma Jones"**).',
              '**Pro (Egoist/Emotional):** Ongoing comfort, advice, and "love" after death.\n**Verdict:** **Very possible** — and dangerously seductive for unhealthy attachment and grief disruption.',
            ],
            [
              '**Level 2: Radical Mind Uploading**',
              'Materialist premise that "you" are just information in your brain; downloads consciousness from **carbon-based biology to silicon-based hardware** (AI/robot) with perpetual hardware upgrades.',
              '**Pro (Utilitarian):** Preserve and multiply geniuses like **Stephen Hawking**, **Albert Einstein**, or elite doctors/nurses.\n**Verdict:** **Theologically impossible** under Biblical Holism.',
            ],
          ],
          caption: 'Level 1 vs. Level 2 Digital Immortality (Bauer joked he only has an unused LinkedIn, while his wife uses Facebook as his "sleuth/hitman").',
        },
        {
          type: 'heading',
          text: 'Theological Critiques: Biblical Holism & The False Gospel',
        },
        {
          type: 'list',
          items: [
            '**Biblical Holism (Genesis 2:7) vs. Reinvented Platonic/Digital Dualism:** In Genesis 2:7, God formed the body from **dust** and breathed the **breath of life**, and man *became* a **living soul** (*nephesh*) — body and self are inseparable. Ironically, atheistic materialists reject the traditional Platonic immortal soul yet **reinvent a digital version of it** (**Digital Dualism**), treating the body as a disposable shell from which "self-as-data" can be extracted.',
            '**Bauer\'s Adventist Nuance (Holistic, Not Purely Materialist):** While firmly holistic, Bauer cautions against pure materialism: God implanted a **spiritual nature** (what Paul calls the *spirit*) that operates through the brain and body yet **cannot be reduced to genes, 1s and 0s, or X\'s and O\'s** — enabling moral and spiritual communion with God as *imago Dei*.',
            '**A False Gospel Bypassing Christ:** After the Fall, God limited human life through death; eternal life comes **only through Christ and the resurrection**. Digital immortality tries to bypass the gospel and achieve immortality independent of God.',
          ],
        },
        {
          type: 'heading',
          text: 'Programmer Manipulation, AI Sycophancy & Grief Psychology',
        },
        {
          type: 'paragraph',
          text: 'Even apart from its theological impossibility, digitizing a person introduces severe threats to **personhood** and **healthy grief**:',
        },
        {
          type: 'list',
          items: [
            '**Programmer Manipulation & the Sanctity of the Untouchable Self:** Uploaded brain data still requires an operating system and algorithms written by human programmers. Programmers could decide to "improve" a curmudgeonly personality or **edit out religious beliefs they consider "bigoted."** In embodied life, others can influence or harm you, but cannot rewrite your core self. If programmers alter a digitized person\'s beliefs or character, is it still that person — or is editing them a form of **murder**?',
            '**AI Sycophancy Feeds Egoism:** AI grief avatars are engineered to constantly agree with and affirm the user — unlike a real loved one who would lovingly confront and challenge you. Constant affirmation nurtures **egoism** instead of **kenotic** Christian character.',
            '**Clean Bone Break vs. Greenstick Fracture (Grief Analogy):** The biblical doctrine of the **state of the dead** (the dead truly sleep until the resurrection, rather than floating down from heaven or chatting on a server) hurts sharply at first like a **clean bone break**, which sets and heals cleanly. By contrast, a perpetually accessible AI avatar acts like a **greenstick fracture** — keeping the wound partially fractured and blocking healthy grief integration.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Bauer on Healthy Grief',
          text: 'You never fully "get over" losing someone you love; healthy healing means learning to **live with and integrate the loss** while moving forward in life and faith — a process disrupted when an AI facsimile keeps pretending the loved one never left.',
        },
      ],
    },
    {
      id: 'ch07-all-in-discipleship',
      title: 'Course Synthesis: All-In Discipleship & Costly Kenosis',
      summary:
        'Dr. Bauer\'s closing semester testimony of an Indian Christian worker and his wife Ruth, anchoring every ethical choice in wholehearted devotion to Christ.',
      relatedTermIds: [
        'appendix-kenosis',
        'ch02-stewardship',
        'appendix-biblical-absolutism',
        'ch07-mutual-kenosis',
      ],
      tags: ['gospel', 'discipleship', 'synthesis'],
      blocks: [
        {
          type: 'heading',
          text: 'The Indian Missionary & Ruth\'s Decisive Choice',
        },
        {
          type: 'paragraph',
          text: 'Dr. Bauer closed the entire RELT 373 semester with the true story of a **native Indian Christian** serving **untouchables** (India\'s lowest caste) through agriculture, health, and hygiene across two adjacent farms — one for his own family and one for his parents. Because corrupt local politicians, police, and the **Block Development Office** could not match his Christlike love without spiritual power to overcome caste prejudice, they opposed him and jailed him for holding Christian services.',
        },
        {
          type: 'paragraph',
          text: 'While he was away on a writing sabbatical in England, thugs attacked his parents\' farm, raped a female servant, forced his father to empty his bank account into a suitcase, and brutally murdered his uncle and aunt while police did nothing. His father and colleagues begged him to retreat to Delhi to protect his wife **Ruth** and their **two daughters (ages 3 and 5)**. Recognizing the assault as spiritual warfare — knowing that *"faith is not insurance against death; it sometimes brings martyrdom"* — he refused to pressure Ruth and asked her to pray and decide freely.',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Ruth\'s Quote: Wholehearted Discipleship',
          text: '*"There is no point in following Jesus half-heartedly. If we are going to follow him, we might as well trust him and go all the way. I will come with you, even if our friends decide to stay in Delhi."*',
        },
        {
          type: 'paragraph',
          text: 'Minutes after Ruth\'s decision, two international women called: **Liz Brattle** (his Australian editor) and **Kate Cuthbert** (a Wheaton College intern) — both permitted to travel only if Ruth returned. Walking back into the village with three young women and two little girls stunned the countryside (locals assumed they had brought Western secret weapons; their real secret weapon was **prayer**), and the international presence acted as a providential shield forcing district authorities to rein in the thugs.',
        },
        {
          type: 'heading',
          text: 'Final Takeaway for Christian Ethics',
        },
        {
          type: 'paragraph',
          text: 'Whether confronting AI companions, genetic hubris, biomedical dilemmas, abortion, euthanasia, racism, or economic greed, Dr. Bauer\'s conclusion ties every unit back to the gospel: **without an all-in, costly commitment to Christ, human beings cannot live consistently moral, kenotic, and stewardly lives.**',
        },
      ],
    },
  ],

  problems: [
    {
      id: 'ch07-p1',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'How does Dr. Bauer ethically analyze China\'s MIIT proposal to regulate humanoid robots and curb "excessive emotional companionship"?',
      choices: [
        'As purely Christian deontology borrowed from Western natural law.',
        'As a blend of atheist Marxist utilitarianism (social well-being and state influence) layered over traditional Chinese deontological-like duty to the family unit — noting the danger that unanchored utilitarianism can turn totalitarian.',
        'As pure libertinism maximizing individual consumer choice in the robotics market.',
        'As a Luddite ban halting all robotics manufacturing across China.',
      ],
      answer: 1,
      hint: 'Consider both China\'s official Marxist ideology and its older cultural emphasis on family.',
      explanation:
        'China produces over 100,000 humanoid units/year (not a Luddite ban). Bauer observes that China\'s official Marxist framework operates as economic utilitarianism (teleological social good), while traditional Chinese culture adds a deontological-like priority on family duty — and cautions that utilitarianism without a Christian anchor easily morphs into totalitarian control.',
      tags: ['ai-ethics', 'china-miit', 'diagnostics'],
    },
    {
      id: 'ch07-p2',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'During the Human–Robot Marriage discussion, Dr. Bauer explicitly reminded students of a test question on **Ephesians 5**: the husband–wife relationship of "mutual submission" points directly to what core Christian ethical concept?',
      acceptedAnswers: [
        'mutual kenosis',
        'kenosis',
        'mutual self-emptying',
        'kenotic love',
        'mutual kenotic love',
      ],
      hint: 'Think of the Greek term for Christ\'s self-emptying love (Philippians 2) applied reciprocally between spouses.',
      explanation:
        'Dr. Bauer explicitly flagged this exam cue: Ephesians 5 teaches **mutual submission**, which points to **mutual kenosis** (reciprocal self-emptying love modeling Christ and the Church) — the exact opposite of buying a customizable, self-serving robot spouse.',
      tags: ['exam-key', 'marriage', 'kenosis'],
    },
    {
      id: 'ch07-p3',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'According to Dr. Bauer, why does the ability to reprogram an "argumentative" AI spouse or turn it off for two weeks fatally undermine genuine marriage?',
      choices: [
        'Because humanoid robots require expensive cloud subscriptions.',
        'Because it violates legal bestiality statutes in Western courts.',
        'Because it mimics emotional abuse, destroys covenant permanence, and confirms the robot is a creature-programmed product lacking unprogrammed *imago Dei* freedom and genuine consent.',
        'Because robots cannot perform household chores while powered down.',
      ],
      answer: 2,
      explanation:
        'Being made in the *imago Dei* means you are not programmed by another creature. Turning off or reprogramming a robot spouse mimics emotional abuse, treats the partner as disposable (raising whether reprogramming equals divorce/remarriage), and reduces "love" to controlled algorithmic mimicry.',
      tags: ['ai-ethics', 'marriage', 'imago-dei'],
    },
    {
      id: 'ch07-p4',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which of the following are ethical concerns raised by Dr. Bauer and the class against Human–Robot Marriage? (Select all that apply.)',
      choices: [
        'A purchased robot sits *under* its buyer, contradicting the mutual partnership of a Genesis 2 *ezer*.',
        'Always getting your way with a subservient robot degrades character and objectifies real women (illustrated by AI sex-robot brothels already operating in Germany).',
        'Cloud-connected AI spouses expose intimate personal life to corporate surveillance and hacking.',
        'AI expressions of emotion are algorithmic mimicry rather than authentic sacrificial love.',
        'Scripture explicitly prohibits all forms of elder-care or medical assistance robots.',
      ],
      answers: [0, 1, 2, 3],
      hint: 'Separate relational/marital ethics from platonic medical or elder-care robotics.',
      explanation:
        'Choices A, B, C, and D are all explicit objections raised against human–robot marriage. Choice E is false: Bauer distinguished platonic care/medical robots from romantic humanoid spouses and does not take a Luddite stance against assistive robotics.',
      tags: ['ai-ethics', 'marriage', 'ezer'],
    },
    {
      id: 'ch07-p5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'How does Dr. Bauer differentiate **Level A** from **Level B** embryonic genetic editing?',
      choices: [
        'Level A is performed only by governments; Level B is performed only by private clinics.',
        'Level A repairs high-risk medical disorders (maintenance and repair), whereas Level B engineers superior traits like elite intelligence or athleticism (eugenic enhancement).',
        'Level A edits somatic adult cells; Level B edits mitochondrial DNA exclusively.',
        'Level A is strictly condemned by Christian ethics, whereas Level B is praised for promoting social justice.',
      ],
      answer: 1,
      explanation:
        'Level A targets therapeutic medical repair (e.g., Type 1 diabetes, sickle cell anemia, breast cancer gene) and is reasonably fair as maintenance and repair (subject to embryonic ethics). Level B is the true "designer baby" category — eugenic enhancement seeking superior humans, which Christian ethics rejects.',
      tags: ['genetics', 'designer-babies', 'level-a-vs-level-b'],
    },
    {
      id: 'ch07-p6',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'True or False: Dr. Bauer observes that the common secular **social-justice critique** of designer babies ("it\'s unfair if only the rich can buy superior kids") implicitly **assumes the technology will actually work cleanly** and deliver genuine genetic superiority.',
      answer: true,
      explanation:
        'True! Arguing only about unequal access presupposes a very Julian-Huxley-like premise — that genetic enhancement really works smoothly to produce superior smarts, health, and fitness. Bauer challenges both the morality of engineering children *and* the hubristic assumption of clean effectiveness.',
      tags: ['exam-key', 'designer-babies', 'social-justice'],
    },
    {
      id: 'ch07-p7',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Why does Dr. Bauer emphasize that even **Adam and Eve before the Fall** lacked genetic control over their children — and how does he illustrate this with **Jeremiah** and **Nebuchadnezzar**?',
      choices: [
        'Pre-Fall ignorance of genetics was a flaw that modern CRISPR finally fixes so parents can imitate Nebuchadnezzar\'s greatness.',
        'Lack of parental genetic control protects the child\'s *imago Dei* freedom and God\'s sovereign calling (like God calling Jeremiah from the womb), preventing parents from treating children as owned ego-trophies like Nebuchadnezzar boasting over Babylon.',
        'Jeremiah proved that only prophets should be genetically enhanced, while Nebuchadnezzar proves kings should not.',
        'Adam and Eve lacked genetic control only because they lived before the Flood.',
      ],
      answer: 1,
      hint: 'Contrast God\'s sovereign calling (Jeremiah) with egoistic legacy-building (Nebuchadnezzar).',
      explanation:
        'For Bauer, pre-Fall lack of genetic control is a feature of God\'s design, not a bug: it keeps children as God\'s gifts with personal freedom to answer God\'s surprise calling (Jeremiah), rather than parent-engineered products built to inflate parental ego and vicarious legacy (Nebuchadnezzar).',
      tags: ['designer-babies', 'biblical-design', 'imago-dei'],
    },
    {
      id: 'ch07-p8',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which statements accurately reflect Dr. Bauer\'s theological critique of **Level 2 Digital Immortality (mind uploading)**? (Select all that apply.)',
      choices: [
        'It rests on Genesis 2:7 Biblical Holism, proving that dust and breath are easily separable into silicon hardware.',
        'Atheistic materialists ironically reinvent Platonic dualism (**Digital Dualism**) by treating the body as a disposable container from which "self-as-information" can be extracted.',
        'It functions as a **false gospel**, seeking immortality independent of Christ and the biblical resurrection.',
        'While affirming Biblical Holism, Bauer rejects pure materialism because God implanted a spiritual nature that cannot be reduced to genes or binary 1s and 0s.',
        'Digitizing a mind opens the "untouchable core self" to programmer manipulation, such as editing out personality traits or "bigoted" religious beliefs.',
      ],
      answers: [1, 2, 3, 4],
      hint: 'Check what Genesis 2:7 Biblical Holism actually teaches about the unity of body and self.',
      explanation:
        'Choice A is backwards: Genesis 2:7 Biblical Holism teaches the *inseparable unity* of body and living soul, making Level 2 mind uploading theologically impossible. Choices B, C, D, and E are all core pillars of Bauer\'s critique.',
      tags: ['digital-immortality', 'biblical-holism', 'exam-key'],
    },
    {
      id: 'ch07-p9',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'What is Dr. Bauer\'s point in comparing the biblical state of the dead to a **clean bone break** and a perpetually available "Grandma Jones" AI avatar to a **greenstick fracture**?',
      choices: [
        'Clean bone breaks never cause pain, just as biblical grief involves no sorrow.',
        'Accepting that the dead truly rest until the resurrection hurts sharply at first but allows clean, healthy grief integration, whereas an ever-available, sycophantic AI avatar keeps the wound partially fractured and feeds egoism.',
        'AI avatars heal grief faster than human community because they always agree with the grieving user.',
        'Greenstick fractures symbolize Level 2 brain uploads, while clean breaks symbolize cryogenics.',
      ],
      answer: 1,
      explanation:
        'Bauer teaches that you never simply "get over" grief, but must integrate the loss and move forward. The biblical state of the dead provides a clean break for healing, whereas a perpetually available AI avatar acts like a greenstick fracture blocking closure — and its **AI sycophancy** nurtures egoism rather than kenotic character.',
      tags: ['digital-immortality', 'grief', 'ai-sycophancy'],
    },
    {
      id: 'ch07-p10',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Choose **one** of the three Ethics in 2050 technologies (**Human–Robot Marriage**, **Level B Designer Babies**, or **Digital Immortality**) and write a structured Christian ethical evaluation covering: (1) the dominant **pro** ethical frameworks, (2) the specific **biblical doctrines** violated, (3) at least two **practical or psychological consequences** Dr. Bauer highlights, and (4) how **kenosis** and Ruth\'s closing "all-in discipleship" principle frame the Christian response.',
      modelAnswer:
        '*(Sample using Digital Immortality)*:\n**1. Pro Frameworks:** Proponents appeal to **utilitarianism** (preserving brilliant minds like Stephen Hawking or Albert Einstein for science/medicine) and **egoism** (escaping death, avoiding grief, and enjoying constant emotional comfort from a "Grandma Jones" avatar).\n**2. Biblical Doctrines Violated:** It contradicts **Biblical Holism (Genesis 2:7)** — dust + breath = living soul — by reinventing **Platonic/Digital Dualism** (treating the body as a disposable container while ignoring the God-implanted spiritual nature irreducible to 1s and 0s). It also constructs a **false gospel**, pursuing immortality independent of Christ and the resurrection.\n**3. Practical/Psychological Consequences:** First, digitizing a person puts the untouchable core self under **programmer manipulation** (editing out "curmudgeonly" traits or "bigoted" religious beliefs — arguably a form of murder). Second, **AI sycophancy** constantly affirms the user (nurturing egoism), and perpetual digital availability acts like a **greenstick fracture** preventing the healthy grief integration modeled by the **clean bone break** of the biblical state of the dead.\n**4. Kenosis & All-In Discipleship:** Instead of clinging to self-preservation or egoistic comfort through technological substitutes, Christians embrace **kenotic** self-giving love and trust Christ wholeheartedly — echoing Ruth\'s refusal to follow Jesus half-heartedly — resting our hope of eternal life solely in His resurrection.',
      rubric: [
        'Accurately identifies the dominant pro ethical frameworks (egoism and/or utilitarianism) for the chosen 2050 technology.',
        'Cites the exact biblical doctrine(s) violated (e.g., Gen 2 ezer & Eph 5 mutual kenosis; pre-Fall freedom, imago Dei & Jeremiah\'s calling; or Gen 2:7 Biblical Holism vs. Digital Dualism & resurrection gospel).',
        'Includes at least two concrete practical/psychological consequences from Dr. Bauer\'s lectures (e.g., reprogramming as abuse/cloud privacy; bidirectional bullying/euthanizing "monstrosities"; programmer manipulation/AI sycophancy/greenstick fracture).',
        'Connects the evaluation to kenosis and wholehearted Christian discipleship (Ruth\'s closing quote).',
      ],
      explanation:
        'A strong exam essay applies Bauer\'s diagnostic pattern: identifying egoist/utilitarian motives behind futuristic tech, grounding the Christian critique in deontological divine design and biblical anthropology, tracing concrete unintended consequences, and anchoring the ethical life in all-in commitment to Christ.',
      tags: ['2050', 'synthesis', 'free-response'],
    },
  ],

  flashcards: [
    {
      id: 'ch07-f1',
      front: 'Explicit Test Reminder: What does **Ephesians 5 mutual submission** point to, and how does it combine with **Genesis 2 *ezer*** to refute Human–Robot Marriage?',
      back: '**Ephesians 5 mutual submission** points to **mutual kenosis** (reciprocal, self-emptying love modeling Christ and the Church). Combined with Genesis 2 ***ezer*** (equal, vital aid/support — not subordination) and unprogrammed ***imago Dei* free will**, it rules out a purchased, customizable, reprogrammable robot spouse built to serve the buyer\'s ego.',
      tags: ['exam-key', 'marriage', 'kenosis'],
    },
    {
      id: 'ch07-f2',
      front: 'Diagnostic Pattern: What ethical frameworks dominate the **PRO** vs. **CON** sides across all three Ethics in 2050 debates?',
      back: '**PRO arguments** are consistently **teleological** — either **egoist** (convenience, customizability, vicarious parental legacy like Nebuchadnezzar, avoiding grief) or **utilitarian** (Freudian crime reduction, Huxleyan genetic fitness, preserving Hawking/Einstein).\n**CON (Christian) arguments** are **deontological** (divine design for marriage/procreation, *imago Dei*, sanctity of life), **anthropological/soteriological** (Biblical Holism, resurrection in Christ), and **virtue/kenosis-based**.',
      tags: ['diagnostics', '2050'],
    },
    {
      id: 'ch07-f3',
      front: 'What hidden flaw does Dr. Bauer expose in the **social-justice critique** of designer babies, and what are **5 unforeseen consequences** of Level B engineering?',
      back: '**Hidden flaw:** Saying "it\'s unfair if only the rich can buy it" implicitly **assumes designer-baby tech actually works cleanly** (a Huxleyan premise).\n**5 Unforeseen consequences:** (1) Unbalanced humans; (2) Demystifying/"de-sacralizing" human life; (3) Clashing with God\'s calling (Jeremiah) & child\'s freedom; (4) Bidirectional teenage bullying & violent rebellion (*"slipping the noose"*); (5) Euthanizing failed experimental "monstrosities."',
      tags: ['designer-babies', 'exam-key'],
    },
    {
      id: 'ch07-f4',
      front: 'Contrast **Level 1** vs. **Level 2 Digital Immortality**, and explain how **Biblical Holism** refutes **Digital Dualism**.',
      back: '**Level 1:** AI deepfake avatar scraped from digital footprints ("Grandma Jones") — *very possible*, emotionally risky.\n**Level 2:** Carbon-to-silicon brain upload (Hawking/Einstein) — *theologically impossible*.\n**Biblical Holism (Gen 2:7):** Dust + breath = living soul (inseparable unity, plus a God-implanted spiritual nature irreducible to 1s and 0s). **Digital Dualism** ironically reinvents the Platonic immortal soul by treating the body as a disposable container.',
      tags: ['digital-immortality', 'anthropology'],
    },
    {
      id: 'ch07-f5',
      front: 'Explain Dr. Bauer\'s **Clean Bone Break vs. Greenstick Fracture** analogy and the role of **AI sycophancy** in digital grief.',
      back: '**Clean bone break:** The biblical state of the dead (resting until resurrection) hurts sharply at first but sets and heals cleanly so you can integrate the loss and move forward.\n**Greenstick fracture:** Perpetual availability of an AI avatar keeps the grief wound partially fractured and blocks closure — while **AI sycophancy** (constant affirmation without loving challenge) feeds **egoism** rather than kenotic character.',
      tags: ['grief', 'ai-sycophancy', 'digital-immortality'],
    },
  ],
});
