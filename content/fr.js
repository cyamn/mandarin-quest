window.Q_CONTENT_PACKS = window.Q_CONTENT_PACKS || {};
window.Q_CONTENT_PACKS.fr = (() => {
  const q = (type, text, secondary, translation, opts, correct, explain) => ({
    type,
    text,
    secondary,
    translation,
    opts,
    correct,
    explain
  });

  const regions = [
    // =========================================================================
    // A1 · FRENCH BASICS
    // =========================================================================
    {
      name: 'A1 · French basics',
      tier: 'A1',
      quests: [
        {
          title: 'Greetings & politeness',
          desc: 'Everyday introductions, tu vs. vous, and essential etiquette',
          icon: '👋',
          items: [
            q(
              'Meaning',
              'Bonjour, comment allez-vous ?',
              'Formal (vous)',
              'Hello, how are you?',
              ['Goodbye, see you soon!', 'Hello, how are you?', 'Where do you live?', 'What is your name?'],
              1,
              'In France, always start interactions with "Bonjour" (or "Bonsoir" in the evening). Use "vous" with strangers and in professional settings.'
            ),
            q(
              'Meaning',
              'Salut, ça va ?',
              'Informal (tu)',
              'Hi, how is it going?',
              ['See you tomorrow!', 'Good night!', 'Hi, how is it going?', 'I am sorry.'],
              2,
              '"Ça va ?" works as both the question ("How is it going?") and the answer ("It’s going well / I’m fine").'
            ),
            q(
              'Vocabulary',
              'Enchanté / Enchantée',
              'ahn-shahn-TAY',
              'Nice to meet you',
              ['Nice to meet you', 'Excuse me', 'You are welcome', 'Good luck'],
              0,
              'Add an extra -e in writing if the speaker is female ("Enchantée"). The pronunciation stays identical.'
            ),
            q(
              'Meaning',
              'Je m’appelle Lucas.',
              'Reflexive: s’appeler',
              'My name is Lucas.',
              ['I live in Lyon.', 'I am from France.', 'My name is Lucas.', 'I speak French.'],
              2,
              'Literally "I call myself Lucas." To ask someone’s name politely: "Comment vous appelez-vous ?"'
            ),
            q(
              'Vocabulary',
              'S’il vous plaît / S’il te plaît',
              'Formal / Informal',
              'Please',
              ['Thank you', 'Sorry', 'See you later', 'Please'],
              3,
              'Literally "if it pleases you." Use "vous" for strangers/groups and "te" for friends/family.'
            ),
            q(
              'Vocabulary',
              'De rien / Je vous en prie',
              'Polite replies',
              'You’re welcome',
              ['Excuse me', 'You’re welcome', 'Have a good meal', 'How much is it?'],
              1,
              '"De rien" is casual ("it’s nothing"). "Je vous en prie" is more formal and polite.'
            )
          ]
        },
        {
          title: 'Daily life & café',
          desc: 'Ordering food, drinks, numbers, and gender basics',
          icon: '☕',
          items: [
            q(
              'Meaning',
              'Je voudrais un café, s’il vous plaît.',
              'Polite conditional: voudrais',
              'I would like a coffee, please.',
              ['I already had a coffee.', 'I would like a coffee, please.', 'Do you have tea?', 'I do not drink coffee.'],
              1,
              '"Je voudrais" (I would like) is the golden phrase for ordering—never use "Je veux" (I want) with servers.'
            ),
            q(
              'Vocabulary',
              'l’addition',
              'fem. noun',
              'the bill / check',
              ['the menu', 'the waiter', 'the bill / check', 'the tip'],
              2,
              'To pay at a French café or restaurant, say: "L’addition, s’il vous plaît."'
            ),
            q(
              'Grammar',
              '___ eau est froide.',
              'Elision before vowel/mute h',
              'The water is cold.',
              ['La', 'Le', 'L’', 'Les'],
              2,
              'Before a vowel or mute "h", "le" and "la" contract to "l’" (l’eau, l’hôtel, l’ami).'
            ),
            q(
              'Vocabulary',
              'le pain / le fromage',
              'masculine nouns',
              'the bread / the cheese',
              ['the bread / the cheese', 'the milk / the butter', 'the apple / the pear', 'the water / the wine'],
              0,
              'Always memorize French nouns with their article (le/la or un/une) to internalize grammatical gender.'
            ),
            q(
              'Meaning',
              'C’est combien ?',
              'Everyday shopping',
              'How much is it?',
              ['Where is it?', 'What time is it?', 'Who is that?', 'How much is it?'],
              3,
              'Also common: "Ça fait combien ?" (How much does that come to?)'
            ),
            q(
              'Meaning',
              'Il est dix heures et demie.',
              'Telling time',
              'It is 10:30.',
              ['It is 9:30.', 'It is 10:30.', 'It is 10:15.', 'It is 10:45.'],
              1,
              'Unlike German, French looks at the CURRENT hour: "dix heures et demie" = 10:30.'
            )
          ]
        },
        {
          title: 'Core verbs & negation',
          desc: 'être, avoir, aller, faire, and ne ... pas',
          icon: '🔑',
          items: [
            q(
              'Grammar',
              'Nous ___ français et nous ___ un chien.',
              'être / avoir',
              'We are French and we have a dog.',
              ['sommes / avons', 'êtes / avez', 'sont / ont', 'suis / ai'],
              0,
              'The two pillars of French: être (nous sommes) and avoir (nous avons).'
            ),
            q(
              'Grammar',
              'Je ___ parle ___ anglais.',
              'Standard negation',
              'I do not speak English.',
              ['ne ... pas', 'pas ... ne', 'non ... pas', 'ne ... plus'],
              0,
              'Wrap the conjugated verb in "ne ... pas" (in fast speech, native speakers often drop the "ne": "Je parle pas anglais").'
            ),
            q(
              'Meaning',
              'Il fait beau aujourd’hui.',
              'Weather with faire',
              'The weather is nice today.',
              ['It is raining today.', 'The weather is nice today.', 'It is very cold today.', 'It is late today.'],
              1,
              'French uses "il fait" for most weather expressions: il fait chaud (hot), il fait froid (cold), il fait beau (nice).'
            ),
            q(
              'Grammar',
              'Je ___ au cinéma ce soir.',
              'Verb: aller (to go)',
              'I am going to the cinema tonight.',
              ['vas', 'va', 'vais', 'allons'],
              2,
              'Irregular verb "aller": je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.'
            ),
            q(
              'Vocabulary',
              'hier / aujourd’hui / demain',
              'Time expressions',
              'yesterday / today / tomorrow',
              ['morning / noon / night', 'yesterday / today / tomorrow', 'soon / now / later', 'before / during / after'],
              1,
              'Note the apostrophe in "aujourd’hui" (today).'
            ),
            q(
              'Grammar',
              'Tu ___ de la musique ?',
              'Regular -er verb: écouter',
              'Do you listen to music?',
              ['écoute', 'écoutons', 'écoutes', 'écoutez'],
              2,
              'Regular -er verbs take -s with "tu": tu écoutes.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // A2 · EVERYDAY FRENCH
    // =========================================================================
    {
      name: 'A2 · Everyday French',
      tier: 'A2',
      quests: [
        {
          title: 'Past tense: Passé Composé',
          desc: 'Talking about completed events with avoir and être',
          icon: '⏪',
          items: [
            q(
              'Grammar',
              'J’___ mangé une crêpe hier.',
              'Passé composé with avoir',
              'I ate a crêpe yesterday.',
              ['ai', 'suis', 'as', 'vais'],
              0,
              'Most verbs form the passé composé with "avoir" + past participle (-er → -é, -ir → -i, -re → -u).'
            ),
            q(
              'Grammar',
              'Elle est ___ à Paris.',
              'être verb agreement (DR MRS VANDERTRAMP)',
              'She went to Paris.',
              ['allé', 'allée', 'aller', 'allés'],
              1,
              'Verbs of motion/state using "être" agree in gender and number with the subject: elle → allée.'
            ),
            q(
              'Meaning',
              'Nous avons pris le train.',
              'Irregular participle: prendre → pris',
              'We took the train.',
              ['We missed the train.', 'We took the train.', 'We sold the train.', 'We waited for the train.'],
              1,
              'Key irregular past participles: faire → fait, prendre → pris, voir → vu, lire → lu, être → été, avoir → eu.'
            ),
            q(
              'Grammar',
              'Je ne suis pas ___ ce matin.',
              'Negation in Passé Composé',
              'I did not leave this morning.',
              ['sortir', 'sortant', 'sorti', 'sorte'],
              2,
              'In compound tenses, "ne ... pas" wraps around the auxiliary verb (être/avoir): "Je ne suis pas sorti."'
            ),
            q(
              'Meaning',
              'Il a plu toute la journée.',
              'pleuvoir → plu',
              'It rained all day.',
              ['It snowed all day.', 'It was sunny all day.', 'It was windy all day.', 'It rained all day.'],
              3,
              '"pleuvoir" (to rain) is impersonal—only ever conjugated with "il".'
            ),
            q(
              'Vocabulary',
              'la semaine dernière',
              'Past time marker',
              'last week',
              ['last week', 'next week', 'every week', 'this weekend'],
              0,
              'Pair it with "la semaine prochaine" (next week) and "l’année dernière" (last year).'
            )
          ]
        },
        {
          title: 'Travel, city & directions',
          desc: 'Metro, trains, prepositions, and getting around',
          icon: '🚆',
          items: [
            q(
              'Vocabulary',
              'la gare / l’aéroport',
              'Transit hubs',
              'the train station / the airport',
              ['the subway / the bus', 'the train station / the airport', 'the hotel / the museum', 'the ticket / the passport'],
              1,
              'SNCF runs intercity trains (TGV) from "la gare".'
            ),
            q(
              'Meaning',
              'Allez tout droit, puis tournez à gauche.',
              'Imperative (vous)',
              'Go straight ahead, then turn left.',
              ['Stop here and turn right.', 'Go back to the corner.', 'Go straight ahead, then turn left.', 'Cross the bridge immediately.'],
              2,
              'Direction basics: tout droit (straight), à gauche (left), à droite (right).'
            ),
            q(
              'Grammar',
              'Je vais ___ France et ___ Japon.',
              'Country prepositions (en vs. au)',
              'I am going to France and to Japan.',
              ['en / au', 'au / en', 'à / en', 'dans / à'],
              0,
              'Use "en" for feminine countries (la France → en France) and "au" for masculine countries (le Japon → au Japon).'
            ),
            q(
              'Vocabulary',
              'le retard',
              'avoir du retard',
              'the delay',
              ['the platform', 'the exit', 'the seat', 'the delay'],
              3,
              'Typical announcement: "Le train a vingt minutes de retard."'
            ),
            q(
              'Meaning',
              'Je cherche la station de métro la plus proche.',
              'Asking for help',
              'I am looking for the nearest metro station.',
              ['Where does this metro go?', 'I am looking for the nearest metro station.', 'When does the metro close?', 'How much is a metro ticket?'],
              1,
              '"la plus proche" = the nearest / closest.'
            ),
            q(
              'Vocabulary',
              'un aller-retour',
              'Ticket type',
              'a round-trip ticket',
              ['a one-way ticket', 'a first-class seat', 'a round-trip ticket', 'a monthly pass'],
              2,
              'Contrast with "un aller simple" (a one-way ticket).'
            )
          ]
        },
        {
          title: 'Daily routine & pronouns',
          desc: 'Reflexive verbs, near future, and direct objects',
          icon: '🕒',
          items: [
            q(
              'Meaning',
              'Je me réveille à sept heures.',
              'Reflexive: se réveiller',
              'I wake up at 7 o’clock.',
              ['I go to sleep at 7 o’clock.', 'I wake up at 7 o’clock.', 'I leave for work at 7.', 'I eat breakfast at 7.'],
              1,
              'Other key daily reflexives: se lever (get up), se doucher (shower), se coucher (go to bed).'
            ),
            q(
              'Grammar',
              'Nous allons ___ nos amis demain.',
              'Futur proche (aller + infinitive)',
              'We are going to see our friends tomorrow.',
              ['voyons', 'vu', 'voir', 'verrons'],
              2,
              'Spoken French uses "aller + infinitive" (futur proche) constantly for upcoming plans.'
            ),
            q(
              'Grammar',
              'Tu achètes le pain ? Oui, je ___ achète.',
              'Direct object pronoun (le/la/l’)',
              'Are you buying the bread? Yes, I am buying it.',
              ['l’', 'lui', 'en', 'y'],
              0,
              '"le pain" is a masculine direct object → "le", which contracts to "l’" before the vowel of "achète".'
            ),
            q(
              'Vocabulary',
              'pouvoir / vouloir / devoir',
              'Core modal verbs',
              'can / want / must',
              ['know / see / hear', 'can / want / must', 'eat / drink / sleep', 'give / take / buy'],
              1,
              'These three verbs are followed directly by an infinitive: "Je peux venir" (I can come).'
            ),
            q(
              'Meaning',
              'Il faut être patient.',
              'Impersonal obligation: il faut',
              'One must be patient / You have to be patient.',
              ['It is not necessary.', 'We are impatient.', 'One must be patient / You have to be patient.', 'I prefer to wait.'],
              2,
              '"Il faut + infinitive" is the simplest, most natural way to express general necessity.'
            ),
            q(
              'Grammar',
              'Elle habite ___ Paris.',
              'City preposition',
              'She lives in Paris.',
              ['en', 'au', 'dans', 'à'],
              3,
              'Always use "à" for cities: à Paris, à Lyon, à Montréal.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // B1 · INDEPENDENT FRENCH
    // =========================================================================
    {
      name: 'B1 · Independent French',
      tier: 'B1',
      quests: [
        {
          title: 'Imparfait vs. Passé Composé',
          desc: 'Storytelling: background descriptions vs. sudden actions',
          icon: '📖',
          items: [
            q(
              'Grammar',
              'Quand j’___ petit, j’habitais à Lyon.',
              'Imparfait for childhood habits',
              'When I was little, I used to live in Lyon.',
              ['étais', 'ai été', 'serai', 'sois'],
              0,
              'Use the imparfait for ongoing states, descriptions, and repeated past habits ("used to").'
            ),
            q(
              'Meaning',
              'Je lisais quand le téléphone a sonné.',
              'Background (imparfait) + interruption (PC)',
              'I was reading when the phone rang.',
              ['I read after the phone rang.', 'I was reading when the phone rang.', 'I always read when phones ring.', 'The phone kept ringing while I read.'],
              1,
              'Classic narrative pairing: imparfait sets the scene ("was reading"); passé composé delivers the event ("rang").'
            ),
            q(
              'Grammar',
              'Il ___ très beau ce jour-là.',
              'Weather/scene in the past',
              'The weather was very nice that day.',
              ['a fait', 'fera', 'faisait', 'fit'],
              2,
              'Scene-setting details (weather, time, age, mood) almost always take the imparfait.'
            ),
            q(
              'Vocabulary',
              'tout à coup / soudain',
              'Story connector',
              'suddenly',
              ['meanwhile', 'suddenly', 'finally', 'however'],
              1,
              '"tout à coup" almost always signals an upcoming passé composé verb.'
            ),
            q(
              'Grammar',
              'Nous ___ souvent au bord de la mer.',
              'Repeated action (aller)',
              'We used to go to the seaside often.',
              ['sommes allés', 'allons', 'irons', 'allions'],
              3,
              'Frequency words like "souvent" or "toujours" in past narration point to the imparfait.'
            ),
            q(
              'Meaning',
              'Je venais de finir mon travail.',
              'Recent past: venir de + inf.',
              'I had just finished my work.',
              ['I had just finished my work.', 'I was about to start working.', 'I forgot to finish my work.', 'I finished yesterday.'],
              0,
              '"venir de" (present) = just did. "venais de" (imparfait) = had just done.'
            )
          ]
        },
        {
          title: 'The pronouns Y and EN',
          desc: 'Replacing places, quantities, and de/à phrases naturally',
          icon: '🧭',
          items: [
            q(
              'Grammar',
              'Tu vas à Paris ? Oui, j’___ vais demain.',
              'Pronoun y (replaces à + place)',
              'Are you going to Paris? Yes, I am going there tomorrow.',
              ['en', 'y', 'lui', 'le'],
              1,
              '"y" replaces places introduced by à, en, dans, chez, etc. It literally translates to "there" in this context.'
            ),
            q(
              'Grammar',
              'Tu veux du fromage ? Oui, j’___ veux bien.',
              'Pronoun en (replaces de + quantity)',
              'Do you want some cheese? Yes, I would love some.',
              ['y', 'le', 'en', 'lui'],
              2,
              '"en" replaces partitive/indefinite articles (du, de la, des, un/une) and translates to "some" or "of it/them".'
            ),
            q(
              'Meaning',
              'J’en ai trois.',
              'en + exact number',
              'I have three of them.',
              ['I have three of them.', 'I am going there at three.', 'I know three people.', 'I need three more.'],
              0,
              'In French, you CANNOT leave a number hanging without a noun—you must include "en" ("J’en ai trois").'
            ),
            q(
              'Grammar',
              'Je parle à Marie → Je ___ parle.',
              'Indirect object pronoun (lui/leur)',
              'I am speaking to Marie → I am speaking to her.',
              ['la', 'en', 'y', 'lui'],
              3,
              'For people after "à", use "lui" (singular, masc. or fem.) or "leur" (plural), NOT "y".'
            ),
            q(
              'Meaning',
              'On y va ?',
              'Everyday idiom',
              'Shall we go? / Let’s go!',
              ['Where are you?', 'Shall we go? / Let’s go!', 'Are you ready?', 'Let’s stay here.'],
              1,
              'One of the most frequent three-word sentences in spoken French.'
            ),
            q(
              'Grammar',
              'Tu penses à ton avenir ? Oui, j’___ pense souvent.',
              'penser à + thing → y',
              'Do you think about your future? Yes, I think about it often.',
              ['en', 'lui', 'y', 'le'],
              2,
              '"y" also replaces "à + abstract idea/thing" (penser à, réfléchir à).'
            )
          ]
        },
        {
          title: 'Opinions, work & connectors',
          desc: 'Debating ideas clearly with parce que, donc, and pourtant',
          icon: '💬',
          items: [
            q(
              'Meaning',
              'À mon avis, c’est une excellente idée.',
              'Opinion opener',
              'In my opinion, it is an excellent idea.',
              ['I disagree completely.', 'It is a bad idea.', 'In my opinion, it is an excellent idea.', 'No one cares about that.'],
              2,
              'Alternatives: "Selon moi", "D’après moi", "Je trouve que..."'
            ),
            q(
              'Vocabulary',
              'cependant / pourtant',
              'Contrast connectors',
              'however / yet',
              ['therefore / so', 'however / yet', 'because / since', 'moreover / besides'],
              1,
              'Essential B1/B2 connectors to avoid repeating "mais" in every sentence.'
            ),
            q(
              'Grammar',
              'C’est le livre ___ je t’ai parlé.',
              'Relative pronoun: dont (parler de)',
              'That is the book that I told you about.',
              ['qui', 'que', 'où', 'dont'],
              3,
              'Because the verb is "parler DE", use "dont". Use "qui" for subjects, "que" for direct objects.'
            ),
            q(
              'Vocabulary',
              'l’entretien d’embauche',
              'Career vocabulary',
              'the job interview',
              ['the job interview', 'the contract', 'the salary', 'the resume'],
              0,
              'Also know: "le CV", "la lettre de motivation" (cover letter), and "le poste" (the position).'
            ),
            q(
              'Meaning',
              'Bien sûr, je suis tout à fait d’accord.',
              'Strong agreement',
              'Of course, I completely agree.',
              ['I am not sure about that.', 'Of course, I completely agree.', 'I partially disagree.', 'Never mind.'],
              1,
              '"tout à fait" means "completely / absolutely" and is very idiomatic in polite conversation.'
            ),
            q(
              'Vocabulary',
              'par conséquent / donc',
              'Cause & effect',
              'consequently / therefore',
              ['despite that', 'consequently / therefore', 'otherwise', 'nevertheless'],
              1,
              '"donc" is conversational; "par conséquent" elevates written and formal arguments.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // B2 · FLUENT FRENCH
    // =========================================================================
    {
      name: 'B2 · Fluent French',
      tier: 'B2',
      quests: [
        {
          title: 'The Subjunctive (Subjonctif)',
          desc: 'Triggers of necessity, emotion, doubt, and bien que',
          icon: '✨',
          items: [
            q(
              'Grammar',
              'Il faut que tu ___ à l’heure.',
              'Subjunctive of être',
              'You must be on time.',
              ['sois', 'es', 'seras', 'étais'],
              0,
              '"Il faut que" always triggers the subjunctive! Irregular stem of être: que je sois, que tu sois, qu’il soit.'
            ),
            q(
              'Grammar',
              'Bien qu’il ___ fatigué, il continue à travailler.',
              'bien que + subjunctive',
              'Although he is tired, he keeps working.',
              ['est', 'soit', 'sera', 'était'],
              1,
              '"bien que" (although) and "pour que" (so that) are mandatory subjunctive triggers.'
            ),
            q(
              'Meaning',
              'Je suis ravi que vous puissiez venir.',
              'Emotion + subjunctive (pouvoir)',
              'I am delighted that you can come.',
              ['I doubt you will come.', 'I forgot to invite you.', 'I am delighted that you can come.', 'You must leave early.'],
              2,
              'Key irregular subjunctive stems: faire → fasse, aller → aille, pouvoir → puisse, savoir → sache, vouloir → veuille.'
            ),
            q(
              'Grammar',
              'Je ne pense pas qu’il ___ raison.',
              'Negated belief + subjunctive (avoir)',
              'I do not think he is right.',
              ['a', 'aura', 'avait', 'ait'],
              3,
              '"Je pense que" takes indicative, but NEGATED "Je ne pense pas que" introduces doubt → subjunctive ("ait").'
            ),
            q(
              'Grammar',
              'Avant que nous ___ , vérifions les billets.',
              'avant que + subjunctive (partir)',
              'Before we leave, let’s check the tickets.',
              ['partions', 'partons', 'partirons', 'sommes partis'],
              0,
              '"avant que" triggers subjunctive, whereas "après que" officially takes the indicative.'
            ),
            q(
              'Pragmatics',
              'Pourvu qu’il fasse beau !',
              'Expressing a strong wish',
              'Let’s hope the weather is nice!',
              ['Even if it rains.', 'Let’s hope the weather is nice!', 'Because it is sunny.', 'Whenever it is warm.'],
              1,
              '"pourvu que" + subjunctive literally means "provided that / let’s hope that".'
            )
          ]
        },
        {
          title: 'Conditionals & hypotheses',
          desc: 'Si clauses, regrets, and polite diplomatic phrasing',
          icon: '⚖️',
          items: [
            q(
              'Grammar',
              'Si j’avais le temps, je ___ le français tous les jours.',
              'Si + imparfait → conditionnel présent',
              'If I had the time, I would study French every day.',
              ['étudierai', 'étudiais', 'étudierais', 'étudie'],
              2,
              'Never put "conditionnel" inside the "si" clause! Pair "si + imparfait" with "conditionnel présent".'
            ),
            q(
              'Grammar',
              'À ta place, je ___ cette offre.',
              'Giving advice (accepter)',
              'In your place, I would accept this offer.',
              ['accepterais', 'accepte', 'accepterai', 'acceptais'],
              0,
              'Tactful way to recommend action without sounding bossy.'
            ),
            q(
              'Meaning',
              'Si j’avais su, je ne serais pas venu.',
              'Past regret (plus-que-parfait → cond. passé)',
              'If I had known, I would not have come.',
              ['If I know, I won’t come.', 'If I had known, I would not have come.', 'Even though I knew, I came.', 'I wish I could come.'],
              1,
              'Third conditional: "si + plus-que-parfait" → "conditionnel passé".'
            ),
            q(
              'Pragmatics',
              'Pourriez-vous me transmettre le dossier ?',
              'Conditional for politeness',
              'Could you forward me the file?',
              ['You must send the file now.', 'Did you lose the file?', 'Could you forward me the file?', 'Where is the file?'],
              2,
              'Using "Pourriez-vous" or "Auriez-vous" softens professional requests immediately.'
            ),
            q(
              'Grammar',
              'Selon les journaux, le président ___ demain.',
              'Journalistic conditional (arriver)',
              'According to newspapers, the president is allegedly arriving tomorrow.',
              ['arrive', 'arriverait', 'est arrivé', 'arrivait'],
              1,
              'French media use the conditional to report unconfirmed facts ("allegedly / reportedly").'
            ),
            q(
              'Vocabulary',
              'en revanche',
              'Formal contrast',
              'on the other hand / by contrast',
              ['therefore', 'first of all', 'in short', 'on the other hand / by contrast'],
              3,
              'High-scoring B2/C1 connector for essays and presentations.'
            )
          ]
        },
        {
          title: 'Spoken French & fillers',
          desc: 'Understanding real fast speech: bah, du coup, quand même',
          icon: '🎭',
          items: [
            q(
              'Pragmatics',
              'Du coup, on se retrouve à 19h ?',
              'Spoken connector: du coup',
              'So / as a result, are we meeting at 7 PM?',
              ['Actually, let’s cancel.', 'So / as a result, are we meeting at 7 PM?', 'On the other hand, stay home.', 'Never mind.'],
              1,
              'Heard constantly in modern France as a casual equivalent of "donc" (so / consequently).'
            ),
            q(
              'Pragmatics',
              'C’est cher, mais c’est quand même super beau.',
              'quand même = all the same / still',
              'It’s expensive, but it’s still really beautiful.',
              ['It’s cheap and ugly.', 'It’s expensive, so don’t buy it.', 'It’s expensive, but it’s still really beautiful.', 'I don’t care at all.'],
              2,
              '"quand même" expresses concession, surprise, or mild reproach ("come on / still / all the same").'
            ),
            q(
              'Pragmatics',
              'Bah oui, bien sûr !',
              'Discourse filler: bah / ben',
              'Well yeah, of course!',
              ['No, never!', 'Well yeah, of course!', 'Maybe later.', 'I don’t know.'],
              1,
              '"bah" (or "ben") gives thinking time and adds a natural, relaxed tone to answers.'
            ),
            q(
              'Vocabulary',
              'en avoir marre',
              'Everyday colloquial idiom',
              'to be fed up / sick of it',
              ['to be thrilled', 'to be tired out', 'to be hungry', 'to be fed up / sick of it'],
              3,
              'Example: "J’en ai marre de la pluie !" (I’m so sick of the rain!)'
            ),
            q(
              'Pragmatics',
              'Carrément !',
              'Slang/colloquial affirmation',
              'Totally! / Definitely!',
              ['Definitely not!', 'Totally! / Definitely!', 'Maybe.', 'Be careful!'],
              1,
              'Used enthusiastically among friends instead of "absolument".'
            ),
            q(
              'Meaning',
              'N’importe quoi !',
              'Common reaction',
              'Nonsense! / Whatever!',
              ['Whatever you say, I agree.', 'Nonsense! / Whatever!', 'Everything is perfect.', 'Nothing happened.'],
              1,
              'Literally "no matter what"—used to dismiss something absurd or silly.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // C1 · MASTERY & NUANCE
    // =========================================================================
    {
      name: 'C1 · Mastery & nuance',
      tier: 'C1',
      quests: [
        {
          title: 'Idioms & cultural metaphors',
          desc: 'Everyday expressions that unlock native humor and color',
          icon: '🧠',
          items: [
            q(
              'Idiom',
              'Avoir le cafard',
              'Lit: To have the cockroach',
              'To feel down / have the blues',
              ['To be furious', 'To feel down / have the blues', 'To be extremely busy', 'To feel nostalgic'],
              1,
              'Popularized by Baudelaire in Les Fleurs du mal—completely standard in everyday French.'
            ),
            q(
              'Idiom',
              'Poser un lapin à quelqu’un',
              'Lit: To put a rabbit on someone',
              'To stand someone up (not show up)',
              ['To give someone a gift', 'To lie to someone', 'To stand someone up (not show up)', 'To surprise someone'],
              2,
              'Used for dates, friends, or missed meetings without calling.'
            ),
            q(
              'Idiom',
              'Tomber dans les pommes',
              'Lit: To fall into the apples',
              'To faint / pass out',
              ['To fall in love', 'To faint / pass out', 'To make a mistake', 'To trip on the stairs'],
              1,
              'A classic whimsical French idiom unrelated to actual fruit.'
            ),
            q(
              'Idiom',
              'Couper les cheveux en quatre',
              'Lit: To cut hairs into four',
              'To split hairs / overanalyze tiny details',
              ['To get a haircut', 'To solve a puzzle', 'To split hairs / overanalyze tiny details', 'To act quickly'],
              2,
              'Great for meetings when a discussion gets bogged down in minutiae.'
            ),
            q(
              'Idiom',
              'C’est la goutte d’eau qui fait déborder le vase.',
              'Lit: The drop of water that overflows the vase',
              'That is the last straw.',
              ['That was very refreshing.', 'That is a minor detail.', 'That solves everything.', 'That is the last straw.'],
              3,
              'Direct equivalent of the English "straw that broke the camel’s back."'
            ),
            q(
              'Idiom',
              'Mettre les pieds dans le plat',
              'Lit: To put one’s feet in the dish',
              'To put one’s foot in one’s mouth / be tactless',
              ['To put one’s foot in one’s mouth / be tactless', 'To cook a great meal', 'To dance awkwardly', 'To arrive early'],
              0,
              'Used when someone blurts out an awkward truth or taboo topic.'
            )
          ]
        },
        {
          title: 'Formal discourse & passive',
          desc: 'Executive phrasing, nuance, and academic precision',
          icon: '📰',
          items: [
            q(
              'Vocabulary',
              'mettre en œuvre',
              'C1 verb phrase',
              'to implement / put into effect',
              ['to postpone', 'to implement / put into effect', 'to criticize', 'to abandon'],
              1,
              'Used in policy, business, and engineering contexts ("mettre en œuvre une stratégie").'
            ),
            q(
              'Vocabulary',
              'remettre en question',
              'C1 analytical phrase',
              'to call into question / challenge',
              ['to accept blindly', 'to summarize', 'to call into question / challenge', 'to confirm'],
              2,
              'Example: "Cette étude remet en question nos hypothèses."'
            ),
            q(
              'Meaning',
              'Force est de constater que la situation évolue.',
              'Formal rhetorical opener',
              'One cannot help but note that the situation is evolving.',
              ['Nobody knows what happened.', 'One cannot help but note that the situation is evolving.', 'The situation has stopped changing.', 'We refused to observe it.'],
              1,
              'Polished C1/C2 essay opener meaning "it must be acknowledged that..."'
            ),
            q(
              'Vocabulary',
              'néanmoins / toutefois',
              'Elevated contrast',
              'nevertheless / nonetheless',
              ['consequently', 'furthermore', 'previously', 'nevertheless / nonetheless'],
              3,
              'Essential for articulating nuanced counterarguments without sounding repetitive.'
            ),
            q(
              'Meaning',
              'L’accord a été signé à l’unanimité.',
              'Passive voice + adverbial',
              'The agreement was signed unanimously.',
              ['The agreement was signed unanimously.', 'The agreement was rejected.', 'Only half signed the agreement.', 'The agreement is still pending.'],
              0,
              'Standard formal reporting register seen in Le Monde and AFP.'
            ),
            q(
              'Vocabulary',
              'incontournable',
              'C1 adjective',
              'essential / unmissable',
              ['avoidable', 'essential / unmissable', 'controversial', 'outdated'],
              1,
              'Literally "cannot be bypassed." Used for books, restaurants, software, and trends.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // C2 · NEAR-NATIVE & STYLISTIC MASTERY
    // =========================================================================
    {
      name: 'C2 · Near-native & stylistic mastery',
      tier: 'C2',
      quests: [
        {
          title: 'Litotes, irony & understatement',
          desc: 'Subtle criticism, dry wit, and reading between the lines',
          icon: '🎩',
          items: [
            q(
              'Pragmatics',
              'Ce n’est pas piqué des hannetons.',
              'Lit: Not bitten by June bugs',
              'That is remarkably good / top-notch.',
              ['That is completely ruined.', 'That is remarkably good / top-notch.', 'That is quite boring.', 'That is overpriced.'],
              1,
              'Playful, distinctly French idiom used to praise something clever or well-executed.'
            ),
            q(
              'Pragmatics',
              'Ce projet n’est pas dénué d’intérêt.',
              'Litotes (double negative)',
              'This project is actually quite interesting (understated).',
              ['This project has zero value.', 'This project is actually quite interesting (understated).', 'This project is canceled.', 'This project is illegal.'],
              1,
              'French literary and academic prose loves litotes—saying "not devoid of interest" to convey measured approval.'
            ),
            q(
              'Idiom',
              'C’est bonnet blanc et blanc bonnet.',
              'Lit: White cap and cap white',
              'Six of one, half a dozen of the other (no real difference).',
              ['A huge improvement.', 'Six of one, half a dozen of the other (no real difference).', 'Complete chaos.', 'A total reversal.'],
              1,
              'Dry way to dismiss two ostensibly different options as identical.'
            ),
            q(
              'Vocabulary',
              's’avérer',
              'C2 verb',
              'to turn out to be / prove to be',
              ['to vanish', 'to hesitate', 'to turn out to be / prove to be', 'to exaggerate'],
              2,
              'Note: avoid the redundancy "s’avérer vrai"—"s’avérer" already carries the sense of proving true.'
            ),
            q(
              'Meaning',
              'Il va sans dire que nous soutenons cette démarche.',
              'High-register certainty',
              'It goes without saying that we support this initiative.',
              ['It is uncertain whether we support it.', 'It goes without saying that we support this initiative.', 'We quietly oppose this step.', 'Please explain this step again.'],
              1,
              'Polished diplomatic phrasing.'
            ),
            q(
              'Vocabulary',
              'inéluctable',
              'Elevated adjective',
              'inescapable / inevitable',
              ['unlikely', 'optional', 'inescapable / inevitable', 'reversible'],
              2,
              'Stronger and more literary than "inévitable."'
            )
          ]
        },
        {
          title: 'Literary syntax & precision',
          desc: 'Subtle distinctions, concessives, and elevated register',
          icon: '✒️',
          items: [
            q(
              'Grammar',
              'Quoi qu’il en soit, nous devons avancer.',
              'Concessive idiom (subjunctive)',
              'Be that as it may / In any case, we must move forward.',
              ['Because of that, we should stop.', 'Be that as it may / In any case, we must move forward.', 'Whatever he says is wrong.', 'If only we had more time.'],
              1,
              'Watch the spelling: "quoi que" (two words, "whatever") vs. "quoique" (one word, "although").'
            ),
            q(
              'Vocabulary',
              'corroborer vs. infirmer',
              'Analytical verbs',
              'to corroborate/confirm vs. to refute/invalidate',
              ['to corroborate/confirm vs. to refute/invalidate', 'to summarize vs. to expand', 'to postpone vs. to accelerate', 'to draft vs. to publish'],
              0,
              'Precision pair for scientific, legal, and investigative writing.'
            ),
            q(
              'Meaning',
              'À peine était-il arrivé qu’il a fallu repartir.',
              'Inversion after à peine',
              'Hardly had he arrived when we had to leave again.',
              ['He arrived long before we left.', 'Hardly had he arrived when we had to leave again.', 'He refused to leave after arriving.', 'He stayed all weekend.'],
              1,
              'Sentence-initial "à peine" triggers literary subject-verb inversion ("était-il").'
            ),
            q(
              'Vocabulary',
              'le bien-fondé',
              'Formal noun',
              'the validity / soundness / merits',
              ['the loophole', 'the validity / soundness / merits', 'the deadline', 'the budget'],
              1,
              'Classic phrase: "contester le bien-fondé d’une décision" (to challenge the merits of a decision).'
            ),
            q(
              'Grammar',
              'Si tant est qu’il ait eu le choix...',
              'C2 concessive structure',
              'Assuming / If indeed he even had a choice...',
              ['Because he always had a choice...', 'Assuming / If indeed he even had a choice...', 'He definitely chose freely...', 'Neither option existed...'],
              1,
              '"si tant est que" + subjunctive signals sharp analytical skepticism.'
            ),
            q(
              'Vocabulary',
              'laconique',
              'Stylistic adjective',
              'laconic / terse / sparing of words',
              ['verbose', 'melodramatic', 'laconic / terse / sparing of words', 'ambiguous'],
              2,
              'Describes a brief, dry, or understated reply.'
            )
          ]
        }
      ]
    }
  ];

  const mapNodes = [];
  const EXTRA = [];
  regions[4].quests.push({"title": "Debate & nuance", "desc": "Conceding, qualifying and arguing a point", "icon": "⚖️", "items": [{"type": "Vocabulary", "text": "néanmoins", "secondary": "formal connector", "translation": "nevertheless", "opts": ["nevertheless", "therefore", "meanwhile", "likewise"], "correct": 0, "explain": "A formal way to say “however”."}, {"type": "Vocabulary", "text": "d’ailleurs", "secondary": "connector", "translation": "besides", "opts": ["besides", "elsewhere", "otherwise", "at last"], "correct": 0, "explain": "Adds a supporting point."}, {"type": "Vocabulary", "text": "un enjeu", "secondary": "noun, masculine", "translation": "what is at stake", "opts": ["what is at stake", "a game", "a commitment", "a setback"], "correct": 0, "explain": "“Les enjeux” are the stakes of an issue."}, {"type": "Grammar", "text": "Bien qu’il ___ tard, nous continuons.", "secondary": "bien que + mood", "translation": "Although it is late, we are carrying on.", "opts": ["soit", "est", "sera", "était"], "correct": 0, "explain": "“Bien que” takes the subjunctive."}, {"type": "Grammar", "text": "Quoi que vous ___, je vous soutiendrai.", "secondary": "quoi que + mood", "translation": "Whatever you do, I will support you.", "opts": ["fassiez", "faites", "ferez", "faisiez"], "correct": 0, "explain": "“Quoi que” takes the subjunctive."}, {"type": "Meaning", "text": "Cela dit, la question reste ouverte.", "secondary": "debating", "translation": "That said, the question remains open.", "opts": ["That said, the question remains open.", "He said the question was closed.", "Say that again, please.", "The question has been answered."], "correct": 0, "explain": "“Cela dit” introduces a reservation."}]});
  regions[5].quests.push({"title": "Proverbs & wordplay", "desc": "Well-known sayings with figurative meanings", "icon": "🦊", "items": [{"type": "Vocabulary", "text": "Petit à petit, l’oiseau fait son nid.", "secondary": "proverb", "translation": "Little by little, progress is made.", "opts": ["Little by little, progress is made.", "The early bird gets the worm.", "Birds of a feather flock together.", "There is no place like home."], "correct": 0, "explain": "Literally: little by little the bird builds its nest."}, {"type": "Vocabulary", "text": "Il ne faut pas vendre la peau de l’ours avant de l’avoir tué.", "secondary": "proverb", "translation": "Don’t count your chickens before they hatch.", "opts": ["Don’t count your chickens before they hatch.", "Never wake a sleeping dog.", "Look before you leap.", "All that glitters is not gold."], "correct": 0, "explain": "Literally: don’t sell the bear’s skin before killing it."}, {"type": "Vocabulary", "text": "Chat échaudé craint l’eau froide.", "secondary": "proverb", "translation": "Once bitten, twice shy.", "opts": ["Once bitten, twice shy.", "Curiosity killed the cat.", "Still waters run deep.", "When the cat is away, the mice play."], "correct": 0, "explain": "Literally: a scalded cat fears cold water."}, {"type": "Vocabulary", "text": "L’habit ne fait pas le moine.", "secondary": "proverb", "translation": "Don’t judge by appearances.", "opts": ["Don’t judge by appearances.", "Practice makes perfect.", "Silence is golden.", "Better late than never."], "correct": 0, "explain": "Literally: the habit does not make the monk."}, {"type": "Meaning", "text": "Il a posé un lapin à son ami.", "secondary": "idiomatic", "translation": "He stood his friend up.", "opts": ["He stood his friend up.", "He gave his friend a rabbit.", "He played a trick with his friend.", "He asked his friend a hard question."], "correct": 0, "explain": "“Poser un lapin” means to fail to show up."}, {"type": "Meaning", "text": "Les carottes sont cuites.", "secondary": "idiomatic", "translation": "It’s all over.", "opts": ["It’s all over.", "Dinner is ready.", "The plan is working.", "Things are heating up."], "correct": 0, "explain": "Said when nothing more can be done."}]});
  const tierDone = (s, ri) => regions[ri].quests.every((_, qi) => s.completed.includes(`${ri}-${qi}`));
  const questCount = regions.reduce((total, region) => total + region.quests.length, 0);

  const achievements = [
    { id: 'first', icon: 'sprout', label: 'First step', check: s => s.completed.length >= 1 },
    { id: 'a1_done', icon: 'compass', label: 'A1 Foundations', check: s => tierDone(s, 0) },
    { id: 'a2_done', icon: 'train', label: 'A2 Everyday Speaker', check: s => tierDone(s, 1) },
    { id: 'b1_done', icon: 'chat', label: 'B1 Independent', check: s => tierDone(s, 2) },
    { id: 'b2_done', icon: 'sparkles', label: 'B2 Fluent', check: s => tierDone(s, 3) },
    { id: 'c1_done', icon: 'gate', label: 'C1 Master', check: s => tierDone(s, 4) },
    { id: 'all', icon: 'crown', label: 'C2 Complete', check: s => s.completed.length >= questCount },
    { id: 'perfect', icon: 'trophy', label: 'Perfection', check: s => s.perfects >= 1 }
  ];

  const tierColors = {
    A1: '#73d6a0',
    A2: '#f2bd61',
    B1: '#5fa8f5',
    B2: '#b388eb',
    C1: '#f27979',
    C2: '#e5a93c'
  };

  return {
    id: 'fr',
    language: 'fr-FR',
    languageName: 'French',
    ttsLang: 'fr-FR',
    testText: 'Bonjour, bienvenue dans French Quest !',
    regions,
    mapNodes,
    EXTRA,
    q,
    achievements,
    tierColors
  };
})();
