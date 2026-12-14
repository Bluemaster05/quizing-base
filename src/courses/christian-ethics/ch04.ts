import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch04',
  number: 4,
  title: 'Euthanasia & End-of-Life Ethics',
  summary:
    'Euthanasia classifications, Bauer & Orr vs. Geisler on passive euthanasia/DNR, Self-Ownership vs. Stewardship, primitive infanticide parallels, the Hensel twins & Great Controversy, Slippery Slope data, Dr. Robert D. Orr’s distinctions & palliative vs. terminal sedation, conceding defeat, and Aquinas’s 5 Conditions of the Rule of Double Effect.',
  terms: [
    {
      id: 'ch04-euthanasia',
      term: 'Euthanasia',
      definition:
        'From Greek *eu* ("good") + *thanatos* ("death") — literally **"good death"**; an intentional human preemptive strike to take a life in order to end misery, suffering, or an unwanted condition.',
      example:
        'Because the **agent of death** is a human action rather than the underlying disease, Dr. Bauer and Dr. Robert Orr draw a sharp line between euthanasia and forgoing medical treatment (DNR/AND).',
      aliases: ['mercy killing'],
      tags: ['definitions', 'core-issue'],
    },
    {
      id: 'ch04-active-euthanasia',
      term: 'Active Euthanasia',
      definition:
        'Causing a patient’s death through a **direct, immediate lethal intervention**—such as a lethal injection, morphine bolus/overdose, drug cocktail, smothering, or shooting.',
      example:
        'Includes both clinician-administered lethal injections and **Physician-Assisted Suicide (PAS / MAID)**.',
      tags: ['classifications'],
    },
    {
      id: 'ch04-passive-euthanasia',
      term: 'Passive Euthanasia',
      definition:
        'Withholding or withdrawing basic sustenance or care (such as removing a feeding tube and hydration) **with the intent to kill or shorten life**. **Exam trap:** Unlike Norman Geisler and the BRI Ethics Committee, **Dr. Bauer and Dr. Orr REJECT calling DNR / pulling the plug "acceptable passive euthanasia."**',
      example:
        'Deliberately removing food and water to starve/dehydrate a non-dying patient to death counts as passive euthanasia; stopping futile life support so the disease takes its course does not.',
      tags: ['classifications', 'exam-trap'],
    },
    {
      id: 'ch04-pas',
      term: 'Physician-Assisted Suicide (PAS)',
      definition:
        'A form of active euthanasia in which a physician prescribes or supplies lethal medication (or a lethal device) so the patient can end their own life—increasingly rebranded as **MAID (Medical Assistance in Dying)** to soften the stigma of "suicide."',
      example:
        'Oregon’s assisted-suicide law funded PAS for roughly **270,000 residents** on state assistance while disability advocates protested denials of life-sustaining care.',
      aliases: ['PAS', 'MAID', 'Medical Assistance in Dying', 'assisted suicide'],
      tags: ['classifications', 'policy'],
    },
    {
      id: 'ch04-voluntary-euthanasia',
      term: 'Voluntary Euthanasia',
      definition:
        'Euthanasia carried out when a **competent patient clearly desires and requests it**, either verbally in the moment or through a prior advance directive / living will.',
      example:
        'The Belgian identical twin brothers and the ~75-year-old French woman with macular degeneration requested voluntary euthanasia despite having zero physical pain.',
      tags: ['classifications'],
    },
    {
      id: 'ch04-involuntary-euthanasia',
      term: 'Involuntary Euthanasia',
      definition:
        'Euthanizing a **competent patient who clearly does NOT want to die** (explicitly refuses)—morally and legally equivalent to **murder**.',
      example:
        'Watch the classic quiz trap: *involuntary* does **not** mean "incompetent/unable to decide" (that is *non-voluntary*); involuntary means killing **against the patient’s expressed will**.',
      tags: ['classifications', 'exam-trap'],
    },
    {
      id: 'ch04-non-voluntary-euthanasia',
      term: 'Non-Voluntary Euthanasia',
      definition:
        'Euthanasia performed on a patient who is **incompetent and unable to participate in the decision**—neither able to consent nor able to refuse—such as **infants, Alzheimer’s/dementia patients, or comatose individuals**.',
      example:
        'In the **Terri Schiavo** case (no advance directive), removing her feeding tube would be **non-voluntary passive euthanasia** *if* done intending to kill her, vs. forgoing treatment *if* done solely to stop prolonging dying.',
      aliases: ['nonvoluntary euthanasia'],
      tags: ['classifications', 'exam-trap'],
    },
    {
      id: 'ch04-forgoing-treatment',
      term: 'Forgoing Treatment (DNR / AND)',
      definition:
        'Withholding or withdrawing life-prolonging medical interventions (such as a ventilator, dialysis, CPR, or another round of chemotherapy/antibiotics) when recovery is hopeless, intending only to **stop prolonging the dying process** while the **disease** remains the agent of death.',
      example:
        'Some hospitals replace **"DNR" (Do Not Resuscitate)** with **"AND" (Allow Natural Death)** so grieving families do not mistakenly feel they are killing their loved one.',
      aliases: ['DNR', 'Do Not Resuscitate', 'AND', 'Allow Natural Death', 'pulling the plug'],
      tags: ['orr', 'classifications'],
    },
    {
      id: 'ch04-agent-of-death',
      term: 'Agent of Death',
      definition:
        'Dr. Bauer and Dr. Robert D. Orr’s primary diagnostic question separating euthanasia from forgoing treatment: **What actually kills the patient—a human action (euthanasia/PAS) or the underlying disease/injury (forgoing treatment/DNR)?**',
      example:
        'Injecting potassium chloride makes the clinician the agent of death; extubating a terminal patient whose lungs cannot function leaves the disease as the agent of death.',
      tags: ['orr', 'diagnostics'],
    },
    {
      id: 'ch04-quality-of-life',
      term: 'Quality of Life Argument',
      definition:
        'A teleological (Egoist/Utilitarian) claim that a life marked by severe disability, dependence, or hardship is not worth living and should therefore be ended or prevented.',
      example:
        'Refuted by **Abigail and Brittany Hensel** (dicephalic conjoined twins) and head-joined LPN twins: as Dr. Bauer warns, *"Just because I would not like living that way does not logically entail that they ought not to live."*',
      tags: ['pro-euthanasia', 'critique'],
    },
    {
      id: 'ch04-slippery-slope',
      term: 'Slippery Slope',
      definition:
        'A practical/logical objection tracing how accepting a premise leads step-by-step to extreme consequences—distinguished by Dr. Bauer into **invalid fear-mongering** vs. a **valid logical deduction chain** (*No Euthanasia → Voluntary → Non-Voluntary → Involuntary*).',
      example:
        'Confirmed empirically by post-2002 **Holland** data (euthanizing newborns, suffocating a 96-year-old mother), criteria expanding from physical pain to emotional distress/minors/mental illness, and **"right to die"** sliding into **"duty to die."**',
      tags: ['objections', 'diagnostics'],
    },
    {
      id: 'ch04-palliative-sedation',
      term: 'Palliative (Terminal) Sedation',
      definition:
        'Titrating sedatives (narcotics, benzodiazepines, barbiturates) to render an **imminently dying patient** unconscious when no other means relieve **intractable physical pain or dyspnea**—strictly distinguished by Dr. Robert D. Orr from **impermissible "terminal sedation"** used for nonphysical existential **fear of death**.',
      example:
        'Meets all 5 conditions of the Rule of Double Effect for unrelievable physical symptoms; sedated patients die of **dehydration** (not starvation), which prevents fluid overload and is easily managed with mouth care.',
      aliases: ['palliative sedation', 'terminal sedation'],
      tags: ['orr', 'double-effect'],
    },
    {
      id: 'ch04-rule-of-double-effect',
      term: 'Rule of Double Effect',
      definition:
        'A 13th-century ethical principle originated by **Thomas Aquinas** stating that an action producing both a good effect and a foreseen bad effect is morally permissible only if **all five conditions** are satisfied—an **agent-justifying** rule hinging decisively on internal **intention**.',
      example:
        'Justifies titrating morphine/palliative sedation for intractable terminal pain (and salpingectomy in tubal ectopic pregnancy), while disqualifying **Jack Kevorkian’s** carbon monoxide bolus.',
      aliases: ['Principle of Double Effect', 'Double Effect'],
      tags: ['double-effect', 'aquinas'],
    },
    {
      id: 'ch04-culture-of-death',
      term: 'Culture of Death',
      definition:
        '**Pope John Paul II’s** diagnostic phrase describing a society in which death is normalized as a routine problem-solving tool in our arsenal—encouraging discrimination against the sick, elderly, and disabled—rather than treated as an enemy Christ came to defeat.',
      example:
        'Illustrated when state budgets fund assisted suicide for vulnerable citizens while denying funding for life-sustaining disability care.',
      tags: ['evaluation', 'objections'],
    },
  ],
  topics: [
    {
      id: 'ch04-definitions-classifications',
      title: 'Definitions, Classifications & Bauer vs. Geisler on Passive Euthanasia',
      summary:
        'Agent of Death, AND vs. DNR, Active/Passive disagreement with Geisler/BRI, and Voluntary vs. Involuntary vs. Non-Voluntary.',
      relatedTermIds: [
        'ch04-euthanasia',
        'ch04-active-euthanasia',
        'ch04-passive-euthanasia',
        'ch04-pas',
        'ch04-voluntary-euthanasia',
        'ch04-involuntary-euthanasia',
        'ch04-non-voluntary-euthanasia',
        'ch04-forgoing-treatment',
        'ch04-agent-of-death',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: '**Euthanasia** (Greek *eu* = good + *thanatos* = death) means intentionally taking a life to end misery or suffering. Following **Dr. Robert D. Orr**, Dr. Bauer draws an uncompromising line between **euthanasia** and **forgoing treatment (DNR / pulling the plug)** using the **Agent of Death** diagnostic: in euthanasia, a **human action** executes a preemptive strike before disease kills the patient; in forgoing treatment, the **disease or injury** is the agent of death.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Hospital Terminology Shift: DNR → AND ("Allow Natural Death")',
          text: 'Dr. Bauer notes (via his retired nurse-practitioner wife) that hospitals such as one in the Denver area replaced **"DNR" (Do Not Resuscitate)** with **"AND" (Allow Natural Death)**. Non-medical families often hear "Do Not Resuscitate" as *"you could save Grandma, we’re killing her,"* whereas **"Allow Natural Death"** accurately reflects permitting nature to run its course and spares families false guilt.',
        },
        {
          type: 'heading',
          text: 'Axis 1: Active vs. Passive — The Crucial Bauer/Orr vs. Geisler/BRI Disagreement',
        },
        {
          type: 'list',
          items: [
            '**Active Euthanasia:** Direct, immediate killing (lethal injection, morphine overdose, drug cocktail, smothering, shooting)—including **Physician-Assisted Suicide (PAS)**, increasingly rebranded as **MAID (Medical Assistance in Dying)**.',
            '**Passive Euthanasia:** Cutting off life-sustaining support (most classically removing a **feeding tube and hydration**, taking ~1–3 weeks to starve/dehydrate to death) **WITH THE INTENT TO KILL / SHORTEN LIFE**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'CRITICAL EXAM DIFFERENTIATION: Dr. Bauer & Dr. Orr vs. Norman Geisler & BRI',
          text: '**Norman Geisler** (along with many evangelical ethicists and the **Biblical Research Institute [BRI] Ethics Committee**, whom Bauer tried unsuccessfully to persuade) classifies **DNR / pulling the plug** as an **"acceptable form of passive euthanasia."** **Dr. Bauer and Dr. Robert Orr flatly REJECT calling DNR passive euthanasia**, because in DNR there is **no intent to kill** and the **disease**—not a human—is the agent of death. True passive euthanasia is *never* acceptable.',
        },
        {
          type: 'heading',
          text: 'Axis 2: Patient Involvement (Classic Quiz Trap: Involuntary vs. Non-Voluntary!)',
        },
        {
          type: 'table',
          headers: ['Category', 'Patient Status & Decision', 'Moral / Clinical Nuance'],
          rows: [
            [
              '**Voluntary Euthanasia**',
              'Competent patient **clearly desires and requests** euthanasia (verbally or via living will / advance directive).',
              'Primary form promoted in Western "right to die" / PAS laws.',
            ],
            [
              '**Involuntary Euthanasia**',
              'Competent patient **does NOT want it** (says **NO**), yet is killed against their will.',
              'Plain and simple **MURDER** (e.g., family or state deciding a patient is too expensive).',
            ],
            [
              '**Non-Voluntary Euthanasia**',
              'Patient is **incompetent / unable to participate** (cannot consent *and* cannot refuse).',
              'Applies to **infants, Alzheimer’s/dementia, or coma**. *Terri Schiavo nuance* (no advance directive): removing her feeding tube was **non-voluntary passive euthanasia** *if* intended to kill her, vs. **forgoing treatment** *if* intended solely to stop artificially prolonging dying.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ch04-philosophy-infanticide-qol',
      title: 'Philosophical Basis, Primitive Infanticide & The Quality-of-Life Critique',
      summary:
        'Self-ownership, expansion beyond physical pain, 6 primitive infanticide justifications paralleling abortion, and the Hensel twins.',
      relatedTermIds: [
        'ch02-self-ownership',
        'ch01-egoism',
        'ch01-hedonism',
        'ch01-utilitarianism',
        'appendix-situation-ethics',
        'ch04-quality-of-life',
        'ch03-after-birth-abortion',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Just as *personhood* is the core hinge in abortion, **Self-Ownership** is the core philosophical engine behind euthanasia: *"It’s my life, I own it, I can live—or end—it on my own terms"* (just as I can scrap a car I own). In the West, the primary arguments are **Egoist** and **Epicurean Hedonist** ("right to die," "death with dignity," avoiding "meaningless" terminal pain), supplemented increasingly by **Utilitarian** and **Fletcher Situation Ethics** arguments (sparing family/societal financial burden, and even academic proposals to euthanize handicapped or Down syndrome patients on a medical schedule for **organ harvesting**).',
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Boundaries Already Broken: Beyond Physical Pain & Competent Adults',
          text: 'Early 1980s–1990s advocates insisted euthanasia would stay strictly limited to **competent adults** in **intractable physical pain**—never emotional distress or children. That guardrail has already collapsed:\n• **Belgian Identical Twin Brothers (~36–37):** Congenitally deaf and losing sight to macular degeneration—**zero physical pain**, only fear/emotional distress → euthanized in Switzerland (Dignitas). *(Dr. Bauer: Helen Keller found a way!)*\n• **French Woman (~75):** Macular degeneration, no physical pain → euthanized.\n• **Belgium Child Euthanasia:** Legalized euthanasia for terminally ill **children** (~age 12+) with parental consent.\n• **Canada (PM Justin Trudeau):** Floated expanding euthanasia to the **mentally ill** (voted down, yet once considered "absolute heresy").',
        },
        {
          type: 'heading',
          text: 'Most Impacted Groups & The 6 Primitive Infanticide Justifications',
        },
        {
          type: 'paragraph',
          text: 'Euthanasia impacts four vulnerable groups most heavily: the **very young**, the **very old**, the **terminally ill**, and the **handicapped**. A mid-1980s survey of **84 cultures** (mostly technologically primitive societies practicing passive infanticide by exposure) uncovered **6 standard justifications** that mirror Dr. Bauer’s **8 classic modern abortion arguments** almost one-for-one:',
        },
        {
          type: 'table',
          headers: ['#', 'Primitive Infanticide Justification (84-Culture Survey)', 'Direct Parallel in Modern Abortion (Ch 3)'],
          rows: [
            ['1', '**Economics** (famine; family cannot feed the child)', '#1 Economic ("can’t afford it")'],
            ['2', '**Birth Spacing** (children born too close together)', '#3 Birth Spacing'],
            ['3', '**Second-Born Twin** (burden/spacing; if boy+girl twins, gender overrides birth order and the girl is abandoned)', '#3 Birth Spacing & #2 Gender Selection'],
            ['4', '**Gender Selection** (usually newborn girls exposed)', '#2 Gender Selection'],
            ['5', '**Considered "Defective"** (cleft palate, Down syndrome, albinism, birthmarks, malformed limbs)', '#7 Birth Defects'],
            ['6', '**Newborn Not Yet a Person** — requires an **initiation ritual** (spirit-conferring ceremony, like ensoulment) or crossing the **red village boundary line** from the outside maternity hut', 'Denying Fetal Personhood (the *only* hint of deontology appears *after* personhood is conferred!)'],
          ],
          caption:
            'Modern Western elective abortion relies on the exact same teleological (egoist/utilitarian) arguments as primitive infanticide—now revived explicitly by Peter Singer and Giubilini/Minerva.',
        },
        {
          type: 'heading',
          text: 'Refuting the "Quality of Life" Argument: Conjoined Twins Case Studies',
        },
        {
          type: 'list',
          items: [
            '**Abigail & Brittany Hensel (Born March 7, 1990; *Joined for Life*):** Dicephalic conjoined twins joined below the navel (shared bloodstream, colon, bladder, reproductive organs) yet two distinct individuals above (two heads, spines fusing lower down, hearts, full sets of lungs, stomachs, kidneys). Abigail controls right arm/leg; Brittany controls left arm/leg—coordinating seamlessly to play basketball, ride bikes, and earn a driver’s license! Distinct tastes/personalities (Abigail: animals, corn, math, vet; Brittany: drawing, potato chips, spelling, artist/doctor; mom sewed **two collar lines** on every shirt). Endured major **scoliosis surgery** (shared bloodstream knocked Abigail out while Brittany felt pain), yet grew into happy, thriving women (Abigail recently married).',
            '**Head-Joined (Craniopagus) Twins:** Refused surgical separation (*"God made us this way"*), walked side-by-side with joyful dispositions, and nearly graduated as **LPNs** before dying of heart failure in their 30s.',
            '**Dr. Bauer’s Principle:** *"Just because **I** would not like living that way does not logically entail that **they** ought not to live that way."*',
          ],
        },
      ],
    },
    {
      id: 'ch04-rebuttals-slippery-slope',
      title: 'Christian Rebuttals, Discussion 9 Cases & Practical Objections',
      summary:
        'Stewardship (1 Cor 6:19–20), Great Controversy & redemptive suffering (Job, Joni, Elder Denzel), Slippery Slope (Holland/Oregon), and Culture of Death.',
      relatedTermIds: [
        'ch02-stewardship',
        'ch02-self-ownership',
        'appendix-kenosis',
        'ch04-slippery-slope',
        'ch04-culture-of-death',
        'ch01-hedonism',
      ],
      blocks: [
        {
          type: 'heading',
          text: 'Four Christian / Deontological Rebuttals to Euthanasia',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Sovereignty of God over Life:** God alone gives life and alone holds the right to end it (humans cannot restore it). *Bauer’s pastoral critique:* Technically true, yet often **not emotionally comforting** to someone in agony (as Bauer learned at age 24 beside his NYC second elder, **Elder Denzel**, who endured 5–6 months of morphine-resistant terminal liver cancer).',
            '**Stewardship Model (1 Cor 6:19–20) — Directly Refutes Self-Ownership:** *"You are not your own, for you were bought with a price. So glorify God in your body."* Christ owns me; I am His steward. This—not bare sovereignty—is what sustained Elder Denzel.',
            '**Redemptive Purpose of Suffering & SDA Great Controversy:** Overturns hedonism’s claim that terminal pain is "meaningless." Bearing suffering nobly vindicates God’s character in the **Great Controversy** and witnesses powerfully to onlookers—like **Job**, **Joni Eareckson Tada**, and **Elder Denzel** (whose NYC nurses marveled: *"People with far less pain are nasty and rude; this guy is always patient and thanking us—what’s he got?"*).',
            '**Christian Character (Kenosis / Personal Power Model):** *"We are called to visit and care for the sick, not to visit and kill them."*',
          ],
        },
        {
          type: 'example',
          title: 'Discussion 9: The Three Real-Life Euthanasia Cases Solved',
          problem:
            'How do Biblical, Egoist, and Utilitarian ethics answer Dr. Bauer’s three cases—(1) a financially ruined man with chronic painful disease begging to die, (2) a 15-year-old athlete paralyzed in a diving accident wishing to die, and (3) unexpected conjoined twins at C-section—and who are they in real life?',
          solution:
            '• **Biblical:** **NO** on all three (6th Commandment, Stewardship, Great Controversy).\n• **Egoist & Utilitarian:** **Yes / Probably Yes** on all three (avoiding pain, burden, and low projected quality of life; slight parent-attachment caveat on Case 2).\n• **Real-Life Identities:**\n  1. **Job** — Classic case for voluntary euthanasia (lucid, agonizing, never told why he suffered), yet his faithfulness blessed millions.\n  2. **Joni Eareckson Tada** — Paralyzed at 15 diving onto a submerged log; became an international evangelical author, Moody Radio host, and mouth-painting artist (*"I wouldn’t trade this life for how God used it; happy to wait for my legs at the resurrection"*).\n  3. **Abigail & Brittany Hensel** — Thriving dicephalic conjoined twins.',
        },
        {
          type: 'heading',
          text: 'Teleological & Practical Objections ("Fighting Teleological Fire with Teleological Fire")',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**The Slippery Slope (Valid Logical Chain, Not Fear-Mongering):** Dr. Bauer distinguishes invalid *fear-mongering* from a **valid logical deduction chain**: `No Euthanasia → Voluntary → Non-Voluntary → Involuntary`. **Empirical proof:** Over 20+ years since **Holland’s 2002 legalization**, doctors admitted illegally euthanizing newborns (falsifying certificates as "stillborn"), and a female Dutch physician suffocated her decrepit 96-year-old mother with a water-soaked towel. Criteria expanded to emotional distress, minors, and proposed mental illness. Under tight healthcare budgets, a **"right to die"** inevitably mutates into a **"duty to die."**',
            '**Frequently NOT Quiet and Easy:** Documented PAS complications include **gasping, vomiting, aspirating vomit, convulsions, and waking back up**—underscored by a recent **failed lethal-injection execution in Nashville** (same basic procedure, inmate survived two doses).',
            '**Discrimination Against the Vulnerable & "Culture of Death":** **Oregon’s** assisted-suicide law funded PAS for roughly **270,000 residents** on state assistance while disabled residents were denied funding for life-sustaining treatment (*"Willing to fund their death—what about funding their life?"*). This embodies **Pope John Paul II’s "Culture of Death,"** turning death into an administrative tool.',
          ],
        },
      ],
    },
    {
      id: 'ch04-orr-palliative-sedation',
      title: 'Dr. Robert D. Orr’s Distinctions & Palliative vs. Terminal Sedation',
      summary:
        'Orr’s 4-point diagnostic table (plus Morality), palliative vs. terminal sedation for fear of death, titration vs. Kevorkian’s bolus, dehydration vs. starvation, St. Christopher’s study, and Cassell/Havel.',
      relatedTermIds: [
        'ch04-forgoing-treatment',
        'ch04-agent-of-death',
        'ch04-palliative-sedation',
        'ch04-rule-of-double-effect',
        'ch04-pas',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Drawing on SDA physician-ethicist **Dr. Robert D. Orr, MD** (Director of Ethics, University of Vermont College of Medicine; Loma Linda *UPDATE*, Vol. 18, No. 2, Sept. 2002: *"Just Put Me to Sleep…PLEASE!"*), Dr. Bauer highlights a **"clear, sharp line in the sand"** separating Euthanasia/PAS from Forgoing Treatment (withholding or withdrawing ventilators, dialysis, antibiotics, or chemotherapy):',
        },
        {
          type: 'table',
          headers: ['Dimension', 'Euthanasia / PAS', 'Forgoing Treatment (DNR / AND)'],
          rows: [
            ['**1. Intent**', '**Intends death**', '**Intends to stop prolonging the dying process**'],
            ['**2. Attitude**', '**Control** (taking control)', '**Humility, resignation, surrender** (conceding defeat)'],
            ['**3. Means**', '**Killing**', '**Allowing / permitting one to die**'],
            ['**4. Agent of Death**', '**The physician / a human being**', '**The disease or injury**'],
            ['**5. Morality (Orr PDF)**', '**Morally wrong**', '**Most often morally correct** *(though questionable depending on circumstances)*'],
          ],
          caption:
            'High-yield quiz table: Memorize Dr. Orr’s 4 core lecture dimensions (Intent, Attitude, Means, Agent of Death) plus his 5th dimension (Morality) from the Loma Linda UPDATE handout.',
        },
        {
          type: 'heading',
          text: 'Orr’s Three Options & Palliative Sedation vs. "Terminal Sedation" for Fear of Death',
        },
        {
          type: 'paragraph',
          text: 'The two symptoms most feared by dying patients are **pain** and **shortness of breath (dyspnea)**—both subjective and unmeasurable in intensity. When maximal treatment fails to relieve them, Orr sees only **three options**: **(1) Let them suffer** (immoral), **(2) Kill them** (immoral—Orr insists *"there is no such thing as a ‘right to die’"*, only a right to refuse therapy or be left alone; quoting **Francis Bacon [1805]**, when all hope of recovery is gone medicine should *"make a fair and easy passage from life"*), or **(3) Sedate them into unconsciousness**. Orr prefers **Palliative Sedation** (coined by Robert Kingsbury; distinguishing James Hallenbeck’s scenarios) over **"terminal sedation"** for a crucial ethical reason:',
        },
        {
          type: 'table',
          headers: ['Category', 'Clinical Trigger & Patient Type', 'Dr. Orr’s Moral Verdict'],
          rows: [
            [
              '**Palliative Sedation**',
              'Imminently dying patient with **unrelievable physical symptoms** (intractable pain or dyspnea).',
              '**Morally permissible** — satisfies all 5 conditions of the Rule of Double Effect.',
            ],
            [
              '**"Terminal Sedation" for Nonphysical Suffering**',
              'Chronically ill, slowly declining neurologic/dementia patients suffering **social, psychological, or spiritual distress**—a **fear of death** or impatience with slow dying rather than intractable physical pain.',
              '**NOT morally permissible** — sedation must not be used to escape existential fear of death.',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Key Clinical & Philosophical Nuances from Dr. Orr’s Paper',
        },
        {
          type: 'list',
          items: [
            '**Titration vs. Lethal Bolus (Jack Kevorkian’s Fraud):** Palliative sedation **titrates to effect**—giving incremental doses of narcotics, benzodiazepines, or barbiturates until comfort is reached. Someone intending death gives a **bolus** of lethal agents (potassium chloride, paralytics, or **carbon monoxide**). **Jack Kevorkian** claimed he used carbon monoxide under the Rule of Double Effect—Orr exposes this as completely false because **carbon monoxide does not relieve pain or suffering; it solely causes death**.',
            '**Morphine Rarely Hastens Death (St. Christopher’s Hospice Study):** Pain is an excellent **respiratory stimulant**, making morphine-induced respiratory death largely theoretical when properly titrated. In a **Lancet (2000)** study by Thorns & Sykes of **238 consecutive deaths** at **St. Christopher’s Hospice (London)**, patients averaged just **26.4 mg of morphine** in their final 24 hours (~1 mg/hr), and those receiving opioid increases showed **no shorter survival**.',
            '**Dehydration vs. Starvation:** Critics claim sedated patients horribly "starve to death." **False:** They die of **dehydration**, which can actually be beneficial by preventing fluid overload and respiratory distress. Even in awake patients, dehydration is perceived only as **dry mouth**, easily relieved by good nursing care.',
            '**Pain vs. Suffering & Meaning (Cassell, Niebuhr, Havel):** **Eric Cassell** (*The Nature of Suffering*, 1991) distinguishes **pain** from **suffering**—patients tolerate severe pain if they understand it and know it will end, yet suffer intensely over milder pain that seems endless, dire, or unexplained. **H.R. Niebuhr** and **Jeffrey Newswanger** tie suffering to **loss of control → loss of independence and hope**. Czech President **Vaclav Havel** defines **hope** not as believing things will turn out well, *"but the certainty that something makes sense, regardless of how it turns out"*—pointing directly to spiritual meaning.',
          ],
        },
      ],
    },
    {
      id: 'ch04-conceding-defeat',
      title: 'Conceding Defeat: Sanctity of Life vs. Finiteness of Life',
      summary:
        'Balancing sacredness with mortality (Eccl 3), the 15-year vegetative cousin story, and Orr’s humane extubation protocol.',
      relatedTermIds: ['ch04-forgoing-treatment', 'ch04-palliative-sedation', 'appendix-biblical-absolutism'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Dr. Bauer warns that Christians often fixate on the **sanctity of life** while forgetting the **finiteness of life** caused by sin (**Ecclesiastes 3**: *"a time to be born, and a time to die"*). Refusing to concede defeat and fighting for every last heartbeat regardless of hopelessness ironically becomes a backhanded **attitude of control**—creating agonizing **practical dilemmas** (not true moral dilemmas, since God never forces us to sin).',
        },
        {
          type: 'list',
          items: [
            '**Acapulco → San Diego Cousin (15-Year Vegetative Case):** In the early 1980s, Bauer’s wife’s distant cousin (mid-to-upper 20s) suffered a severe brainstem injury. Doctors warned his wife that without surgery he would die, whereas surgery carried an **85–90% chance of a permanent vegetative state** and only a 10–15% chance of recovery. In raw emotion she chose surgery—and he lived **15 years** vegetative in a nursing home until heart failure ended his life, while she divorced him after 6–8 years to move on.',
            '**Other Clinical Reminders:** Dr. Bauer cites **Frances Johnson’s** graduate nursing ethics class at Southern (30s vegetative wife whose parents cried "sanctity of life!" against her husband wanting to concede defeat), a pastor’s **7.5-year-old daughter** who died 17 days after a leukemia diagnosis, and medical staff trying for two hours to revive Bauer’s own son.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'How You Withdraw Support Is Also a Moral Issue (Dr. Orr’s Bedside Protocol)',
          text: 'Dr. Orr stresses that *how* a ventilator is stopped matters deeply:\n1. **Silence and remove monitors, alarms, and machinery** from the bedside (buzzers and whistles distress patients and families).\n2. **Remove physical restraints** (*"Hands are for holding"*) and unnecessary dressings or disfiguring devices.\n3. **Draw IV sedation in the room beforehand** (not down the hall or still in a vial), premedicate if needed, and invite the family in.\n4. **Stay at the bedside:** The responsible physician (or skilled nurse) should never just order a respiratory therapist to pull the tube and walk out—stay with medication through the critical minutes and hours until the patient is clearly comfortable and stable.',
        },
      ],
    },
    {
      id: 'ch04-rule-of-double-effect',
      title: 'Thomas Aquinas’s Rule of Double Effect',
      summary:
        'All 5 required conditions, agent-justifying intent, acting vs. intending vs. foreseeing vs. desiring, and clinical/literary cases.',
      relatedTermIds: [
        'ch04-rule-of-double-effect',
        'ch04-palliative-sedation',
        'ch04-forgoing-treatment',
        'ch03-ectopic-pregnancy',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Originated by **St. Thomas Aquinas** in the **13th century**, the **Rule of Double Effect** addresses situations where a single action creates an inseparable "package deal": one **intended good effect** (e.g., relieving intractable pain) and one **unintended bad effect** (e.g., potentially hastening death). All **five conditions** must be satisfied simultaneously:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**The act must be good in itself, or at least morally neutral/indifferent** (never intrinsically evil—never use immoral means for moral ends; removing futile treatment plus palliative care is good in itself).',
            '**The good effect must NOT be obtained by means of the bad effect** (pain relief comes from the sedative/morphine, **not** by killing the patient).',
            '**The bad effect must NOT be intended, only permitted** (foreseeing a sooner natural death does not equal *intending* death).',
            '**There must be a proportionately grave reason for permitting the bad effect** (a hopeless/terminal case—Orr’s example: we would *never* risk lethal morphine respiratory depression for someone passing a **kidney stone**, however horrific the pain).',
            '**There must be no other way to achieve the good effect** (if realistic recovery is possible, continue treatment; if a **nerve block** relieves pain without respiratory risk, use the nerve block).',
          ],
        },
        {
          type: 'heading',
          text: 'Agent-Justifying Intent: Acting vs. Intending vs. Foreseeing vs. Desiring',
        },
        {
          type: 'paragraph',
          text: 'Dr. Orr emphasizes that the Rule of Double Effect is an **agent-justifying rule**, not merely an action-guiding rule: its validity depends on the clinician’s internal **intention**, requiring **intellectual honesty**. In "clone cases" using the identical medical act, motive can be the **"quarter of a split hair"** separating moral goodness from murder. Orr separates four distinct realities when extubating a dying patient:',
        },
        {
          type: 'table',
          headers: ['Category', 'What It Means in Extubation (Dr. Orr)', 'Morally Decisive?'],
          rows: [
            ['**1. Acting**', 'Physically removing the endotracheal tube / stopping the ventilator.', 'The observable external deed.'],
            ['**2. Intending**', 'Aiming **to stop prolonging the dying process** (not aiming to kill).', '**YES — morally decisive** under Double Effect.'],
            ['**3. Foreseeing**', 'Realistically expecting the patient may die more quickly.', 'Permitted side effect—**foreseeing ≠ intending**.'],
            ['**4. Desiring**', 'Feeling emotionally that, given their discomfort and stretched family, it would be a mercy for them to pass.', 'Distinct from *intending* death as the goal of the act.'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Applying Double Effect: Herriot, Palliative Sedation, Ectopic Pregnancy & Kevorkian',
          text: '• **Passes:** Titrated **palliative sedation** for intractable terminal pain/dyspnea; **tubal ectopic salpingectomy** (Ch 3); and veterinarian **James Herriot’s** (*All Creatures Great and Small*) 3-day sedation of an agonizingly ill dog and a dying sheep—telling the owner he could not guarantee survival, yet intending healing/relief rather than death (both woke up healed!).\n• **Fails:** **Jack Kevorkian’s carbon monoxide** fails Conditions 1, 2, and 3 because carbon monoxide relieves nothing—it obtains cessation of pain *solely by causing death*.',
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
        'According to Dr. Bauer and Dr. Robert D. Orr, what is the primary diagnostic question separating **euthanasia** from **forgoing treatment (DNR / AND)**?',
      choices: [
        'Whether the patient is over age 65',
        'Who or what is the **Agent of Death**—a human preemptive strike vs. the underlying disease or injury',
        'Whether the procedure takes place in a hospital or at home',
        'Whether the family signed a legal advance directive',
      ],
      answer: 1,
      hint: 'Compare what actually kills the patient in lethal injection vs. removing a ventilator.',
      explanation:
        'The **Agent of Death** draws the sharp line: in euthanasia/PAS, a **human action** preemptively causes death; in forgoing treatment (DNR / **Allow Natural Death**), the **disease or injury** is the agent of death.',
      tags: ['agent-of-death', 'diagnostics'],
    },
    {
      id: 'ch04-p2',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Dr. Bauer agrees with **Norman Geisler** and the **Biblical Research Institute (BRI) Ethics Committee** that withdrawing a ventilator or signing a DNR order should be classified as an **"acceptable form of passive euthanasia."**',
      answer: false,
      hint: 'Recall whom Dr. Bauer sided with—Dr. Robert Orr or Norman Geisler—on the label "passive euthanasia."',
      explanation:
        '**False!** This is a major exam differentiation point: **Norman Geisler** and the **BRI Ethics Committee** call DNR an "acceptable form of passive euthanasia," whereas **Dr. Bauer and Dr. Robert Orr reject calling DNR passive euthanasia**. True passive euthanasia requires **intent to kill** (e.g., starving/dehydrating someone to shorten life) and is never morally acceptable.',
      tags: ['exam-trap', 'differentiation', 'bauer-vs-geisler'],
    },
    {
      id: 'ch04-p3',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'A hospital ends the life of a patient with advanced **Alzheimer’s disease** who left no advance directive and cannot consent or refuse. A second patient is fully competent, explicitly says **"I want to live,"** yet is euthanized anyway due to cost. How are these two cases classified?',
      choices: [
        'First = Involuntary euthanasia; Second = Non-voluntary euthanasia',
        'First = **Non-voluntary euthanasia**; Second = **Involuntary euthanasia (= murder)**',
        'First = Voluntary euthanasia; Second = Passive euthanasia',
        'Both are classified as involuntary euthanasia',
      ],
      answer: 1,
      hint: 'Distinguish "unable to participate" from "explicitly says NO."',
      explanation:
        '**Non-voluntary euthanasia** applies to incompetent patients **unable** to consent or refuse (infants, Alzheimer’s, coma—and Terri Schiavo if intent was to kill). **Involuntary euthanasia** means killing a competent patient **against their will**—which is plain **murder**.',
      tags: ['classifications', 'exam-trap'],
    },
    {
      id: 'ch04-p4',
      type: 'multi-select',
      difficulty: 'medium',
      prompt:
        'In the mid-1980s survey of **84 primitive cultures**, which of the following were among the **6 common justifications for infanticide** that directly parallel the 8 classic modern abortion arguments? Select **all** that apply.',
      choices: [
        'Economics (famine / inability to afford the child)',
        'Birth spacing and second-born twins',
        'Gender selection (usually abandoning girls)',
        'Considered "defective" (cleft palate, Down syndrome, malformed limbs)',
        'Newborn not yet considered a person prior to an initiation ritual or crossing the village boundary line',
        'Rape and incest trauma in adolescent mothers',
      ],
      answers: [0, 1, 2, 3, 4],
      explanation:
        'The **6 primitive infanticide justifications** are (1) Economics, (2) Birth spacing, (3) Second-born twin, (4) Gender selection, (5) "Defective," and (6) Not yet a human person (before an initiation ritual or crossing the red village boundary line). Rape/incest appears in the 8 modern abortion arguments, not the 6 primitive infanticide categories.',
      tags: ['infanticide', 'differentiation'],
    },
    {
      id: 'ch04-p5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'What core lesson do the lives of **Abigail & Brittany Hensel** (and the head-joined LPN twins) demonstrate in Dr. Bauer’s critique of euthanasia?',
      choices: [
        'Conjoined twins always require immediate surgical separation to achieve personhood.',
        'The **"Quality of Life" argument is deeply subjective**: just because an able-bodied observer would not want to live in someone else’s condition does not mean that person’s life lacks joy, value, or meaning.',
        'Utilitarian calculations reliably predict which infants will experience happy adult lives.',
        'Self-ownership guarantees disabled individuals equal healthcare funding.',
      ],
      answer: 1,
      explanation:
        'Abigail and Brittany Hensel (thriving dicephalic conjoined twins, *Joined for Life*) and the craniopagus LPN twins decisively refute projections that severe disability makes life "not worth living." Similarly, **Job**, **Joni Eareckson Tada**, and **Elder Denzel** show that suffering has redemptive meaning under **Stewardship (1 Cor 6:19–20)** and the **Great Controversy**.',
      tags: ['quality-of-life', 'evaluation'],
    },
    {
      id: 'ch04-p6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Which statement best summarizes Dr. Bauer’s **Slippery Slope** and **Discrimination** objections to legalized euthanasia?',
      choices: [
        'Slippery-slope arguments are always logical fallacies based on fear-mongering and lack real-world data.',
        'As a **valid logical deduction chain** confirmed by post-2002 **Holland** data (newborn euthanasia, physician suffocating her 96-year-old mother), expanding criteria (Belgian twins, child euthanasia, mental illness proposals), and **Oregon** funding PAS for ~270,000 state-assistance residents, a **"right to die"** slides toward a **"duty to die"** and a **"Culture of Death."**',
        'Holland’s 2002 legalization kept euthanasia strictly confined to competent adults in physical pain.',
        'Oregon’s assisted-suicide law increased disability treatment funding for all 270,000 residents on state assistance.',
      ],
      answer: 1,
      explanation:
        'Dr. Bauer separates invalid fear-mongering from a **valid logical chain** (`No Euthanasia → Voluntary → Non-Voluntary → Involuntary`), backed by Holland’s 20+ years of abuses, rapid expansion beyond physical pain and adults, and Oregon funding death for ~270,000 residents on state assistance while denying life-sustaining care—producing **Pope John Paul II’s "Culture of Death."**',
      tags: ['slippery-slope', 'objections'],
    },
    {
      id: 'ch04-p7',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'According to **Dr. Robert D. Orr’s** 4-point diagnostic contrast in Loma Linda *UPDATE* (Sept. 2002), which attributes belong to **Forgoing Treatment (DNR / AND)** rather than **Euthanasia / PAS**? Select **all** that apply.',
      choices: [
        '**Intent:** To stop prolonging the dying process',
        '**Attitude:** Humility, resignation, and surrender (conceding defeat)',
        '**Means:** Allowing / permitting the patient to die',
        '**Agent of Death:** The underlying disease or injury',
        '**Attitude:** Taking control of the timing and manner of death',
      ],
      answers: [0, 1, 2, 3],
      explanation:
        'In Dr. Orr’s sharp line in the sand, **Forgoing Treatment** is characterized by **Intent** = stop prolonging dying, **Attitude** = humility/resignation, **Means** = allowing to die, **Agent of Death** = disease/injury (and **Morality** = most often morally correct). An attitude of **control** belongs to Euthanasia/PAS.',
      tags: ['orr', 'differentiation'],
    },
    {
      id: 'ch04-p8',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'In his 2002 Loma Linda *UPDATE* article, how does **Dr. Robert D. Orr** distinguish morally permissible **palliative sedation** from impermissible **"terminal sedation"**?',
      choices: [
        'Palliative sedation uses a single bolus injection, whereas terminal sedation uses slow titration.',
        '**Palliative sedation** is permissible for an imminently dying patient with **unrelievable physical symptoms (pain or dyspnea)**; **"terminal sedation"** is **NOT permissible** when requested for **nonphysical social, psychological, or spiritual suffering** (such as existential **fear of death** in chronic neurologic illness or dementia).',
        'Palliative sedation is permissible only when IV nutrition is continued so the patient does not starve to death.',
        'Orr rejects all forms of deep sedation at the end of life as covert euthanasia.',
      ],
      answer: 1,
      hint: 'Check the difference between intractable physical pain/dyspnea vs. existential fear of death (and remember dehydration vs. starvation).',
      explanation:
        'Dr. Orr approves **palliative sedation** for intractable **physical** pain or dyspnea in imminently dying patients (noting they die of **dehydration**, not starvation, which prevents fluid overload and is easily managed with mouth care). He **rejects** using "terminal sedation" for nonphysical social/psychological/spiritual **fear of death** in chronically declining patients.',
      tags: ['orr', 'palliative-sedation'],
    },
    {
      id: 'ch04-p9',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Why does Dr. Robert D. Orr argue that **Jack Kevorkian’s** use of **carbon monoxide** completely failed the Rule of Double Effect—unlike properly titrated morphine at **St. Christopher’s Hospice**?',
      choices: [
        'Carbon monoxide was too slow compared to potassium chloride.',
        'Titrating morphine relieves pain directly (and St. Christopher’s study of 238 deaths showed opioid increases did **not** shorten survival because pain stimulates respiration), whereas **carbon monoxide does not relieve pain or suffering—it solely causes death** (violating the rule that the good effect cannot be obtained *by means of* the bad effect).',
        'Kevorkian failed only because he did not obtain written family consent.',
        'Morphine titration is never risky, so the Rule of Double Effect applies only to ventilators.',
      ],
      answer: 1,
      explanation:
        'Clinicians intending comfort **titrate** narcotics/sedatives to effect (and Thorns & Sykes’s 2000 *Lancet* study at St. Christopher’s Hospice averaged 26.4 mg morphine in the last 24 hours with no shortened survival). Kevorkian delivered a lethal **bolus** of carbon monoxide, which provides zero analgesic relief and ends suffering *only by killing*—violating Conditions 1, 2, and 3 of Double Effect.',
      tags: ['orr', 'double-effect', 'kevorkian'],
    },
    {
      id: 'ch04-p10',
      type: 'multi-select',
      difficulty: 'hard',
      prompt:
        'Which of the following accurately state conditions of **Thomas Aquinas’s Rule of Double Effect**? Select **all** that apply.',
      choices: [
        'The act itself must be morally good or at least morally neutral/indifferent.',
        'The good effect must **not** be obtained by means of the bad effect.',
        'The bad effect must **not** be intended, only permitted.',
        'There must be a proportionately grave reason for permitting the bad effect, and no other way to achieve the good effect.',
        'The bad effect must not even be *foreseen* by the clinician.',
      ],
      answers: [0, 1, 2, 3],
      explanation:
        'All five conditions of Aquinas’s Rule of Double Effect are represented in choices A–D. Choice E is a classic trap: under Double Effect, the bad effect **may be foreseen** (and even expected), so long as it is **not intended** and is not the means to the good effect.',
      tags: ['double-effect', 'aquinas'],
    },
    {
      id: 'ch04-p11',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'Which 13th-century Catholic theologian originated the **Rule of Double Effect**?',
      acceptedAnswers: [
        'Thomas Aquinas',
        'Aquinas',
        'St. Thomas Aquinas',
        'Saint Thomas Aquinas',
        'St Thomas Aquinas',
      ],
      hint: 'Also associated with the Creationist view of ensoulment and Natural Law.',
      explanation:
        '**St. Thomas Aquinas** (13th century) formulated the seminal **Rule of Double Effect**, applied by Dr. Orr and Dr. Bauer to palliative sedation, forgoing futile treatment, and tubal ectopic pregnancy.',
      tags: ['aquinas', 'double-effect'],
    },
    {
      id: 'ch04-p12',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'An imminently dying cancer patient on a ventilator has intractable dyspnea unresponsive to maximal therapy. The physician recommends stopping the ventilator and titrating **palliative sedation** to keep the patient comfortable. Analyze why this is morally permissible (and NOT euthanasia) using:\n1. **Dr. Orr’s 4 diagnostic distinctions**,\n2. **Acting, Intending, Foreseeing, and Desiring**,\n3. **Conceding Defeat (Sanctity vs. Finiteness of Life)**, and\n4. **All 5 conditions of the Rule of Double Effect**.',
      modelAnswer:
        '1. **Dr. Orr’s 4 Distinctions:** **Intent** = stop prolonging the dying process (not death); **Attitude** = humility/resignation/conceding defeat (not control); **Means** = allowing to die + comfort care (not killing); **Agent of Death** = the terminal cancer (not the physician).\n2. **Four Categories:** **Acting** = extubating and titrating sedatives; **Intending** = relieving dyspnea and stopping futile prolongation of dying; **Foreseeing** = expecting earlier natural death; **Desiring** = compassionately feeling it would be a mercy for their ordeal to end—none of which turns the intent into killing.\n3. **Conceding Defeat:** Recognizing both the **sanctity** and **finiteness** of life (Eccl 3)—stopping futile machinery avoids manufacturing tragic dilemmas (like the 15-year vegetative cousin case) and should follow Orr’s humane bedside protocol (alarms off, restraints removed, IV sedative ready, physician present).\n4. **5 Conditions of the Rule of Double Effect:** (1) Removing futile support + giving palliative sedation is **good in itself**; (2) comfort is achieved via sedation, **not by means of death**; (3) earlier death is **permitted/foreseen, not intended**; (4) hopeless terminal intractable dyspnea is a **proportionately grave reason**; (5) **no other way** exists since maximal therapy already failed.',
      rubric: [
        'Applies all 4 of Orr’s distinctions (Intent, Attitude, Means, Agent of Death) accurately',
        'Differentiates Acting, Intending, Foreseeing, and Desiring',
        'Connects to Conceding Defeat (Sanctity vs. Finiteness of Life) and humane bedside withdrawal',
        'Correctly walks through all 5 conditions of Aquinas’s Rule of Double Effect',
      ],
      explanation:
        'Synthesizing Orr’s 4 distinctions, the 4 mental/practical categories, finiteness of life, and Aquinas’s 5 conditions provides the complete Christian bioethical framework for compassionate end-of-life care.',
      tags: ['evaluation', 'orr', 'double-effect'],
    },
  ],
  flashcards: [
    {
      id: 'ch04-f1',
      front: 'Dr. Robert D. Orr’s Sharp Line: Euthanasia/PAS vs. Forgoing Treatment across all 5 dimensions.',
      back: '• **Intent:** Death vs. Stop prolonging dying\n• **Attitude:** Control vs. Humility / resignation\n• **Means:** Killing vs. Allowing to die\n• **Agent of Death:** Human / physician vs. Disease / injury\n• **Morality:** Wrong vs. Most often morally correct',
      tags: ['orr', 'differentiation'],
    },
    {
      id: 'ch04-f2',
      front: 'Differentiate Voluntary, Involuntary, and Non-Voluntary Euthanasia.',
      back: '• **Voluntary:** Competent patient **requests** it (verbally or advance directive).\n• **Involuntary:** Competent patient **says NO** (killed against their will = **murder**).\n• **Non-Voluntary:** Incompetent patient **unable** to consent or refuse (infants, Alzheimer’s, coma).',
      tags: ['classifications', 'exam-trap'],
    },
    {
      id: 'ch04-f3',
      front: 'How do Dr. Bauer & Dr. Orr disagree with Norman Geisler & the BRI Ethics Committee on Passive Euthanasia / DNR?',
      back: '• **Geisler / BRI:** Classify DNR / pulling the plug as an **"acceptable form of passive euthanasia."**\n• **Bauer & Orr:** **Reject** calling DNR passive euthanasia—true passive euthanasia requires **intent to kill** (e.g., withholding food/water to shorten life), whereas in DNR the intent is to stop prolonging dying and the **disease** is the agent of death.',
      tags: ['differentiation', 'exam-trap'],
    },
    {
      id: 'ch04-f4',
      front: 'What are the 6 Primitive Infanticide Justifications (84-Culture Survey) and their link to Abortion?',
      back: '1. **Economics**\n2. **Birth Spacing**\n3. **Second-Born Twin**\n4. **Gender Selection**\n5. **Considered "Defective"**\n6. **Not Yet a Person** (until initiation ritual or crossing the red village boundary line)\n*Directly mirrors the 8 classic modern pro-choice abortion arguments!*',
      tags: ['infanticide', 'differentiation'],
    },
    {
      id: 'ch04-f5',
      front: 'List all 5 Conditions of Thomas Aquinas’s Rule of Double Effect.',
      back: '1. Act must be **good in itself** (or morally neutral), never evil.\n2. Good effect must **NOT be obtained by means of the bad effect**.\n3. Bad effect must **NOT be intended**, only permitted.\n4. Must have a **proportionately grave reason** (terminal/hopeless—not a kidney stone!).\n5. Must be **no other way** to achieve the good effect.',
      tags: ['double-effect', 'aquinas'],
    },
    {
      id: 'ch04-f6',
      front: 'Differentiate: (1) Orr’s 4 Categories (Acting, Intending, Foreseeing, Desiring) and (2) Palliative vs. Terminal Sedation.',
      back: '• **4 Categories:** **Acting** (extubating), **Intending** (stop prolonging dying — morally decisive), **Foreseeing** (expecting earlier death — not intending), **Desiring** (feeling death would bring mercy).\n• **Sedation (Orr):** **Palliative sedation** (permissible for unrelievable **physical** pain/dyspnea in imminently dying) vs. **Terminal sedation** (NOT permissible for nonphysical existential **fear of death**).',
      tags: ['orr', 'double-effect'],
    },
  ],
});
