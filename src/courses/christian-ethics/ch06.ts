import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch06',
  number: 6,
  title: 'Scripture & Race',
  summary:
    'From ancient tribalism and modern race to Israel’s covenant trajectory, Jesus’ Third Way, the Acts 1–10 breakthrough, Paul’s transcending identity in Christ, and peaceful diversity in heaven.',
  terms: [
    {
      id: 'ch06-tribalism',
      term: 'Tribalism',
      definition:
        'Human group division rooted historically in **family, clan, and shared ancestry** rather than skin color—predating the modern (~300-year-old) appearance-based concept of "race" and resurfacing today in sports fandom and factional politics.',
      example:
        'Ancient kingdoms divided by lineage and clan; modern South African Apartheid showed the absurdity of appearance-based race by using a color card that separated full biological siblings at a movie theater.',
      tags: ['history', 'diagnostics'],
    },
    {
      id: 'ch06-covenant-lawsuit',
      term: 'Covenant Lawsuit',
      definition:
        'An Old Testament prophetic judicial procedure in which God’s spokesperson formally prosecutes covenant breakers—enacted by **Stephen in Acts 7** to indict Israel’s leadership for idolizing the Temple and repeatedly rejecting God’s deliverers.',
      example:
        'Stephen’s closing verdict—calling Jewish leaders *"uncircumcised in heart"* (spiritual Gentiles)—marked the end of Daniel 9’s 70th week of national probation, launching the gospel outward to Samaria and the Gentiles.',
      tags: ['acts', 'old-testament'],
    },
    {
      id: 'ch06-impartiality',
      term: 'Impartiality (No Partiality)',
      definition:
        'The biblical principle that **God shows no favoritism** based on ethnicity, nationality, or socioeconomic class—explicitly affirmed by Peter at Cornelius’s house (**Acts 10:34–35**), rooted in **Numbers 15:15–16**, and enforced socially in **James 2**.',
      example:
        'Numbers 15:15–16 declared *"one law and one rule"* for both native Israelite and resident Gentile sojourner; James 2 classifies favoring a wealthy visitor over a poor one as outright sin.',
      aliases: ['No Partiality'],
      tags: ['biblical-ethics', 'exam-core'],
    },
    {
      id: 'ch06-transcending-identity',
      term: 'Transcending Identity',
      definition:
        'A higher, overarching identity in **Christ** that supersedes (without erasing) secondary identities such as race, ethnicity, nationality, gender, or social class—preventing competing identities from fighting for sovereignty.',
      example:
        'Dr. Bauer’s **condiments analogy**: ethnicity and gender flavor life like condiments, but must never overpower the master dish (Christ).',
      tags: ['pauline-theology', 'exam-core'],
    },
    {
      id: 'ch06-one-new-man',
      term: 'One New Man',
      definition:
        'Paul’s theological image in **Ephesians 2:11–16** describing how Christ demolished the *"dividing wall of hostility"* between Jew and Gentile through the cross, creating a single reconciled humanity in one body (the church).',
      example:
        'Parallel to **Galatians 3:27–28**, "one new man" neither erases biological/ethnic uniqueness nor allows ethnic superiority to survive inside Christian fellowship.',
      tags: ['pauline-theology'],
    },
    {
      id: 'ch06-jesus-third-way',
      term: 'Jesus’ Third Way',
      definition:
        'Christ’s refusal to align with either the Roman **oppressor** or militant Jewish **oppression-reversal** (embodied by Barabbas), establishing instead a kingdom of reconciling, self-sacrificial love that transcends partisan ethnic camps.',
      example:
        'Because Jesus refused to play either partisan role, Jewish leaders rejected Him and chose Barabbas (*"son of the father"*), and Jesus literally died on Barabbas’s cross.',
      tags: ['gospels', 'exam-core'],
    },
    {
      id: 'ch06-salvation-only-compartmentalization',
      term: 'Salvation-Only Compartmentalization',
      definition:
        'The flawed interpretive move claiming **Galatians 3:28** (*"neither Jew nor Greek, slave nor free, male nor female"*) applies **only to spiritual salvation**, leaving racial, slave-based, or social hierarchies intact in everyday life.',
      example:
        'Historically used by slaveholders ("equal in heaven, enslaved on earth"); Dr. Bauer refutes it directly with **Colossians 3:9–11** (daily honesty) and **James 2** (socioeconomic equality in church).',
      tags: ['hermeneutics', 'exam-core'],
    },
    {
      id: 'ch06-two-bases-of-human-value',
      term: 'Two Bases of Human Value',
      definition:
        'The dual biblical foundation establishing the equal worth of every human being across all ethnicities: **(1) Creation Unity** (**Acts 17:26**—all nations made from one ancestral root) and **(2) Redemption** (**Christ died for all**, valuing every soul equally).',
      example:
        'Because every person shares one human ancestry and the infinite price of Christ’s blood, no racial or ethnic group can claim moral superiority.',
      tags: ['biblical-ethics', 'exam-core'],
    },
  ],
  topics: [
    {
      id: 'ch06-tribalism-race-israel',
      title: 'Human Tribalism, Modern Race & Israel’s Trajectory',
      summary:
        'How ancestry-based tribalism evolved into modern appearance-based race, why Israel’s covenant unity was unique, and Barabbas vs. Jesus’ Third Way.',
      relatedTermIds: [
        'ch06-tribalism',
        'ch06-jesus-third-way',
        'ch06-transcending-identity',
      ],
      tags: ['history', 'old-testament', 'gospels'],
      blocks: [
        {
          type: 'heading',
          text: 'From Ancient Tribalism to Modern Appearance-Based Race',
        },
        {
          type: 'paragraph',
          text: 'Throughout most of human history, divisions were **family-, clan-, and ancestor-based (tribalism)**—even inside early empires starting with Nimrod—not based on skin color. **Appearance-based "race" is a modern invention (~300 years old)**, emerging largely as exploring Europeans used *"white"* as simple shorthand for *European* in contrast to non-European peoples.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'The Absurdity of Appearance-Based Race: Apartheid Color-Card Story',
          text: 'Dr. Bauer recounts speaking with a South African pastor of Indian descent who grew up under Apartheid. Government officials held a graded color card (*white, tan, brown, black*—lighter granting higher legal privilege) against family members’ arms. Despite having the **exact same parents and genetics**, one sibling scored *brown* while the rest scored *tan*, making it illegal for the family to sit together at a movie theater.',
        },
        {
          type: 'list',
          items: [
            '**Reformation & Modern Nationalism:** The **Gutenberg printing press** (early 1500s, ending the era when hand-copied scrolls cost the equivalent of \$50,000–\$100,000+) paired with the **Protestant principle** that every believer must read Scripture. **Luther’s German Bible** and **Tyndale’s English Bible** standardized fragmented regional dialects into unified national languages—forging modern nation-states that transcended local clans (later echoed in the American "melting pot").',
            '**Modern Substitute for Tribalism:** Where clan identities fade, human tribal instincts channel heavily into **sports fandom** (rival professional, college, and high school teams).',
          ],
        },
        {
          type: 'heading',
          text: 'Israel’s Unique Covenant Unity & Descent into Ethnic Superiority',
        },
        {
          type: 'paragraph',
          text: 'Emerging from a world of fractured city-states, ancient Israel was unique: **12 territorial tribes (actually 13 tribes total, counting scattered Levi)** bound together as *"brothers"* by a **transcending national identity rooted in God’s Covenant with Abraham** and reinforced by **centralized worship** at one sanctuary. (When eastern tribes built a replica bronze altar across the Jordan, western tribes nearly went to war to preserve unity until assured it was purely a memorial; later, **Jeroboam** installed golden calves specifically to keep northern Israelites from traveling to Jerusalem three times a year and reuniting.)',
        },
        {
          type: 'paragraph',
          text: 'Yet covenant privilege gradually curdled into **ethnic superiority**. After Assyria conquered the northern kingdom, intermarriage with foreign settlers produced the despised **Samaritans** ("half-breed" cousins). The surviving southern kingdom (**Judah**, yielding the term *"Jew"*) sharpened an exclusive "chosen people" pride through exile and Roman domination. In **Romans 2**, Paul quotes four classic Jewish superiority slogans: *(1) Guide to the blind, (2) Light to those in darkness, (3) Instructor of the foolish, and (4) Teacher of children.*',
        },
        {
          type: 'heading',
          text: 'Israel vs. Rome: Barabbas vs. Jesus’ "Third Way"',
        },
        {
          type: 'table',
          caption: 'Three Responses to Oppression in First-Century Judea',
          headers: ['Path', 'Representative', 'Core Logic & Outcome'],
          rows: [
            [
              '**Oppressor**',
              'Roman Empire',
              'Domination through imperial power and subjugation of occupied nations.',
            ],
            [
              '**Oppression-Reversal**',
              '**Barabbas** (*bar* = son + *abba* = father → militant messianic rebel; crucified with two fellow insurrectionists, not petty thieves)',
              'Seeks not true equality, but **flipping who oppresses whom**—overthrowing Rome so Israel becomes the head and tramples Gentiles. Mirrors modern cycles where oppressed groups seek power reversal.',
            ],
            [
              '**Jesus’ Third Way**',
              '**Jesus Christ** (literally died on Barabbas’s cross)',
              '**Neither pro-Roman nor anti-Roman.** Rejects partisan ethnic camps in favor of reconciling, self-sacrificial kingdom love—rejected by leaders who demanded partisan allegiance.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ch06-acts-progression',
      title: 'The Acts Progression: Breaking Ethnic Barriers',
      summary:
        'Tracing the step-by-step dismantling of Jewish ethnic exclusivism from Acts 1:8 through Stephen’s covenant lawsuit to Peter and Cornelius.',
      relatedTermIds: ['ch06-covenant-lawsuit', 'ch06-impartiality'],
      tags: ['acts', 'exam-core'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even after the Resurrection, the disciples brought deep ethnic blind spots into the Great Commission. When Jesus declared in **Acts 1:8**, *"You will be my **witnesses** [carrying legal/judicial accountability in God’s court] in Jerusalem and in all Judea and Samaria, and to the end of the earth,"* they initially assumed He meant witnessing only to **Jews** living in those regions. The Book of Acts records how God dismantled that barrier step by step:',
        },
        {
          type: 'table',
          caption: 'Step-by-Step Ethnic Expansion in Acts 1–11',
          headers: ['Passage', 'Key Event / Turning Point', 'Theological & Prophetic Significance'],
          rows: [
            [
              '**Acts 1–7**',
              'Gospel preached exclusively to Jews in Jerusalem and Judea.',
              'Fulfills the final **3.5 years of Daniel 9’s 70th week** (the remaining half of Israel’s 490-year national probation following Christ’s death).',
            ],
            [
              '**Acts 7**',
              '**Stephen’s Trial & Martyrdom**',
              'Stephen flips his defense into an **OT covenant lawsuit**, indicting leaders for (1) idolizing the Temple and (2) repeatedly rejecting God’s deliverers (Joseph, Moses, prophets, Messiah). His verdict—**"uncircumcised in heart"** (= spiritual Gentiles)—closes Daniel’s 70th week, ending Israel’s national covenant (while individual Jews remain savable).',
            ],
            [
              '**Acts 8**',
              'Persecution scatters believers into **Samaria**.',
              'The gospel crosses its first ethnic threshold—reaching Israel’s despised half-cousins.',
            ],
            [
              '**Acts 9**',
              'Conversion of **Saul (Paul)**.',
              'God prepares the future apostle to the Gentiles (before his full Gentile deployment).',
            ],
            [
              '**Acts 10–11**',
              '**Peter & Cornelius** (uncircumcised God-fearing Gentile centurion).',
              'The decisive breakthrough: Peter’s rooftop vision of the sheet lowered three times leads him to enter a Gentile home, proclaim **"God shows no partiality"** (10:34–35), and witness the Holy Spirit fall on uncircumcised Gentiles (10:44–45).',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          title: 'Peter’s Sheet Vision: "God Was Making a Point, Not a Menu"',
          text: 'Against claims that Acts 10 abolished clean and unclean dietary laws (e.g., permitting pork), Dr. Bauer emphasizes: ***"God was making a point, not a menu."*** Peter himself gives the inspired interpretation in **Acts 10:28**: *"God has shown me that I should not call any **person** common or unclean."* The vision was about **people**, not diet.',
        },
        {
          type: 'paragraph',
          text: 'Importantly, God’s impartiality was not a brand-new New Testament invention. Peter’s confession in **Acts 10:34–35** (*"Truly I understand that God shows no partiality, but in every nation anyone who fears him and does what is right is acceptable to him"*) stood squarely on Old Testament law—specifically **Numbers 15:15–16**: *"One statute... one law and one rule shall be for you and for the stranger [Gentile] who sojourns with you. You and the sojourner shall be alike before the Lord."*',
        },
      ],
    },
    {
      id: 'ch06-peter-paul-transcending-identity',
      title: 'Peter’s Regression & Paul’s Transcending Identity',
      summary:
        'Paul confronting Peter at Antioch (Gal 2), creating "one new man" (Eph 2; Gal 3:28), and rebutting salvation-only compartmentalization via Col 3:9–11 and James 2.',
      relatedTermIds: [
        'ch06-transcending-identity',
        'ch06-one-new-man',
        'ch06-salvation-only-compartmentalization',
        'ch06-impartiality',
      ],
      tags: ['pauline-theology', 'exam-core'],
      blocks: [
        {
          type: 'heading',
          text: 'Peter’s Backslide at Antioch (Galatians 2:11–14)',
        },
        {
          type: 'paragraph',
          text: 'Even after receiving a direct vision from heaven in Acts 10, deep-seated racial conditioning proved stubborn. At Antioch, Peter freely ate table fellowship with Gentile believers until representatives from James ("the circumcision party") arrived. Out of fear and social pressure, Peter withdrew from the Gentiles—leading even Barnabas astray. Paul **publicly confronted Peter "to his face"** (Greek: literally nose-to-nose), declaring his ethnic segregation *"not in step with **the truth of the gospel**."*',
        },
        {
          type: 'heading',
          text: 'Paul’s Theology of Transcending Identity ("One New Man")',
        },
        {
          type: 'list',
          items: [
            '**Galatians 3:27–28:** Baptized into Christ, *"there is neither Jew nor Greek, there is neither slave nor free, there is no male and female, for you are all one in Christ Jesus."* This does **not** erase biology, gender, or ethnicity, but establishes a **higher, transcending identity** that outranks all of them.',
            '**Ephesians 2:11–16:** Through the cross, Christ tore down the *"dividing wall of hostility"* to create **"one new man"** in place of the two, reconciling Jew and Gentile in one body and putting hostility to death.',
            '**Dr. Bauer’s Core Thesis:** **Without a transcending anchor in Christ, racial and ethnic identities inevitably compete for sovereignty and cannot achieve lasting unity.**',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Rebutting "Salvation-Only" Compartmentalization (Exam Core!)',
          text: 'Historically, slaveholders—and some modern commentators on gender—claimed **Galatians 3:28** applies *only* to spiritual salvation (*"we are one in Christ spiritually, but God made Black people to be slaves and white people to rule"*). Dr. Bauer refutes this compartmentalization with two direct texts:\n1. **Colossians 3:9–11:** Paul ties the exact same transcending-identity maxim directly to **everyday ethical conduct** (*"Do not lie to one another... here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all"*).\n2. **James 2:** James applies God’s non-partiality directly to **socioeconomic treatment in church** (favoring rich visitors over poor ones), declaring partiality an outright **sin**.',
        },
        {
          type: 'example',
          title: 'Master Identity Diagnostic (Seminary Speaker Case)',
          problem:
            'Suppose a single Black welfare mother with five children walks into a predominantly white, upper-middle-class professional church. What identity pops into your mind first—and how does Paul’s theology evaluate that reaction?',
          solution:
            'If racial, marital, or socioeconomic labels dominate our first perception, secondary identities have usurped the master identity. Under **Galatians 3:28**, **Ephesians 2**, and **James 2**, the primary identity that must govern our eyes and welcome is: **a sister in Christ—one for whom Christ died.**',
        },
      ],
    },
    {
      id: 'ch06-value-kenosis-diversity',
      title: 'Two Bases of Value, Kenosis & Peaceful Diversity',
      summary:
        'Creation and Redemption as the twin anchors of equal human worth, applying kenosis to racism and sexism (Rom 14:15), and Revelation’s "condiments" vision of heaven.',
      relatedTermIds: [
        'ch06-two-bases-of-human-value',
        'ch06-transcending-identity',
        'appendix-kenosis',
        'appendix-biblical-absolutism',
      ],
      tags: ['kenosis', 'eschatology'],
      blocks: [
        {
          type: 'heading',
          text: 'The Two Bases of Equal Human Value',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Creation Basis (Acts 17:26):** God made every nation of humanity *"from one man"*—one shared ancestral root. Radical against ancient pagan hierarchies, creation unity eliminates any claim of biological racial superiority.',
            '**Redemption / Gospel Basis:** **Christ died for ALL** because all stand equally fallen in the same human predicament and all carry the exact same infinite value as the purchase of Christ’s blood.',
          ],
        },
        {
          type: 'heading',
          text: 'Applying Kenosis to Racism & Sexism (Romans 14:15)',
        },
        {
          type: 'paragraph',
          text: 'Quoting **Romans 14:15** (*"Do not destroy the one for whom Christ died"*), Dr. Bauer applies the **Kenosis / Personal Power Model** directly to racial, economic, and gender dynamics. Just as Christ emptied Himself of heavenly privilege to save us, Christians willingly **lay aside privileges** granted by race, economics, or social status—never flaunting them—for the sake of gospel unity and winning souls.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Revelation & Bauer’s "Condiments" Analogy for Peaceful Diversity',
          text: 'In the Book of Revelation, the redeemed standing on the sea of glass still retain their identity from **"every nation, kindred, tongue, and tribe."** Christ does **not destroy ethnicity**—He **supersedes it in priority**. Dr. Bauer compares ethnicity and gender to **condiments** that richly flavor a meal: to be appreciated and enjoyed (wherever consistent with Scripture), yet never allowed to overpower the **master dish (Christ)**. Putting Christ first enables **peaceful diversity without divisiveness**—a reality Dr. Bauer witnessed growing up in a multi-ethnic Adventist school training kids as cross-cultural missionaries, pastoring an almost all-Jamaican congregation, and serving at Southern Adventist University.',
        },
      ],
    },
  ],
  problems: [
    {
      id: 'ch06-p1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'How does Dr. Bauer contrast **Barabbas** (*bar* + *abba*) with **Jesus’ "Third Way"** in first-century Roman-occupied Judea?',
      choices: [
        'Barabbas sought peaceful assimilation with Rome, whereas Jesus organized an armed Jewish revolt.',
        'Barabbas represented militant **oppression-reversal** (flipping who oppresses whom), whereas Jesus rejected both pro-Roman and anti-Roman partisan camps to establish a reconciling kingdom.',
        'Barabbas was merely a petty pickpocket, whereas Jesus sided with the Jewish leaders against Samaritan immigrants.',
        'Barabbas taught that ethnicity is erased at conversion, whereas Jesus preserved strict ethnic segregation.',
      ],
      answer: 1,
      explanation:
        'Barabbas (*"son of the father"*, crucified alongside two fellow insurrectionists) embodied militant oppression-reversal—making Israel the new oppressor over Rome. Jesus’ Third Way refused both oppressor and oppression-reversal camps, and He literally died on Barabbas’s cross.',
      tags: ['jesus-third-way', 'gospels'],
    },
    {
      id: 'ch06-p2',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'In the Book of Acts progression, what pivotal prophetic and theological role did **Stephen’s speech and martyrdom (Acts 7)** play?',
      choices: [
        'It introduced the clean/unclean dietary vision before Peter went to Joppa.',
        'It functioned as an **OT covenant lawsuit** charging Israel’s leaders as "uncircumcised in heart," closing **Daniel 9’s 70th week** of national probation and propelling the gospel to Samaria and the Gentiles.',
        'It declared that individual Jewish believers could no longer be saved after AD 34.',
        'It established Jerusalem as the permanent ethnic headquarters required for Gentile circumcision.',
      ],
      answer: 1,
      hint: 'Recall the two charges in Stephen’s defense and the final 3.5 years of Daniel 9’s 490-year prophecy.',
      explanation:
        'Stephen flipped his trial into a prophetic covenant lawsuit (Temple idolized + history of rejecting God’s deliverers), pronouncing Israel’s leaders *"uncircumcised in heart"* (spiritual Gentiles). This closed Daniel 9’s 70th week—ending national covenant privilege (though individual Jews remain savable) and launching Acts 8–10.',
      tags: ['acts', 'covenant-lawsuit'],
    },
    {
      id: 'ch06-p3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'What does Dr. Bauer mean by the maxim **"God was making a point, not a menu"** regarding **Peter’s rooftop sheet vision (Acts 10)**, and which Old Testament passage anticipates Peter’s conclusion?',
      choices: [
        'God abolished unclean meats so Jews could eat pork with Romans; anticipated by Leviticus 11.',
        'The vision was about **accepting Gentile people without partiality** (confirmed by Peter in Acts 10:28), not changing dietary laws; anticipated by **Numbers 15:15–16** ("one law for native and sojourner").',
        'God commanded Peter to abolish the Sabbath feast menu; anticipated by Exodus 20.',
        'The vision meant only Roman centurions—not Samaritans—were clean; anticipated by 1 Samuel 18.',
      ],
      answer: 1,
      explanation:
        'Peter explicitly interprets his own vision in Acts 10:28: *"God has shown me that I should not call any **person** common or unclean."* His conclusion (*"God shows no partiality"*, Acts 10:34–35) rests on OT precedent such as Numbers 15:15–16.',
      tags: ['acts', 'impartiality'],
    },
    {
      id: 'ch06-p4',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'In which city did Paul publicly confront Peter "to his face" (**Galatians 2:11–14**) after Peter withdrew from eating with Gentile believers out of fear of the "circumcision party"?',
      acceptedAnswers: ['Antioch'],
      hint: 'A major early Gentile-Jewish church center in Syria.',
      explanation:
        'At **Antioch**, Peter regressed under social pressure from James’s circumcision party, leading even Barnabas astray. Paul confronted him publicly because racial segregation contradicted *"the truth of the gospel."*',
      tags: ['pauline-theology', 'galatians'],
    },
    {
      id: 'ch06-p5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'How does Dr. Bauer rebut **salvation-only compartmentalization**—the claim that **Galatians 3:28** ("neither Jew nor Greek, slave nor free...") applies *only* to spiritual salvation and not everyday social ethics?',
      choices: [
        'By arguing that Galatians 3:28 abolishes all biological differences between men and women.',
        'By pointing to **Colossians 3:9–11** (which applies the exact same transcending-identity formula directly to daily honesty) and **James 2** (which condemns socioeconomic partiality in church as sin).',
        'By citing Romans 2’s slogans showing that Judah remains spiritually superior to Gentiles.',
        'By arguing that Paul rejected Old Testament law entirely.',
      ],
      answer: 1,
      explanation:
        'Colossians 3:9–11 links *"not Greek and Jew... slave, free; but Christ is all, and in all"* directly to everyday ethics (*"Do not lie to one another"*), and James 2 proves God’s impartiality governs concrete social treatment in the congregation.',
      tags: ['hermeneutics', 'exam-core'],
    },
    {
      id: 'ch06-p6',
      type: 'multi-select',
      difficulty: 'easy',
      prompt:
        'Select BOTH pillars that form Dr. Bauer’s **Two Bases of Equal Human Value** across all races and ethnicities.',
      choices: [
        '**Creation Basis (Acts 17:26):** God made every nation of humanity from one man (one shared ancestral root).',
        '**Redemption Basis:** Christ died for all—equally valuing every human being as the purchase of His blood.',
        '**Evolutionary Basis:** Natural selection proves all tribes share identical physical traits.',
        '**Political Basis:** Modern European nations invented appearance-based racial categories.',
      ],
      answers: [0, 1],
      explanation:
        'Equal human worth rests on **Creation unity** (Acts 17:26—one ancestral root) and **Redemption** (Christ died for all).',
      tags: ['biblical-ethics', 'two-bases'],
    },
    {
      id: 'ch06-p7',
      type: 'true-false',
      difficulty: 'easy',
      prompt:
        'According to Dr. Bauer’s reading of Revelation and his "condiments" analogy, God will completely erase all ethnic and national identities in heaven so that no cultural diversity remains.',
      answer: false,
      explanation:
        'False. Revelation shows the redeemed on the sea of glass retaining identity from *"every nation, kindred, tongue, and tribe."* Christ does **not destroy** ethnicity; He **supersedes it in priority**—like condiments flavoring the master dish (Christ).',
      tags: ['eschatology', 'condiments'],
    },
    {
      id: 'ch06-p8',
      type: 'free-response',
      difficulty: 'hard',
      prompt:
        'Explain how Paul’s theology of a **transcending identity in Christ** ("one new man") resolves human tribalism and racial partiality—and how **kenosis (Rom 14:15)** and Revelation’s **"condiments" analogy** shape peaceful diversity in the church today.',
      modelAnswer:
        'Humanity naturally divides into competing tribes—whether ancient clan tribalism, ~300-year-old appearance-based race (as exposed by the Apartheid color-card absurdity), or oppression-reversal politics (Barabbas). Without a higher anchor, racial and ethnic identities compete for sovereignty and breed hostility.\nThrough the cross, Christ breaks down the dividing wall to create **"one new man"** (**Eph 2:11–16**; **Gal 3:27–28**), anchoring believers in a **transcending master identity in Christ** rooted in our **Two Bases of Value** (Creation unity in **Acts 17:26** and Redemption—Christ died for all). This identity cannot be compartmentalized to "salvation only," because **Colossians 3:9–11** and **James 2** enforce impartiality in daily speech and social fellowship.\nIn practice, **kenosis (Rom 14:15)** calls believers to lay aside racial, economic, or social privilege rather than destroy someone for whom Christ died. Finally, **Revelation** shows Christ does not erase ethnicity—like **condiments** enhancing a meal without overpowering the **master dish (Christ)**, ethnic diversity enriches the church peacefully when subordinated to Jesus.',
      rubric: [
        'Identifies why competing tribal/racial identities fail to unite without a transcending anchor.',
        'Cites Paul’s "one new man" / transcending identity (Eph 2:11–16; Gal 3:27–28) and rejects salvation-only compartmentalization (Col 3:9–11; James 2).',
        'Connects equal human worth to the Two Bases of Value (Acts 17:26 Creation + Christ’s universal Redemption) and applies *kenosis* (Rom 14:15).',
        'Explains Revelation’s vision / Bauer’s "condiments" analogy: ethnicity is retained and respected, yet subordinate to Christ.',
      ],
      explanation:
        'A strong synthesis unites biblical theology (Creation, Cross, Acts, Paul, Revelation) with practical *kenotic* ethics in the church.',
      tags: ['synthesis', 'exam-core'],
    },
  ],
  flashcards: [
    {
      id: 'ch06-f1',
      front: 'Contrast **Barabbas** with **Jesus’ Third Way**.',
      back: '**Barabbas** (*bar* + *abba*, militant rebel) pursued **oppression-reversal**—overthrowing Rome so Israel could oppress Gentiles.\n**Jesus’ Third Way** refused both pro-Roman and anti-Roman camps, offering reconciling kingdom love—and Jesus literally died on Barabbas’s cross.',
      tags: ['gospels'],
    },
    {
      id: 'ch06-f2',
      front: 'Trace the 5-step ethnic expansion sequence across **Acts 1–10**.',
      back: '1. **Acts 1:8:** Commission (*witnesses*—disciples initially assume Jews only).\n2. **Acts 1–7:** Jews only (completing Daniel 9’s 70th week).\n3. **Acts 7:** Stephen’s **covenant lawsuit** (*"uncircumcised in heart"*) closes national probation.\n4. **Acts 8–9:** Gospel enters **Samaria** (half-cousins); **Saul** converted.\n5. **Acts 10–11:** **Peter & Cornelius** (*"point, not a menu"*; *"God shows no partiality"*, rooted in Num 15:15–16).',
      tags: ['acts', 'exam-core'],
    },
    {
      id: 'ch06-f3',
      front:
        'How does Dr. Bauer refute the claim that **Galatians 3:28** applies *only* to spiritual salvation?',
      back: '1. **Colossians 3:9–11** applies the exact same transcending-identity maxim directly to **daily ethical behavior** (*"Do not lie to one another..."*).\n2. **James 2** applies non-partiality directly to **socioeconomic treatment in church**, condemning favoritism as sin.',
      tags: ['hermeneutics', 'exam-core'],
    },
    {
      id: 'ch06-f4',
      front:
        'Explain **Revelation’s vision of ethnicity in heaven** using Dr. Bauer’s **"condiments" analogy**.',
      back: 'The redeemed retain identity from *"every nation, kindred, tongue, and tribe."* Christ **does not erase ethnicity**—He **supersedes it in priority**. Like **condiments** flavoring a meal, ethnicity and gender enrich life when kept subordinate to the **master dish (Christ)**, enabling peaceful diversity without divisiveness.',
      tags: ['eschatology'],
    },
  ],
});
