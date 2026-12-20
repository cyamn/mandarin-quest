window.Q_CONTENT_PACKS = window.Q_CONTENT_PACKS || {};
window.Q_CONTENT_PACKS.zh = (() => {
function q(type, hanzi, pinyin, translation, opts, correct, explain) { return { type, hanzi, pinyin, translation, opts, correct, explain }; }

const regions = [
  // === HSK 1 (ri: 0) ===
  {
    name: "HSK 1 · Foundations",
    tier: "HSK 1",
    quests: [
      {
        title: "Greetings & Introductions",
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
        title: "Food, Drinks & Shopping",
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
    name: "HSK 2 · Everyday Communication",
    tier: "HSK 2",
    quests: [
      {
        title: "Weather, Hobbies & Comparisons",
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
        title: "Transport & Directions",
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
        title: "Routines, 了 & Health",
        desc: "Routines, completed actions (了) & health",
        items: [
          q("Meaning", "他每天早上六点起床。", "Tā měitiān zǎoshang liù diǎn qǐchuáng.", "He gets up at six every morning.", ["He sleeps at six.", "He gets up at six every morning.", "He eats at six.", "He works at six."], 1, "起床 = get out of bed."),
          q("Vocabulary", "准备", "zhǔnbèi", "to prepare", ["to rest", "to prepare", "to finish", "to wait"], 1, "准备 means to prepare/get ready."),
          q("Complete the sentence", "我已经 ___ 了早饭。", "Wǒ yǐjīng ___ le zǎofàn.", "I have already eaten breakfast.", ["吃", "喝", "看", "写"], 0, "已经…了 indicates something has already happened."),
          q("Vocabulary", "生病", "shēngbìng", "to get sick", ["to get well", "to get sick", "to exercise", "to sleep"], 1, "生病 = fall ill."),
          q("Complete the sentence", "你应该多 ___ 。", "Nǐ yīnggāi duō ___.", "You should rest more.", ["休息", "工作", "开始", "告诉"], 0, "休息 = rest."),
          q("Reading", "虽然他很累，但是他还在学习中文。", "Suīrán tā hěn lèi, dànshì tā hái zài xuéxí Zhōngwén.", "What is happening?", ["He stopped studying.", "He is tired but still studying Chinese.", "He is sleeping.", "He is angry."], 1, "虽然…但是… = although… but…")
        ]
      }
    ]
  },
  // === HSK 3 (ri: 2) ===
  {
    name: "HSK 3 · Connected Clauses",
    tier: "HSK 3",
    quests: [
      {
        title: "Logical Connectors",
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
        title: "把 & 被 Structures",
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
        title: "Work, Experience & Plans",
        desc: "Work, experience (过), plans & decisions",
        items: [
          q("Meaning", "我以前去过上海。", "Wǒ yǐqián qùguo Shànghǎi.", "I have been to Shanghai before.", ["I am going to Shanghai.", "I have been to Shanghai before.", "I live in Shanghai.", "I don't know Shanghai."], 1, "Verb + 过 expresses past life experience."),
          q("Vocabulary", "经验", "jīngyàn", "experience", ["salary", "experience", "meeting", "manager"], 1, "工作经验 = work experience."),
          q("Complete the sentence", "他决定 ___ 一个新工作。", "Tā juédìng ___ yí gè xīn gōngzuò.", "He decided to look for a new job.", ["找", "放", "关", "拿"], 0, "找 = look for/find."),
          q("Vocabulary", "满意", "mǎnyì", "satisfied", ["worried", "satisfied", "nervous", "strange"], 1, "满意 = satisfied/pleased."),
          q("Vocabulary", "习惯", "xíguàn", "habit / be used to", ["culture", "habit / be used to", "secret", "hobby"], 1, "习惯 works as both noun and verb."),
          q("Complete the sentence", "关于这个问题，我有一个 ___ 。", "Guānyú zhège wèntí, wǒ yǒu yí gè ___.", "I have a solution for this issue.", ["办法", "历史", "季节", "行李"], 0, "办法 = method/solution.")
        ]
      }
    ]
  },
  // === HSK 4 (ri: 3) ===
  {
    name: "HSK 4 · Argumentation & Nuance",
    tier: "HSK 4",
    quests: [
      {
        title: "Concession & Cause",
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
        title: "Debate & Preferences",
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
        title: "Society, Media & Stance",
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
    name: "HSK 5 · Academic & Idiomatic",
    tier: "HSK 5",
    quests: [
      {
        title: "Formal & Academic Register",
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
        title: "Idioms & Figurative Speech (成语)",
        desc: "Four-character idioms (成语) & figurative language",
        items: [
          q("Idiom (成语)", "半途而废", "bàn tú ér fèi", "give up halfway", ["succeed instantly", "give up halfway", "work tirelessly", "start from scratch"], 1, "Literally: abandon the journey halfway."),
          q("Idiom (成语)", "画蛇添足", "huà shé tiān zú", "ruin something by overdoing it", ["be very creative", "ruin something by overdoing it", "draw skillfully", "miss an opportunity"], 1, "Literally: add feet when drawing a snake."),
          q("Idiom (成语)", "一举两得", "yì jǔ liǎng dé", "kill two birds with one stone", ["fail twice", "kill two birds with one stone", "wait patiently", "change one's mind"], 1, "Literally: one action, two gains."),
          q("Complete the sentence", "学习外语没有捷径，必须 ___ 。", "Xuéxí wàiyǔ méiyǒu jiéjìng, bìxū ___.", "There's no shortcut in languages; one must proceed step by step.", ["循序渐进", "半途而废", "画蛇添足", "马马虎虎"], 0, "循序渐进 = progress gradually in proper sequence."),
          q("Idiom (成语)", "豁然开朗", "huò rán kāi lǎng", "suddenly see the light / understand clearly", ["feel deeply confused", "suddenly see the light", "become furious", "grow silent"], 1, "Describes sudden clarity or an open vista."),
          q("Vocabulary", "蕴含", "yùnhán", "to contain / embody (deeper meaning)", ["to lose", "to contain / embody", "to repeat", "to scatter"], 1, "蕴含深刻道理 = embodies profound truth.")
        ]
      },
      {
        title: "Economics, Psychology & Rhetoric",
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
    name: "HSK 6 · Literary & Discourse Mastery",
    tier: "HSK 6",
    quests: [
      {
        title: "Literary & High-Register Lexicon",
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
        title: "Synonyms, Irony & Classics",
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
        title: "Comprehensive HSK 6 Assessment",
        desc: "Final Assessment: HSK 6 mastery & discourse fluency",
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
  },
  // === HSK 7 (ri: 6) ===
  {
    name: "HSK 7 · Pragmatics & Spoken Nuance",
    tier: "HSK 7",
    quests: [
      {
        title: "Register, Tone & Pragmatics",
        desc: "Spoken vs. written register (口语/书面语), hedging & diplomacy",
        items: [
          q("Register", "该方案尚有待商榷。", "Gāi fāng'àn shàng yǒudài shāngquè.", "Which spoken equivalent best matches this formal sentence?", ["这个方案还得再商量商量。", "这个方案早就定下来了。", "这个方案根本不行。", "这个方案已经作废了。"], 0, "有待商榷 (formal) ≈ 还得再商量商量 (spoken)."),
          q("Vocabulary", "斟酌", "zhēnzhuó", "to weigh carefully / deliberate (words, choices)", ["to reject outright", "to weigh carefully", "to announce hastily", "to copy verbatim"], 1, "斟酌措辞 = choose one's wording carefully."),
          q("Complete the sentence", "此番改革牵涉多方利益，务必 ___ 而行。", "Cǐ fān gǎigé qiānshè duōfāng lìyì, wùbì ___ ér xíng.", "This reform involves many stakeholders; proceed with extreme caution.", ["审慎", "莽撞", "草率", "敷衍"], 0, "审慎 (shěnshèn) = prudent and cautious."),
          q("Pragmatics", "您这番话未免言过其实了吧？", "Nín zhè fān huà wèimiǎn yánguòqíshí le ba?", "What is the speaker politely conveying?", ["You're exaggerating a bit.", "You explained that perfectly.", "You forgot to mention the price.", "You speak very quietly."], 0, "未免…了吧 softens disagreement; 言过其实 = overstate the facts."),
          q("Vocabulary", "委婉", "wěiwǎn", "tactful / euphemistic / indirect", ["blunt", "tactful / indirect", "sarcastic", "aggressive"], 1, "委婉拒绝 = decline tactfully."),
          q("Complete the sentence", "与其一味指责，___ 冷静下来寻找根源。", "Yǔqí yíwèi zhǐzé, ___ lěngjìng xiàlái xúnzhǎo gēnyuán.", "Rather than blindly blaming, it's better to calm down and find the root cause.", ["不如", "莫非", "何况", "岂非"], 0, "与其…不如… = rather than… it's better to…")
        ]
      },
      {
        title: "Idiomatic Discourse Markers",
        desc: "Natural transitions, emphasis & concession in fluent speech",
        items: [
          q("Vocabulary", "归根结底", "guī gēn jié dǐ", "in the final analysis / ultimately", ["at the very start", "in the final analysis", "by pure chance", "temporarily"], 1, "Used to summarize the core conclusion of an argument."),
          q("Complete the sentence", "他虽然嘴上不饶人，___ 心肠却很软。", "Tā suīrán zuǐshàng bù ráorén, ___ xīncháng què hěn ruǎn.", "Although his tongue is sharp, his heart is actually soft.", ["但", "于是", "因此", "否则"], 0, "虽然…但…却… strengthens the contrast."),
          q("Vocabulary", "平心而论", "píng xīn ér lùn", "to be fair / objectively speaking", ["emotionally", "to be fair / objectively", "recklessly", "secretly"], 1, "Introduces a balanced, calm evaluation."),
          q("Register", "恕我直言", "shù wǒ zhíyán", "excuse my bluntness / to speak frankly", ["please wait here", "excuse my bluntness", "let us celebrate", "I agree completely"], 1, "Polite softener before a candid critique."),
          q("Complete the sentence", "这件事 ___ 我看，未必没有转机。", "Zhè jiàn shì ___ wǒ kàn, wèibì méiyǒu zhuǎnjī.", "In my view, this matter isn't necessarily without a turning point.", ["依", "按", "照", "对"], 0, "依我看 = in my view (literary/formal spoken blend)."),
          q("Vocabulary", "权宜之计", "quányí zhī jì", "a stopgap measure / temporary expedient", ["a permanent law", "a stopgap measure", "a fatal mistake", "a grand tradition"], 1, "权宜 = expedient for the moment.")
        ]
      },
      {
        title: "Workplace Negotiation & Diplomacy",
        desc: "Tactful refusals, framing proposals & managing disagreement",
        items: [
          q("Vocabulary", "周旋", "zhōuxuán", "to maneuver / deal tactfully with stakeholders", ["to resign", "to deal tactfully with", "to ignore", "to broadcast"], 1, "Used in diplomacy, business, and complex negotiations."),
          q("Complete the sentence", "双方经过多轮磋商，终于在核心条款上 ___ 。", "Shuāngfāng jīngguò duō lún cuōshāng, zhōngyú zài héxīn tiáokuǎn shàng ___.", "After multiple rounds of consultation, both sides finally reached a compromise.", ["达成妥协", "半途而废", "南辕北辙", "一意孤行"], 0, "磋商 = consult/negotiate; 达成妥协 = reach a compromise."),
          q("Pragmatics", "这个提议很有启发，不过现阶段落地可能还有难度。", "Zhège tíyì hěn yǒu qǐfā, búguò xiàn jiēduàn luòdì kěnéng hái yǒu nándù.", "What is the speaker actually doing?", ["Politely rejecting or deferring the proposal", "Fully approving immediate rollout", "Asking for a bigger budget", "Changing the meeting time"], 0, "Praising first (很有启发) before citing practical barriers (落地有难度) is classic face-saving refusal."),
          q("Vocabulary", "顾全大局", "gù quán dà jú", "take the overall situation into account", ["focus only on minor details", "prioritize the bigger picture", "abandon all principles", "act impulsively"], 1, "Appeals to collective harmony and long-term outcomes."),
          q("Complete the sentence", "为避免节外生枝，此事最好 ___ 。", "Wèi bìmiǎn jiéwài shēngzhī, cǐ shì zuìhǎo ___.", "To avoid new complications, it is best to keep this low-profile.", ["低调处理", "大肆宣扬", "公开指责", "置之不理"], 0, "节外生枝 = unexpected complications; 低调处理 = handle discreetly."),
          q("Vocabulary", "求同存异", "qiú tóng cún yì", "seek common ground while reserving differences", ["force total agreement", "seek common ground while keeping differences", "cut off all contact", "debate endlessly"], 1, "Cornerstone diplomatic expression.")
        ]
      }
    ]
  },
  // === HSK 8 (ri: 7) ===
  {
    name: "HSK 8 · Classical Roots & Literary Depth",
    tier: "HSK 8",
    quests: [
      {
        title: "Classical Roots & Literary Chinese",
        desc: "文言文 particles (之/乎/者/也/其/所/以), aphorisms & allusions",
        items: [
          q("Classical Particle", "知之者不如好之者。", "Zhī zhī zhě bùrú hào zhī zhě.", "What does the first 之 refer to here?", ["It / the subject being learned (pronoun)", "Of (possessive)", "To go to", "Question marker"], 0, "In Confucius's Analects, 之 functions as the object pronoun 'it'."),
          q("Meaning", "塞翁失马，焉知非福？", "Sài wēng shī mǎ, yān zhī fēi fú?", "What does this allusion express?", ["A setback may turn out to be a blessing in disguise.", "Never buy horses from strangers.", "Bad luck always repeats itself.", "Old men are always right."], 0, "焉知非福 = how do you know it isn't good fortune?"),
          q("Vocabulary", "不以为然", "bù yǐ wéi rán", "disapprove / think otherwise", ["think it is completely correct", "disapprove / think otherwise", "take it lightly", "feel indifferent"], 1, "然 here means 'right/correct'. Distinguish from 不以为意 (not care)."),
          q("Complete the sentence", "此事非同小可，切不可 ___.", "Cǐ shì fēitóngxiǎokě, qiè bùkě ___.", "This matter is no trivial thing; on no account take it lightly.", ["掉以轻心", "如鱼得水", "锦上添花", "雪中送炭"], 0, "掉以轻心 = let one's guard down / treat casually."),
          q("Meaning", "欲速则不达。", "Yù sù zé bù dá.", "Classical maxim from the Analects:", ["Haste makes waste / trying to rush prevents reaching the goal.", "Faster is always better.", "Never stop running.", "Arrive early, leave early."], 0, "欲 (desire) + 速 (speed) + 则 (then) + 不达 (fail to reach)."),
          q("Idiom (成语)", "有的放矢", "yǒu dì fàng shǐ", "have a definite purpose / be targeted", ["shoot blindly", "be well-targeted / purposeful", "give up halfway", "talk in circles"], 1, "Literally: shoot an arrow (矢) with a target (的).")
        ]
      },
      {
        title: "Rhetorical Devices & Parallelism",
        desc: "Metaphor, antithesis (对偶), irony & rhetorical questions",
        items: [
          q("Rhetoric", "敏而好学，不耻下问。", "Mǐn ér hào xué, bù chǐ xià wèn.", "What virtue does this balanced parallel phrase praise?", ["Being clever and humble enough to learn from anyone", "Refusing to ask questions", "Memorizing without thinking", "Avoiding juniors"], 0, "耻 = be ashamed of; 下问 = ask those of lower status or younger age."),
          q("Vocabulary", "相得益彰", "xiāng dé yì zhāng", "bring out the best in each other", ["cancel each other out", "bring out the best in each other", "compete destructively", "remain unrelated"], 1, "彰 = clear, shining, mutually enhanced."),
          q("Complete the sentence", "与其临渊羡鱼，___ 退而结网。", "Yǔqí lín yuān xiàn yú, ___ tuì ér jié wǎng.", "Rather than standing by the abyss envying fish, go back and weave a net.", ["不如", "莫非", "况且", "纵然"], 0, "Classic paired antithesis encouraging action over envy."),
          q("Idiom (成语)", "曲径通幽", "qū jìng tōng yōu", "a winding path leads to a secluded, serene spot", ["a dead-end road", "winding path leading to a serene place", "crowded highway", "short direct route"], 1, "Frequently used in architecture, garden aesthetics, and literary prose."),
          q("Vocabulary", "耐人寻味", "nài rén xún wèi", "thought-provoking / lingering in flavor", ["boring and flat", "thought-provoking / lingering", "too loud", "obvious at first glance"], 1, "Used for literature, films, and subtle remarks."),
          q("Meaning", "言之无文，行而不远。", "Yán zhī wú wén, xíng ér bù yuǎn.", "From the Zuo Zhuan (《左传》):", ["Words lacking literary grace do not travel far.", "Silent people are wisest.", "Long speeches win arguments.", "Writing replaces speaking."], 0, "Highlights the enduring power of refined style.")
        ]
      },
      {
        title: "Historiography & Cultural Essays",
        desc: "Evaluating historical narratives, continuity & change",
        items: [
          q("Vocabulary", "脉络", "màiluò", "thread / underlying context / lineage", ["mistake", "underlying context / lineage", "wall", "speed"], 1, "历史脉络 = historical thread/context."),
          q("Complete the sentence", "任何历史事件都应置于特定的时代背景 ___ 加以审视。", "Rènhé lìshǐ shìjiàn dōu yīng zhìyú tèdìng de shídài bèijǐng ___ jiāyǐ shěnshì.", "Every historical event should be examined within its specific historical context.", ["之下", "以外", "以前", "之后"], 0, "置于……背景之下 = place under/within the backdrop of."),
          q("Vocabulary", "承前启后", "chéng qián qǐ hòu", "carry on the past and open up the future", ["destroy everything old", "bridge past and future", "repeat past errors", "stop all progress"], 1, "Describes pivotal eras, thinkers, or works."),
          q("Vocabulary", "窠臼", "kējiù", "worn-out convention / cliché / rut", ["breakthrough", "worn-out convention / rut", "harmony", "foundation"], 1, "打破窠臼 = break free from stale conventions."),
          q("Complete the sentence", "这篇散文借古喻今，___ 深刻的历史洞察。", "Zhè piān sǎnwén jiè gǔ yù jīn, ___ shēnkè de lìshǐ dòngchá.", "This essay uses the past to illuminate the present, conveying deep historical insight.", ["折射出", "抹杀了", "掩盖了", "忽略了"], 0, "折射出 = refract / reflect subtly."),
          q("Vocabulary", "兴衰", "xīngshuāi", "rise and fall / vicissitudes", ["distance", "rise and fall", "silence", "price"], 1, "朝代兴衰 = rise and fall of dynasties.")
        ]
      }
    ]
  },
  // === HSK 9 (ri: 8) ===
  {
    name: "HSK 9 · Academic, Legal & Expert Mastery",
    tier: "HSK 9",
    quests: [
      {
        title: "Academic, Legal & Policy Discourse",
        desc: "Research prose, legal precision, economics & global affairs",
        items: [
          q("Vocabulary", "溯源", "sùyuán", "trace back to the source / origin", ["cover up", "trace back to the source", "speed up", "forecast"], 1, "常见于科学、历史与供应链分析 (data/history/supply-chain tracing)."),
          q("Complete the sentence", "这一结论建立在严谨的实证研究基础 ___.", "Zhè yì jiélùn jiànlì zài yánjǐn de shízhèng yánjiū jīchǔ ___.", "This conclusion rests upon rigorous empirical research.", ["之上", "之中", "之下", "之际"], 0, "建立在……基础之上 = be built upon the foundation of."),
          q("Vocabulary", "掣肘", "chèzhǒu", "impede / hold back / constrain", ["accelerate", "impede / hold back", "negotiate", "delegate"], 1, "Literally: pull someone's elbow while writing."),
          q("Vocabulary", "权责对等", "quánzé duìděng", "alignment of authority and accountability", ["unchecked power", "authority matching responsibility", "shared ignorance", "bureaucratic delay"], 1, "Core governance and management term."),
          q("Complete the sentence", "两项条款彼此冲突，亟需通过 ___ 予以厘清。", "Liǎng xiàng tiáokuǎn bǐcǐ chōngtū, jíxū tōngguò ___ yǔyǐ líqīng.", "The two clauses conflict and urgently need clarification via judicial interpretation.", ["司法解释", "口头约定", "主观臆断", "行业传闻"], 0, "予以厘清 (formal) = clarify / sort out."),
          q("Vocabulary", "韧性", "rènxìng", "resilience / toughness", ["fragility", "resilience", "opacity", "inertia"], 1, "供应链韧性 = supply-chain resilience; 经济韧性 = economic resilience.")
        ]
      },
      {
        title: "Critical Synthesis & Counter-Arguments",
        desc: "Evaluating claims, spotting fallacies & writing rebuttal prose",
        items: [
          q("Vocabulary", "偷换概念", "tōu huàn gài niàn", "equivocation / subtly shifting a concept", ["defining terms clearly", "shifting a concept mid-argument", "citing a primary source", "conceding a point"], 1, "Key logical fallacy in academic and legal debates."),
          q("Complete the sentence", "该论点看似逻辑自洽，实则 ___ 了关键的前提假设。", "Gāi lùndiǎn kànsì luójí zìqià, shízé ___ le guānjiàn de qiántí jiǎshè.", "The argument appears internally consistent, yet actually omits a crucial premise.", ["遗漏", "强化", "证实", "遵循"], 0, "逻辑自洽 = internally consistent; 遗漏 = omit."),
          q("Vocabulary", "以偏概全", "yǐ piān gài quán", "hasty generalization", ["thorough synthesis", "hasty generalization", "fair comparison", "deductive proof"], 1, "Literally: use the partial to cover the whole."),
          q("Complete the sentence", "诚然，这一模型具有较高效率，然而在极端场景下 ___.", "Chéngrán, zhè yì móxíng jùyǒu jiào gāo xiàolǜ, rán'ér zài jíduān chǎngjǐng xià ___.", "Admittedly, this model is efficient, yet under extreme scenarios its stability warrants scrutiny.", ["其稳定性仍有待商榷", "毫无争议", "已彻底解决", "不言而喻"], 0, "诚然……然而…… = admittedly… however… (high-register concession)."),
          q("Vocabulary", "证伪", "zhèngwěi", "falsify / disprove empirically", ["fabricate", "falsify / disprove", "applaud", "copy"], 1, "Core philosophy-of-science term (可证伪性 = falsifiability)."),
          q("Vocabulary", "剖析入微", "pōu xī rù wēi", "analyze down to the finest detail", ["skim superficially", "analyze in minute detail", "guess blindly", "avoid the topic"], 1, "Praises rigorous, granular analysis.")
        ]
      },
      {
        title: "Comprehensive HSK 9 Capstone",
        desc: "Peak fluency: synthesis across law, rhetoric, classics & policy",
        items: [
          q("Meaning", "兼听则明，偏信则暗。", "Jiān tīng zé míng, piān xìn zé àn.", "Classic governance maxim (《资治通鉴》):", ["Listening to both sides brings clarity; trusting only one brings blindness.", "Silence is always safest.", "Only experts should speak.", "Consensus requires no debate."], 0, "兼听 = listen broadly; 偏信 = believe one side only."),
          q("Vocabulary", "殊途同归", "shū tú tóng guī", "reach the same goal by different routes", ["go in opposite directions", "arrive at the same outcome via different paths", "get lost together", "refuse to cooperate"], 1, "High-register idiom for convergent outcomes."),
          q("Complete the sentence", "面对跨学科难题，唯有打破部门壁垒、深化协作，方能 ___.", "Miànduì kuà xuékē nántí, wéiyǒu dǎpò bùmén bìlěi, shēnhuà xiézuò, fāngnéng ___.", "Facing interdisciplinary challenges, only by breaking silos and deepening collaboration can we achieve breakthroughs.", ["实现突破", "固步自封", "各行其是", "畏首畏尾"], 0, "打破壁垒 = break down silos; 唯有…方能… = only by… can…"),
          q("Vocabulary", "釜底抽薪", "fǔ dǐ chōu xīn", "tackle a problem at its root cause", ["add fuel to the fire", "remove the root cause", "patch the symptom", "delay the inevitable"], 1, "Literally: pull the firewood from under the cauldron."),
          q("Complete the sentence", "本报告旨在 ___ 全球转型背景下的制度演进路径。", "Běn bào gào zhǐzài ___ quánqiú zhuǎnxíng bèijǐng xià de zhìdù yǎnjìn lùjìng.", "This report aims to systematically elucidate institutional evolution amid global transition.", ["系统阐释", "草率带过", "肆意曲解", "刻意回避"], 0, "旨在 = aim to; 系统阐释 = systematically expound."),
          q("Idiom (成语)", "厚积薄发", "hòu jī bó fā", "accumulate deeply and release with precision", ["rush without preparation", "build deep mastery before releasing", "spend everything at once", "abandon long-term goals"], 1, "Describes disciplined mastery turning into effortless fluency.")
        ]
      }
    ]
  }
];

// Base map nodes (21 nodes: 18 HSK 1–6 + 3 HSK 7–9)
const mapNodes = [
  { ri: 0, qi: 0, tier: "HSK 1", icon: "👋", name: "Greetings & Introductions", region: "HSK 1 · Foundations", desc: "Greetings, names, pronouns & nationality", req: 0 },
  { ri: 0, qi: 1, tier: "HSK 1", icon: "⏰", name: "Numbers & Time", region: "HSK 1 · Foundations", desc: "Counting, dates, clock time & age", req: 1 },
  { ri: 0, qi: 2, tier: "HSK 1", icon: "🍵", name: "Food, Drinks & Shopping", region: "HSK 1 · Foundations", desc: "Food, drinks, preferences & shopping", req: 2 },
  { ri: 1, qi: 0, tier: "HSK 2", icon: "🌤️", name: "Weather, Hobbies & Comparisons", region: "HSK 2 · Everyday Communication", desc: "Weather, hobbies & comparisons (比)", req: 3 },
  { ri: 1, qi: 1, tier: "HSK 2", icon: "🚇", name: "Transport & Directions", region: "HSK 2 · Everyday Communication", desc: "Transport, travel, directions & distance", req: 4 },
  { ri: 1, qi: 2, tier: "HSK 2", icon: "🩺", name: "Routines, 了 & Health", region: "HSK 2 · Everyday Communication", desc: "Routines, 了 actions & health", req: 5 },
  { ri: 2, qi: 0, tier: "HSK 3", icon: "🔗", name: "Logical Connectors", region: "HSK 3 · Connected Clauses", desc: "Connectors: 如果…就…, 不仅…而且…", req: 6 },
  { ri: 2, qi: 1, tier: "HSK 3", icon: "✍️", name: "把 & 被 Structures", region: "HSK 3 · Connected Clauses", desc: "The 把 (bǎ) & 被 (bèi) structures", req: 7 },
  { ri: 2, qi: 2, tier: "HSK 3", icon: "💼", name: "Work, Experience & Plans", region: "HSK 3 · Connected Clauses", desc: "Work, experience (过) & decisions", req: 8 },
  { ri: 3, qi: 0, tier: "HSK 4", icon: "⚖️", name: "Concession & Cause", region: "HSK 4 · Argumentation & Nuance", desc: "Abstract vocab & 尽管…还是…", req: 9 },
  { ri: 3, qi: 1, tier: "HSK 4", icon: "🗣️", name: "Debate & Preferences", region: "HSK 4 · Argumentation & Nuance", desc: "Debate, 宁可…也不… & 到底", req: 10 },
  { ri: 3, qi: 2, tier: "HSK 4", icon: "📰", name: "Society, Media & Stance", region: "HSK 4 · Argumentation & Nuance", desc: "Media & nuance: 既然, 逐渐, 否则", req: 11 },
  { ri: 4, qi: 0, tier: "HSK 5", icon: "🎓", name: "Formal & Academic Register", region: "HSK 5 · Academic & Idiomatic", desc: "Formal writing & academic register", req: 12 },
  { ri: 4, qi: 1, tier: "HSK 5", icon: "💡", name: "Idioms & Figurative Speech (成语)", region: "HSK 5 · Academic & Idiomatic", desc: "Four-character idioms (成语)", req: 13 },
  { ri: 4, qi: 2, tier: "HSK 5", icon: "📊", name: "Economics, Psychology & Rhetoric", region: "HSK 5 · Academic & Idiomatic", desc: "Rhetoric: 固然, 何况, 鉴于", req: 14 },
  { ri: 5, qi: 0, tier: "HSK 6", icon: "📖", name: "Literary & High-Register Lexicon", region: "HSK 6 · Literary & Discourse Mastery", desc: "High-register lexicon & precision", req: 15 },
  { ri: 5, qi: 1, tier: "HSK 6", icon: "🔍", name: "Synonyms, Irony & Classics", region: "HSK 6 · Literary & Discourse Mastery", desc: "Subtle synonyms & classical echoes", req: 16 },
  { ri: 5, qi: 2, tier: "HSK 6", icon: "🏆", name: "Comprehensive HSK 6 Assessment", region: "HSK 6 · Literary & Discourse Mastery", desc: "Grand HSK 6 mastery trial", req: 17 },
  { ri: 6, qi: 0, tier: "HSK 7", icon: "🎭", name: "Register, Tone & Pragmatics", region: "HSK 7 · Pragmatics & Spoken Nuance", desc: "Spoken vs. written register & diplomacy", req: 18 },
  { ri: 6, qi: 1, tier: "HSK 7", icon: "💬", name: "Idiomatic Discourse Markers", region: "HSK 7 · Pragmatics & Spoken Nuance", desc: "Transitions, emphasis & concession", req: 19 },
  { ri: 6, qi: 2, tier: "HSK 7", icon: "🤝", name: "Workplace Negotiation & Diplomacy", region: "HSK 7 · Pragmatics & Spoken Nuance", desc: "Tactful refusals & framing proposals", req: 20 },
  { ri: 7, qi: 0, tier: "HSK 8", icon: "📜", name: "Classical Roots & Literary Chinese", region: "HSK 8 · Classical Roots & Literary Depth", desc: "文言文 particles, aphorisms & allusions", req: 21 },
  { ri: 7, qi: 1, tier: "HSK 8", icon: "✨", name: "Rhetorical Devices & Parallelism", region: "HSK 8 · Classical Roots & Literary Depth", desc: "Metaphor, antithesis & irony", req: 22 },
  { ri: 7, qi: 2, tier: "HSK 8", icon: "🏛️", name: "Historiography & Cultural Essays", region: "HSK 8 · Classical Roots & Literary Depth", desc: "Historical narratives & continuity", req: 23 },
  { ri: 8, qi: 0, tier: "HSK 9", icon: "🌐", name: "Academic, Legal & Policy Discourse", region: "HSK 9 · Academic, Legal & Expert Mastery", desc: "Research, law, economics & global affairs", req: 24 },
  { ri: 8, qi: 1, tier: "HSK 9", icon: "🧠", name: "Critical Synthesis & Counter-Arguments", region: "HSK 9 · Academic, Legal & Expert Mastery", desc: "Evaluating claims & spotting fallacies", req: 25 },
  { ri: 8, qi: 2, tier: "HSK 9", icon: "🏆", name: "Comprehensive HSK 9 Capstone", region: "HSK 9 · Academic, Legal & Expert Mastery", desc: "Peak fluency synthesis & mastery", req: 26 }
];

// Expanded EXTRA quests: 30 original-tier extras + 21 fluency-building extras = 51 extra quests (72 total quests!)
const EXTRA = [
  // HSK 1 (+7 quests)
  [
    ['Family & Home','🏠','Family, people & home',[
      ['妈妈','māma','mom'],['爸爸','bàba','dad'],['哥哥','gēge','older brother'],['姐姐','jiějie','older sister'],['弟弟','dìdi','younger brother'],['孩子','háizi','child'],['家','jiā','home / family'],['我家有四口人。','Wǒ jiā yǒu sì kǒu rén.','There are four people in my family.']
    ]],
    ['Groceries & Daily Verbs','🛒','Colors, animals & daily verbs',[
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
    ]],
    ['Measure Words (量词) I','📏','个 / 本 / 杯 / 只 / 件 / 口',[
      ['一个人','yí gè rén','one person'],['一本书','yì běn shū','one book'],['一杯水','yì bēi shuǐ','one glass of water'],['一只猫','yì zhī māo','one cat'],['一件衣服','yí jiàn yīfu','one piece of clothing'],['三口人','sān kǒu rén','three family members'],['桌上有三本书和两杯茶。','Zhuō shàng yǒu sān běn shū hé liǎng bēi chá.','There are three books and two cups of tea on the table.'],['我买了一件新衣服。','Wǒ mǎi le yí jiàn xīn yīfu.','I bought a new piece of clothing.']
    ]],
    ['Questions & Particles','❓','吗 / 呢 / 吧 / 谁 / 哪儿 / 怎么',[
      ['谁','shéi / shuí','who'],['哪儿','nǎr','where'],['怎么','zěnme','how'],['什么时候','shénme shíhou','when'],['吧','ba','suggestion particle'],['呢','ne','and you? / ongoing'],['你去哪儿？我去商店。','Nǐ qù nǎr? Wǒ qù shāngdiàn.','Where are you going? I am going to the store.'],['我们一起喝茶吧！','Wǒmen yìqǐ hē chá ba!','Let’s drink tea together!']
    ]]
  ],
  // HSK 2 (+7 quests)
  [
    ['City & Public Places','🏙️','City & places',[
      ['医院','yīyuàn','hospital'],['银行','yínháng','bank'],['图书馆','túshūguǎn','library'],['超市','chāoshì','supermarket'],['地铁','dìtiě','subway'],['路口','lùkǒu','intersection'],['请问，洗手间在哪儿？','Qǐngwèn, xǐshǒujiān zài nǎr?','Excuse me, where is the restroom?'],['前面有一家咖啡店。','Qiánmiàn yǒu yì jiā kāfēidiàn.','There is a café up ahead.']
    ]],
    ['Shopping & Symptoms','🛍️','Shopping, body & health',[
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
    ]],
    ['Time Duration & Frequency','⏱️','了 + duration, 次, 遍, 经常, 总是',[
      ['次','cì','time(s) / occurrence'],['遍','biàn','time(s) (start to finish)'],['经常','jīngcháng','often / frequently'],['总是','zǒngshì','always'],['已经','yǐjīng','already'],['马上','mǎshàng','right away'],['我学了两年中文了。','Wǒ xué le liǎng nián Zhōngwén le.','I have been studying Chinese for two years.'],['这篇文章我读了三遍。','Zhè piān wénzhāng wǒ dú le sān biàn.','I read this article three times through.']
    ]],
    ['Weather & Seasons','🍂','春夏秋冬, 刮风, 下雪, 温度',[
      ['春天','chūntiān','spring'],['夏天','xiàtiān','summer'],['秋天','qiūtiān','autumn'],['冬天','dōngtiān','winter'],['刮风','guā fēng','to be windy'],['下雪','xià xuě','to snow'],['今天比昨天冷得多。','Jīntiān bǐ zuótiān lěng de duō.','Today is much colder than yesterday.'],['我最喜欢秋天的天气。','Wǒ zuì xǐhuan qiūtiān de tiānqì.','I like autumn weather the most.']
    ]],
    ['Mobile Payments & Super-Apps','📱','微信支付, 支付宝, 扫一扫, 外卖 & 打车',[
      ['扫一扫','sǎo yì sǎo','scan QR code'],['二维码','èrwéimǎ','QR code'],['微信支付','Wēixìn zhīfù','WeChat Pay'],['支付宝','Zhīfùbǎo','Alipay'],['外卖','wàimài','food delivery'],['AA制','AA zhì','split the bill'],['请问可以扫支付宝吗？','Qǐngwèn kěyǐ sǎo Zhīfùbǎo ma?','Excuse me, can I pay by scanning Alipay?'],['我们用滴滴打车回去吧。','Wǒmen yòng Dīdī dǎchē huíqù ba.','Let’s take a Didi ride back.']
    ]],
    ['High-Speed Rail & Transit','🚄','高铁, 检票口, 护照 & 人工通道',[
      ['高铁','gāotiě','high-speed rail'],['检票口','jiǎnpiàokǒu','ticket gate'],['人工通道','réngōng tōngdào','manual (staffed) passport lane'],['二等座','èrděngzuò','second-class seat'],['靠窗','kào chuāng','window seat'],['过道','guòdào','aisle seat'],['拿护照走人工通道就可以了。','Ná hùzhào zǒu réngōng tōngdào jiù kěyǐ le.','Just take your passport through the manual lane.'],['上车点在地铁站出口旁边。','Shàngchēdiǎn zài dìtiězhàn chūkǒu pángbiān.','The pickup point is next to the subway exit.']
    ]]
  ],
  // HSK 3 (+7 quests)
  [
    ['School, Study & Exams','✉️','School, study & exams',[
      ['作业','zuòyè','homework'],['考试','kǎoshì','exam'],['成绩','chéngjì','grades / results'],['复习','fùxí','to review'],['提高','tígāo','to improve'],['容易','róngyì','easy'],['他的成绩比我好得多。','Tā de chéngjì bǐ wǒ hǎo de duō.','His grades are much better than mine.'],['如果明天下雨，我们就不去公园了。','Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.','If it rains tomorrow, we won’t go to the park.']
    ]],
    ['Feelings & Everyday Life','🎏','Feelings & everyday life',[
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
    ]],
    ['Directional Complements','🧭','出来 / 进去 / 回去 / 起来 / 下去',[
      ['进来','jìnlái','come in'],['出去','chūqù','go out'],['回来','huílái','come back'],['起来','qǐlái','stand up / start doing'],['下去','xiàqù','continue / go down'],['放下','fàngxià','put down'],['他走进教室来。','Tā zǒujìn jiàoshì lái.','He walked into the classroom.'],['雨下个不停，我们快进去吧。','Yǔ xià ge bùtíng, wǒmen kuài jìnqù ba.','It won’t stop raining; let’s hurry inside.']
    ]],
    ['Result & Potential Complements','🎯','得/不 + 懂/见/完/到',[
      ['听懂','tīngdǒng','understand by listening'],['看见','kànjiàn','see (result)'],['做完','zuòwán','finish doing'],['买不到','mǎibudào','cannot manage to buy'],['找不到','zhǎobudào','cannot find'],['来得及','láidejí','have enough time'],['我听不懂你说的话。','Wǒ tīngbudǒng nǐ shuō de huà.','I cannot understand what you are saying.'],['今天的作业太多，我做不完。','Jīntiān de zuòyè tài duō, wǒ zuòbuwán.','There is too much homework today; I cannot finish it.']
    ]],
    ['Courier & Package Pickup','📦','快递, 取件码, 菜鸟驿站 & 放门口',[
      ['快递','kuàidì','express delivery / parcel'],['取件码','qǔjiànmǎ','parcel pickup code'],['菜鸟驿站','Càiniǎo Yìzhàn','Cainiao parcel pickup station'],['快递柜','kuàidìguì','parcel locker'],['放门口','fàng ménkǒu','leave at the door'],['打电话','dǎ diànhuà','call (courier)'],['麻烦帮我放门口，谢谢。','Máfan bāng wǒ fàng ménkǒu, xièxie.','Please leave it at the door for me, thanks.'],['您有一个快递到了，取件码在短信里。','Nín yǒu yí gè kuàidì dào le, qǔjiànmǎ zài duǎnxìn lǐ.','You have a package arrived; the pickup code is in the SMS.']
    ]],
    ['Apartment & Utilities','🔧','物业, 师傅, 宽带 & 交水电费',[
      ['物业','wùyè','property management'],['师傅','shīfu','repair technician / driver / skilled worker'],['宽带','kuāndài','broadband / home Wi-Fi'],['电费','diànfèi','electricity bill'],['水费','shuǐfèi','water bill'],['报修','bàoxiū','request a repair'],['空调坏了，能叫师傅来看看吗？','Kōngtiáo huài le, néng jiào shīfu lái kànkan ma?','The AC is broken—can you send a technician to check it?'],['请问怎么交这个月的电费？','Qǐngwèn zěnme jiāo zhège yuè de diànfèi?','Excuse me, how do I pay this month’s electricity bill?']
    ]]
  ],
  // HSK 4 (+7 quests)
  [
    ['Work & Career','🔔','Work & career',[
      ['招聘','zhāopìn','to recruit'],['应聘','yìngpìn','to apply for a job'],['合同','hétong','contract'],['竞争','jìngzhēng','to compete'],['压力','yālì','pressure'],['业务','yèwù','business / operations'],['他在这家公司工作了五年，经验很丰富。','Tā zài zhè jiā gōngsī gōngzuò le wǔ nián, jīngyàn hěn fēngfù.','He has worked at this company for five years and is very experienced.'],['面对压力，我们要学会调整心态。','Miànduì yālì, wǒmen yào xuéhuì tiáozhěng xīntài.','Facing pressure, we need to learn to adjust our mindset.']
    ]],
    ['Environment & Society','🌿','Environment & society',[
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
    ]],
    ['Banking & Personal Finance','💳','Accounts, exchange rates & saving',[
      ['银行卡','yínhángkǎ','bank card'],['转账','zhuǎnzhàng','to transfer money'],['汇率','huìlǜ','exchange rate'],['存款','cúnkuǎn','deposit / savings'],['信用卡','xìnyòngkǎ','credit card'],['手续费','shǒuxùfèi','handling fee'],['请问今天的欧元汇率是多少？','Qǐngwèn jīntiān de Ōuyuán huìlǜ shì duōshao?','May I ask what today’s euro exchange rate is?'],['跨行转账需要付一点手续费。','Kuàháng zhuǎnzhàng xūyào fù yìdiǎn shǒuxùfèi.','Interbank transfers require a small handling fee.']
    ]],
    ['News & Current Events','🗞️','Reporting, causes & public impact',[
      ['报道','bàodào','news report'],['举办','jǔbàn','to hold / host (event)'],['引起','yǐnqǐ','to trigger / cause'],['受到','shòudào','to receive / be subjected to'],['支持','zhīchí','to support'],['反对','fǎnduì','to oppose'],['这项规定引起了广泛关注。','Zhè xiàng guīdìng yǐnqǐ le guǎngfàn guānzhù.','This regulation attracted widespread attention.'],['大家对这个计划既有支持也有反对。','Dàjiā duì zhège jìhuà jì yǒu zhīchí yě yǒu fǎnduì.','People both support and oppose this plan.']
    ]],
    ['Police Registration & Bureaucracy','🪪','住宿登记, 办电话卡, 开户 & 慢一点说',[
      ['住宿登记','zhùsù dēngjì','temporary residence registration'],['派出所','pàichūsuǒ','local police station'],['开户','kāihù','open a bank account'],['办电话卡','bàn diànhuàkǎ','get a SIM card'],['居留许可','jūliú xǔkě','residence permit'],['复印件','fùyìnjiàn','photocopy'],['请问办理住宿登记需要带什么材料？','Qǐngwèn bànlǐ zhùsù dēngjì xūyào dài shénme cáiliào?','Excuse me, what documents do I need for residence registration?'],['不好意思，能说慢一点或者帮我写一下吗？','Bù hǎoyìsi, néng shuō màn yìdiǎn huòzhě bāng wǒ xiě yíxià ma?','Sorry, could you speak a bit slower or write it down for me?']
    ]]
  ],
  // HSK 5 (+7 quests)
  [
    ['Culture & Ideas','📚','Culture & ideas',[
      ['传统','chuántǒng','tradition'],['文明','wénmíng','civilization'],['观念','guānniàn','concept / notion'],['象征','xiàngzhēng','symbol / to symbolize'],['弘扬','hóngyáng','to promote / carry forward'],['继承','jìchéng','to inherit'],['龙在中国文化中象征着吉祥和力量。','Lóng zài Zhōngguó wénhuà zhōng xiàngzhēng zhe jíxiáng hé lìliàng.','In Chinese culture the dragon symbolizes good fortune and strength.'],['年轻一代应当继承并弘扬优秀的传统。','Niánqīng yí dài yīngdāng jìchéng bìng hóngyáng yōuxiù de chuántǒng.','The younger generation should inherit and promote fine traditions.']
    ]],
    ['Economy & Idioms','💹','Economy & idioms',[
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
    ]],
    ['Workplace & Leadership','👔','Strategy, collaboration & feedback',[
      ['战略','zhànlüè','strategy'],['统筹','tǒngchóu','coordinate overall'],['授权','shòuquán','delegate / authorize'],['绩效','jìxiào','performance metrics'],['反馈','fǎnkuì','feedback'],['共识','gòngshí','consensus'],['团队在关键问题上终于达成了共识。','Tuánduì zài guānjiàn wèntí shàng zhōngyú dáchéng le gòngshí.','The team finally reached a consensus on the key issue.'],['管理者需要兼顾短期目标与长期战略。','Guǎnlǐzhě xūyào jiāngù duǎnqī mùbiāo yǔ chángqī zhànlüè.','Managers must balance short-term goals and long-term strategy.']
    ]],
    ['Psychology & Behavior','🧠','Cognition, emotion & motivation',[
      ['焦虑','jiāolǜ','anxiety'],['共鸣','gòngmíng','resonance / empathy'],['潜意识','qiányìshí','subconscious'],['动机','dòngjī','motivation'],['偏见','piānjiàn','bias / prejudice'],['自我调节','zìwǒ tiáojié','self-regulation'],['这部电影引起了观众强烈的情感共鸣。','Zhè bù diànyǐng yǐnqǐ le guānzhòng qiángliè de qínggǎn gòngmíng.','This film evoked strong emotional resonance in the audience.'],['意识到自己的偏见是理性思考的第一步。','Yìshí dào zìjǐ de piānjiàn shì lǐxìng sīkǎo de dì yī bù.','Recognizing one’s own biases is the first step toward rational thinking.']
    ]]
  ],
  // HSK 6 (+7 quests)
  [
    ['Classical Sayings & Idioms','🏺','Classical sayings & idioms',[
      ['一丝不苟','yì sī bù gǒu','meticulous, not sloppy at all','i'],['脚踏实地','jiǎo tà shí dì','down-to-earth, practical','i'],['取长补短','qǔ cháng bǔ duǎn','learn from others to make up for one’s weaknesses','i'],['持之以恒','chí zhī yǐ héng','to persevere','i'],['引经据典','yǐn jīng jù diǎn','to cite the classics','i'],['昙花一现','tán huā yí xiàn','a fleeting flash of brilliance','i'],['千里之行，始于足下。','Qiān lǐ zhī xíng, shǐ yú zúxià.','A journey of a thousand miles begins with a single step.'],['学而不思则罔，思而不学则殆。','Xué ér bù sī zé wǎng, sī ér bù xué zé dài.','Learning without thinking is futile; thinking without learning is perilous.']
    ]],
    ['Abstract & Formal Language','🏔️','Abstract & formal language',[
      ['辩证','biànzhèng','dialectical'],['范畴','fànchóu','category / scope'],['渗透','shèntòu','to permeate'],['颠覆','diānfù','to overturn'],['凝聚','níngjù','to unite / condense'],['摒弃','bìngqì','to discard'],['不言而喻','bù yán ér yù','self-evident','i'],['这一发现颠覆了人们长期以来的认知。','Zhè yí fāxiàn diānfù le rénmen chángqī yǐlái de rènzhī.','This discovery overturned what people had long understood.'],['科技已经渗透到社会生活的方方面面。','Kējì yǐjīng shèntòu dào shèhuì shēnghuó de fāngfāngmiànmiàn.','Technology has permeated every aspect of social life.']
    ]],
    ['Philosophy & Ethics','⚖️','Morality, reasoning & human nature',[
      ['道德','dàodé','morality / ethics'],['良知','liángzhī','conscience'],['本质','běnzhì','essence / nature'],['理性','lǐxìng','rationality / reason'],['权衡','quánhéng','to weigh (pros and cons)'],['践行','jiànxíng','to put into practice'],['在利益与道德之间，必须保持清醒的权衡。','Zài lìyì yǔ dàodé zhījiān, bìxū bǎochí qīngxǐng de quánhéng.','Between self-interest and morality, one must maintain a clear-headed balance.'],['真正的智慧在于透过现象看清本质。','Zhēnzhèng de zhìhuì zàiyú tòuguò xiànxiàng kànqīng běnzhì.','True wisdom lies in seeing through appearances to grasp the essence.']
    ]],
    ['Law & Governance','🏛️','Justice, institutions & policy',[
      ['法规','fǎguī','laws and regulations'],['制裁','zhìcái','sanctions / to penalize'],['捍卫','hànwèi','to defend / uphold'],['颁布','bānbù','to promulgate / enact'],['公正','gōngzhèng','impartial / just'],['落实','luòshí','to implement thoroughly'],['新颁布的法规旨在捍卫消费者的合法权益。','Xīn bānbù de fǎguī zhǐzài hànwèi xiāofèizhě de héfǎ quányì.','The newly enacted regulations aim to defend consumers’ legitimate rights.'],['各项政策必须真正落实到基层。','Gè xiàng zhèngcè bìxū zhēnzhèng luòshí dào jīcéng.','Every policy must be genuinely implemented at the grassroots level.']
    ]],
    ['Advanced Rhetoric & Idioms','🐉','Advanced idioms & rhetorical mastery',[
      ['未雨绸缪','wèi yǔ chóu móu','prepare for a rainy day','i'],['实事求是','shí shì qiú shì','seek truth from facts','i'],['任重道远','rèn zhòng dào yuǎn','heavy burden and long road ahead','i'],['潜移默化','qián yí mò huà','subtle, imperceptible influence','i'],['相濡以沫','xiāng rú yǐ mò','help each other in hard times','i'],['集思广益','jí sī guǎng yì','pool wisdom for broader benefit','i'],['推陈出新','tuī chén chū xīn','discard the old and bring forth the new','i'],['面对复杂的局势，唯有集思广益方能破局。','Miànduì fùzá de júshì, wéiyǒu jísīguǎngyì fāngnéng pòjú.','Facing a complex situation, only by pooling wisdom can we break the deadlock.']
    ]],
    ['Aesthetics & Literary Criticism','🎨','Style, imagery & narrative craft',[
      ['意境','yìjìng','artistic conception / mood'],['隐喻','yǐnyù','metaphor'],['张力','zhānglì','tension (narrative / aesthetic)'],['留白','liúbái','intentional blank space'],['返璞归真','fǎn pú guī zhēn','return to simplicity and authenticity','i'],['耐人寻味','nài rén xún wèi','thought-provoking / lingering','i'],['这首诗留白极多，意境深远。','Zhè shǒu shī liúbái jí duō, yìjìng shēnyuǎn.','This poem uses abundant negative space and evokes a deep artistic mood.'],['小说结尾令人回味无穷，耐人寻味。','Xiǎoshuō jiéwěi lìng rén huíwèi wúqióng, nàirénxúnwèi.','The novel’s ending leaves an endless aftertaste and invites reflection.']
    ]],
    ['Systems & Technology Policy','⚙️','Architecture, governance & ethics of tech',[
      ['架构','jiàgòu','architecture / framework'],['迭代','diédài','iterate / iteration'],['冗余','rǒngyú','redundancy'],['合规','héguī','compliance'],['赋能','fùnéng','empower / enable'],['闭环','bìhuán','closed loop'],['系统架构需要预留足够的冗余以应对故障。','Xìtǒng jiàgòu xūyào yùliú zúgòu de rǒngyú yǐ yìngduì gùzhàng.','System architecture must reserve enough redundancy to handle failures.'],['数据安全与算法合规已成为行业底线。','Shùjù ānquán yǔ suànfǎ héguī yǐ chéngwéi hángyè dǐxiàn.','Data security and algorithmic compliance have become the industry baseline.']
    ]]
  ],
  // HSK 7 (+4 quests -> 7 total in HSK 7)
  [
    ['Spoken Fillers & Softeners','🗣️','Natural discourse markers used by native speakers',[
      ['说白了','shuō bái le','to put it bluntly'],['话又说回来','huà yòu shuō huílái','then again / on the other hand'],['倒也不是','dào yě bú shì','not necessarily / not really'],['敢情','gǎnqíng','oh, so that’s why!'],['犯不着','fànbuzháo','not worth the trouble'],['没准儿','méizhǔnr','maybe / chances are'],['说白了，他就是不想担这个责任。','Shuō bái le, tā jiù shì bù xiǎng dān zhège zérèn.','To put it bluntly, he just doesn’t want to take this responsibility.'],['话又说回来，这么做也确实有风险。','Huà yòu shuō huílái, zhème zuò yě quèshí yǒu fēngxiǎn.','Then again, doing it this way really does carry risk.']
    ]],
    ['Diplomatic & Euphemistic Tone','🤝','Polite refusals, hedging & face-saving (面子)',[
      ['有失偏颇','yǒu shī piān pō','somewhat biased (polite critique)','i'],['暂不予置评','zàn bù yǔ zhìpíng','no comment for now'],['敬请谅解','jìngqǐng liàngjiě','we ask for your understanding'],['酌情处理','zhuóqíng chǔlǐ','handle at one’s discretion'],['姑且不论','gūqiě bú lùn','setting aside for now'],['无可厚非','wúkě hòufēi','understandable / beyond reproach','i'],['此事尚无定论，我们暂不予置评。','Cǐ shì shàng wú dìnglùn, wǒmen zàn bù yǔ zhìpíng.','There is no final conclusion yet; we have no comment for now.'],['他的做法虽有瑕疵，但总体上无可厚非。','Tā de zuòfǎ suī yǒu xiácī, dàn zǒngtǐ shàng wúkě hòufēi.','Though his approach has flaws, it is broadly understandable.']
    ]],
    ['Regional Varieties & Cross-Strait Terms','🗺️','Mainland / Taiwan / Hong Kong lexical variants',[
      ['软件 / 軟體','ruǎnjiàn / ruǎntǐ','software (Mainland / Taiwan)'],['出租车 / 計程車 / 的士','chūzūchē / jìchéngchē / díshì','taxi (Mainland / Taiwan / HK)'],['地铁 / 捷運 / 港鐵','dìtiě / jiéyùn / Gǎngtiě','subway/metro (Mainland / Taiwan / HK)'],['视频 / 影片','shìpín / yǐngpiàn','video (Mainland / Taiwan)'],['土豆 / 馬鈴薯','tǔdòu / mǎlíngshǔ','potato (Mainland / Taiwan)'],['早上好 / 早安','zǎoshang hǎo / zǎo’ān','good morning'],['不同地区的日常用语各有特色，但沟通并不困难。','Bùtóng dìqū de rìcháng yòngyǔ gè yǒu tèsè, dàn gōutōng bìng bù kùnnan.','Daily terms vary by region, yet communication is still smooth.'],['听懂各地口音和习惯说法是高阶流利的重要标志。','Tīngdǒng gèdì kǒuyīn hé xíguàn shuōfǎ shì gāojiē liúlì de zhòngyào biāozhì.','Understanding regional accents and idioms is a hallmark of high-level fluency.']
    ]],
    ['Humor, Irony & Understatement','😄','Wry remarks, sarcasm cues & playful exaggeration',[
      ['哭笑不得','kū xiào bù dé','not know whether to laugh or cry','i'],['大跌眼镜','dà diē yǎn jìng','be completely shocked / jaw-dropping','i'],['打脸','dǎliǎn','get proven embarrassingly wrong (slang)'],['槽点','cáodiǎn','something cringe-worthy or easy to mock'],['言下之意','yán xià zhī yì','the implied meaning between the lines'],['自嘲','zìcháo','self-deprecation / self-mockery'],['他说这话的时候带着几分自嘲。','Tā shuō zhè huà de shíhou dàizhe jǐ fēn zìcháo.','He said this with a touch of self-deprecation.'],['这剧情反转真是让人大跌眼镜。','Zhè jùqíng fǎnzhuǎn zhēn shì ràng rén dà diē yǎnjìng.','This plot twist was genuinely shocking.']
    ]]
  ],
  // HSK 8 (+4 quests -> 7 total in HSK 8)
  [
    ['Proverbs (谚语) & Allegories (歇后语)','🌾','Folk wisdom, humor & cultural subtext',[
      ['隔行如隔山','gé háng rú gé shān','different trades are worlds apart'],['路遥知马力','lù yáo zhī mǎ lì','time reveals a person’s true character'],['当局者迷','dāng jú zhě mí','those involved cannot see clearly'],['远亲不如近邻','yuǎn qīn bùrú jìn lín','a nearby neighbor beats a distant relative'],['泥菩萨过江','ní púsà guò jiāng','a clay idol crossing a river (can’t even save oneself)'],['哑巴吃黄连','yǎba chī huánglián','suffer in silence (cannot voice bitterness)'],['日久见人心。','Rì jiǔ jiàn rénxīn.','Over time, a person’s true heart is revealed.'],['这事儿我真是哑巴吃黄连，有苦说不出。','Zhè shìr wǒ zhēn shì yǎba chī huánglián, yǒu kǔ shuō bù chū.','I’m stuck suffering in silence on this—can’t even explain how bad it is.']
    ]],
    ['Synonyms in Subtle Context','🔬','Distinguishing near-synonyms accurately',[
      ['遏制 vs 抑制','èzhì / yìzhì','contain/curb (threat) vs. suppress (emotion/growth)'],['涌现 vs 出现','yǒngxiàn / chūxiàn','emerge in large numbers vs. appear'],['剖析 vs 分析','pōuxī / fēnxī','dissect deeply vs. analyze generally'],['凸显 vs 明显','tūxiǎn / míngxiǎn','throw into sharp relief (verb) vs. obvious (adj)'],['赋予 vs 给予','fùyǔ / jǐyǔ','endow/bestow (abstract value) vs. give'],['蕴含 vs 包含','yùnhán / bāohán','embody implicitly vs. contain literally'],['危机进一步凸显了制度设计的短板。','Wēijī jìnyíbù tūxiǎn le zhìdù shèjì de duǎnbǎn.','The crisis further exposed the shortcomings of the institutional design.'],['近年来涌现出一批优秀的独立开发者。','Jìnniánlái yǒngxiàn chū yì pī yōuxiù de dúlì kāifāzhě.','A wave of outstanding indie developers has emerged in recent years.']
    ]],
    ['Poetry & Aesthetic Traditions','🌸','Tang/Song imagery, allusion & poetic mood',[
      ['借景抒情','jiè jǐng shū qíng','express emotion through scenery','i'],['意象','yìxiàng','poetic image / motif'],['押韵','yāyùn','to rhyme'],['格律','gélǜ','metrical rules / prosody'],['余韵','yúyùn','lingering resonance / aftertaste'],['苍凉','cāngliáng','desolate and poignant'],['古诗往往借景抒情，含蓄而富有张力。','Gǔshī wǎngwǎng jiè jǐng shū qíng, hánxù ér fùyǒu zhānglì.','Classical poems often convey emotion through scenery—restrained yet full of tension.'],['这首词的意象组合极具余韵。','Zhè shǒu cí de yìxiàng zǔhé jí jù yúyùn.','The imagery in this lyric poem has remarkable lingering resonance.']
    ]],
    ['Translation & Cross-Cultural Nuance','🌍','Rendering idioms, tone & untranslatable concepts',[
      ['信达雅','xìn dá yǎ','faithfulness, expressiveness, elegance (Yan Fu)'],['直译 vs 意译','zhíyì / yìyì','literal vs. free translation'],['语境','yǔjìng','context / situational frame'],['本土化','běntǔhuà','localization'],['失真','shīzhēn','distortion / loss of nuance'],['异化','yìhuà','foreignization (translation strategy)'],['优秀翻译需要在直译与意译之间取得平衡。','Yōuxiù fānyì xūyào zài zhíyì yǔ yìyì zhījiān qǔdé pínghéng.','Great translation strikes a balance between literal and free rendering.'],['脱离语境的词汇解释往往容易导致误读。','Tuōlí yǔjìng de cíhuì jiěshì wǎngwǎng róngyì dǎozhì wùdú.','Explaining words out of context often leads to misinterpretation.']
    ]]
  ],
  // HSK 9 (+5 quests -> 8 total in HSK 9)
  [
    ['Macroeconomics & Finance','📈','Monetary policy, cycles & market discourse',[
      ['宏观调控','hóngguān tiáokòng','macroeconomic regulation'],['流动性','liúdòngxìng','liquidity'],['边际效益','biānjì xiàoyì','marginal utility / benefit'],['杠杆','gànggǎn','leverage'],['滞胀','zhìzhàng','stagflation'],['避险','bìxiǎn','risk hedging / safe-haven'],['通胀预期升温迫使央行收紧流动性。','Tōngzhàng yùqī shēngwēn pòshǐ yāngháng shōujǐn liúdòngxìng.','Rising inflation expectations forced the central bank to tighten liquidity.'],['随着投入增加，边际效益逐渐递减。','Suízhe tóurù zēngjiā, biānjì xiàoyì zhújiàn dìjiǎn.','As inputs increase, marginal returns gradually diminish.']
    ]],
    ['Legal & Contractual Drafting','⚖️','Statutes, clauses & obligations',[
      ['不可抗力','bùkě kànglì','force majeure'],['免责条款','miǎnzé tiáokuǎn','liability disclaimer clause'],['违约','wéiyuē','breach of contract'],['举证责任','jǔzhèng zérèn','burden of proof'],['管辖权','guǎnxiáquán','jurisdiction'],['生效','shēngxiào','take effect / come into force'],['因不可抗力导致的延迟不构成违约。','Yīn bùkě kànglì dǎozhì de yánchí bù gòuchéng wéiyuē.','Delays caused by force majeure do not constitute a breach of contract.'],['本协议自双方签字盖章之日起生效。','Běn xiéyì zì shuāngfāng qiānzì gàizhāng zhī rì qǐ shēngxiào.','This agreement takes effect on the date both parties sign and affix their seals.']
    ]],
    ['Academic Writing & Citations','📚','Thesis prose, methodology & argumentation',[
      ['范式','fànshì','paradigm'],['综述','zōngshù','literature review'],['样本偏差','yàngběn piānchā','sample bias'],['归因','guīyīn','attribution / attribute to'],['反驳','fǎnbó','refute / rebut'],['佐证','zuǒzhèng','corroborate / supporting evidence'],['作者援引多项案例以佐证其核心论点。','Zuòzhě yuányǐn duō xiàng ànlì yǐ zuǒzhèng qí héxīn lùndiǎn.','The author cites multiple cases to corroborate the central thesis.'],['该研究未能有效排除样本偏差的影响。','Gāi yánjiū wèinéng yǒuxiào páichú yàngběn piānchā de yǐngxiǎng.','The study failed to effectively rule out sample bias.']
    ]],
    ['Geopolitics & International Affairs','🌐','Diplomacy, treaties & multilateralism',[
      ['多边主义','duōbiān zhǔyì','multilateralism'],['博弈','bóyì','strategic game / contest'],['地缘政治','dìyuán zhèngzhì','geopolitics'],['斡旋','wòxuán','mediate (diplomacy)'],['僵局','jiāngjú','deadlock / stalemate'],['互惠','hùhuì','reciprocal / mutually beneficial'],['各方正试图通过外交斡旋打破僵局。','Gèfāng zhèng shìtú tōngguò wàijiāo wòxuán dǎpò jiāngjú.','All sides are trying to break the deadlock through diplomatic mediation.'],['唯有坚持互惠共赢，方能维系长期合作。','Wéiyǒu jiānchí hùhuì gòngyíng, fāngnéng wéixì chángqī hézuò.','Only by upholding mutual benefit can long-term cooperation be sustained.']
    ]],
    ['Scientific Epistemology & Systems','🔬','Complex systems, causality & uncertainty',[
      ['相关性 vs 因果性','xiāngguānxìng / yīnguǒxìng','correlation vs. causation'],['非线性','fēixiànxìng','nonlinear'],['稳健性','wěnjiànxìng','robustness'],['涌现现象','yǒngxiàn xiànxiàng','emergent phenomenon'],['可复现性','kě fùxiàn xìng','reproducibility'],['置信区间','zhìxìn qūjiān','confidence interval'],['相关性本身并不足以确立严格的因果关系。','Xiāngguānxìng běnshēn bìng bù zúyǐ quèlì yángé de yīnguǒ guānxì.','Correlation alone is insufficient to establish strict causation.'],['复杂系统往往呈现出难以预测的非线性特征。','Fùzá xìtǒng wǎngwǎng chéngxiàn chū nányǐ yùcè de fēixiànxìng tèzhēng.','Complex systems often exhibit unpredictable nonlinear characteristics.']
    ]]
  ]
];

const achievementDefs = [
  { id: 'first', icon: 'sprout', label: 'First step', check: s => s.completed.length >= 1 },
  { id: 'q10', icon: 'lantern', label: '10 lessons', check: s => s.completed.length >= 10 },
  { id: 'q20', icon: 'book', label: '20 lessons', check: s => s.completed.length >= 20 },
  { id: 'q30', icon: 'mountain', label: '30 lessons', check: s => s.completed.length >= 30 },
  { id: 'q40', icon: 'wave', label: '40 lessons', check: s => s.completed.length >= 40 },
  { id: 'q50', icon: 'compass', label: '50 lessons', check: s => s.completed.length >= 50 },
  { id: 'q70', icon: 'scroll', label: '70 lessons', check: s => s.completed.length >= 70 },
  { id: 'all87', icon: 'gate', label: 'HSK 9 mastery', check: s => s.completed.length >= 87 },
  { id: 'streak5', icon: 'bolt', label: '5 in a row', check: s => s.bestStreak >= 5 },
  { id: 'perfect', icon: 'trophy', label: 'Perfection', check: s => s.perfects >= 1 },
  { id: 'days3', icon: 'flame', label: '3-day streak', check: s => s.dayStreak >= 3 }
];

const tierColors = {
  "HSK 1": "#73d6a0",
  "HSK 2": "#f2bd61",
  "HSK 3": "#93c5fd",
  "HSK 4": "#7dd3fc",
  "HSK 5": "#f9a8d4",
  "HSK 6": "#c084fc",
  "HSK 7": "#fbbf24",
  "HSK 8": "#fb923c",
  "HSK 9": "#f87171"
};

const theme = {
  name: 'Jade Dragon',
  background: '#0c1220',
  panel: '#151e30',
  panelAlt: '#22334b',
  line: '#2b3b55',
  text: '#f4f1e9',
  muted: '#a5b1c3',
  primary: '#f2bd61',
  primaryDark: '#9c4a35',
  accent: '#73d6a0',
  danger: '#ed7770',
  secondary: '#8eb8ff',
  glowA: '#3a5585',
  glowB: '#5a3a3066',
  mascot: '🐲',
  mascotEvolved: '🐉',
  mascotName: 'Longlong',
  mascotSubtitle: '龙龙',
  mascotTitle: 'Jade Dragon',
  mascotColors: ['#f2bd61', '#73d6a0'],
  mascotLevels: [
    { name: 'Hatchling', min: 0 },
    { name: 'Explorer', min: 20 },
    { name: 'Adventurer', min: 45 },
    { name: 'Guardian', min: 70 },
    { name: 'Legend', min: 90 }
  ]
};
const learning = { minutesPerQuest: 20, questsPerWeek: 4 };
  return { id: 'zh', language: 'zh-CN', languageName: 'Chinese', ttsLang: 'zh-CN', testText: '你好，欢迎来到中文学习！', appTitle: 'Mandarin Quest: HSK 1 to 9', regions, mapNodes, EXTRA, q, achievements: achievementDefs, tierColors, theme, learning };
})();
