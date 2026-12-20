window.Q_CONTENT_PACKS = window.Q_CONTENT_PACKS || {};
window.Q_CONTENT_PACKS.de = (() => {
  const q = (type, text, secondary, translation, opts, correct, explain) => ({
    type,
    text,
    secondary,
    translation,
    opts,
    correct,
    explain
  });

  const conjugationItems = [
    ["Ich ___ (sein) müde.", "sein · present tense", "I am tired.", ["bin", "ist", "sind", "seid"], 0, "Ich bin = I am. The verb sein changes with the subject."],
    ["Du ___ (haben) Zeit.", "haben · present tense", "You have time.", ["hast", "hat", "haben", "habt"], 0, "Du hast = you have. Use hast with du."],
    ["Er ___ (gehen) nach Hause.", "gehen · present tense", "He is going home.", ["geht", "gehst", "gehen", "geht ihr"], 0, "Er geht = he goes. The ending is -t for er/sie/es."],
    ["Wir ___ (sein) schön.", "sein · present tense", "We are beautiful.", ["sind", "seid", "bin", "ist"], 0, "Wir sind = we are. Use sind with wir."],
    ["Ihr ___ (haben) Hunger.", "haben · present tense", "You all are hungry.", ["habt", "haben", "hast", "hat"], 0, "Ihr habt = you all have. Use habt with ihr."],
    ["Sie ___ (kommen) morgen.", "kommen · present tense", "They are coming tomorrow.", ["kommen", "kommst", "kommt", "komm"], 0, "Sie kommen = they are coming. Use kommen with sie plural."],
    ["Ich ___ (machen) die Hausaufgaben.", "machen · present tense", "I do my homework.", ["mache", "machst", "macht", "machen"], 0, "Ich mache = I do. Regular verbs take -e with ich."],
    ["Du ___ (lernen) Deutsch.", "lernen · present tense", "You learn German.", ["lerne", "lernst", "lernt", "lernen"], 0, "Du lernst = you learn. Use -st with du."],
    ["Er ___ (arbeiten) heute.", "arbeiten · present tense", "He works today.", ["arbeite", "arbeitet", "arbeiten", "arbeitet ihr"], 0, "Er arbeitet = he works. Verbs ending in -t add -et."],
    ["Wir ___ (spielen) Fußball.", "spielen · present tense", "We play football.", ["spielen", "spielt", "spielst", "spiel"], 0, "Wir spielen = we play. Use the infinitive form with wir."],
    ["Ihr ___ (wohnen) in Berlin.", "wohnen · present tense", "You all live in Berlin.", ["wohnt", "wohne", "wohnen", "wohnst"], 0, "Ihr wohnt = you all live. Use -t with ihr."],
    ["Sie ___ (trinken) Wasser.", "trinken · present tense", "They drink water.", ["trinken", "trinkst", "trinkt", "trink"], 0, "Sie trinken = they drink. Use trinken with sie plural."],
    ["Ich ___ (essen) ein Brot.", "essen · present tense", "I eat bread.", ["esse", "isst", "isst du", "essen"], 0, "Ich esse = I eat. Essen changes to isst with er/sie/es."],
    ["Du ___ (fahren) mit dem Bus.", "fahren · present tense", "You travel by bus.", ["fährst", "fährt", "fahren", "fahrt"], 0, "Du fährst = you travel. Fahren has an umlaut with du/er."],
    ["Er ___ (lesen) ein Buch.", "lesen · present tense", "He reads a book.", ["liest", "liest du", "lesen", "liest ihr"], 0, "Er liest = he reads. Lesen changes to liest with er/sie/es."],
    ["Sie ___ (schlafen) schon.", "schlafen · present tense", "They are already sleeping.", ["schlafen", "schläft", "schläfst", "schlaft"], 0, "Sie schlafen = they sleep. Use schlafen with sie plural."],
    ["Ich ___ (sehen) den Bahnhof.", "sehen · present tense", "I see the train station.", ["sehe", "sieht", "sehen", "seht"], 0, "Ich sehe = I see. Sehen takes -e with ich."],
    ["Du ___ (geben) mir das Buch.", "geben · present tense", "You give me the book.", ["gibst", "gibt", "geben", "gebt"], 0, "Du gibst = you give. Geben changes to gib with du/er."],
    ["Er ___ (nehmen) den Zug.", "nehmen · present tense", "He takes the train.", ["nimmt", "nimmst", "nehmen", "nehmt"], 0, "Er nimmt = he takes. Nehmen changes to nimmt with er/sie/es."],
    ["Wir ___ (sprechen) Deutsch.", "sprechen · present tense", "We speak German.", ["sprechen", "spricht", "sprichst", "sprecht"], 0, "Wir sprechen = we speak. Use sprechen with wir."],
    ["Ihr ___ (helfen) mir.", "helfen · present tense", "You all help me.", ["helft", "helfen", "hilfst", "hilft"], 0, "Ihr helft = you all help. Helfen takes -t with ihr."],
    ["Ich ___ (werden) müde.", "werden · present tense", "I am becoming tired.", ["werde", "wirst", "wird", "werden"], 0, "Ich werde = I am becoming. Werden is irregular."],
    ["Du ___ (müssen) jetzt gehen.", "müssen · modal verb", "You have to go now.", ["musst", "muss", "müssen", "müsst"], 0, "Du musst = you have to. Müssen changes to muss with du."],
    ["Er ___ (können) gut schwimmen.", "können · modal verb", "He can swim well.", ["kann", "kannst", "können", "könnt"], 0, "Er kann = he can. Können changes to kann with er/sie/es."],
    ["Sie ___ (wollen) nach Hause gehen.", "wollen · modal verb", "They want to go home.", ["wollen", "will", "willst", "wollt"], 0, "Sie wollen = they want. Use wollen with sie plural."],
    ["Ich ___ (dürfen) hier parken?", "dürfen · modal verb", "May I park here?", ["darf", "darfst", "dürfen", "dürft"], 0, "Ich darf = I may. Dürfen changes to darf with ich/er."],
    ["Gestern ___ ich ins Kino gegangen.", "gehen · perfect tense", "I went to the cinema yesterday.", ["bin", "ist", "sind", "seid"], 0, "Gestern bin ich ... gegangen. Gehen uses sein in the perfect tense."],
    ["Wir ___ gestern einen Film gesehen.", "sehen · perfect tense", "We saw a film yesterday.", ["haben", "hat", "hast", "habt"], 0, "Wir haben ... gesehen. Sehen uses haben in the perfect tense."],
    ["Er ___ gestern krank.", "sein · simple past", "He was sick yesterday.", ["war", "waren", "wart", "wart ihr"], 0, "Er war = he was. Sein has irregular simple-past forms."],
    ["Sie ___ gestern spät.", "kommen · simple past", "They came late yesterday.", ["kam", "kamen", "kommst", "kommt"], 0, "Sie kam = she/he came. Kommen has the simple-past form kam."],
    ["Ich ___ den Film.", "sehen · simple past", "I saw the film.", ["sah", "sahst", "sahen", "saht"], 0, "Ich sah = I saw. Sehen has the simple-past form sah."],
    ["Du ___ einen Apfel.", "essen · simple past", "You ate an apple.", ["aß", "isst", "aßen", "aßt"], 0, "Du aß = you ate. Essen has the simple-past form aß."],
    ["Wir ___ ein Buch.", "lesen · simple past", "We read a book.", ["lasen", "las", "lest", "lasst"], 0, "Wir lasen = we read. Lesen has the simple-past form lasen."],
    ["Ich ___ morgen nach Berlin gehen.", "werden · future tense", "I am going to Berlin tomorrow.", ["werde", "wirst", "wird", "werden"], 0, "Ich werde ... gehen. Werden + infinitive expresses the future."],
    ["Du ___ morgen Zeit haben?", "haben · future tense", "Will you have time tomorrow?", ["wirst", "wird", "werden", "werdet"], 0, "Du wirst ... haben. Use wirst with du in the future tense."],
    ["Ich ___ mich die Hände.", "sich waschen · reflexive verb", "I wash my hands.", ["wasche", "wäscht", "wäscht du", "waschen"], 0, "Ich wasche mich = I wash myself. Reflexive verbs use mich with ich."],
    ["Du ___ früh auf.", "aufstehen · separable verb", "You get up early.", ["stehst", "steht", "stehen", "steht ihr"], 0, "Du stehst früh auf. Aufstehen is separable: stehst ... auf."],
    ["Er ___ mich an.", "anrufen · separable verb", "He calls me.", ["ruft", "rufst", "rufen", "ruft ihr"], 0, "Er ruft mich an. Anrufen is separable: ruft ... an."]
  ].map(([text, secondary, translation, opts, correct, explain]) => q('Conjugation', text, secondary, translation, opts, correct, explain));

  const regions = [
    // =========================================================================
    // A1 · GERMAN BASICS
    // =========================================================================
    {
      name: 'A1 · German basics',
      tier: 'A1',
      quests: [
        {
          title: 'Greetings & people',
          desc: 'Everyday introductions, pronouns, and polite phrases',
          icon: '👋',
          items: [
            q(
              'Meaning',
              'Hallo, wie geht es dir?',
              'Informal greeting',
              'Hello, how are you?',
              ['Goodbye!', 'Hello, how are you?', 'I am tired.', 'See you tomorrow.'],
              1,
              '"Wie geht es dir?" is the informal way to ask "How are you?" Use "Ihnen" instead of "dir" for formal situations.'
            ),
            q(
              'Meaning',
              'Wie heißen Sie?',
              'Formal (Sie)',
              'What is your name?',
              ['Where do you live?', 'How old are you?', 'What is your name?', 'Where are you from?'],
              2,
              'Use "Sie" with strangers, elders, or in professional settings. The informal version is "Wie heißt du?"'
            ),
            q(
              'Vocabulary',
              'der Lehrer / die Lehrerin',
              'pl. die Lehrer',
              'the teacher',
              ['the student', 'the doctor', 'the driver', 'the teacher'],
              3,
              'German nouns carry gender: "der Lehrer" (male teacher) and "die Lehrerin" (female teacher).'
            ),
            q(
              'Vocabulary',
              'Entschuldigung',
              'en-SHOOL-dee-goong',
              'excuse me / sorry',
              ['excuse me / sorry', 'you are welcome', 'good night', 'nice to meet you'],
              0,
              'One of the most useful words in German—use it to apologize, interrupt politely, or get someone’s attention.'
            ),
            q(
              'Meaning',
              'Ich komme aus den USA.',
              'kommen + aus',
              'I come from the USA.',
              ['I live in the USA.', 'I come from the USA.', 'I am going to the USA.', 'I like the USA.'],
              1,
              'Most countries take no article ("aus Deutschland"), but plural countries like "die USA" take the dative plural "den".'
            ),
            q(
              'Meaning',
              'Freut mich!',
              'Short for: Es freut mich.',
              'Nice to meet you!',
              ['Take care!', 'See you later!', 'Nice to meet you!', 'Good luck!'],
              2,
              'Literally "Pleases me!" It is the standard response when being introduced to someone.'
            )
          ]
        },
        {
          title: 'Daily life & food',
          desc: 'Eating, drinking, numbers, and ordering politely',
          icon: '☕',
          items: [
            q(
              'Vocabulary',
              'das Wasser',
              'neuter noun',
              'the water',
              ['the bread', 'the milk', 'the water', 'the coffee'],
              2,
              'Always learn German nouns with their article (der/die/das). "Wasser" is neuter (das).'
            ),
            q(
              'Vocabulary',
              'die Rechnung',
              'pl. die Rechnungen',
              'the bill / check',
              ['the menu', 'the bill / check', 'the waiter', 'the tip'],
              1,
              'At a restaurant, say "Die Rechnung, bitte!" or "Zahlen, bitte!" to ask for the bill.'
            ),
            q(
              'Grammar',
              'Ich ___ einen Kaffee.',
              'Verb: trinken',
              'I drink / am drinking a coffee.',
              ['trinkst', 'trinkt', 'trinken', 'trinke'],
              3,
              'First-person singular ("ich") regularly ends in -e: ich trinke.'
            ),
            q(
              'Meaning',
              'Ich hätte gern ein Brot.',
              'Polite ordering: hätte gern',
              'I would like a loaf of bread.',
              ['I would like a loaf of bread.', 'I already bought bread.', 'I do not eat bread.', 'Do you have bread?'],
              0,
              '"Ich hätte gern..." (I would like) is far more polite than "Ich will..." (I want).'
            ),
            q(
              'Vocabulary',
              'der Apfel',
              'pl. die Äpfel',
              'the apple',
              ['the pear', 'the orange', 'the banana', 'the apple'],
              3,
              'Notice the umlaut shift in the plural: der Apfel → die Äpfel.'
            ),
            q(
              'Meaning',
              'Es kostet zwölf Euro.',
              '12 = zwölf',
              'It costs twelve euros.',
              ['It costs twenty euros.', 'It costs twelve euros.', 'It costs two euros.', 'It costs fourteen euros.'],
              1,
              'Numbers 1–12 are unique in German: elf (11), zwölf (12). Twenty is zwanzig.'
            )
          ]
        },
        {
          title: 'Core grammar & time',
          desc: 'Telling time, V2 word order, and basic verbs',
          icon: '🕒',
          items: [
            q(
              'Grammar',
              'Heute ___ ich nach Berlin.',
              'V2 Word Order Rule',
              'Today I am going to Berlin.',
              ['fahre', 'fährt', 'fahren', 'fährst'],
              0,
              'In main clauses, the conjugated verb MUST sit in the 2nd position. Since "Heute" is 1st, "fahre" takes 2nd, pushing "ich" to 3rd.'
            ),
            q(
              'Meaning',
              'Es ist halb drei.',
              'German time rule',
              'It is 2:30.',
              ['It is 3:30.', 'It is 2:30.', 'It is 3:15.', 'It is 2:45.'],
              1,
              'Careful! "halb" looks toward the UPCOMING hour. "halb drei" = halfway to three = 2:30.'
            ),
            q(
              'Vocabulary',
              'morgen / gestern',
              'Time expressions',
              'tomorrow / yesterday',
              ['today / tonight', 'soon / later', 'tomorrow / yesterday', 'morning / evening'],
              2,
              'Lowercase "morgen" means tomorrow; capitalized "der Morgen" means the morning.'
            ),
            q(
              'Grammar',
              'Ich ___ müde und ___ einen Tee.',
              'sein / haben',
              'I am tired and have a tea.',
              ['bin / habe', 'bist / hast', 'ist / hat', 'sind / haben'],
              0,
              'The two most critical irregular verbs: sein (ich bin) and haben (ich habe).'
            ),
            q(
              'Meaning',
              'Hast du Zeit?',
              'Yes/No question order',
              'Do you have time?',
              ['What time is it?', 'Do you have time?', 'Where are you going?', 'Are you late?'],
              1,
              'To form a Yes/No question in German, simply put the conjugated verb in position 1.'
            ),
            q(
              'Vocabulary',
              'das Haus',
              'pl. die Häuser',
              'the house',
              ['the school', 'the shop', 'the hotel', 'the house'],
              3,
              'Many one-syllable neuter nouns form plurals with umlaut + -er (Haus → Häuser).'
            )
          ]
        },
        {
          title: 'Conjugation Lab',
          desc: 'Present-tense verbs with sein, haben, gehen, and kommen',
          icon: '🔀',
          sessionSize: 12,
          items: conjugationItems,
        }
      ]
    },

    // =========================================================================
    // A2 · EVERYDAY GERMAN
    // =========================================================================
    {
      name: 'A2 · Everyday German',
      tier: 'A2',
      quests: [
        {
          title: 'Work, study & modal verbs',
          desc: 'Expressing ability, obligation, and preferences',
          icon: '📚',
          items: [
            q(
              'Grammar',
              'Ich ___ gut Deutsch sprechen.',
              'Modal verb: können',
              'I can speak German well.',
              ['kann', 'kannst', 'können', 'muss'],
              0,
              'Modal verbs kick the second verb (infinitive) to the very end of the sentence: "Ich kann ... sprechen."'
            ),
            q(
              'Meaning',
              'Du musst heute nicht arbeiten.',
              'nicht müssen ≠ must not',
              'You do not have to work today.',
              ['You must not work today.', 'You cannot work today.', 'You do not have to work today.', 'You want to work today.'],
              2,
              'False friend! "nicht müssen" means "don’t have to". To say "must not / not allowed", use "nicht dürfen".'
            ),
            q(
              'Vocabulary',
              'die Erfahrung',
              'pl. die Erfahrungen',
              'the experience',
              ['the office', 'the experience', 'the meeting', 'the salary'],
              1,
              'Nouns ending in -ung are always feminine (die) and form their plural with -en.'
            ),
            q(
              'Grammar',
              'Ich kaufe ___ Tisch.',
              'Accusative case (der → den)',
              'I am buying the table.',
              ['der', 'dem', 'des', 'den'],
              3,
              '"der Tisch" is the direct object (accusative case). Only masculine articles change in the accusative: der → den.'
            ),
            q(
              'Meaning',
              'Kannst du mir helfen?',
              'helfen + Dative',
              'Can you help me?',
              ['Can you help me?', 'Can I help you?', 'Do you need help?', 'Who helped you?'],
              0,
              'Certain verbs like "helfen" (to help) and "danken" (to thank) always trigger the dative case (ich → mir).'
            ),
            q(
              'Vocabulary',
              'der Termin',
              'pl. die Termine',
              'the appointment',
              ['the calendar', 'the exam', 'the appointment', 'the desk'],
              2,
              'In Germany, "einen Termin vereinbaren" (to make an appointment) is essential for doctors, offices, and banks.'
            )
          ]
        },
        {
          title: 'Travel & directions',
          desc: 'Public transit, tickets, and navigating cities',
          icon: '🚆',
          items: [
            q(
              'Vocabulary',
              'der Bahnhof',
              'pl. die Bahnhöfe',
              'the train station',
              ['the airport', 'the train station', 'the subway', 'the bus stop'],
              1,
              'Compound noun: die Bahn (railway) + der Hof (yard). The final noun determines the gender.'
            ),
            q(
              'Meaning',
              'Wo muss ich umsteigen?',
              'Separable verb: umsteigen',
              'Where do I have to transfer / change trains?',
              ['When does the train arrive?', 'How much is a ticket?', 'Where do I have to transfer / change trains?', 'Is this seat taken?'],
              2,
              '"umsteigen" (to transfer), "einsteigen" (to board), and "aussteigen" (to get off) are core travel verbs.'
            ),
            q(
              'Grammar',
              'Ich fahre ___ Berlin.',
              'Preposition for cities/countries',
              'I am going to Berlin.',
              ['zu', 'in', 'nach', 'auf'],
              2,
              'Use "nach" for cities and neuter countries without articles. Use "in" for countries with articles (in die Schweiz).'
            ),
            q(
              'Vocabulary',
              'die Verspätung',
              'haben + Verspätung',
              'the delay',
              ['the platform', 'the ticket', 'the seat', 'the delay'],
              3,
              'Common DB announcement: "Der Zug hat zwanzig Minuten Verspätung." (The train is 20 minutes delayed.)'
            ),
            q(
              'Meaning',
              'Gehen Sie geradeaus und dann links.',
              'Imperative (Sie)',
              'Go straight ahead and then left.',
              ['Go straight ahead and then left.', 'Turn right at the corner.', 'Cross the street now.', 'Wait at the station.'],
              0,
              'Directions basics: geradeaus (straight), links (left), rechts (right).'
            ),
            q(
              'Vocabulary',
              'das Gleis',
              'pl. die Gleise',
              'the platform / track',
              ['the suitcase', 'the platform / track', 'the departure', 'the arrival'],
              1,
              'Abfahrt = departure, Ankunft = arrival, Gleis = platform/track.'
            )
          ]
        },
        {
          title: 'Talking about the past',
          desc: 'Perfekt tense, haben vs. sein, and separable verbs',
          icon: '⏪',
          items: [
            q(
              'Grammar',
              'Ich habe gestern ein Buch ___.',
              'Perfekt of lesen',
              'I read a book yesterday.',
              ['gelesen', 'gelest', 'lesen', 'las'],
              0,
              'Spoken German strongly prefers the Perfekt tense (haben/sein + past participle at the end of the sentence).'
            ),
            q(
              'Grammar',
              'Wir ___ nach München geflogen.',
              'Motion verb: haben vs. sein',
              'We flew to Munich.',
              ['haben', 'sind', 'werden', 'hatten'],
              1,
              'Verbs indicating movement from A to B or a change of state (gehen, fahren, fliegen, aufstehen) use "sein" in Perfekt.'
            ),
            q(
              'Meaning',
              'Ich habe eingekauft.',
              'Separable: einkaufen',
              'I went shopping / bought groceries.',
              ['I cooked dinner.', 'I called my friend.', 'I went shopping / bought groceries.', 'I cleaned the house.'],
              2,
              'For separable verbs, the "ge-" slides right between the prefix and the stem: ein-ge-kauft.'
            ),
            q(
              'Meaning',
              'Letztes Jahr war ich in Wien.',
              'Präteritum of sein',
              'Last year I was in Vienna.',
              ['Next year I am going to Vienna.', 'Last year I was in Vienna.', 'I live in Vienna.', 'I moved to Vienna.'],
              1,
              'Even in spoken German, "sein" (war) and "haben" (hatte) are used in the simple past (Präteritum) instead of Perfekt.'
            ),
            q(
              'Vocabulary',
              'vorgestern',
              'Two days ago',
              'the day before yesterday',
              ['the day after tomorrow', 'last week', 'earlier today', 'the day before yesterday'],
              3,
              'Pair these up: vorgestern (day before yesterday) and übermorgen (day after tomorrow).'
            ),
            q(
              'Grammar',
              'Er hat das Fenster ___.',
              'Separable: aufmachen',
              'He opened the window.',
              ['aufgemacht', 'geaufmacht', 'aufmachen', 'gemacht auf'],
              0,
              '"aufmachen" (to open) becomes "aufgemacht". Its opposite is "zumachen" (to close) → zugemacht.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // B1 · INDEPENDENT GERMAN
    // =========================================================================
    {
      name: 'B1 · Independent German',
      tier: 'B1',
      quests: [
        {
          title: 'Opinions & connectors',
          desc: 'Building complex sentences with weil, dass, and obwohl',
          icon: '💬',
          items: [
            q(
              'Grammar',
              'Ich lerne Deutsch, weil es mir Spaß ___.',
              'Nebensatz (Subordinate clause)',
              'I learn German because it is fun for me.',
              ['macht', 'mache', 'machen', 'gemacht'],
              0,
              'Subordinating conjunctions (weil, dass, obwohl, wenn) kick the conjugated verb to the VERY END of the clause.'
            ),
            q(
              'Meaning',
              'Obwohl es regnet, gehen wir spazieren.',
              'obwohl = although',
              'Although it is raining, we are going for a walk.',
              ['Because it is raining, we stay home.', 'Although it is raining, we are going for a walk.', 'If it rains, we will go out.', 'Before it rains, let us walk.'],
              1,
              'Notice the "verb-comma-verb" pattern when starting with a subordinate clause: "...regnet, gehen..."'
            ),
            q(
              'Grammar',
              'Ich war müde, ___ bin ich früh schlafen gegangen.',
              'Adverbial connector',
              'I was tired, therefore I went to sleep early.',
              ['weil', 'obwohl', 'deshalb', 'denn'],
              2,
              '"deshalb" (therefore) takes position 1, immediately followed by the verb (inversion). "denn" leaves word order unchanged.'
            ),
            q(
              'Meaning',
              'Meiner Meinung nach ist das eine gute Idee.',
              'Opinion phrase + Dative',
              'In my opinion, that is a good idea.',
              ['I think that is a bad idea.', 'In my opinion, that is a good idea.', 'That is my only idea.', 'According to him, that is smart.'],
              1,
              '"Meiner Meinung nach" is the classic B1/B2 opener for stating opinions cleanly.'
            ),
            q(
              'Vocabulary',
              'einerseits ... andererseits',
              'Balanced argument',
              'on one hand ... on the other hand',
              ['neither ... nor', 'both ... and', 'not only ... but also', 'on one hand ... on the other hand'],
              3,
              'Essential for debates and essays when weighing pros and cons.'
            ),
            q(
              'Grammar',
              'Ich weiß nicht, ___ er morgen kommt.',
              'Indirect question: ob vs. wenn',
              'I do not know whether/if he is coming tomorrow.',
              ['ob', 'wenn', 'als', 'dass'],
              0,
              'Use "ob" for indirect yes/no questions ("whether"). Use "wenn" for conditional "if" or repeated "whenever".'
            )
          ]
        },
        {
          title: 'Two-way prepositions & cases',
          desc: 'Mastering location (Dative) vs. direction (Accusative)',
          icon: '🧭',
          items: [
            q(
              'Grammar',
              'Das Buch liegt auf ___ Tisch.',
              'Wo? → Dative (liegen)',
              'The book is lying on the table.',
              ['den', 'dem', 'der', 'das'],
              1,
              'Two-way prepositions (an, auf, in, unter...) use Dative for static location ("Wo?" → auf dem Tisch).'
            ),
            q(
              'Grammar',
              'Ich lege das Buch auf ___ Tisch.',
              'Wohin? → Accusative (legen)',
              'I am laying the book onto the table.',
              ['dem', 'der', 'den', 'des'],
              2,
              'Same preposition, different meaning! Motion/placement toward a destination ("Wohin?") uses Accusative (auf den Tisch).'
            ),
            q(
              'Vocabulary',
              'sich freuen auf vs. sich freuen über',
              'Reflexive verb + preposition',
              'look forward to vs. be happy about',
              ['look forward to vs. be happy about', 'worry about vs. forget about', 'ask for vs. wait for', 'think of vs. complain about'],
              0,
              'auf + Accusative = future anticipation. über + Accusative = happiness about something happening now or already done.'
            ),
            q(
              'Grammar',
              'Das ist der Mann, ___ ich gestern getroffen habe.',
              'Relative clause (Accusative)',
              'That is the man whom I met yesterday.',
              ['der', 'dem', 'dessen', 'den'],
              3,
              '"treffen" takes Accusative, and the antecedent "der Mann" is masculine → relative pronoun "den".'
            ),
            q(
              'Meaning',
              'Ich interessiere mich für Geschichte.',
              'sich interessieren für',
              'I am interested in history.',
              ['I am studying history.', 'I am interested in history.', 'I am afraid of history.', 'I forgot about history.'],
              1,
              'Learn verbs together with their fixed prepositions: interessieren für, warten auf, denken an.'
            ),
            q(
              'Grammar',
              'Wegen ___ schlechten Wetters bleiben wir zu Hause.',
              'Genitive preposition',
              'Because of the bad weather, we are staying home.',
              ['dem', 'den', 'des', 'der'],
              2,
              '"wegen" (because of) officially governs the Genitive case (das Wetter → des Wetters).'
            )
          ]
        },
        {
          title: 'Health, housing & everyday life',
          desc: 'Handling apartments, doctors, and real-world errands',
          icon: '🏠',
          items: [
            q(
              'Vocabulary',
              'die Kaution',
              'Renting in Germany',
              'the security deposit',
              ['the monthly rent', 'the utility bill', 'the security deposit', 'the lease contract'],
              2,
              'Also know: Kaltmiete (base rent), Warmmiete (rent incl. heating/utilities), and Nebenkosten (operating costs).'
            ),
            q(
              'Meaning',
              'Ich habe eine starke Erkältung.',
              'At the doctor',
              'I have a bad cold.',
              ['I have a bad cold.', 'I broke my arm.', 'I have a toothache.', 'I feel dizzy.'],
              0,
              'Common symptoms: Kopfschmerzen (headache), Fieber (fever), Husten (cough), Schnupfen (runny nose).'
            ),
            q(
              'Vocabulary',
              'der Mietvertrag',
              'pl. die Mietverträge',
              'the rental agreement / lease',
              ['the insurance', 'the rental agreement / lease', 'the invoice', 'the registration'],
              1,
              'Don’t confuse with "die Anmeldung" (the mandatory municipal address registration).'
            ),
            q(
              'Meaning',
              'Die Wohnung ist ab sofort frei.',
              'Real estate listing',
              'The apartment is available immediately.',
              ['The apartment is already rented.', 'The apartment has no kitchen.', 'The apartment is available immediately.', 'Pets are allowed.'],
              2,
              'Notice the phrase "ab sofort" (effective immediately)—used everywhere in housing and job listings.'
            ),
            q(
              'Vocabulary',
              'die Krankenkasse',
              'pl. die Krankenkassen',
              'the health insurance provider',
              ['the pharmacy', 'the clinic', 'the emergency room', 'the health insurance provider'],
              3,
              'In Germany, everyone needs either statutory (gesetzlich) or private (privat) Krankenkasse.'
            ),
            q(
              'Meaning',
              'Könnten Sie das bitte wiederholen?',
              'Polite request',
              'Could you please repeat that?',
              ['Could you speak faster?', 'Could you please repeat that?', 'Could you write it down?', 'Could you call back later?'],
              1,
              'Invaluable conversational lifesaver when someone speaks too quickly.'
            )
          ]
        }
      ]
    },

    // =========================================================================
    // B2 · FLUENT GERMAN
    // =========================================================================
    {
      name: 'B2 · Fluent German',
      tier: 'B2',
      quests: [
        {
          title: 'Konjunktiv II & hypotheticals',
          desc: 'Wishes, unreal conditions, and diplomatic politeness',
          icon: '✨',
          items: [
            q(
              'Grammar',
              'Wenn ich mehr Zeit hätte, ___ ich ein Buch schreiben.',
              'Konjunktiv II',
              'If I had more time, I would write a book.',
              ['würde', 'werde', 'war', 'bin'],
              0,
              'For unreal conditions, pair hätte/wäre in the "wenn" clause with "würde + infinitive" in the main clause.'
            ),
            q(
              'Meaning',
              'An deiner Stelle würde ich das Angebot annehmen.',
              'Giving advice',
              'In your place, I would accept the offer.',
              ['You should reject the offer immediately.', 'In your place, I would accept the offer.', 'I already accepted your offer.', 'That offer is no longer valid.'],
              1,
              '"An deiner/Ihrer Stelle würde ich..." sounds far more natural and tactful than telling someone "Du musst..."'
            ),
            q(
              'Grammar',
              'Ich ___ mir gewünscht, wir hätten früher gebucht.',
              'Past Konjunktiv II (regret)',
              'I would have wished we had booked earlier.',
              ['habe', 'bin', 'hätte', 'wäre'],
              2,
              'Past hypotheticals use hätte/wäre + past participle: "Ich hätte ... gebucht" (I would have booked).'
            ),
            q(
              'Meaning',
              'Das hätte ich nicht gedacht!',
              'Common spoken reaction',
              'I would not have thought that!',
              ['I already knew that!', 'I would not have thought that!', 'I completely disagree!', 'I forgot to tell you!'],
              1,
              'Used frequently to express genuine surprise.'
            ),
            q(
              'Grammar',
              'Es wäre besser, wenn wir pünktlich ___.',
              'Konjunktiv II of abfahren',
              'It would be better if we departed on time.',
              ['abfahren', 'abgefahren', 'fuhren ab', 'abführen'],
              3,
              'In formal B2/C1 German, the true subjunctive II of fahren is "führen" (abführen). In speech, "abfahren würden" is also common.'
            ),
            q(
              'Pragmatics',
              'Dürfte ich kurz eine Frage stellen?',
              'Softening a request',
              'Might I briefly ask a question?',
              ['Might I briefly ask a question?', 'Do I have to answer that?', 'May I leave the meeting?', 'Did I understand correctly?'],
              0,
              'Using Konjunktiv II ("Dürfte ich...", "Könnten Sie...", "Wäre es möglich...") instantly elevates workplace politeness.'
            )
          ]
        },
        {
          title: 'Passive voice & formal style',
          desc: 'Vorgangspassiv, Zustandspassiv, and business phrasing',
          icon: '🏢',
          items: [
            q(
              'Grammar',
              'Das Projekt ___ bis Freitag abgeschlossen.',
              'Future/Present Passive (werden)',
              'The project will be completed by Friday.',
              ['wird', 'ist', 'hat', 'wurde'],
              0,
              'Process passive (Vorgangspassiv) uses werden + past participle: "wird abgeschlossen".'
            ),
            q(
              'Grammar',
              'Der Vertrag ___ gestern von beiden Seiten unterschrieben.',
              'Past Passive (wurde)',
              'The contract was signed yesterday by both sides.',
              ['wird', 'ist', 'wurde', 'hat'],
              2,
              'Simple past passive uses "wurde" + past participle. Note that the agent is introduced with "von + Dative".'
            ),
            q(
              'Meaning',
              'Die Tür ist geschlossen.',
              'Zustandspassiv (State passive)',
              'The door is closed (state).',
              ['The door is being closed right now.', 'The door is closed (state).', 'Someone is closing the door.', 'The door cannot be closed.'],
              1,
              'Contrast: "Die Tür ist geschlossen" (state: it is shut) vs. "Die Tür wird geschlossen" (action: someone is shutting it).'
            ),
            q(
              'Vocabulary',
              'eine Entscheidung treffen',
              'Nomen-Verb-Verbindung',
              'to make a decision',
              ['to make a mistake', 'to give a speech', 'to hold a meeting', 'to make a decision'],
              3,
              'German loves noun-verb combinations (Funktionsverbgefüge). Others: eine Frage stellen (ask a question), Kritik üben (criticize).'
            ),
            q(
              'Meaning',
              'Ich beziehe mich auf unser gestriges Telefonat.',
              'Professional email opener',
              'I am referring to our phone call from yesterday.',
              ['I am referring to our phone call from yesterday.', 'Thank you for your invoice.', 'I look forward to hearing from you.', 'Please find the document attached.'],
              0,
              'Paired with "im Anhang finden Sie..." (attached you will find) and "Mit freundlichen Grüßen" (Best regards).'
            ),
            q(
              'Vocabulary',
              'umsetzen',
              'Business verb',
              'to implement / put into practice',
              ['to postpone', 'to implement / put into practice', 'to cancel', 'to delegate'],
              1,
              'High-frequency word in B2/C1 German: "einen Plan umsetzen" (to implement a plan).'
            )
          ]
        },
        {
          title: 'Modal particles & natural flow',
          desc: 'Sounding like a native with doch, mal, halt, and ja',
          icon: '🎭',
          items: [
            q(
              'Pragmatics',
              'Komm mal kurz her!',
              'Modal particle: mal',
              'Come here for a second! (softened)',
              ['Come here right now! (angry)', 'Come here for a second! (softened)', 'Don’t ever come here!', 'Come here tomorrow!'],
              1,
              '"mal" softens imperatives and requests, making them sound friendly and casual instead of commanding.'
            ),
            q(
              'Pragmatics',
              'Das weißt du doch!',
              'Modal particle: doch',
              'You already know that, don’t you!',
              ['You don’t know that at all!', 'Do you want to know that?', 'You already know that, don’t you!', 'I never told you that.'],
              2,
              '"doch" expresses shared knowledge or mild exasperation ("as you well know / after all").'
            ),
            q(
              'Pragmatics',
              'Das ist halt so.',
              'Modal particle: halt / eben',
              'That’s just the way it is.',
              ['That is unacceptable.', 'That’s just the way it is.', 'That will change soon.', 'Are you sure about that?'],
              1,
              '"halt" (slightly softer/southern) and "eben" convey resignation or acceptance of an unchangeable fact.'
            ),
            q(
              'Pragmatics',
              'Du sprichst ja super Deutsch!',
              'Modal particle: ja',
              'Oh, you speak great German! (surprised)',
              ['Do you speak German?', 'You only speak a little German.', 'You should learn German.', 'Oh, you speak great German! (surprised)'],
              3,
              'In the middle of a sentence, "ja" signals pleasant surprise or a shared, obvious observation.'
            ),
            q(
              'Pragmatics',
              'Hast du etwa deinen Pass vergessen?',
              'Modal particle: etwa',
              'Don’t tell me you forgot your passport?',
              ['Don’t tell me you forgot your passport?', 'Where did you put your passport?', 'Do you have a passport?', 'I forgot my passport too.'],
              0,
              'In questions, "etwa" implies disbelief—you are hoping the answer is "no"!'
            ),
            q(
              'Pragmatics',
              'Mach dir bloß keine Sorgen!',
              'Modal particle: bloß / nur',
              'Whatever you do, don’t worry!',
              ['You really should worry.', 'Whatever you do, don’t worry!', 'I am worried about you.', 'Stop talking about it.'],
              1,
              '"bloß" adds strong emphasis or urgency to warnings and reassurances.'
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
          title: 'Idioms & native expressions',
          desc: 'Color, humor, and everyday German metaphors',
          icon: '🧠',
          items: [
            q(
              'Idiom',
              'Ich verstehe nur Bahnhof.',
              'Lit: I only understand train station.',
              'It’s all Greek to me / I don’t understand a thing.',
              ['I need to catch my train.', 'It’s all Greek to me / I don’t understand a thing.', 'I am completely lost in the city.', 'That sounds very easy.'],
              1,
              'The quintessential German idiom for total confusion when listening to jargon or fast speech.'
            ),
            q(
              'Idiom',
              'Da drücken wir dir die Daumen!',
              'Lit: We press our thumbs for you.',
              'Fingers crossed for you!',
              ['Be careful with that!', 'That’s your own fault!', 'Fingers crossed for you!', 'Congratulations!'],
              2,
              'In German-speaking countries, people "squeeze their thumbs" instead of crossing their fingers for luck.'
            ),
            q(
              'Idiom',
              'Das ist mir Wurst (or Wurscht).',
              'Lit: That is sausage to me.',
              'I couldn’t care less / It’s all the same to me.',
              ['I am really hungry.', 'I couldn’t care less / It’s all the same to me.', 'That is very expensive.', 'I totally agree with you.'],
              1,
              'Colloquial way to say something makes no difference to you (neutral/casual register).'
            ),
            q(
              'Idiom',
              'Jemandem einen Bären aufbinden',
              'Lit: Tie a bear onto someone.',
              'To pull someone’s leg / tell a tall tale.',
              ['To give someone a heavy task.', 'To pull someone’s leg / tell a tall tale.', 'To help someone in trouble.', 'To ignore someone completely.'],
              1,
              'Common reply when skeptical: "Binde mir keinen Bären auf!" (Stop pulling my leg!)'
            ),
            q(
              'Idiom',
              'Schwein haben',
              'Lit: To have a pig.',
              'To have a stroke of luck.',
              ['To make a huge mess.', 'To act rudely.', 'To be very stubborn.', 'To have a stroke of luck.'],
              3,
              'Dates back to medieval shooting contests where the last-place finisher still got a pig as consolation.'
            ),
            q(
              'Idiom',
              'Auf dem Schlauch stehen',
              'Lit: To stand on the hose.',
              'To have a brain freeze / not get the joke.',
              ['To have a brain freeze / not get the joke.', 'To work under heavy pressure.', 'To be ahead of schedule.', 'To save money.'],
              0,
              'Imagine blocking the flow of water (ideas) by standing on the garden hose.'
            )
          ]
        },
        {
          title: 'Indirect speech (Konjunktiv I)',
          desc: 'Journalism, news reporting, and attributing statements',
          icon: '📰',
          items: [
            q(
              'Grammar',
              'Die Ministerin sagte, sie ___ mit dem Ergebnis zufrieden.',
              'Konjunktiv I of sein',
              'The minister said she was satisfied with the result.',
              ['sei', 'ist', 'war', 'bin'],
              0,
              'News reports use Konjunktiv I ("sei") to objectively distance the reporter from the quoted speaker’s claim.'
            ),
            q(
              'Grammar',
              'Der Sprecher erklärte, man ___ keine weiteren Schritte geplant.',
              'Konjunktiv I of haben',
              'The spokesperson explained that no further steps were planned.',
              ['hat', 'hatte', 'habe', 'hätten'],
              2,
              'The 3rd-person singular Konjunktiv I of "haben" is "er/sie/man habe".'
            ),
            q(
              'Meaning',
              'Laut Angaben des Unternehmens sei der Umsatz gestiegen.',
              'Media phrasing',
              'According to company figures, revenue allegedly rose.',
              ['Revenue definitely collapsed.', 'According to company figures, revenue allegedly rose.', 'The company refused to comment.', 'Experts doubt revenue exists.'],
              1,
              '"Laut + Genitive" paired with Konjunktiv I is the signature style of Tagesschau, Spiegel, and FAZ.'
            ),
            q(
              'Vocabulary',
              'angeblich',
              'Journalistic qualifier',
              'allegedly / supposedly',
              ['undoubtedly', 'temporarily', 'permanently', 'allegedly / supposedly'],
              3,
              'Signals skepticism or unverified claims in news and formal analysis.'
            ),
            q(
              'Grammar',
              'Er behauptete, er ___ nichts davon gewusst.',
              'Konjunktiv I + past participle',
              'He claimed he had known nothing about it.',
              ['habe', 'sei', 'wird', 'wurde'],
              0,
              'Past indirect speech always uses "habe" or "sei" + past participle.'
            ),
            q(
              'Vocabulary',
              'die Stellungnahme',
              'pl. die Stellungnahmen',
              'the official statement',
              ['the press conference', 'the official statement', 'the resignation', 'the investigation'],
              1,
              'Often paired with the verb "abgeben": eine Stellungnahme abgeben (to issue a statement).'
            )
          ]
        },
        {
          title: 'Abstract & academic mastery',
          desc: 'Precision verbs, nuance, and C1 discourse',
          icon: '🎓',
          items: [
            q(
              'Vocabulary',
              'berücksichtigen',
              'C1 verb',
              'to take into account / consider',
              ['to ignore deliberately', 'to take into account / consider', 'to exaggerate', 'to contradict'],
              1,
              'Far more precise than "denken an" in essays, legal contexts, and strategic discussions.'
            ),
            q(
              'Vocabulary',
              'infrage stellen',
              'Also: in Frage stellen',
              'to call into question / challenge',
              ['to confirm immediately', 'to summarize briefly', 'to call into question / challenge', 'to postpone indefinitely'],
              2,
              'Common C1 phrasing: "Diese Studie stellt die bisherige Theorie infrage."'
            ),
            q(
              'Meaning',
              'Je länger man darüber nachdenkt, desto komplexer wird es.',
              'je ... desto (comparative)',
              'The longer one thinks about it, the more complex it becomes.',
              ['Even if you think long, it stays simple.', 'The longer one thinks about it, the more complex it becomes.', 'You should stop thinking about it.', 'It becomes simpler over time.'],
              1,
              'Structure: "je" (verb at end) ... "desto" (verb right after the comparative adjective).'
            ),
            q(
              'Vocabulary',
              'ausschließlich',
              'Synonym: einzig und allein',
              'exclusively / solely',
              ['occasionally', 'gradually', 'approximately', 'exclusively / solely'],
              3,
              'Used in formal German to restrict scope sharply.'
            ),
            q(
              'Meaning',
              'Ungeachtet der Kritik wurde das Gesetz verabschiedet.',
              'ungeachtet + Genitive',
              'Regardless of the criticism, the law was passed.',
              ['Regardless of the criticism, the law was passed.', 'Because of the criticism, the law failed.', 'Before the criticism began, it passed.', 'Without criticism, no law passes.'],
              0,
              '"ungeachtet" (regardless of / notwithstanding) is a high-register connector paired with Genitive.'
            ),
            q(
              'Vocabulary',
              'nachhaltig',
              'Key modern term',
              'sustainable / lasting',
              ['temporary', 'sustainable / lasting', 'profitable', 'controversial'],
              1,
              'Central to both environmental debates ("Nachhaltigkeit") and business strategy ("nachhaltiges Wachstum").'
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
          title: 'Register, irony & understatement',
          desc: 'Litotes, dry humor, and reading between the lines',
          icon: '🎩',
          items: [
            q(
              'Pragmatics',
              'Nicht ganz unproblematisch.',
              'Litotes (double negative)',
              'Somewhat problematic / a major understatement.',
              ['Completely harmless.', 'Somewhat problematic / a major understatement.', 'Already resolved.', 'Strictly illegal.'],
              1,
              'Classic German academic and executive understatement: stacking negatives softens criticism while signaling severity.'
            ),
            q(
              'Meaning',
              'Das lässt sich hören.',
              'Idiomatic approval',
              'That sounds promising / worth considering.',
              ['I can barely hear you.', 'That sounds promising / worth considering.', 'That is completely out of the question.', 'Please repeat that louder.'],
              1,
              'More measured than "Klingt super!"—common in negotiations and project reviews.'
            ),
            q(
              'Idiom',
              'Das schlägt dem Fass den Boden aus.',
              'Lit: Knocks the bottom out of the barrel.',
              'That is the last straw / beyond the pale.',
              ['That solves the bottleneck.', 'That is the last straw / beyond the pale.', 'That was a lucky guess.', 'That is a minor setback.'],
              1,
              'Used when someone’s behavior or a decision crosses an obvious line.'
            ),
            q(
              'Pragmatics',
              'Inwiefern trägt das zur Lösung bei?',
              'Analytical questioning',
              'To what extent does that contribute to the solution?',
              ['Who wrote that solution?', 'When was it deployed?', 'To what extent does that contribute to the solution?', 'Why did it fail?'],
              2,
              '"inwiefern" pinpoints scope and mechanism more sharply than a generic "warum".'
            ),
            q(
              'Vocabulary',
              'maßgeblich',
              'C2 adjective/adverb',
              'decisive / instrumental',
              ['negligible', 'decisive / instrumental', 'preliminary', 'ambiguous'],
              1,
              'Frequent in evaluations and historiography: "maßgeblich beteiligt sein" (to play a decisive role).'
            ),
            q(
              'Meaning',
              'Davon ist tunlichst abzuraten.',
              'Formal warning',
              'That is strongly advised against if at all possible.',
              ['That is optional.', 'That is strongly advised against if at all possible.', 'That requires a second opinion.', 'That is the default choice.'],
              1,
              '"tunlichst" (as far as practicable) gives legal/technical advisories an unmistakable C2 edge.'
            )
          ]
        },
        {
          title: 'Archaisms, rhetoric & nuance',
          desc: 'Elevated syntax, participles as clauses, and precision',
          icon: '✒️',
          items: [
            q(
              'Grammar',
              'Die zu lösenden Probleme sind gravierend.',
              'Gerundive (zu + Partizip I)',
              'The problems to be solved are severe.',
              ['The problems already solved are severe.', 'The problems to be solved are severe.', 'The problems cannot be solved.', 'The problems were ignored.'],
              1,
              'Compact attributive passive obligation—very common in dense German specs, briefs, and essays.'
            ),
            q(
              'Vocabulary',
              'erläutern vs. veranschaulichen',
              'Expository verbs',
              'to explain/elucidate vs. to illustrate/visualize',
              ['to explain/elucidate vs. to illustrate/visualize', 'to postpone vs. to expedite', 'to refute vs. to endorse', 'to draft vs. to archive'],
              0,
              'Useful distinction when writing documentation or walking through an architecture.'
            ),
            q(
              'Meaning',
              'Es bedarf keiner weiteren Erläuterung.',
              'Genitive object + bedürfen',
              'It requires no further explanation.',
              ['It needs a quick summary.', 'It requires no further explanation.', 'It was explained poorly.', 'Please elaborate in writing.'],
              1,
              '"bedürfen" takes the Genitive and signals high formality.'
            ),
            q(
              'Vocabulary',
              'die Mutmaßung',
              'pl. die Mutmaßungen',
              'conjecture / supposition',
              ['verified proof', 'conjecture / supposition', 'consensus', 'rebuttal'],
              1,
              'Sharper than "Vermutung" when framing hypotheses without hard evidence.'
            ),
            q(
              'Grammar',
              'Sei es aus Gewohnheit, sei es aus Bequemlichkeit ...',
              'Concessive disjunctive',
              'Whether out of habit or out of convenience ...',
              ['Neither from habit nor convenience ...', 'Whether out of habit or out of convenience ...', 'Because of habit rather than convenience ...', 'Despite habit and convenience ...'],
              1,
              'Compact rhetorical framing for listing competing motives.'
            ),
            q(
              'Vocabulary',
              'zwangsläufig',
              'Logical consequence',
              'inevitably / by necessity',
              ['randomly', 'voluntarily', 'inevitably / by necessity', 'temporarily'],
              2,
              'Marks structural inevitability rather than mere probability.'
            )
          ]
        }
      ]
    }
  ];

  const mapNodes = [];
  const EXTRA = [];
  const questCount = regions.reduce((total, region) => total + region.quests.length, 0);

  const achievements = [
    { id: 'first', icon: 'sprout', label: 'First step', check: s => s.completed.length >= 1 },
    { id: 'a1_done', icon: 'compass', label: 'A1 Foundations', check: s => s.completed.length >= 3 },
    { id: 'a2_done', icon: 'train', label: 'A2 Everyday Speaker', check: s => s.completed.length >= 6 },
    { id: 'b1_done', icon: 'chat', label: 'B1 Independent', check: s => s.completed.length >= 9 },
    { id: 'b2_done', icon: 'sparkles', label: 'B2 Fluent', check: s => s.completed.length >= 12 },
    { id: 'c1_done', icon: 'gate', label: 'C1 Master', check: s => s.completed.length >= 15 },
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

  const theme = {
    name: 'Alpine Twilight',
    background: '#121826',
    panel: '#1e293b',
    panelAlt: '#334155',
    line: '#475569',
    text: '#f8fafc',
    muted: '#cbd5e1',
    primary: '#fbbf24',
    primaryDark: '#b45309',
    accent: '#6ee7b7',
    danger: '#fb7185',
    secondary: '#a5b4fc',
    glowA: '#4c1d95',
    glowB: '#0f766e66',
    mascot: '🦉',
    mascotEvolved: '🦉',
    mascotName: 'Otto',
    mascotSubtitle: 'Alpen-Eule',
    mascotTitle: 'Alpine Twilight',
    mascotColors: ['#fbbf24', '#a5b4fc'],
    mascotLevels: [
      { name: 'Cub', min: 0 },
      { name: 'Trailblazer', min: 20 },
      { name: 'Summit Guide', min: 45 },
      { name: 'Alpine Guardian', min: 70 },
      { name: 'Legend', min: 90 }
    ]
  };
  const learning = { minutesPerQuest: 25, questsPerWeek: 3 };

  return {
    id: 'de',
    language: 'de-DE',
    languageName: 'German',
    appTitle: 'German Quest: A1 to C2',
    ttsLang: 'de-DE',
    testText: 'Hallo, willkommen zu German Quest!',
    regions,
    mapNodes,
    EXTRA,
    q,
    achievements,
    tierColors,
    theme,
    learning
  };
})();
