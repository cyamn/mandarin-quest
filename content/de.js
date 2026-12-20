window.Q_CONTENT_PACKS = window.Q_CONTENT_PACKS || {};
window.Q_CONTENT_PACKS.de = (() => {
  const q = (type, text, secondary, translation, opts, correct, explain) => ({ type, text, secondary, translation, opts, correct, explain });
  const regions = [
    {
      name: 'A1 · German basics',
      tier: 'A1',
      quests: [
        {
          title: 'Greetings & people',
          desc: 'Everyday words and simple introductions',
          icon: '👋',
          items: [
            q('Vocabulary', 'der Hund', 'der Hund', 'the dog', ['the dog', 'the cat', 'the bird', 'the fish'], 0, 'der Hund = the dog.'),
            q('Vocabulary', 'die Katze', 'die Katze', 'the cat', ['the cat', 'the dog', 'the horse', 'the mouse'], 0, 'die Katze = the cat.'),
            q('Vocabulary', 'das Haus', 'das Haus', 'the house', ['the house', 'the school', 'the shop', 'the hotel'], 0, 'das Haus = the house.'),
            q('Meaning', 'Hallo, wie geht es dir?', 'Hallo, wie geht es dir?', 'Hello, how are you?', ['Hello, how are you?', 'Goodbye!', 'I am tired.', 'See you tomorrow.'], 0, 'Hallo, wie geht es dir? = Hello, how are you?'),
            q('Vocabulary', 'der Lehrer', 'der Lehrer', 'the teacher', ['the teacher', 'the student', 'the doctor', 'the driver'], 0, 'der Lehrer = the teacher.'),
            q('Meaning', 'Ich heiße Anna.', 'Ich heiße Anna.', 'My name is Anna.', ['My name is Anna.', 'I live in Berlin.', 'I like tea.', 'I am German.'], 0, 'Ich heiße Anna. = My name is Anna.')
          ]
        },
        {
          title: 'Daily life',
          desc: 'Food, drinks, and simple sentences',
          icon: '☕',
          items: [
            q('Vocabulary', 'das Wasser', 'das Wasser', 'the water', ['the water', 'the bread', 'the milk', 'the coffee'], 0, 'das Wasser = the water.'),
            q('Vocabulary', 'das Brot', 'das Brot', 'the bread', ['the bread', 'the rice', 'the apple', 'the cheese'], 0, 'das Brot = the bread.'),
            q('Meaning', 'Ich trinke Wasser.', 'Ich trinke Wasser.', 'I drink water.', ['I drink water.', 'I eat bread.', 'I drink coffee.', 'I buy an apple.'], 0, 'Ich trinke Wasser. = I drink water.'),
            q('Meaning', 'Ich esse Brot.', 'Ich esse Brot.', 'I eat bread.', ['I eat bread.', 'I drink water.', 'I learn German.', 'I go home.'], 0, 'Ich esse Brot. = I eat bread.'),
            q('Vocabulary', 'der Apfel', 'der Apfel', 'the apple', ['the apple', 'the pear', 'the orange', 'the banana'], 0, 'der Apfel = the apple.'),
            q('Meaning', 'Ich mag Äpfel.', 'Ich mag Äpfel.', 'I like apples.', ['I like apples.', 'I hate apples.', 'I buy bread.', 'I drink milk.'], 0, 'Ich mag Äpfel. = I like apples.')
          ]
        }
      ]
    },
    {
      name: 'A2 · Everyday German',
      tier: 'A2',
      quests: [
        {
          title: 'Work & study',
          desc: 'School, work, and learning',
          icon: '📚',
          items: [
            q('Vocabulary', 'die Arbeit', 'die Arbeit', 'the work', ['the work', 'the holiday', 'the weekend', 'the sleep'], 0, 'die Arbeit = the work.'),
            q('Vocabulary', 'die Schule', 'die Schule', 'the school', ['the school', 'the hospital', 'the shop', 'the hotel'], 0, 'die Schule = the school.'),
            q('Meaning', 'Ich lerne Deutsch.', 'Ich lerne Deutsch.', 'I learn German.', ['I learn German.', 'I speak French.', 'I work today.', 'I read a book.'], 0, 'Ich lerne Deutsch. = I learn German.'),
            q('Meaning', 'Ich arbeite heute.', 'Ich arbeite heute.', 'I work today.', ['I work today.', 'I work yesterday.', 'I learn today.', 'I sleep today.'], 0, 'Ich arbeite heute. = I work today.'),
            q('Vocabulary', 'das Buch', 'das Buch', 'the book', ['the book', 'the bag', 'the pen', 'the paper'], 0, 'das Buch = the book.'),
            q('Meaning', 'Das Buch ist interessant.', 'Das Buch ist interessant.', 'The book is interesting.', ['The book is interesting.', 'The book is boring.', 'I buy a book.', 'I read German.'], 0, 'Das Buch ist interessant. = The book is interesting.')
          ]
        },
        {
          title: 'Travel & plans',
          desc: 'Stations, tickets, and making plans',
          icon: '🚆',
          items: [
            q('Vocabulary', 'der Bahnhof', 'der Bahnhof', 'the train station', ['the train station', 'the airport', 'the hotel', 'the restaurant'], 0, 'der Bahnhof = the train station.'),
            q('Vocabulary', 'der Flug', 'der Flug', 'the flight', ['the flight', 'the train', 'the bus', 'the bike'], 0, 'der Flug = the flight.'),
            q('Meaning', 'Ich fahre nach Berlin.', 'Ich fahre nach Berlin.', 'I am going to Berlin.', ['I am going to Berlin.', 'I live in Berlin.', 'I visited Berlin.', 'I like Berlin.'], 0, 'Ich fahre nach Berlin. = I am going to Berlin.'),
            q('Meaning', 'Wir haben Zeit.', 'Wir haben Zeit.', 'We have time.', ['We have time.', 'We have no time.', 'We are late.', 'We are tired.'], 0, 'Wir haben Zeit. = We have time.'),
            q('Vocabulary', 'das Ticket', 'das Ticket', 'the ticket', ['the ticket', 'the passport', 'the bag', 'the map'], 0, 'das Ticket = the ticket.'),
            q('Meaning', 'Wo ist der Bahnhof?', 'Wo ist der Bahnhof?', 'Where is the train station?', ['Where is the train station?', 'When is the flight?', 'How much is the ticket?', 'Where are you going?'], 0, 'Wo ist der Bahnhof? = Where is the train station?')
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
    { id: 'all', icon: 'gate', label: 'All demo quests', check: s => s.completed.length >= questCount },
    { id: 'perfect', icon: 'trophy', label: 'Perfection', check: s => s.perfects >= 1 }
  ];
  const tierColors = { A1: '#73d6a0', A2: '#f2bd61' };
  return { id: 'de', language: 'de-DE', languageName: 'German', ttsLang: 'de-DE', testText: 'Hallo, willkommen zu Mandarin Quest!', regions, mapNodes, EXTRA, q, achievements, tierColors };
})();
