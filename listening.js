{
  const phone = {
    level: 1,
    clipTitle: "A Phone Message",
    audio: "audio/clip-1.mp3",
    transcript: "Hi, Maya. It's Tom. Our English class starts at nine o'clock tomorrow. Please meet me at the front door of the school at eight thirty. Bring your blue notebook. After class, let's have lunch at the café next to the library. See you tomorrow!",
  };

  const market = {
    level: 1,
    clipTitle: "At the Market",
    audio: "audio/clip-2.mp3",
    transcript: "Good morning. Today at the Green Market, apples are two dollars a bag. You can find them beside the oranges. We also have fresh bread, but there is no milk today. The market closes at four o'clock this afternoon. Please pay at the desk near the door. Thank you for shopping with us.",
  };

  const trip = {
    level: 2,
    clipTitle: "A Change of Plans",
    audio: "audio/clip-3.mp3",
    transcript: "We planned to take the nine fifteen train to the coast on Saturday, but the railway company has cancelled it. There's a later train at eleven, but we'd miss the start of the boat tour. So we're taking the bus instead. It leaves at eight forty-five from the stop behind the station. The forecast says it may rain in the morning, so bring a raincoat. We can still eat outside after the tour if the weather gets better.",
  };

  const library = {
    level: 2,
    clipTitle: "An Announcement",
    audio: "audio/clip-4.mp3",
    transcript: "The library will open two hours later than usual next Tuesday because workers are fixing the lights. It normally opens at nine, so you can come in from eleven. If you only need to return a book, put it in the box by the main entrance. The writing workshop will still start at two, but it will be upstairs in Room Four, instead of downstairs. The workshop is free, and you don't have to book a place. Just bring something to write with.",
  };

  window.quizListening = [
    {
      ...phone,
      prompt: "Who is leaving the message?",
      options: ["Maya", "Tom", "Ben", "Anna"],
      answer: 1,
      explanation: "لە سەرەتای پەیامەکەدا دەڵێت «It's Tom»، واتە تۆم پەیامەکە بەجێ دەهێڵێت.",
    },
    {
      ...phone,
      prompt: "What time does English class start?",
      options: ["8:00", "8:30", "9:30", "9:00"],
      answer: 3,
      explanation: "وانەکە لە کاتژمێر ٩ دەست پێ دەکات. کاتژمێر ٨:٣٠ کاتی یەکتر بینینە.",
    },
    {
      ...phone,
      prompt: "Where does Tom want to meet Maya before class?",
      options: ["At the front door of the school", "Inside the library", "At the café", "At the bus stop"],
      answer: 0,
      explanation: "تۆم داوای لە مایا کرد لە دەرگای پێشەوەی قوتابخانە یەکتری ببینن.",
    },
    {
      ...phone,
      prompt: "What should Maya bring?",
      options: ["A red pen", "An English book", "A blue notebook", "A green bag"],
      answer: 2,
      explanation: "تۆم دەڵێت «Bring your blue notebook»، واتە دەفتەرە شینەکەت بهێنە.",
    },
    {
      ...phone,
      prompt: "Where does Tom suggest having lunch?",
      options: ["At school", "At his house", "In the park", "At the café next to the library"],
      answer: 3,
      explanation: "تۆم پێشنیار دەکات دوای وانە نانی نیوەڕۆ لە کافێی تەنیشت کتێبخانە بخۆن.",
    },
    {
      ...market,
      prompt: "How much is a bag of apples?",
      options: ["Two dollars", "One dollar", "Three dollars", "Four dollars"],
      answer: 0,
      explanation: "نرخی هەر کیسەیەک سێو دوو دۆلارە.",
    },
    {
      ...market,
      prompt: "What are the apples beside?",
      options: ["The bread", "The oranges", "The bananas", "The milk"],
      answer: 1,
      explanation: "لە پەیامەکەدا دەڵێت سێوەکان لە تەنیشت پرتەقاڵەکانن.",
    },
    {
      ...market,
      prompt: "Which item is unavailable today?",
      options: ["Bread", "Apples", "Milk", "Oranges"],
      answer: 2,
      explanation: "قسەکەر دەڵێت «there is no milk today»، واتە ئەمڕۆ شیر نییە.",
    },
    {
      ...market,
      prompt: "When does the market close?",
      options: ["At 3:00 p.m.", "At 5:00 p.m.", "At 6:00 p.m.", "At 4:00 p.m."],
      answer: 3,
      explanation: "بازاڕەکە ئەمڕۆ کاتژمێر ٤ی دوای نیوەڕۆ دادەخرێت.",
    },
    {
      ...market,
      prompt: "Where should customers pay?",
      options: ["At the desk near the door", "At the table beside the oranges", "Outside the market", "At the back of the market"],
      answer: 0,
      explanation: "کڕیارەکان لە مێزەکەی نزیک دەرگا پارە دەدەن.",
    },
    {
      ...trip,
      prompt: "How did the group originally plan to travel to the coast?",
      options: ["By car", "By train", "By bus", "By taxi"],
      answer: 1,
      explanation: "پلانی یەکەمیان ئەوە بوو بە شەمەندەفەری کاتژمێر ٩:١٥ بڕۆن.",
    },
    {
      ...trip,
      prompt: "Why won't the group take the eleven o'clock train?",
      options: ["It costs too much.", "There are no seats left.", "It goes to a different town.", "They would miss the start of the boat tour."],
      answer: 3,
      explanation: "ئەگەر بە شەمەندەفەری کاتژمێر ١١ بڕۆن، دەستپێکی گەشتەکەی بەلەم لەدەست دەدەن.",
    },
    {
      ...trip,
      prompt: "What time does the bus leave?",
      options: ["8:15", "9:15", "8:45", "11:00"],
      answer: 2,
      explanation: "پاسەکە کاتژمێر ٨:٤٥ لە وێستگەی پشت وێستگەی شەمەندەفەر دەڕوات.",
    },
    {
      ...trip,
      prompt: "What does the speaker tell everyone to bring?",
      options: ["A raincoat", "A swimsuit", "Sunglasses", "A warm drink"],
      answer: 0,
      explanation: "لەوانەیە بەیانی باران ببارێت، بۆیە قسەکەر دەڵێت کاپشنی دژە باران بهێنن.",
    },
    {
      ...trip,
      prompt: "When can the group eat outside?",
      options: ["Before the train leaves", "After the tour, if the weather improves", "While they wait for the bus", "Only if the tour is cancelled"],
      answer: 1,
      explanation: "ئەگەر کەشوهەوا باشتر بێت، دەتوانن دوای گەشتەکە لە دەرەوە نان بخۆن.",
    },
    {
      ...library,
      prompt: "Why will the library open late next Tuesday?",
      options: ["There is a public holiday.", "The staff have a meeting.", "Workers are fixing the lights.", "There is a workshop in the morning."],
      answer: 2,
      explanation: "کتێبخانە درەنگتر دەکرێتەوە چونکە کرێکارەکان چرایەکان چاک دەکەنەوە.",
    },
    {
      ...library,
      prompt: "What time will the library open next Tuesday?",
      options: ["11:00 a.m.", "9:00 a.m.", "10:00 a.m.", "12:00 p.m."],
      answer: 0,
      explanation: "سێشەممەی داهاتوو کاتژمێر ١١ی بەیانی، دوو کاتژمێر درەنگتر لە کاتی ئاسایی، کتێبخانە دەکرێتەوە.",
    },
    {
      ...library,
      prompt: "How can someone return a book while the library is closed?",
      options: ["Give it to a worker.", "Leave it in Room Four.", "Mail it to the library.", "Put it in the box by the main entrance."],
      answer: 3,
      explanation: "دەتوانن کتێبەکە بخەنە سندووقەکەی تەنیشت دەرگای سەرەکی.",
    },
    {
      ...library,
      prompt: "Where will the writing workshop take place?",
      options: ["In Room Two downstairs", "In Room Four upstairs", "In Room Four downstairs", "In Room Two upstairs"],
      answer: 1,
      explanation: "کارگەی نووسین لە ژووری ژمارە ٤ی نهۆمی سەرەوە دەبێت.",
    },
    {
      ...library,
      prompt: "What should people bring to the writing workshop?",
      options: ["A library card", "A library book", "Something to write with", "Money for a ticket"],
      answer: 2,
      explanation: "بەشداربووان تەنها پێویستە شتێک بۆ نووسین، وەک قەڵەم، بهێنن.",
    },
  ];
}
