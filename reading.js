{
  const market = "On Saturday, Ava goes to the market with her father. They leave home at eight in the morning. At the market, Ava buys three apples and a bag of rice. Her father buys bread. They take the bus home because the bags are heavy. At home, Ava puts the rice in the kitchen and eats an apple.";

  const library = "After school on Tuesday, Omar walks to the library with his sister, Lina. He chooses a book about animals, and Lina chooses a book about weather. They read quietly for thirty minutes. Before they leave, Omar asks the librarian if he can take his book home. She says he can keep it for one week.";

  const repair = "Narin was about to buy a new backpack because the zipper on her old one was stuck. Then a friend told her about a repair café that opens once a month. At the café, a volunteer asked Narin to look closely at the zipper. A piece of cloth was trapped in it. The volunteer showed her how to free the cloth and test the zipper. The repair took less than ten minutes. Narin closed the zipper and carried her things home in the backpack. She decided to bring her younger brother's torn jacket to the next meeting.";

  const garden = "The students at Hill School wanted to turn an empty corner of the schoolyard into a vegetable garden. At first, their teacher worried that the plants would dry out on weekends. The class solved this problem by asking families who lived nearby to take turns watering the plants. In April, they planted beans and tomatoes. The beans grew quickly, but the tomatoes needed more time. By the end of term, the students had enough vegetables to make a salad for the class. They hope to grow carrots next year.";

  window.quizReading = [
    {
      level: 1,
      passageTitle: "At the Market",
      passage: market,
      prompt: "What day does Ava go to the market?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      answer: 1,
      explanation: "ئاڤا ڕۆژی شەممە لەگەڵ باوکی دەچێتە بازاڕ."
    },
    {
      level: 1,
      passageTitle: "At the Market",
      passage: market,
      prompt: "What time do they leave home?",
      options: ["At seven in the morning", "At eight in the evening", "At nine in the morning", "At eight in the morning"],
      answer: 3,
      explanation: "ئەوان کاتژمێر هەشت بەیانی لە ماڵەوە دەڕۆن."
    },
    {
      level: 1,
      passageTitle: "At the Market",
      passage: market,
      prompt: "How many apples does Ava buy?",
      options: ["Three", "Two", "Four", "Five"],
      answer: 0,
      explanation: "ئاڤا سێ سێو دەکڕێت."
    },
    {
      level: 1,
      passageTitle: "At the Market",
      passage: market,
      prompt: "How do they get home from the market?",
      options: ["They walk.", "They take a taxi.", "They take the bus.", "They ride their bikes."],
      answer: 2,
      explanation: "چونکە جانتاکان قورس بوون، بە پاس دەگەڕێنەوە ماڵەوە."
    },
    {
      level: 1,
      passageTitle: "At the Market",
      passage: market,
      prompt: "Where does Ava put the rice?",
      options: ["In her bedroom", "In the kitchen", "In the garden", "In the car"],
      answer: 1,
      explanation: "ئاڤا برنجەکە دادەنێت لە چێشتخانە."
    },
    {
      level: 1,
      passageTitle: "A Trip to the Library",
      passage: library,
      prompt: "When do Omar and Lina go to the library?",
      options: ["Before school on Tuesday", "After school on Monday", "Before school on Monday", "After school on Tuesday"],
      answer: 3,
      explanation: "عومەر و لینا ڕۆژی سێشەممە دوای قوتابخانە دەچنە کتێبخانە."
    },
    {
      level: 1,
      passageTitle: "A Trip to the Library",
      passage: library,
      prompt: "Who is Lina?",
      options: ["Omar's sister", "Omar's teacher", "Omar's classmate", "Omar's mother"],
      answer: 0,
      explanation: "لینا خوشکی عومەرە."
    },
    {
      level: 1,
      passageTitle: "A Trip to the Library",
      passage: library,
      prompt: "What is Omar's book about?",
      options: ["Sports", "Weather", "Animals", "Food"],
      answer: 2,
      explanation: "عومەر کتێبێک دەربارەی ئاژەڵان هەڵدەبژێرێت."
    },
    {
      level: 1,
      passageTitle: "A Trip to the Library",
      passage: library,
      prompt: "How long do they read in the library?",
      options: ["Thirty minutes", "Ten minutes", "One hour", "Two hours"],
      answer: 0,
      explanation: "ئەوان سی خولەک بە بێدەنگی کتێب دەخوێننەوە."
    },
    {
      level: 1,
      passageTitle: "A Trip to the Library",
      passage: library,
      prompt: "How long can Omar keep the book?",
      options: ["One day", "Two days", "One month", "One week"],
      answer: 3,
      explanation: "کتێبخانەوانەکە دەڵێت عومەر دەتوانێت بۆ یەک هەفتە کتێبەکە لای خۆی بهێڵێتەوە."
    },
    {
      level: 2,
      passageTitle: "The Repair Café",
      passage: repair,
      prompt: "Why did Narin think about buying a new backpack?",
      options: ["Her old backpack was too small.", "The zipper on her old backpack was stuck.", "Her brother needed a backpack.", "She lost her old backpack at the café."],
      answer: 1,
      explanation: "زیپەکەی جانتا کۆنەکەی گیر کردبوو، بۆیە بیر لە کڕینی جانتایەکی نوێ کردەوە."
    },
    {
      level: 2,
      passageTitle: "The Repair Café",
      passage: repair,
      prompt: "How often does the repair café open?",
      options: ["Every day", "Every weekend", "Once a week", "Once a month"],
      answer: 3,
      explanation: "چاککردنەوە لەو شوێنە مانگی جارێک بەڕێوە دەچێت."
    },
    {
      level: 2,
      passageTitle: "The Repair Café",
      passage: repair,
      prompt: "What does 'trapped' mean in the passage?",
      options: ["Clean and new", "Easy to see", "Caught and unable to move", "Old and torn"],
      answer: 2,
      explanation: "لێرەدا trapped واتە پارچە قوماشەکە لە زیپەکە گیر کردبوو و نەدەجوڵا."
    },
    {
      level: 2,
      passageTitle: "The Repair Café",
      passage: repair,
      prompt: "What shows that the repair worked?",
      options: ["Narin closed the zipper and carried her things home.", "Narin bought a different backpack.", "The café opened that morning.", "Her brother wore his jacket home."],
      answer: 0,
      explanation: "نارین توانی زیپەکە دابخات و شتەکانی لە جانتاکەدا بباتەوە ماڵەوە."
    },
    {
      level: 2,
      passageTitle: "The Repair Café",
      passage: repair,
      prompt: "What does Narin plan to bring next time?",
      options: ["Her friend's shoes", "Her brother's jacket", "A new zipper", "Her schoolbooks"],
      answer: 1,
      explanation: "نارین بڕیاری دا چاکەتە دڕاوەکەی برا بچووکەکەی بۆ کۆبوونەوەی داهاتوو ببات."
    },
    {
      level: 2,
      passageTitle: "A School Garden",
      passage: garden,
      prompt: "What did the students want to do?",
      options: ["Make the schoolyard bigger", "Start a cooking club", "Grow vegetables in the schoolyard", "Buy vegetables at the market"],
      answer: 2,
      explanation: "قوتابییەکان ویستیان لە گۆشەیەکی بەتاڵی حەوشەی قوتابخانە سەوزە بچێنن."
    },
    {
      level: 2,
      passageTitle: "A School Garden",
      passage: garden,
      prompt: "What worried their teacher at first?",
      options: ["The plants might dry out on weekends.", "The students might plant the wrong seeds.", "The vegetables might be too small.", "The garden might take too much space."],
      answer: 0,
      explanation: "مامۆستاکە نیگەران بوو کە ڕووەکەکان لە کۆتایی هەفتەدا وشک ببن."
    },
    {
      level: 2,
      passageTitle: "A School Garden",
      passage: garden,
      prompt: "How did nearby families help?",
      options: ["They moved the plants indoors.", "They bought food for the class.", "They planted carrots in April.", "They took turns watering the plants."],
      answer: 3,
      explanation: "خێزانەکانی نزیک قوتابخانە بە نۆرە ئاویان بە ڕووەکەکان دا."
    },
    {
      level: 2,
      passageTitle: "A School Garden",
      passage: garden,
      prompt: "Which vegetable needed more time to grow?",
      options: ["Carrots", "Tomatoes", "Beans", "Potatoes"],
      answer: 1,
      explanation: "فاسۆلیاکان زوو گەشەیان کرد، بەڵام تەماتەکان پێویستیان بە کاتی زیاتر بوو."
    },
    {
      level: 2,
      passageTitle: "A School Garden",
      passage: garden,
      prompt: "What did the class make with the vegetables?",
      options: ["A soup", "A cake", "A salad", "A sandwich"],
      answer: 2,
      explanation: "قوتابییەکان بە سەوزەکان زەڵاتەیان بۆ پۆلەکە دروست کرد."
    }
  ];
}
