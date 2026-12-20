window.Q_CONTENT_PACKS = window.Q_CONTENT_PACKS || {};
window.Q_CONTENT_PACKS.zh = (() => {
function q(type, hanzi, pinyin, translation, opts, correct, explain) { return { type, hanzi, pinyin, translation, opts, correct, explain }; }
const regions = [
  // === HSK 1 (ri: 0) ===
  {
    name: "HSK 1 · Dawn Valley",
    tier: "HSK 1",
    quests: [
      {
        title: "Forgotten Village",
        desc: "Greetings, names, pronouns & nationality",
        items: [
          q("Meaning", "你叫什么名字？", "Nǐ jiào shénme míngzi?", "What is your name?", ["What is your name?", "Where do you live?", "How old are you?", "What do you like?"], 0, "叫 means “to be called”; 什么 means “what”."),
          q("Vocabulary", "朋友", "péngyou", "friend", ["teacher", "friend", "family", "student"], 1, "朋友 (péngyou) means friend."),
          q("Choose a reply", "你是哪国人？", "Nǐ shì nǎ guó rén?", "Which country are you from?", ["我叫大卫。", "我是德国人。", "我很好。", "我喜欢茶。"], 1, "我是德国人 = I am German. 哪国人 asks nationality."),
          q("Build the sentence", "我 / 住 / 在 / 慕尼黑", "Wǒ / zhù / zài / Mùníhēi", "I live in Munich.", ["我住在慕尼黑。", "我在慕尼黑住吗？", "住我在慕尼黑。", "我慕尼黑在住。"], 0, "住在 + place = live in a place."),
          q("Vocabulary", "老师", "lǎoshī", "teacher", ["doctor", "teacher", "student", "friend"], 1, "老师 (lǎoshī) means teacher."),
          q("Conversation", "谢谢你！", "Xièxie nǐ!", "Thank you!", ["不客气。", "对不起。", "再见。", "没关系。"], 0, "不客气 (bú kèqi) = You're welcome.")
        ]
      },
      {
        title: "Numbers & Time",
        desc: "Counting, dates, clock time & age",
        items: [
          q("Meaning", "现在几点？", "Xiànzài jǐ diǎn?", "What time is it now?", ["What day is it?", "What time is it now?", "How many people?", "How much is this?"], 1, "几点 asks the clock time."),
          q("Vocabulary", "今天", "jīntiān", "today", ["tomorrow", "yesterday", "today", "next year"], 2, "今天 = today, 明天 = tomorrow, 昨天 = yesterday."),
          q("Complete the sentence", "你今年 ___ 岁？", "Nǐ jīnnián ___ suì?", "How old are you this year?", ["多", "几", "多大", "什么"], 2, "多大 asks the age of adults/older kids."),
          q("Reading", "今天星期三，明天星期四。", "Jīntiān xīngqīsān, míngtiān xīngqīsì.", "What day is tomorrow?", ["Wednesday", "Thursday", "Friday", "Tuesday"], 1, "星期四 = Thursday."),
          q("Word order", "我 / 明天 / 去 / 北京", "Wǒ / míngtiān / qù / Běijīng", "I am going to Beijing tomorrow.", ["我去明天北京。", "我明天去北京。", "北京我明天去。", "明天去我北京。"], 1, "Time words go right after the subject or at the very start."),
          q("Meaning", "八点半", "bā diǎn bàn", "half past eight", ["eight o'clock", "half past eight", "eight fifteen", "ten to eight"], 1, "半 means half.")
        ]
      },
      {
        title: "The Tea House",
        desc: "Food, drinks, preferences & shopping",
        items: [
          q("Meaning", "我想喝一杯茶。", "Wǒ xiǎng hē yì bēi chá.", "I want to drink a cup of tea.", ["I bought a cup of tea.", "I want to drink a cup of tea.", "I don't like tea.", "I have some tea."], 1, "想 + verb expresses wanting to do something."),
          q("Vocabulary", "米饭", "mǐfàn", "cooked rice", ["noodles", "tea", "cooked rice", "apple"], 2, "米饭 = rice; 面条 = noodles."),
          q("Complete the sentence", "你想 ___ 什么？", "Nǐ xiǎng ___ shénme?", "What would you like to drink?", ["看", "喝", "听", "吃"], 1, "喝 = drink; 吃 = eat."),
          q("Word order", "我 / 不 / 喜欢 / 咖啡", "Wǒ / bù / xǐhuan / kāfēi", "I don't like coffee.", ["我喜欢不咖啡。", "不我喜欢咖啡。", "我不喜欢咖啡。", "咖啡不我喜欢。"], 2, "不 goes directly before the verb."),
          q("Meaning", "这个多少钱？", "Zhège duōshao qián?", "How much is this?", ["Where is this?", "How much is this?", "Who bought this?", "What time is it?"], 1, "多少钱 asks the price of something."),
          q("Vocabulary", "商店", "shāngdiàn", "shop / store", ["hospital", "school", "shop / store", "restaurant"], 2, "商店 means store/shop.")
        ]
      }
    ]
  },
  // === HSK 2 (ri: 1) ===
  {
    name: "HSK 2 · Jade Frontier",
    tier: "HSK 2",
    quests: [
      {
        title: "Lotus Crossing",
        desc: "Weather, hobbies & comparisons (比)",
        items: [
          q("Meaning", "今天比昨天冷。", "Jīntiān bǐ zuótiān lěng.", "Today is colder than yesterday.", ["Yesterday was colder.", "Today is colder than yesterday.", "Today is hot.", "It rained yesterday."], 1, "A 比 B + adj compares A and B."),
          q("Vocabulary", "晴天", "qíngtiān", "sunny day", ["rainy day", "snowy day", "sunny day", "cloudy day"], 2, "晴 means clear/sunny."),
          q("Complete the sentence", "因为今天下雨，___ 我不去。", "Yīnwèi jīntiān xiàyǔ, ___ wǒ bú qù.", "Because it's raining, I won't go.", ["所以", "但是", "还是", "或者"], 0, "因为…所以… = because… so…"),
          q("Vocabulary", "游泳", "yóuyǒng", "to swim", ["to run", "to swim", "to dance", "to sing"], 1, "游泳 means to swim."),
          q("Word order", "他 / 跑得 / 非常 / 快", "Tā / pǎo de / fēicháng / kuài", "He runs very fast.", ["他非常快跑得。", "他跑得非常快。", "跑得他非常快。", "非常他跑得快。"], 1, "Verb + 得 + adverb describes how an action is performed."),
          q("Conversation", "你喜欢跳舞还是唱歌？", "Nǐ xǐhuan tiàowǔ háishi chànggē?", "Do you like dancing or singing?", ["我喜欢唱歌。", "昨天很好。", "他三十岁。", "不客气。"], 0, "还是 offers choices in a question.")
        ]
      },
      {
        title: "Silk Road",
        desc: "Transport, travel, directions & distance (离)",
        items: [
          q("Meaning", "我坐公共汽车去公司。", "Wǒ zuò gōnggòng qìchē qù gōngsī.", "I take the bus to the company.", ["I drive to the company.", "I take the bus to the company.", "I walk to school.", "I fly to Beijing."], 1, "坐公共汽车 = take the bus."),
          q("Vocabulary", "机场", "jīchǎng", "airport", ["train station", "airport", "hotel", "subway"], 1, "机场 means airport."),
          q("Complete the sentence", "学校 ___ 我家很近。", "Xuéxiào ___ wǒ jiā hěn jìn.", "The school is very close to my home.", ["离", "从", "往", "对"], 0, "A 离 B + 近/远 measures distance."),
          q("Reading", "从这里往右走，旁边就是银行。", "Cóng zhèlǐ wǎng yòu zǒu, pángbiān jiù shì yínháng.", "Where is the bank?", ["Turn left.", "Go right, it's right beside it.", "Behind the school.", "Very far away."], 1, "往右走 = walk to the right; 旁边 = beside."),
          q("Vocabulary", "旅游", "lǚyóu", "to travel / tour", ["to work", "to study", "to travel", "to sleep"], 2, "旅游 means to travel/sightsee."),
          q("Complete the sentence", "别担心，你 ___ 会迟到。", "Bié dānxīn, nǐ ___ huì chídào.", "Don't worry, you won't be late.", ["不", "没", "别", "很"], 0, "不会 = will not / won't.")
        ]
      },
      {
        title: "Lantern District",
        desc: "Routines, completed actions (了) & health",
        items: [
          q("Meaning", "他每天早上六点起床。", "Tā měitiān zǎoshang liù diǎn qǐchuáng.", "He gets up at six every morning.", ["He sleeps at six.", "He gets up at six every morning.", "He eats at six.", "He works at six."], 1, "起床 = get out of bed."),
          q("Vocabulary", "准备", "zhǔnbèi", "to prepare", ["to rest", "to prepare", "to finish", "to wait"], 1, "准备 means to prepare/get ready."),
          q("Complete the sentence", "我已经 ___ 了早饭。", "Wǒ yǐjīng ___ le zǎofàn.", "I have already eaten breakfast.", ["吃", "喝", "看", "写"], 0, "已经…了 indicates something has already happened."),
          q("Vocabulary", "生病", "shēngbìng", "to get sick", ["to get well", "to get sick", "to exercise", "to sleep"], 1, "生病 = fall ill."),
          q("Complete the sentence", "你应该多 ___ 。", "Nǐ yīnggāi duō ___ .", "You should rest more.", ["休息", "工作", "开始", "告诉"], 0, "休息 = rest."),
          q("Reading", "虽然他很累，但是他还在学习中文。", "Suīrán tā hěn lèi, dànshì tā hái zài xuéxí Zhōngwén.", "What is happening?", ["He stopped studying.", "He is tired but still studying Chinese.", "He is sleeping.", "He is angry."], 1, "虽然…但是… = although… but…")
        ]
      }
    ]
  },
  // === HSK 3 (ri: 2) ===
  {
    name: "HSK 3 · Celestial Spire",
    tier: "HSK 3",
    quests: [
      {
        title: "Bamboo Citadel",
        desc: "Connectors: 如果…就…, 不仅…而且…, 越来越",
        items: [
          q("Meaning", "如果明天不下雨，我们就去爬山。", "Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", "If it doesn't rain tomorrow, we'll go hiking.", ["Because it rains, we stay home.", "If it doesn't rain tomorrow, we'll go hiking.", "Although it rains, we hike.", "We hiked yesterday."], 1, "如果…就… = if… then…"),
          q("Complete the sentence", "她一边听音乐，___ 做作业。", "Tā yìbiān tīng yīnyuè, ___ zuò zuòyè.", "She does homework while listening to music.", ["一边", "而且", "但是", "所以"], 0, "一边…一边… describes simultaneous actions."),
          q("Vocabulary", "环境", "huánjìng", "environment", ["culture", "environment", "history", "weather"], 1, "环境 = environment/surroundings."),
          q("Complete the sentence", "这个地方不仅安静，___ 很漂亮。", "Zhège dìfang bùjǐn ānjìng, ___ hěn piàoliang.", "Not only quiet, but also pretty.", ["而且", "因为", "或者", "如果"], 0, "不仅…而且… = not only… but also…"),
          q("Word order", "我 / 越来越 / 喜欢 / 中国菜了", "Wǒ / yuèláiyuè / xǐhuan / Zhōngguócài le", "I like Chinese food more and more.", ["我喜欢越来越中国菜了。", "我越来越喜欢中国菜了。", "越来越我喜欢中国菜了。", "中国菜我喜欢越来越。"], 1, "越来越 + adj/verb = more and more."),
          q("Vocabulary", "提高", "tígāo", "to improve / raise", ["to reduce", "to improve / raise", "to change", "to remember"], 1, "提高 = improve (e.g., 提高水平).")
        ]
      },
      {
        title: "Cloud Archive",
        desc: "The 把 (bǎ) structure & 被 (bèi) passive voice",
        items: [
          q("Meaning", "请把窗户关上。", "Qǐng bǎ chuānghu guānshàng.", "Please close the window.", ["Please open the window.", "Please close the window.", "The window is broken.", "Look out the window."], 1, "把 moves the object before the verb to emphasize the result."),
          q("Complete the sentence", "我的手机 ___ 他拿走了。", "Wǒ de shǒujī ___ tā ná zǒu le.", "My phone was taken away by him.", ["把", "被", "给", "对"], 1, "被 marks the passive voice."),
          q("Vocabulary", "解决", "jiějué", "to solve / resolve", ["to decide", "to solve", "to choose", "to believe"], 1, "解决问题 = solve a problem."),
          q("Word order", "他 / 把 / 桌子 / 打扫干净了", "Tā / bǎ / zhuōzi / dǎsǎo gānjìng le", "He cleaned the table clean.", ["他打扫把桌子干净了。", "他把桌子打扫干净了。", "把桌子他干净打扫了。", "桌子他把打扫干净了。"], 1, "Subject + 把 + Object + Verb + Result."),
          q("Vocabulary", "影响", "yǐngxiǎng", "influence / affect", ["interest", "influence / affect", "habit", "effort"], 1, "影响 can be a noun or verb."),
          q("Complete the sentence", "别把书 ___ 在地上。", "Bié bǎ shū ___ zài dìshang.", "Don't put the book on the floor.", ["放", "看", "写", "听"], 0, "放 = to place/put.")
        ]
      },
      {
        title: "Jade Bridge",
        desc: "Work, experience (过), plans & decisions",
        items: [
          q("Meaning", "我以前去过上海。", "Wǒ yǐqián qùguo Shànghǎi.", "I have been to Shanghai before.", ["I am going to Shanghai.", "I have been to Shanghai before.", "I live in Shanghai.", "I don't know Shanghai."], 1, "Verb + 过 expresses past life experience."),
          q("Vocabulary", "经验", "jīngyàn", "experience", ["salary", "experience", "meeting", "manager"], 1, "工作经验 = work experience."),
          q("Complete the sentence", "他决定 ___ 一个新工作。", "Tā juédìng ___ yí gè xīn gōngzuò.", "He decided to look for a new job.", ["找", "放", "关", "拿"], 0, "找 = look for/find."),
          q("Vocabulary", "满意", "mǎnyì", "satisfied", ["worried", "satisfied", "nervous", "strange"], 1, "满意 = satisfied/pleased."),
          q("Vocabulary", "习惯", "xíguàn", "habit / be used to", ["culture", "habit / be used to", "secret", "hobby"], 1, "习惯 works as both noun and verb."),
          q("Complete the sentence", "关于这个问题，我有一个 ___ 。", "Guānyú zhège wèntí, wǒ yǒu yí gè ___ .", "I have a solution for this issue.", ["办法", "历史", "季节", "行李"], 0, "办法 = method/solution.")
        ]
      }
    ]
  },
  // === HSK 4 (ri: 3) ===
  {
    name: "HSK 4 · Crimson Bastion",
    tier: "HSK 4",
    quests: [
      {
        title: "Iron Harbor",
        desc: "Abstract vocab & logic: 尽管…还是…, 即使…也…",
        items: [
          q("Complete the sentence", "___ 天气很冷，他还是坚持每天跑步。", "___ tiānqì hěn lěng, tā háishi jiānchí měitiān pǎobù.", "Even though it's cold, he keeps running daily.", ["尽管", "由于", "除非", "于是"], 0, "尽管…还是… = even though / despite… still…"),
          q("Vocabulary", "适应", "shìyìng", "to adapt / adjust to", ["to refuse", "to adapt / adjust to", "to invite", "to translate"], 1, "适应环境 = adapt to the environment."),
          q("Meaning", "只要你肯努力，就有成功的机会。", "Zhǐyào nǐ kěn nǔlì, jiù yǒu chénggōng de jīhuì.", "As long as you're willing to work hard, you have a chance to succeed.", ["Only if you are lucky.", "As long as you work hard, you have a chance to succeed.", "Even if you work hard, you may fail.", "You don't need to work hard."], 1, "只要…就… = as long as… then…"),
          q("Vocabulary", "效率", "xiàolǜ", "efficiency", ["salary", "efficiency", "direction", "purpose"], 1, "提高效率 = improve efficiency."),
          q("Complete the sentence", "这次活动非常成功，___ 大家都很开心。", "Zhè cì huódòng fēicháng chénggōng, ___ dàjiā dōu hěn kāixīn.", "The event succeeded, so everyone is happy.", ["因此", "否则", "究竟", "毕竟"], 0, "因此 (yīncǐ) = therefore / as a result."),
          q("Vocabulary", "承担", "chéngdān", "to bear / shoulder (responsibility)", ["to escape", "to bear / shoulder", "to explain", "to celebrate"], 1, "承担责任 = take responsibility.")
        ]
      },
      {
        title: "Obsidian Pass",
        desc: "Debate, opinion & precision: 宁可…也不…, 到底",
        items: [
          q("Meaning", "你到底想说什么？", "Nǐ dàodǐ xiǎng shuō shénme?", "What on earth do you want to say?", ["When are you leaving?", "What on earth do you want to say?", "How do you know him?", "Why did you stay?"], 1, "到底 (dàodǐ) adds emphasis in questions: “on earth / after all”."),
          q("Vocabulary", "严格", "yángé", "strict / rigorous", ["lazy", "strict / rigorous", "humorous", "polite"], 1, "严格要求 = strict requirements."),
          q("Complete the sentence", "他 ___ 自己吃苦，也不让家人担心。", "Tā ___ zìjǐ chīkǔ, yě bú ràng jiārén dānxīn.", "He would rather suffer himself than worry his family.", ["宁可", "不管", "难道", "简直"], 0, "宁可…也不… = would rather… than…"),
          q("Vocabulary", "遗憾", "yíhàn", "regret / pity", ["excitement", "regret / pity", "confidence", "pressure"], 1, "真遗憾 = what a pity/regret."),
          q("Word order", "无论 / 多忙 / 他 / 都 / 按时 / 吃饭", "Wúlùn / duō máng / tā / dōu / ànshí / chīfàn", "No matter how busy, he always eats on time.", ["他无论多忙吃饭都按时。", "无论多忙他都按时吃饭。", "都无论多忙他按时吃饭。", "按时他无论多忙都吃饭。"], 1, "无论…都… = no matter… always…"),
          q("Vocabulary", "尊重", "zūnzhòng", "to respect", ["to suspect", "to respect", "to ignore", "to criticize"], 1, "尊重别人 = respect others.")
        ]
      },
      {
        title: "Amber Courtyard",
        desc: "Modern society, media & nuance: 究竟, 既然, 逐渐",
        items: [
          q("Complete the sentence", "___ 你已经决定了，我就支持你。", "___ nǐ yǐjīng juédìng le, wǒ jiù zhīchí nǐ.", "Since you've already decided, I'll support you.", ["既然", "虽然", "即使", "除非"], 0, "既然…就… = since (that is the case)… then…"),
          q("Vocabulary", "逐渐", "zhújiàn", "gradually", ["suddenly", "gradually", "completely", "barely"], 1, "逐渐 (zhújiàn) = gradually / bit by bit."),
          q("Meaning", "他的做法简直让人无法理解。", "Tā de zuòfǎ jiǎnzhí ràng rén wúfǎ lǐjiě.", "His approach is simply incomprehensible.", ["His approach is easy to understand.", "His approach is simply incomprehensible.", "Everyone praised his approach.", "He didn't do anything."], 1, "简直 (jiǎnzhí) = simply / practically (strong tone)."),
          q("Vocabulary", "鼓励", "gǔlì", "to encourage", ["to punish", "to encourage", "to prevent", "to remind"], 1, "鼓励 (gǔlì) = encourage."),
          q("Complete the sentence", "我们必须珍惜时间，___ 就会后悔。", "Wǒmen bìxū zhēnxī shíjiān, ___ jiù huì hòuhuǐ.", "We must cherish time, otherwise we'll regret it.", ["否则", "因此", "毕竟", "然而"], 0, "否则 (fǒuzé) = otherwise."),
          q("Vocabulary", "趋势", "qūshì", "trend / tendency", ["mistake", "trend / tendency", "tradition", "standard"], 1, "发展趋势 = development trend.")
        ]
      }
    ]
  },
  // === HSK 5 (ri: 4) ===
  {
    name: "HSK 5 · Golden Archipelago",
    tier: "HSK 5",
    quests: [
      {
        title: "Cloud Pavilion",
        desc: "Formal writing, register & academic expressions",
        items: [
          q("Vocabulary", "衡量", "héngliáng", "to weigh / measure / evaluate", ["to ignore", "to weigh / measure", "to exaggerate", "to cancel"], 1, "衡量标准 = standard of measurement."),
          q("Complete the sentence", "这一政策在短期内 ___ 见效，但长期效果显著。", "Zhè yì zhèngcè zài duǎnqī nèi ___ jiànxiào, dàn chángqī xiàoguǒ xiǎnzhù.", "This policy may not show results short-term, yet long-term impact is notable.", ["未必", "必然", "难免", "何况"], 0, "未必 (wèibì) = not necessarily."),
          q("Meaning", "任何事物都具有两面性，应当客观地看待。", "Rènhé shìwù dōu jùyǒu liǎngmiànxìng, yīngdāng kèguān de kàndài.", "Everything has two sides and should be viewed objectively.", ["Only focus on good sides.", "Everything has two sides and should be viewed objectively.", "Ignore complex issues.", "View things emotionally."], 1, "客观 (kèguān) = objective; 两面性 = duality."),
          q("Vocabulary", "倡导", "chàngdǎo", "to advocate / promote", ["to forbid", "to advocate / promote", "to imitate", "to postpone"], 1, "倡导环保 = advocate environmental protection."),
          q("Complete the sentence", "他虽然经验丰富，但也 ___ 会犯错。", "Tā suīrán jīngyàn fēngfù, dàn yě ___ huì fàncuò.", "Although experienced, he inevitably makes mistakes.", ["难免", "未必", "固然", "何必"], 0, "难免 (nánmiǎn) = hard to avoid / inevitably."),
          q("Vocabulary", "弥补", "míbǔ", "to make up for / compensate", ["to waste", "to make up for / compensate", "to reveal", "to abandon"], 1, "弥补不足 = make up for shortcomings.")
        ]
      },
      {
        title: "Starlight Observatory",
        desc: "Four-character idioms (成语) & figurative language",
        items: [
          q("Idiom (成语)", "半途而废", "bàn tú ér fèi", "give up halfway", ["succeed instantly", "give up halfway", "work tirelessly", "start from scratch"], 1, "Literally: abandon the journey halfway."),
          q("Idiom (成语)", "画蛇添足", "huà shé tiān zú", "ruin something by overdoing it", ["be very creative", "ruin something by overdoing it", "draw skillfully", "miss an opportunity"], 1, "Literally: add feet when drawing a snake."),
          q("Idiom (成语)", "一举两得", "yì jǔ liǎng dé", "kill two birds with one stone", ["fail twice", "kill two birds with one stone", "wait patiently", "change one's mind"], 1, "Literally: one action, two gains."),
          q("Complete the sentence", "学习外语没有捷径，必须 ___ 。", "Xuéxí wàiyǔ méiyǒu jiéjìng, bìxū ___ .", "There's no shortcut in languages; one must proceed step by step.", ["循序渐进", "半途而废", "画蛇添足", "马马虎虎"], 0, "循序渐进 = progress gradually in proper sequence."),
          q("Idiom (成语)", "豁然开朗", "huò rán kāi lǎng", "suddenly see the light / understand clearly", ["feel deeply confused", "suddenly see the light", "become furious", "grow silent"], 1, "Describes sudden clarity or an open vista."),
          q("Vocabulary", "蕴含", "yùnhán", "to contain / embody (deeper meaning)", ["to lose", "to contain / embody", "to repeat", "to scatter"], 1, "蕴含深刻道理 = embodies profound truth.")
        ]
      },
      {
        title: "Silver Strait",
        desc: "Economics, psychology & rhetoric: 固然, 何况, 鉴于",
        items: [
          q("Complete the sentence", "___ 目前形势严峻，我们必须制定应急预案。", "___ mùqián xíngshì yánjùn, wǒmen bìxū zhìdìng yìngjí yù'àn.", "In view of the severe situation, we must make a contingency plan.", ["鉴于", "尽管", "除非", "哪怕"], 0, "鉴于 (jiànyú) = in view of / considering (formal)."),
          q("Vocabulary", "妥协", "tuǒxié", "to compromise", ["to insist", "to compromise", "to celebrate", "to investigate"], 1, "达成妥协 = reach a compromise."),
          q("Complete the sentence", "连专家都解决不了，___ 是我一个新手呢？", "Lián zhuānjiā dōu jiějué bùliǎo, ___ shì wǒ yí gè xīnshǒu ne?", "Even experts can't solve it, let alone a beginner like me.", ["何况", "固然", "然而", "否则"], 0, "何况 (hékuàng) = let alone / all the more."),
          q("Vocabulary", "剖析", "pōuxī", "to analyze / dissect in depth", ["to praise", "to analyze in depth", "to memorize", "to hide"], 1, "深入剖析 = deeply dissect/analyze."),
          q("Vocabulary", "敏锐", "mǐnruì", "keen / sharp / perceptive", ["dull", "keen / perceptive", "clumsy", "stubborn"], 1, "目光敏锐 = sharp-eyed / perceptive."),
          q("Complete the sentence", "天赋 ___ 重要，但后天的努力更关键。", "Tiānfù ___ zhòngyào, dàn hòutiān de nǔlì gèng guānjiàn.", "Talent is admittedly important, yet effort matters more.", ["固然", "未必", "难免", "岂止"], 0, "固然…但… = admittedly… however…")
        ]
      }
    ]
  },
  // === HSK 6 (ri: 5) ===
  {
    name: "HSK 6 · Imperial Apex",
    tier: "HSK 6",
    quests: [
      {
        title: "Phoenix Gate",
        desc: "High-register lexicon & literary precision",
        items: [
          q("Vocabulary", "潜移默化", "qián yí mò huà", "exert a subtle, imperceptible influence", ["change violently overnight", "exert a subtle influence", "refuse to adapt", "imitate blindly"], 1, "Describes deep cultural or environmental influence over time."),
          q("Vocabulary", "毋庸置疑", "wú yōng zhì yí", "beyond a shadow of a doubt", ["hard to believe", "beyond a shadow of a doubt", "still under debate", "purely accidental"], 1, "Literally: no need to raise doubt."),
          q("Complete the sentence", "这种观点看似有理，实则 ___ 逻辑。", "Zhè zhǒng guāndiǎn kànsì yǒulǐ, shízé ___ luójí.", "This view seems reasonable, yet actually lacks logic.", ["缺乏", "蕴含", "遵循", "赋予"], 0, "看似…实则… = seemingly… in reality…"),
          q("Vocabulary", "诠释", "quánshì", "to interpret / expound deeply", ["to delete", "to interpret / expound", "to imitate", "to confuse"], 1, "Used in philosophy, art, and academic writing."),
          q("Vocabulary", "兼顾", "jiāngù", "to give consideration to both / balance", ["to abandon one", "to balance / cover both", "to compete fiercely", "to exaggerate"], 1, "兼顾效率与公平 = balance efficiency and fairness."),
          q("Complete the sentence", "面对突发危机，他依然保持 ___ ，妥善处置。", "Miànduì tūfā wēijī, tā yīrán bǎochí ___ , tuǒshàn chǔzhì.", "Facing a sudden crisis, he remained calm and handled it well.", ["镇定", "仓促", "敷衍", "浮躁"], 0, "镇定 (zhèndìng) = calm and composed.")
        ]
      },
      {
        title: "Eclipse Sanctum",
        desc: "Subtle synonyms, classical echoes & irony",
        items: [
          q("Idiom (成语)", "居安思危", "jū ān sī wēi", "be prepared for danger in times of peace", ["enjoy luxury forever", "prepare for danger in peace", "flee from trouble", "take reckless risks"], 1, "Classic strategic idiom from the Book of Documents."),
          q("Vocabulary", "敷衍", "fūyǎn", "to do perfunctorily / go through the motions", ["to work meticulously", "to act perfunctorily", "to inspire others", "to clarify"], 1, "敷衍塞责 = shirk responsibility with half-hearted effort."),
          q("Idiom (成语)", "相辅相成", "xiāng fǔ xiāng chéng", "complement and reinforce each other", ["contradict each other", "complement each other", "replace each other", "compete endlessly"], 1, "Used for mutually supportive concepts or systems."),
          q("Complete the sentence", "作者以极其 ___ 的笔触，描绘了时代的变迁。", "Zuòzhě yǐ jíqí ___ de bǐchù, miáohuì le shídài de biànqiān.", "With an exquisitely delicate touch, the author depicts the era's shifts.", ["细腻", "粗糙", "草率", "生硬"], 0, "细腻 (xìnì) = fine, delicate, nuanced."),
          q("Vocabulary", "悖论", "bèilùn", "paradox", ["conclusion", "paradox", "evidence", "consensus"], 1, "Common in logic, science, and philosophical essays."),
          q("Idiom (成语)", "高瞻远瞩", "gāo zhān yuǎn zhǔ", "take a broad, long-term view; farsighted", ["be shortsighted", "be farsighted", "hesitate endlessly", "ignore reality"], 1, "Literally: stand high and gaze far.")
        ]
      },
      {
        title: "Dragon's Throne",
        desc: "Grand Final Trial: HSK 6 mastery & discourse fluency",
        items: [
          q("Meaning", "凡事预则立，不预则废。", "Fánshì yù zé lì, bú yù zé fèi.", "Preparedness ensures success; lack of it spells failure.", ["Luck determines everything.", "Preparedness ensures success; lack of it spells failure.", "Never plan ahead.", "Act first, think later."], 1, "A famous classical maxim from the Book of Rites (《礼记》)."),
          q("Vocabulary", "契合", "qìhé", "to align closely / resonate with", ["to clash with", "to align / resonate with", "to postpone", "to neglect"], 1, "高度契合 = highly aligned."),
          q("Idiom (成语)", "精益求精", "jīng yì qiú jīng", "constantly strive for perfection", ["settle for less", "strive for perfection", "rush the job", "give up early"], 1, "Literally: already refined, seek even greater refinement."),
          q("Complete the sentence", "唯有脚踏实地，方能 ___ 远大的理想。", "Wéiyǒu jiǎotàshídì, fāngnéng ___ yuǎndà de lǐxiǎng.", "Only by staying grounded can one realize lofty ideals.", ["践行", "敷衍", "违背", "搁置"], 0, "唯有…方能… = only by… can one…; 践行 = put into practice."),
          q("Vocabulary", "亟待", "jídài", "urgently await / need immediate action", ["rarely need", "urgently need", "quietly ignore", "already solved"], 1, "亟待解决 = urgently awaiting resolution."),
          q("Idiom (成语)", "海纳百川", "hǎi nà bǎi chuān", "all-embracing / open-minded like the sea", ["narrow-minded", "all-embracing / open-minded", "isolated from the world", "strictly exclusive"], 1, "Literally: the sea receives a hundred rivers.")
        ]
      }
    ]
  }
];

// Base map nodes (original 18)
const mapNodes = [
  { ri: 0, qi: 0, tier: "HSK 1", icon: "🏮", name: "Forgotten Village", region: "HSK 1 · Dawn Valley", desc: "Greetings, names, pronouns & nationality", req: 0 },
  { ri: 0, qi: 1, tier: "HSK 1", icon: "⏰", name: "Numbers & Time", region: "HSK 1 · Dawn Valley", desc: "Counting, dates, clock time & age", req: 1 },
  { ri: 0, qi: 2, tier: "HSK 1", icon: "🍵", name: "The Tea House", region: "HSK 1 · Dawn Valley", desc: "Food, drinks, preferences & shopping", req: 2 },
  { ri: 1, qi: 0, tier: "HSK 2", icon: "🌤️", name: "Lotus Crossing", region: "HSK 2 · Jade Frontier", desc: "Weather, hobbies & comparisons (比)", req: 3 },
  { ri: 1, qi: 1, tier: "HSK 2", icon: "🐪", name: "Silk Road", region: "HSK 2 · Jade Frontier", desc: "Transport, travel, directions & distance", req: 4 },
  { ri: 1, qi: 2, tier: "HSK 2", icon: "🪔", name: "Lantern District", region: "HSK 2 · Jade Frontier", desc: "Routines, 了 actions & health", req: 5 },
  { ri: 2, qi: 0, tier: "HSK 3", icon: "🎋", name: "Bamboo Citadel", region: "HSK 3 · Celestial Spire", desc: "Connectors: 如果…就…, 不仅…而且…", req: 6 },
  { ri: 2, qi: 1, tier: "HSK 3", icon: "📜", name: "Cloud Archive", region: "HSK 3 · Celestial Spire", desc: "The 把 (bǎ) & 被 (bèi) structures", req: 7 },
  { ri: 2, qi: 2, tier: "HSK 3", icon: "🌉", name: "Jade Bridge", region: "HSK 3 · Celestial Spire", desc: "Work, experience (过) & decisions", req: 8 },
  { ri: 3, qi: 0, tier: "HSK 4", icon: "⚓", name: "Iron Harbor", region: "HSK 4 · Crimson Bastion", desc: "Abstract vocab & 尽管…还是…", req: 9 },
  { ri: 3, qi: 1, tier: "HSK 4", icon: "🪨", name: "Obsidian Pass", region: "HSK 4 · Crimson Bastion", desc: "Debate, 宁可…也不… & 到底", req: 10 },
  { ri: 3, qi: 2, tier: "HSK 4", icon: "🏛️", name: "Amber Courtyard", region: "HSK 4 · Crimson Bastion", desc: "Media & nuance: 既然, 逐渐, 否则", req: 11 },
  { ri: 4, qi: 0, tier: "HSK 5", icon: "☁️", name: "Cloud Pavilion", region: "HSK 5 · Golden Archipelago", desc: "Formal writing & academic register", req: 12 },
  { ri: 4, qi: 1, tier: "HSK 5", icon: "🔭", name: "Starlight Spire", region: "HSK 5 · Golden Archipelago", desc: "Four-character idioms (成语)", req: 13 },
  { ri: 4, qi: 2, tier: "HSK 5", icon: "🌊", name: "Silver Strait", region: "HSK 5 · Golden Archipelago", desc: "Rhetoric: 固然, 何况, 鉴于", req: 14 },
  { ri: 5, qi: 0, tier: "HSK 6", icon: "🦅", name: "Phoenix Gate", region: "HSK 6 · Imperial Apex", desc: "High-register lexicon & precision", req: 15 },
  { ri: 5, qi: 1, tier: "HSK 6", icon: "🌒", name: "Eclipse Sanctum", region: "HSK 6 · Imperial Apex", desc: "Subtle synonyms & classical echoes", req: 16 },
  { ri: 5, qi: 2, tier: "HSK 6", icon: "🏯", name: "Dragon's Throne", region: "HSK 6 · Final Boss", desc: "Grand HSK 6 mastery trial", req: 17 }
];


// Expanded EXTRA quests: 5 new quests per tier (2 original EXTRA + 3 brand new rich quests = 48 total quests!)
const EXTRA = [
  // HSK 1 (+5 quests -> 8 total)
  [
    ['Family Courtyard','🏠','Family, people & home',[
      ['妈妈','māma','mom'],['爸爸','bàba','dad'],['哥哥','gēge','older brother'],['姐姐','jiějie','older sister'],['弟弟','dìdi','younger brother'],['孩子','háizi','child'],['家','jiā','home / family'],['我家有四口人。','Wǒ jiā yǒu sì kǒu rén.','There are four people in my family.']
    ]],
    ['Market Street','🛒','Colors, animals & daily verbs',[
      ['红色','hóngsè','red'],['猫','māo','cat'],['狗','gǒu','dog'],['水果','shuǐguǒ','fruit'],['买','mǎi','to buy'],['看书','kàn shū','to read a book'],['我有一只小狗。','Wǒ yǒu yì zhī xiǎo gǒu.','I have a little dog.'],['她在看电视。','Tā zài kàn diànshì.','She is watching TV.']
    ]],
    ['Directions & Positions','🧭','上 / 下 / 里 / 外 / 前面 / 后面',[
      ['上面','shàngmian','above / on top'],['下面','xiàmian','below / under'],['里面','lǐmian','inside'],['外面','wàimian','outside'],['前面','qiánmian','in front'],['后面','hòumian','behind'],['书在桌子上面。','Shū zài zhuōzi shàngmian.','The book is on top of the table.'],['小猫在椅子下面。','Xiǎo māo zài yǐzi xiàmian.','The kitten is under the chair.']
    ]],
    ['Clothes & Colors','👕','Clothing items & basic colors',[
      ['衣服','yīfu','clothes'],['裤子','kùzi','pants / trousers'],['鞋子','xiézi','shoes'],['白色','báisè','white'],['黑色','hēisè','black'],['蓝色','lánsè','blue'],['我喜欢这件红色的衣服。','Wǒ xǐhuan zhè jiàn hóngsè de yīfu.','I like this red piece of clothing.'],['他穿着一双黑色的鞋子。','Tā chuānzhe yì shuāng hēisè de xiézi.','He is wearing a pair of black shoes.']
    ]],
    ['School & Classroom','🏫','Classroom objects & learning verbs',[
      ['学校','xuéxiào','school'],['教室','jiàoshì','classroom'],['同学','tóngxué','classmate'],['汉字','Hànzì','Chinese character'],['写字','xiě zì','to write characters'],['听','tīng','to listen'],['我们在教室里学习中文。','Wǒmen zài jiàoshì lǐ xuéxí Zhōngwén.','We study Chinese in the classroom.'],['请看黑板上的汉字。','Qǐng kàn hēibǎn shàng de Hànzì.','Please look at the Chinese characters on the blackboard.']
    ]]
  ],
  // HSK 2 (+5 quests -> 8 total)
  [
    ['Harbor Town','🏙️','City & places',[
      ['医院','yīyuàn','hospital'],['银行','yínháng','bank'],['图书馆','túshūguǎn','library'],['超市','chāoshì','supermarket'],['地铁','dìtiě','subway'],['路口','lùkǒu','intersection'],['请问，洗手间在哪儿？','Qǐngwèn, xǐshǒujiān zài nǎr?','Excuse me, where is the restroom?'],['前面有一家咖啡店。','Qiánmiàn yǒu yì jiā kāfēidiàn.','There is a café up ahead.']
    ]],
    ['Jade Market','🛍️','Shopping, body & health',[
      ['便宜','piányi','cheap'],['贵','guì','expensive'],['头疼','tóuténg','headache'],['感冒','gǎnmào','to catch a cold'],['生病','shēngbìng','to get sick'],['休息','xiūxi','to rest'],['这件衣服太大了。','Zhè jiàn yīfu tài dà le.','This piece of clothing is too big.'],['我想换一个小的。','Wǒ xiǎng huàn yí gè xiǎo de.','I’d like to swap it for a smaller one.']
    ]],
    ['Restaurant Ordering','🍜','Menus, flavors & paying the bill',[
      ['菜单','càidān','menu'],['服务员','fúwùyuán','waiter / server'],['好吃','hǎochī','delicious'],['辣','là','spicy'],['买单','mǎidān','to pay the bill'],['筷子','kuàizi','chopsticks'],['服务员，请给我菜单。','Fúwùyuán, qǐng gěi wǒ càidān.','Waiter, please give me the menu.'],['这个菜有点儿辣，但是很好吃。','Zhège cài yǒudiǎnr là, dànshì hěn hǎochī.','This dish is a bit spicy, but very delicious.']
    ]],
    ['Hobbies & Sports','⚽','Free time, ball games & exercise',[
      ['篮球','lánqiú','basketball'],['足球','zúqiú','soccer / football'],['跑步','pǎobù','to jog / run'],['拍照','pāizhào','to take photos'],['画画','huàhuà','to draw / paint'],['运动','yùndòng','exercise / sports'],['我周末常常和朋友打篮球。','Wǒ zhōumò chángcháng hé péngyou dǎ lánqiú.','I often play basketball with friends on weekends.'],['运动对身体非常好。','Yùndòng duì shēntǐ fēicháng hǎo.','Exercise is very good for the body.']
    ]],
    ['Phone Calls & Plans','📞','Making appointments & scheduling',[
      ['电话','diànhuà','telephone'],['时间','shíjiān','time'],['见面','jiànmiàn','to meet up'],['有空','yǒukòng','to be free / have time'],['等一下','děng yíxià','wait a moment'],['晚上','wǎnshang','evening / night'],['你明天晚上有空吗？','Nǐ míngtiān wǎnshang yǒukòng ma?','Are you free tomorrow evening?'],['我们七点在地铁站见面吧。','Wǒmen qī diǎn zài dìtiězhàn jiànmiàn ba.','Let’s meet at the subway station at seven.']
    ]]
  ],
  // HSK 3 (+5 quests -> 8 total)
  [
    ['Letter Harbor','✉️','School, study & exams',[
      ['作业','zuòyè','homework'],['考试','kǎoshì','exam'],['成绩','chéngjì','grades / results'],['复习','fùxí','to review'],['提高','tígāo','to improve'],['容易','róngyì','easy'],['他的成绩比我好得多。','Tā de chéngjì bǐ wǒ hǎo de duō.','His grades are much better than mine.'],['如果明天下雨，我们就不去公园了。','Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.','If it rains tomorrow, we won’t go to the park.']
    ]],
    ['Lantern Pier','🎏','Feelings & everyday life',[
      ['开心','kāixīn','happy'],['担心','dānxīn','to worry'],['紧张','jǐnzhāng','nervous'],['重要','zhòngyào','important'],['准备','zhǔnbèi','to prepare'],['参加','cānjiā','to take part in'],['终于','zhōngyú','finally'],['你应该多锻炼身体。','Nǐ yīnggāi duō duànliàn shēntǐ.','You should exercise more.']
    ]],
    ['Airport & Travel','✈️','Flights, luggage & travel issues',[
      ['护照','hùzhào','passport'],['行李','xíngli','luggage'],['迟到','chídào','to be late'],['迷路','mílù','to get lost'],['起飞','qǐfēi','to take off (plane)'],['检查','jiǎnchá','to inspect / check'],['航班因为天气原因晚点了。','Hángbān yīnwèi tiānqì yuányīn wǎndiǎn le.','The flight was delayed due to weather.'],['请把护照和机票拿出来。','Qǐng bǎ hùzhào hé jīpiào ná chūlái.','Please take out your passport and plane ticket.']
    ]],
    ['Apartments & Renting','🔑','Housing, furniture & neighbors',[
      ['房租','fángzū','rent'],['房东','fángdōng','landlord'],['搬家','bānjiā','to move house'],['邻居','línjū','neighbor'],['安静','ānjìng','quiet'],['冰箱','bīngxiāng','refrigerator'],['这个房间又大又明亮。','Zhège fángjiān yòu dà yòu míngliàng.','This room is both big and bright.'],['我打算下个月搬到市中心去。','Wǒ dǎsuàn xià ge yuè bān dào shìzhōngxīn qù.','I plan to move to the city center next month.']
    ]],
    ['Health & Clinic','🩺','Symptoms, medicine & doctors',[
      ['发烧','fāshāo','to have a fever'],['咳嗽','késou','to cough'],['吃药','chī yào','to take medicine'],['打针','dǎzhēn','to get an injection'],['健康','jiànkāng','healthy'],['疼','téng','to hurt / ache'],['医生让我多喝热水，好好休息。','Yīshēng ràng wǒ duō hē rèshuǐ, hǎohǎo xiūxi.','The doctor told me to drink more hot water and rest well.'],['你发烧了，应该马上去医院。','Nǐ fāshāo le, yīnggāi mǎshàng qù yīyuàn.','You have a fever; you should go to the hospital right away.']
    ]]
  ],
  // HSK 4 (+5 quests -> 8 total)
  [
    ['Copper Gate','🔔','Work & career',[
      ['招聘','zhāopìn','to recruit'],['应聘','yìngpìn','to apply for a job'],['合同','hétong','contract'],['竞争','jìngzhēng','to compete'],['压力','yālì','pressure'],['业务','yèwù','business / operations'],['他在这家公司工作了五年，经验很丰富。','Tā zài zhè jiā gōngsī gōngzuò le wǔ nián, jīngyàn hěn fēngfù.','He has worked at this company for five years and is very experienced.'],['面对压力，我们要学会调整心态。','Miànduì yālì, wǒmen yào xuéhuì tiáozhěng xīntài.','Facing pressure, we need to learn to adjust our mindset.']
    ]],
    ['Verdant Terrace','🌿','Environment & society',[
      ['环境','huánjìng','environment'],['污染','wūrǎn','pollution'],['资源','zīyuán','resources'],['保护','bǎohù','to protect'],['节约','jiéyuē','to save / economize'],['社会','shèhuì','society'],['随着科技的发展，生活越来越方便。','Suízhe kējì de fāzhǎn, shēnghuó yuè lái yuè fāngbiàn.','With technology developing, life is getting more and more convenient.'],['我们应该节约用水，保护环境。','Wǒmen yīnggāi jiéyuē yòng shuǐ, bǎohù huánjìng.','We should save water and protect the environment.']
    ]],
    ['Tech & Internet','💻','Digital life, apps & privacy',[
      ['密码','mìmǎ','password'],['下载','xiàzài','to download'],['隐私','yǐnsī','privacy'],['人工智能','réngōng zhìnéng','artificial intelligence'],['效率','xiàolǜ','efficiency'],['升级','shēngjí','to upgrade'],['不要随便在网上透露个人隐私。','Búyào suíbiàn zài wǎngshàng tòulù gèrén yǐnsī.','Do not casually disclose personal privacy online.'],['这个软件帮助我大大提高了工作效率。','Zhège ruǎnjiàn bāngzhù wǒ dàdà tígāo le gōngzuò xiàolǜ.','This software helped me greatly improve work efficiency.']
    ]],
    ['Cultural Etiquette','🎁','Manners, customs & respect',[
      ['礼貌','lǐmào','polite / politeness'],['风俗','fēngsú','custom / tradition'],['邀请','yāoqǐng','to invite'],['误会','wùhuì','misunderstanding'],['歉意','qiànyì','apology / regret'],['尊重','zūnzhòng','to respect'],['了解当地的风俗习惯非常重要。','Liǎojiě dāngdì de fēngsú xíguàn fēicháng zhòngyào.','Understanding local customs and habits is very important.'],['不同文化之间难免会产生一些误会。','Bùtóng wénhuà zhījiān nánmiǎn huì chǎnshēng yìxiē wùhuì.','Some misunderstandings inevitably arise between different cultures.']
    ]],
    ['Relationships & Advice','💬','Trust, communication & empathy',[
      ['信任','xìnrèn','to trust'],['沟通','gōutōng','to communicate'],['原谅','yuánliàng','to forgive'],['建议','jiànyì','suggestion / advice'],['安慰','ānwèi','to comfort / console'],['性格','xìnggé','personality'],['夫妻之间最重要的是相互信任和沟通。','Fūqī zhījiān zuì zhòngyào de shì xiānghù xìnrèn hé gōutōng.','The most important things between spouses are mutual trust and communication.'],['谢谢你的建议，我会认真考虑的。','Xièxie nǐ de jiànyì, wǒ huì rènzhēn kǎolǜ de.','Thank you for your advice; I will consider it seriously.']
    ]]
  ],
  // HSK 5 (+5 quests -> 8 total)
  [
    ['Pearl Library','📚','Culture & ideas',[
      ['传统','chuántǒng','tradition'],['文明','wénmíng','civilization'],['观念','guānniàn','concept / notion'],['象征','xiàngzhēng','symbol / to symbolize'],['弘扬','hóngyáng','to promote / carry forward'],['继承','jìchéng','to inherit'],['龙在中国文化中象征着吉祥和力量。','Lóng zài Zhōngguó wénhuà zhōng xiàngzhēng zhe jíxiáng hé lìliàng.','In Chinese culture the dragon symbolizes good fortune and strength.'],['年轻一代应当继承并弘扬优秀的传统。','Niánqīng yí dài yīngdāng jìchéng bìng hóngyáng yōuxiù de chuántǒng.','The younger generation should inherit and promote fine traditions.']
    ]],
    ['Coral Bazaar','💹','Economy & idioms',[
      ['经济','jīngjì','economy'],['投资','tóuzī','to invest'],['通货膨胀','tōnghuò péngzhàng','inflation'],['消费','xiāofèi','to spend / consume'],['理智','lǐzhì','rational'],['一目了然','yí mù liǎo rán','clear at a glance','i'],['迫不及待','pò bù jí dài','can’t wait','i'],['得不偿失','dé bù cháng shī','the gain isn’t worth the loss','i']
    ]],
    ['Science & Innovation','🔬','Research, breakthroughs & logic',[
      ['突破','tūpò','breakthrough'],['试验','shìyàn','experiment / trial'],['领域','lǐngyù','field / domain'],['成果','chéngguǒ','achievement / result'],['前沿','qiányán','cutting-edge / frontier'],['革新','géxīn','innovation / reform'],['科研团队在这个领域取得了重大突破。','Kēyán tuánduì zài zhège lǐngyù qǔdé le zhòngdà tūpò.','The research team achieved a major breakthrough in this field.'],['技术创新推动了整个行业的转型升级。','Jìshù chuàngxīn tuīdòng le zhěnggè hángyè de zhuǎnxíng shēngjí.','Technological innovation drove the transformation and upgrade of the entire industry.']
    ]],
    ['Media & Journalism','📰','News, public opinion & reporting',[
      ['舆论','yúlùn','public opinion'],['报道','bàodào','to report (news)'],['采访','cǎifǎng','to interview'],['权威','quánwēi','authority / authoritative'],['曝光','bàoguāng','to expose (to media)'],['客观','kèguān','objective'],['新闻报道应当遵循客观公正的原则。','Xīnwén bàodào yīngdāng zūnxún kèguān gōngzhèng de yuánzé.','News reporting should follow the principles of objectivity and fairness.'],['这条消息迅速引发了广泛的舆论关注。','Zhè tiáo xiāoxi xùnsù yǐnfā le guǎngfàn de yúlùn guānzhù.','This news rapidly sparked widespread public attention.']
    ]],
    ['Literary Allusions','📜','History, heritage & classic idioms',[
      ['典故','diǎngù','literary allusion'],['沧桑','cāngsāng','great changes / vicissitudes'],['蕴含','yùnhán','to contain / embody'],['名副其实','míng fù qí shí','worthy of the name','i'],['深入浅出','shēn rù qiǎn chū','explain profound ideas simply','i'],['举足轻重','jǔ zú qīng zhòng','play a decisive role','i'],['画龙点睛','huà lóng diǎn jīng','add the finishing touch','i'],['他讲起历史典故总是那么深入浅出。','Tā jiǎng qǐ lìshǐ diǎngù zǒngshì nàme shēnrù qiǎnchū.','When he talks about historical allusions, he always explains them so clearly.']
    ]]
  ],
  // HSK 6 (+5 quests -> 8 total)
  [
    ['Jade Archive','🏺','Classical sayings & idioms',[
      ['一丝不苟','yì sī bù gǒu','meticulous, not sloppy at all','i'],['脚踏实地','jiǎo tà shí dì','down-to-earth, practical','i'],['取长补短','qǔ cháng bǔ duǎn','learn from others to make up for one’s weaknesses','i'],['持之以恒','chí zhī yǐ héng','to persevere','i'],['引经据典','yǐn jīng jù diǎn','to cite the classics','i'],['昙花一现','tán huā yí xiàn','a fleeting flash of brilliance','i'],['千里之行，始于足下。','Qiān lǐ zhī xíng, shǐ yú zúxià.','A journey of a thousand miles begins with a single step.'],['学而不思则罔，思而不学则殆。','Xué ér bù sī zé wǎng, sī ér bù xué zé dài.','Learning without thinking is futile; thinking without learning is perilous.']
    ]],
    ['Silent Summit','🏔️','Abstract & formal language',[
      ['辩证','biànzhèng','dialectical'],['范畴','fànchóu','category / scope'],['渗透','shèntòu','to permeate'],['颠覆','diānfù','to overturn'],['凝聚','níngjù','to unite / condense'],['摒弃','bìngqì','to discard'],['不言而喻','bù yán ér yù','self-evident','i'],['这一发现颠覆了人们长期以来的认知。','Zhè yí fāxiàn diānfù le rénmen chángqī yǐlái de rènzhī.','This discovery overturned what people had long understood.'],['科技已经渗透到社会生活的方方面面。','Kējì yǐjīng shèntòu dào shèhuì shēnghuó de fāngfāngmiànmiàn.','Technology has permeated every aspect of social life.']
    ]],
    ['Philosophy & Ethics','⚖️','Morality, reasoning & human nature',[
      ['道德','dàodé','morality / ethics'],['良知','liángzhī','conscience'],['本质','běnzhì','essence / nature'],['理性','lǐxìng','rationality / reason'],['权衡','quánhéng','to weigh (pros and cons)'],['践行','jiànxíng','to put into practice'],['在利益与道德之间，必须保持清醒的权衡。','Zài lìyì yǔ dàodé zhījiān, bìxū bǎochí qīngxǐng de quánhéng.','Between self-interest and morality, one must maintain a clear-headed balance.'],['真正的智慧在于透过现象看清本质。','Zhēnzhèng de zhìhuì zàiyú tòuguò xiànxiàng kànqīng běnzhì.','True wisdom lies in seeing through appearances to grasp the essence.']
    ]],
    ['Law & Governance','🏛️','Justice, institutions & policy',[
      ['法规','fǎguī','laws and regulations'],['制裁','zhìcái','sanctions / to penalize'],['捍卫','hànwèi','to defend / uphold'],['颁布','bānbù','to promulgate / enact'],['公正','gōngzhèng','impartial / just'],['落实','luòshí','to implement thoroughly'],['新颁布的法规旨在捍卫消费者的合法权益。','Xīn bānbù de fǎguī zhǐzài hànwèi xiāofèizhě de héfǎ quányì.','The newly enacted regulations aim to defend consumers’ legitimate rights.'],['各项政策必须真正落实到基层。','Gè xiàng zhèngcè bìxū zhēnzhèng luòshí dào jīcéng.','Every policy must be genuinely implemented at the grassroots level.']
    ]],
    ['Grand Discourse','🐉','Advanced idioms & rhetorical mastery',[
      ['未雨绸缪','wèi yǔ chóu móu','prepare for a rainy day','i'],['实事求是','shí shì qiú shì','seek truth from facts','i'],['任重道远','rèn zhòng dào yuǎn','heavy burden and long road ahead','i'],['潜移默化','qián yí mò huà','subtle, imperceptible influence','i'],['相濡以沫','xiāng rú yǐ mò','help each other in hard times','i'],['集思广益','jí sī guǎng yì','pool wisdom for broader benefit','i'],['推陈出新','tuī chén chū xīn','discard the old and bring forth the new','i'],['面对复杂的局势，唯有集思广益方能破局。','Miànduì fùzá de júshì, wéiyǒu jísīguǎngyì fāngnéng pòjú.','Facing a complex situation, only by pooling wisdom can we break the deadlock.']
    ]]
  ]
];


const achievementDefs = [
  { id: 'first', icon: 'sprout', label: 'First step', check: s => s.completed.length >= 1 },
  { id: 'q10', icon: 'lantern', label: '10 quests', check: s => s.completed.length >= 10 },
  { id: 'q20', icon: 'book', label: '20 quests', check: s => s.completed.length >= 20 },
  { id: 'q30', icon: 'mountain', label: '30 quests', check: s => s.completed.length >= 30 },
  { id: 'q40', icon: 'wave', label: '40 quests', check: s => s.completed.length >= 40 },
  { id: 'all48', icon: 'gate', label: 'HSK 6 sage', check: s => s.completed.length >= 48 },
  { id: 'streak5', icon: 'bolt', label: '5 in a row', check: s => s.bestStreak >= 5 },
  { id: 'perfect', icon: 'trophy', label: 'Perfection', check: s => s.perfects >= 1 },
  { id: 'days3', icon: 'flame', label: '3-day streak', check: s => s.dayStreak >= 3 }
];

const tierColors = { "HSK 1": "#73d6a0", "HSK 2": "#f2bd61", "HSK 3": "#93c5fd", "HSK 4": "#7dd3fc", "HSK 5": "#f9a8d4", "HSK 6": "#c084fc" };

  return { id: 'zh', language: 'zh-CN', languageName: 'Chinese', ttsLang: 'zh-CN', testText: '你好，欢迎来到中文冒险！', regions, mapNodes, EXTRA, q, achievements: achievementDefs, tierColors };
})();
