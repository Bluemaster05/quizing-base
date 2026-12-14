import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'appendix',
  title: 'Midterm Foundations Quick-Refresher',
  summary:
    'Assumed background terminology and Christian ethical frameworks referenced throughout Dr. Bauer’s end-term lectures and exam study guide.',
  terms: [
    {
      id: 'appendix-deontology',
      term: 'Deontology',
      definition:
        'A duty- or rule-based approach to ethics where actions are judged intrinsically right or wrong based on moral obligations, divine commands, or designed purpose—regardless of whether the consequences feel pleasant.',
      example:
        'Pro-life arguments grounded in the sanctity of human life and God’s image, or opposing AID because it violates God’s design for family.',
      aliases: ['deontological ethics', 'duty-based ethics'],
      tags: ['foundations', 'diagnostics'],
    },
    {
      id: 'appendix-teleology',
      term: 'Teleology',
      definition:
        'A consequence- or outcome-based approach to ethics where actions are judged right or wrong solely by their results (pleasure vs. pain, self-interest, group benefit, or species survival).',
      example:
        'Egoism, Utilitarianism, Situation Ethics, and most Pro-Choice or Pro-Euthanasia quality-of-life arguments.',
      aliases: ['teleological ethics', 'consequentialism'],
      tags: ['foundations', 'diagnostics'],
    },
    {
      id: 'appendix-paternalism',
      term: 'Paternalism',
      definition:
        'An authority-oriented posture in ethics where an external authority (God, Scripture, or the state/society) defines and enforces moral standards for the individual’s good.',
      example:
        'Biblical morality (God as authority) or China’s coercive population-control policies (state as authority).',
      aliases: ['paternalistic'],
      tags: ['foundations', 'diagnostics'],
    },
    {
      id: 'appendix-libertinism',
      term: 'Libertinism',
      definition:
        'An autonomy-oriented posture in ethics where the individual is the primary moral authority and claims freedom from external moral restraint unless they consent to it.',
      example:
        'Hobbes’s egoism ("I alone know my best interests") and Western pro-choice "my body, my choice" arguments.',
      aliases: ['libertine', 'libertine approach'],
      tags: ['foundations', 'diagnostics'],
    },
    {
      id: 'appendix-moral-absolutism',
      term: 'Moral Absolutism',
      definition:
        'The view that universal, objective, unchanging moral standards exist independently of human opinion, culture, or shifting circumstances.',
      example:
        'Biblical ethics grounding moral law in God’s unchanging character and creation design.',
      aliases: ['absolutism'],
      tags: ['foundations'],
    },
    {
      id: 'appendix-moral-relativism',
      term: 'Moral Relativism',
      definition:
        'The view that right and wrong are not universally fixed, but vary by individual preference, cultural convention, situation, or evolutionary stage.',
      example:
        'Antinomian ethics, Heraclitean flux, Skepticism, and Julian Huxley’s evolutionary relativism.',
      aliases: ['relativism'],
      tags: ['foundations'],
    },
    {
      id: 'appendix-biblical-absolutism',
      term: 'Biblical Absolutism',
      definition:
        'Dr. Bauer’s Christian ethical framework: moral standards are grounded in God’s revealed will, creation design, and the self-sacrificial *kenosis* of Christ rather than human self-interest.',
      example:
        'Opposing elective abortion and euthanasia because human life belongs to God (stewardship, 1 Cor 6:19–20) and Christ calls us to sacrifice for the weak.',
      tags: ['christian-schools'],
    },
    {
      id: 'appendix-non-conflicting-absolutism',
      term: 'Non-Conflicting Absolutism',
      definition:
        'A Christian absolutist school (associated with thinkers like Norman Geisler and referenced alongside Scott Rae) holding that God’s moral absolutes never truly conflict—or that when duties appear to collide, there is always a morally right path without sinning.',
      example:
        'In Dr. Bauer’s abortion cases, some Christian ethicists in this broad conservative stream debate whether rare exceptions like rape ever justify abortion, whereas strict Biblical Absolutism holds firm against elective abortion.',
      tags: ['christian-schools'],
    },
    {
      id: 'appendix-situation-ethics',
      term: 'Situation Ethics',
      definition:
        'Joseph Fletcher’s teleological, relativistic ethical system claiming only one absolute rule—"love" (agape)—and letting the individual decide what is most "loving" by weighing consequences in each situation.',
      example:
        'Dr. Bauer frequently pairs Fletcher’s Situation Ethics with Utilitarianism and individual Voluntarism when diagnosing pro-choice or pro-euthanasia arguments.',
      aliases: ['Fletcher', 'Fletcher’s Situation Ethics'],
      tags: ['christian-schools', 'diagnostics'],
    },
    {
      id: 'appendix-kenosis',
      term: 'Kenosis (Personal Power Model)',
      definition:
        'Christ’s self-emptying model of moral power (Phil 2; 2 Cor 8:9): instead of using power, privilege, or rights to serve oneself at the expense of the vulnerable, the believer empties self to bless, protect, and uplift the weak.',
      example:
        'Dr. Bauer applies the Kenosis / Personal Power Model across the entire course—from protecting the unborn and caring for the dying to rejecting racial partiality, mutual submission in marriage (Eph 5), and using wealth to bless the poor.',
      aliases: ['Personal Power Model', 'kenotic ethics'],
      tags: ['christian-schools', 'bauer-core'],
    },
  ],
  topics: [
    {
      id: 'appendix-diagnostic-axes',
      title: 'The Diagnostic Grid: Three Axes Used Across the End-Term Exam',
      summary:
        'How Dr. Bauer diagnoses every secular school and moral position using three paired axes.',
      relatedTermIds: [
        'appendix-deontology',
        'appendix-teleology',
        'appendix-paternalism',
        'appendix-libertinism',
        'appendix-moral-absolutism',
        'appendix-moral-relativism',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'The end-term study guide explicitly reminds students that foundational midterm terms are assumed whenever they appear in a question. Throughout his lectures, Dr. Bauer uses three diagnostic axes like medical "symptoms" to classify any school of ethics or applied position:',
        },
        {
          type: 'table',
          headers: ['Diagnostic Axis', 'Pole A', 'Pole B', 'Where It Shows Up on the End-Term'],
          rows: [
            [
              '**How right/wrong is judged**',
              '**Deontology** (duty, rule, divine design, intrinsic value)',
              '**Teleology** (consequences, outcomes, pleasure/pain)',
              'Pro-Life, Anti-Euthanasia, Anti-AID = **Deontological**; Antinomianism, Egoism, Utilitarianism, Pro-Choice, Pro-Euthanasia, Pro-AID = **Teleological**',
            ],
            [
              '**Source of moral authority**',
              '**Paternalism** (external authority: God, Scripture, or the State)',
              '**Libertinism** (individual autonomy: "I decide for myself")',
              'Biblical ethics & China’s forced population control = **Paternalist**; Hobbes’s Egoism & Western Pro-Choice/Death-with-Dignity = **Libertine**',
            ],
            [
              '**Stability of moral truth**',
              '**Moral Absolutism** (universal, unchanging standards)',
              '**Moral Relativism** (flux, opinion, situation, or evolutionary stage)',
              'Biblical Absolutism vs. Antinomianism, Heraclitus, Skepticism, Nominalism, and Julian Huxley',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Exam Diagnostic Shortcut',
          text: 'Notice the repeating pattern Dr. Bauer flags in **Abortion**, **Euthanasia**, and **Bioethics**: arguments *for* elective abortion, euthanasia, donor insemination (AID), or designer babies overwhelmingly skew **teleological** (usually Egoist or Utilitarian) and **libertine**—whereas Christian arguments *against* them overwhelmingly skew **deontological** and **paternalistic** (rooted in God’s design and sovereignty).',
        },
      ],
    },
    {
      id: 'appendix-christian-schools',
      title: 'Christian Schools & Thinkers Referenced in End-Term Lectures',
      summary:
        'Quick guide to Biblical Absolutism, Non-Conflicting Absolutism, Situation Ethics, Natural Law, and key voices (Bauer, Rae, Geisler, Orr).',
      relatedTermIds: [
        'appendix-biblical-absolutism',
        'appendix-non-conflicting-absolutism',
        'appendix-situation-ethics',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Biblical Absolutism (Dr. Stephen Bauer):** Grounds ethics in Scripture, God’s creation design, holistic human nature (no immortal soul / no ensoulment), stewardship (1 Cor 6:19–20), and Christ’s *kenosis*.',
            '**Non-Conflicting Absolutism / Evangelical Ethicists (Norman Geisler, Scott Rae):** Agree strongly with deontological sanctity of life, though Dr. Bauer occasionally distinguishes his view from theirs—most notably rejecting Geisler’s label of DNR as *"acceptable passive euthanasia"* and noting subtle differences on edge cases like rape-pregnancy.',
            '**Situation Ethics (Joseph Fletcher):** Often grouped alongside Utilitarianism and individual Voluntarism in Dr. Bauer’s slides (e.g., among the 8 classic pro-choice justifications and pro-euthanasia arguments) because it makes outcomes and subjective "love" the sole decision rule.',
            '**Natural Law (Thomas Aquinas / Roman Catholic tradition):** Appears in the Abortion unit (procreative purpose of sexual organs), Creationist ensoulment, Adult vs. Embryonic stem cells, and Aquinas’s **Rule of Double Effect** in Euthanasia.',
          ],
        },
      ],
    },
    {
      id: 'appendix-kenosis-thread',
      title: 'The Golden Thread: Kenosis (Personal Power Model) vs. Self-Ownership',
      summary:
        'Why Dr. Bauer returns to Christ’s self-emptying love in almost every applied topic.',
      relatedTermIds: ['appendix-kenosis'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Across the entire end-term, Dr. Bauer frames the deepest moral divide as **Self-Ownership (Egoism)** vs. **Stewardship & Kenosis (Christ’s Personal Power Model)**.',
        },
        {
          type: 'list',
          items: [
            '**Abortion:** Instead of sacrificing the weak (the unborn) to benefit oneself, Christ’s *kenosis* calls the strong to self-sacrifice for the weak.',
            '**Euthanasia:** Rejects egoist self-ownership ("my life, my terms") in favor of God’s sovereignty (1 Cor 6:19–20) and caring for—never killing—the sick.',
            '**Race:** Applies **Romans 14:15** (*"do not destroy the one for whom Christ died"*) to lay down tribal superiority and partiality.',
            '**Ethics in 2050 (Human–Robot Marriage):** Grounds marriage in **Ephesians 5 mutual submission → mutual kenosis**, which a programmable machine cannot practice.',
            '**Economics:** Uses wealth and power not to build "bigger barns" or oppress laborers, but to empty self like the *Goel* and **2 Cor 8:9** to lift up the poor.',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'High-Yield Essay & Evaluation Anchor',
          text: 'Whenever an exam question asks *"How would Dr. Bauer critique Position X from a Christian perspective?"*, check whether Position X rests on **self-ownership / egoism / commodification** and contrast it with **God’s stewardship, divine design, and Christ’s kenosis (Personal Power Model)**.',
        },
      ],
    },
  ],
  problems: [
    {
      id: 'appendix-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'An ethicist argues that an action is morally right purely because it maximizes pleasure and minimizes financial burden for the majority, regardless of traditional moral rules. Which diagnostic category best describes this reasoning?',
      choices: [
        'Deontology',
        'Teleology',
        'Biblical Absolutism',
        'Natural Law',
      ],
      answer: 1,
      explanation:
        '**Teleology** (consequentialism) determines right and wrong by outcomes or results—such as pleasure, pain reduction, or group benefit—rather than intrinsic duties or divine design.',
      tags: ['diagnostics'],
    },
    {
      id: 'appendix-p2',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'While Western pro-choice arguments are usually **libertine**, Dr. Bauer notes that China’s historical forced-abortion population-control policy is an exception on the authority axis. How is China’s policy classified?',
      choices: [
        'Deontological and Libertine',
        'Teleological (Rule Utilitarian) and Paternalist',
        'Biblical Absolutist and Paternalist',
        'Individual Ethical Egoism and Libertine',
      ],
      answer: 1,
      hint: 'Who holds the authority to decide in China’s policy—the individual woman or the state?',
      explanation:
        'China’s population-control policy is still **teleological** (aimed at group/state outcomes—Rule Utilitarian), but instead of being libertine (individual choice), the state acts as the enforcing authority, making it **paternalist**.',
      tags: ['diagnostics', 'paternalism'],
    },
    {
      id: 'appendix-p3',
      type: 'true-false',
      difficulty: 'easy',
      prompt:
        'In Dr. Bauer’s diagnostic framework, Christian pro-life and anti-euthanasia arguments tend to be **teleological** and **libertine**.',
      answer: false,
      explanation:
        'False. Christian pro-life and anti-euthanasia arguments are heavily **deontological** (rooted in intrinsic human value, divine design, and God’s law) and **paternalistic** (acknowledging God’s authority over life). It is the secular pro-choice and pro-euthanasia arguments that skew teleological and libertine.',
      tags: ['diagnostics'],
    },
    {
      id: 'appendix-p4',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'What Greek theological term (also called the "Personal Power Model" in Dr. Bauer’s lectures) describes Christ’s self-emptying ethic of using one’s power to serve the weak rather than oneself?',
      acceptedAnswers: ['kenosis', 'kenotic', 'personal power model'],
      hint: 'Starts with K; grounded in Philippians 2 and 2 Corinthians 8:9.',
      explanation:
        '**Kenosis** (the **Personal Power Model**) is Dr. Bauer’s central Christian alternative to egoism—voluntarily emptying oneself to bless, protect, and uplift others.',
      tags: ['kenosis'],
    },
    {
      id: 'appendix-p5',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'Which of the following ethical frameworks or positions are classified as primarily **teleological** in Dr. Bauer’s end-term lectures? Select **all** that apply.',
      choices: [
        'Egoism (Hobbes)',
        'Utilitarianism (Bentham)',
        'Situation Ethics (Joseph Fletcher)',
        'Roman Catholic Natural Law',
      ],
      answers: [0, 1, 2],
      explanation:
        '**Egoism**, **Utilitarianism**, and **Fletcher’s Situation Ethics** all judge morality by consequences (**teleological**). **Natural Law** judges morality by conformity to built-in designed purposes (**deontological**).',
      tags: ['diagnostics', 'differentiation'],
    },
    {
      id: 'appendix-p6',
      type: 'free-response',
      difficulty: 'medium',
      prompt:
        'Explain how Dr. Bauer’s **Kenosis (Personal Power Model)** contrasts with **Egoism / Self-Ownership** across at least two applied end-term topics (e.g., Abortion, Euthanasia, Race, Ethics in 2050, or Economics).',
      modelAnswer:
        '**Egoism / Self-Ownership** treats my life, body, rights, and wealth as exclusively mine to maximize my own comfort or goals—even if the weak pay the price. **Kenosis (the Personal Power Model)** reverses that posture: following Christ (Phil 2; 2 Cor 8:9), those with power empty themselves to protect and uplift the vulnerable.\n\n• **Abortion / Euthanasia:** Self-ownership claims *"my body / my life, my terms"*, sacrificing an unborn child or ending life when suffering reduces personal utility; Kenosis calls the strong to sacrifice for the unborn and to care for—not kill—the suffering.\n• **Economics / Race:** Egoism hoards wealth ("bigger barns") or clings to tribal superiority; Kenosis gives up privilege to act as a *Goel* for the poor and refuses partiality toward anyone *"for whom Christ died"* (Rom 14:15).',
      rubric: [
        'Accurately defines Kenosis / Personal Power Model as self-sacrificial use of power to serve the weak',
        'Contrasts it directly with Egoism / Self-Ownership',
        'Correctly applies the contrast to at least two specific end-term topics from Dr. Bauer’s lectures',
      ],
      explanation:
        'Connecting applied ethical issues back to the underlying divide between self-ownership and Christ’s *kenosis* is the core unifying theme of RELT 373.',
      tags: ['kenosis', 'evaluation'],
    },
  ],
  flashcards: [
    {
      id: 'appendix-f1',
      front: 'Deontology vs. Teleology — what is the core difference?',
      back: '• **Deontology:** Duty/rule/design-based — acts are intrinsically right or wrong regardless of outcomes.\n• **Teleology:** Consequence-based — acts are judged right or wrong purely by their results (pleasure/pain, self-interest, or group utility).',
      tags: ['diagnostics'],
    },
    {
      id: 'appendix-f2',
      front: 'Paternalism vs. Libertinism — how do they differ on moral authority?',
      back: '• **Paternalism:** An external authority (God, Scripture, or the state/society) defines and enforces moral norms.\n• **Libertinism:** The individual is autonomous and determines their own moral limits.',
      tags: ['diagnostics'],
    },
    {
      id: 'appendix-f3',
      front: 'How does Dr. Bauer’s Kenosis (Personal Power Model) flip Egoism?',
      back: 'Egoism uses power to serve **self** (even by sacrificing the weak). **Kenosis** follows Christ (Phil 2; 2 Cor 8:9) by **emptying self** to protect, serve, and uplift the weak.',
      tags: ['kenosis'],
    },
  ],
});
