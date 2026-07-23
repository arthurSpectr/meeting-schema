window.MODEL_CONTENT = {
  defaultLanguage: "ru",
  languages: {
    ru: {
      appTitle: "Модель первого знакомства",
      principle: "живость > техника",
      tabs: {
        quick: "Быстро",
        flow: "Карта",
        examples: "Примеры",
        recovery: "Recovery"
      },
      headings: {
        quickEyebrow: "Перед выходом",
        quickTitle: "Быстрое повторение",
        quickIntro: "Короткий режим для восстановления главных правил без длинного текста.",
        flowEyebrow: "Структура",
        flowTitle: "Карта разговора",
        flowIntro: "Этапы раскрываются по одному, чтобы держать фокус на текущем шаге.",
        examplesEyebrow: "Практика",
        examplesTitle: "Примеры",
        examplesIntro: "Реплики и мини-сценарии будут скрыты в раскрывающихся блоках.",
        recoveryEyebrow: "Если сбился",
        recoveryTitle: "Recovery",
        recoveryIntro: "Быстрые действия, когда разговор стал неловким, сухим или механическим."
      },
      empty: {
        quick: "Quick Mode будет добавлен следующим шагом.",
        flow: "Flow Map будет добавлен следующим шагом.",
        examples: "Примеры и фильтры будут добавлены отдельным шагом.",
        recovery: "Recovery и невербальный слой будут добавлены отдельным шагом."
      },
      filters: {
        all: "Все",
        opening: "Opening",
        followUp: "Follow-up",
        teasing: "Подкол",
        transition: "Переход",
        recovery: "Recovery",
        nonverbal: "Невербалика"
      },
      labels: {
        do: "Делать",
        avoid: "Избегать",
        example: "Пример",
        when: "Когда использовать",
        why: "Почему работает",
        line: "Реплика",
        category: "Категория",
        action: "Действие",
        nonverbal: "Невербалика"
      },
      risks: {
        low: "низкий риск",
        medium: "средний риск",
        high: "высокий риск"
      },
      quick: [
        {
          title: "Цель",
          body: "Не заставить человека заинтересоваться, а спокойно проверить, может ли возникнуть взаимный интерес.",
          items: ["Открыть дверь", "Не доказывать ценность", "Оставить ей пространство не продолжать"],
          accent: "primary"
        },
        {
          title: "Главная мысль",
          body: "Инструменты обслуживают живость, а не заменяют её.",
          items: ["Реагируй на её последние слова", "Смотри на темп и невербалику", "Отпусти схему, если разговор пошёл сам"],
          accent: "primary"
        },
        {
          title: "Невербальный минимум",
          body: "Текст не спасёт, если телом создаётся давление.",
          items: ["Не нависать", "Не перекрывать выход", "Говорить чуть медленнее", "Дать шаг назад при сухости или закрытии"],
          accent: "warning"
        },
        {
          title: "Follow-up ритм",
          body: "В начале не уходи сразу в разбор личности.",
          items: ["Лёгкое", "Чуть глубже", "Снова лёгкое", "Личные причины позже, когда есть взаимность"],
          accent: "primary"
        },
        {
          title: "Подколы",
          body: "Один укол на 2-3 тёплых или нейтральных хода.",
          items: ["Мишень: ситуация, стереотип, себя, её слова", "После укола тепло", "Если она оправдывается всерьёз, уровень вниз"],
          accent: "warning"
        },
        {
          title: "Stop rule",
          body: "Если два цикла подряд сухо, это уже информация.",
          items: ["Не вытягивать", "Не объяснять себя", "Спокойно завершить разговор"],
          accent: "danger"
        }
      ],
      flow: [
        {
          id: "internal",
          stage: "Этап -1",
          title: "Внутренний диалог",
          goal: "Убрать лишние прогнозы до подхода.",
          do: ["Помнить, что отказ не доказывает ничего о тебе", "Оценивать конкретный этап, а не себя как человека"],
          avoid: ["Додумывать, что она точно откажет", "Решать за неё, интересен ты или нет"],
          example: "«Она слишком красивая» → возможно, но это не говорит, заинтересуется ли она именно мной."
        },
        {
          id: "approach",
          stage: "Этап 0",
          title: "Подход",
          goal: "Открыть разговор без давления и попытки впечатлить.",
          do: ["Прямое спокойное открытие", "Комфортная дистанция", "Пауза после первой фразы"],
          avoid: ["Развязная шутка сразу", "Нависать или перекрывать выход", "Ждать немедленной оценки"],
          example: "«Привет, увидел тебя и захотел подойти познакомиться. Я Артур.»"
        },
        {
          id: "filter",
          stage: "Этап 1",
          title: "Автоматический фильтр",
          goal: "Понять, разрешён ли разговор сейчас.",
          do: ["Смотреть на занятость, настроение, безопасность", "Спокойно принять быстрый отказ"],
          avoid: ["Анализировать каждый автоматический отказ", "Пытаться продавить момент"],
          example: "Если она сухо отвечает и смотрит по сторонам, дай пространство или выйди из разговора."
        },
        {
          id: "normal",
          stage: "Этап 2",
          title: "Проверка адекватности",
          goal: "Не создать ощущение опасности, давления или сильного дискомфорта.",
          do: ["Говорить проще", "Держать тёплый тон", "Оставлять лёгкий выход"],
          avoid: ["Слишком личные вопросы сразу", "Слишком сильный флирт до взаимности"],
          example: "Сначала нормальный контакт, потом игра. Не наоборот."
        },
        {
          id: "rhythm",
          stage: "Этап 3",
          title: "Живой ритм",
          goal: "Запустить 1-2 цикла, после которых разговор может пойти сам.",
          do: ["Реакция", "Мой вклад", "Follow-up или мягкая интерпретация"],
          avoid: ["Анкету из вопросов", "Счётчик инструментов в голове"],
          example: "Она дала факт → ты добавил угол → вернул ей ход с новым направлением."
        },
        {
          id: "free",
          stage: "Этап 4",
          title: "Свободное русло",
          goal: "Заметить момент, когда схема больше не нужна.",
          do: ["Развивать темы, которые возникают сами", "Возвращаться к прошлым деталям", "Держать живую реакцию"],
          avoid: ["Продолжать применять формулу ради формулы", "Перебивать естественный ход"],
          example: "Если появились шутки, истории и ассоциации, схема выполнила работу."
        },
        {
          id: "mutuality",
          stage: "Этап 5",
          title: "Взаимность",
          goal: "Проверить, вкладывается ли она сама.",
          do: ["Смотреть на вопросы с её стороны", "Замечать истории, детали, игру в ответ"],
          avoid: ["Путать вежливую улыбку с интересом", "Тянуть разговор одному"],
          example: "Она сама развивает тему или возвращается к твоим словам — это хороший сигнал."
        },
        {
          id: "transition",
          stage: "Этап 6",
          title: "Переход",
          goal: "Предложить продолжение, когда есть взаимность.",
          do: ["Говорить просто", "Связать переход с живым моментом", "Спокойно принять ответ"],
          avoid: ["Просить как одолжение", "Давить после неопределённого ответа"],
          example: "«Мне нравится с тобой говорить. Давай обменяемся контактами и продолжим позже.»"
        },
        {
          id: "recovery",
          stage: "Recovery",
          title: "Если сбился",
          goal: "Не спасать образ, а вернуть нормальность.",
          do: ["Назвать момент коротко", "Снизить остроту", "Вернуться к простой реакции"],
          avoid: ["Объяснять неудачную шутку", "Оправдываться длинно", "Продавливать сухой ответ"],
          example: "«Я сейчас на секунду завис.» Улыбнулся и продолжил проще."
        }
      ],
      examples: [
        {
          id: "direct-opening",
          category: "opening",
          risk: "low",
          title: "Прямое открытие",
          when: "Подходит почти в любой нормальной обстановке, где она не занята и не выглядит закрытой.",
          avoid: "Не использовать, если она явно спешит, в наушниках, в разговоре или ищет выход из ситуации.",
          line: "Привет, увидел тебя и захотел подойти познакомиться. Я Артур.",
          why: "Фраза не пытается быть гениальной. Она открывает дверь и сразу показывает нормальность."
        },
        {
          id: "context-opening",
          category: "opening",
          risk: "low",
          title: "Контекстное открытие",
          when: "Когда вокруг есть очевидная ситуация: музыка, очередь, место, группа друзей, событие.",
          avoid: "Не растягивать в длинную заготовку и не превращать в выступление.",
          line: "Это место всегда такое громкое или я просто выбрал правильный вечер?",
          why: "Ты начинаешь с общего контекста, а не с давления на неё лично."
        },
        {
          id: "new-york-interpretation",
          category: "teasing",
          risk: "medium",
          title: "Мягкая интерпретация",
          when: "Когда уже есть факт или наблюдение, на которое можно опереться.",
          avoid: "Не начинать с прямого комплимента про привлекательность. Это легко звучит как пикап-фраза.",
          line: "У тебя вид человека, который уже оценил это место и пока не вынес окончательный вердикт.",
          why: "Это про ситуацию и энергию, а не про оценку внешности. Ей легко согласиться, возразить или рассказать историю."
        },
        {
          id: "soft-follow-up",
          category: "followUp",
          risk: "low",
          title: "Follow-up без разбора личности",
          when: "Когда она дала факт: переезд, работа, выбор, история, случайность.",
          avoid: "Не уходить слишком быстро в «почему ты так решила?», если тепла ещё мало.",
          line: "Подожди, ты сказала «в последний момент» — что тебя тогда всё-таки подтолкнуло ехать сейчас, а не отложить?",
          why: "Вопрос идёт глубже, но остаётся про ситуацию и поворот, а не про анализ её личности."
        },
        {
          id: "nurse-tease",
          category: "teasing",
          risk: "medium",
          title: "Подкол с теплом",
          when: "Когда тон уже лёгкий и она отвечает не сухо.",
          avoid: "Не продолжать подкол, если она оправдывается всерьёз или напряглась.",
          line: "По тебе не скажешь, что ты каждый день заставляешь людей бояться маленькой иголки.",
          why: "Мишень безопасная: ситуация и стереотип профессии. После этого нужен интерес, а не ещё один укол."
        },
        {
          id: "transition-contact",
          category: "transition",
          risk: "low",
          title: "Переход к контакту",
          when: "Когда есть взаимность: она задаёт вопросы, развивает темы, смеётся естественно или возвращается к твоим словам.",
          avoid: "Не просить как одолжение и не давить после неопределённого ответа.",
          line: "Мне нравится с тобой говорить. Давай обменяемся контактами и продолжим позже.",
          why: "Переход связан с живым фактом разговора, а не звучит как отдельная просьба."
        },
        {
          id: "awkward-pause",
          category: "recovery",
          risk: "low",
          title: "Неловкая пауза",
          when: "Когда ты потерял мысль или разговор на секунду провис.",
          avoid: "Не заполнять паузу длинным объяснением и не извиняться слишком много.",
          line: "Я сейчас на секунду завис.",
          why: "Ты называешь момент коротко и возвращаешь нормальность вместо попытки спасти образ."
        },
        {
          id: "step-back",
          category: "nonverbal",
          risk: "low",
          title: "Шаг назад",
          when: "Когда она отворачивает корпус, смотрит по сторонам, отвечает сухо или ищет друзей.",
          avoid: "Не подходить ближе, чтобы «удержать» внимание.",
          line: "Сделай физически полшага назад или спокойно заверши разговор.",
          why: "Пространство показывает, что рядом с тобой можно не продолжать. Это снижает давление сильнее любых слов."
        }
      ],
      recovery: [
        {
          id: "forgot",
          situation: "Забыл слова",
          action: "Не спасай образ. Назови момент коротко и продолжай проще.",
          line: "Я сейчас на секунду потерял мысль."
        },
        {
          id: "pause",
          situation: "Неловкая пауза",
          action: "Пауза не ошибка. Улыбнись, вернись к последней теме или назови момент.",
          line: "Я сейчас на секунду завис."
        },
        {
          id: "joke-failed",
          situation: "Шутка не зашла",
          action: "Не объясняй её и не повторяй. Смести направление в тепло или простой вопрос.",
          line: "Ладно, оставим эту шутку в прошлом."
        },
        {
          id: "joke-hurt",
          situation: "Шутка задела",
          action: "Сразу тепло и шаг назад. Уровень остроты вниз.",
          line: "Я шучу, на самом деле не хотел это задеть."
        },
        {
          id: "dry",
          situation: "Сухой ответ",
          action: "Попробуй ещё один лёгкий цикл. Если снова сухо, спокойно заверши.",
          line: "Понял. Не буду тебя отвлекать, хорошего вечера."
        },
        {
          id: "mechanical",
          situation: "Стал механичным",
          action: "Вернись к её последним словам, тону и тому, что происходит между вами сейчас.",
          line: "Подожди, вернусь к тому, что ты сказала..."
        },
        {
          id: "impressing",
          situation: "Начал впечатлять",
          action: "Останови самопрезентацию. Верни внимание к контакту.",
          line: "Ладно, это я уже начал продавать презентацию."
        },
        {
          id: "simple-reaction",
          situation: "Нет интересной реакции",
          action: "Используй простую живую реакцию вместо искусственной оригинальности.",
          line: "Серьёзно? И как тебе это?"
        }
      ],
      nonverbal: [
        {
          id: "good-distance",
          title: "Комфортная дистанция",
          body: "Вы стоите не слишком близко, у неё есть пространство двигаться и не продолжать.",
          diagram: "good"
        },
        {
          id: "too-close",
          title: "Слишком близко",
          body: "Даже нормальная фраза может ощущаться давлением, если ты нависаешь.",
          diagram: "close"
        },
        {
          id: "blocking-exit",
          title: "Не перекрывать выход",
          body: "Она должна физически чувствовать, что может уйти без объяснений.",
          diagram: "exit"
        },
        {
          id: "step-back",
          title: "Шаг назад",
          body: "Если она закрывается, физически дай больше места или заверши разговор.",
          diagram: "back"
        }
      ]
    },
    en: {
      appTitle: "First Conversation Model",
      principle: "liveliness > technique",
      tabs: {
        quick: "Quick",
        flow: "Flow",
        examples: "Examples",
        recovery: "Recovery"
      },
      headings: {
        quickEyebrow: "Before going out",
        quickTitle: "Quick review",
        quickIntro: "A short mode for refreshing the main rules without the full document.",
        flowEyebrow: "Structure",
        flowTitle: "Conversation map",
        flowIntro: "Stages open one at a time so the current step stays clear.",
        examplesEyebrow: "Practice",
        examplesTitle: "Examples",
        examplesIntro: "Lines and mini-scenarios will stay collapsed until needed.",
        recoveryEyebrow: "When you lose rhythm",
        recoveryTitle: "Recovery",
        recoveryIntro: "Fast actions for awkward, dry, or mechanical moments."
      },
      empty: {
        quick: "Quick Mode will be added in the next step.",
        flow: "Flow Map will be added in the next step.",
        examples: "Examples and filters will be added in a separate step.",
        recovery: "Recovery and nonverbal guidance will be added in a separate step."
      },
      filters: {
        all: "All",
        opening: "Opening",
        followUp: "Follow-up",
        teasing: "Teasing",
        transition: "Transition",
        recovery: "Recovery",
        nonverbal: "Nonverbal"
      },
      labels: {
        do: "Do",
        avoid: "Avoid",
        example: "Example",
        when: "When to use",
        why: "Why it works",
        line: "Line",
        category: "Category",
        action: "Action",
        nonverbal: "Nonverbal"
      },
      risks: {
        low: "low risk",
        medium: "medium risk",
        high: "high risk"
      },
      quick: [
        {
          title: "Goal",
          body: "Do not make someone like you. Find out calmly whether mutual interest can develop.",
          items: ["Open the door", "Do not prove your value", "Leave her room not to continue"],
          accent: "primary"
        },
        {
          title: "Main idea",
          body: "The tools serve liveliness. They do not replace it.",
          items: ["Respond to her last words", "Watch pacing and nonverbal signals", "Let the structure go when the conversation starts moving"],
          accent: "primary"
        },
        {
          title: "Nonverbal minimum",
          body: "The words will not help if your body creates pressure.",
          items: ["Do not hover", "Do not block the exit", "Speak a little slower", "Step back when she closes off"],
          accent: "warning"
        },
        {
          title: "Follow-up rhythm",
          body: "Early on, do not rush straight into personality analysis.",
          items: ["Light", "A little deeper", "Light again", "Personal reasons later, after mutual engagement"],
          accent: "primary"
        },
        {
          title: "Teasing",
          body: "One playful jab for every 2-3 warm or neutral moves.",
          items: ["Target the situation, stereotype, yourself, or her words", "Add warmth after the jab", "If she seriously defends herself, lower the level"],
          accent: "warning"
        },
        {
          title: "Stop rule",
          body: "Two closed cycles in a row is information.",
          items: ["Do not pull answers out of her", "Do not explain yourself", "End the conversation calmly"],
          accent: "danger"
        }
      ],
      flow: [
        {
          id: "internal",
          stage: "Stage -1",
          title: "Internal dialogue",
          goal: "Drop unnecessary predictions before approaching.",
          do: ["Remember that rejection does not prove anything about you", "Evaluate the step, not yourself as a person"],
          avoid: ["Assuming she will definitely reject you", "Deciding for her whether you are interesting"],
          example: "\"She is way too attractive\" → maybe, but that does not tell you whether she might enjoy talking to me."
        },
        {
          id: "approach",
          stage: "Stage 0",
          title: "Approach",
          goal: "Open the conversation without pressure or a performance.",
          do: ["Use a calm direct opening", "Keep comfortable distance", "Pause after the first line"],
          avoid: ["Starting with a big joke", "Hovering or blocking the exit", "Waiting for an immediate score"],
          example: "\"Hey, I saw you over here and wanted to come say hi. I'm Artur.\""
        },
        {
          id: "filter",
          stage: "Stage 1",
          title: "Automatic filter",
          goal: "Notice whether the conversation is allowed right now.",
          do: ["Watch availability, mood, and safety signals", "Accept fast rejection calmly"],
          avoid: ["Overanalyzing every automatic rejection", "Trying to push through the moment"],
          example: "If she answers dryly and scans the room, give her space or leave the conversation."
        },
        {
          id: "normal",
          stage: "Stage 2",
          title: "Normal-person check",
          goal: "Avoid creating danger, pressure, or strong discomfort.",
          do: ["Speak simply", "Keep a warm tone", "Leave an easy exit"],
          avoid: ["Too much personal depth immediately", "Strong flirting before mutuality"],
          example: "Normal contact first, playful edge later. Not the other way around."
        },
        {
          id: "rhythm",
          stage: "Stage 3",
          title: "Live rhythm",
          goal: "Start 1-2 cycles that let the conversation begin moving on its own.",
          do: ["Reaction", "Small piece of you", "Follow-up or light interpretation"],
          avoid: ["Interview-mode questions", "Counting tools in your head"],
          example: "She gives material → you add an angle → you give the turn back with a new direction."
        },
        {
          id: "free",
          stage: "Stage 4",
          title: "Free flow",
          goal: "Notice when the structure is no longer needed.",
          do: ["Develop topics that appear naturally", "Return to earlier details", "Keep real reactions"],
          avoid: ["Applying the formula for its own sake", "Interrupting natural momentum"],
          example: "If jokes, stories, and associations appear, the structure has done its job."
        },
        {
          id: "mutuality",
          stage: "Stage 5",
          title: "Mutuality",
          goal: "Check whether she is investing too.",
          do: ["Notice questions from her", "Notice stories, details, and playful responses"],
          avoid: ["Confusing polite smiling with interest", "Carrying the whole interaction alone"],
          example: "If she develops the topic or returns to your words, that is a good signal."
        },
        {
          id: "transition",
          stage: "Stage 6",
          title: "Transition",
          goal: "Suggest continuation when there is mutual engagement.",
          do: ["Keep it simple", "Connect it to the live moment", "Accept the answer calmly"],
          avoid: ["Asking like you need a favor", "Pushing after an unclear response"],
          example: "\"I like talking to you. Let's exchange contacts and continue this later.\""
        },
        {
          id: "recovery",
          stage: "Recovery",
          title: "When you lose rhythm",
          goal: "Do not save the image. Restore normalness.",
          do: ["Name the moment briefly", "Lower the intensity", "Return to a simple reaction"],
          avoid: ["Explaining a joke that failed", "Over-apologizing", "Pushing through a closed answer"],
          example: "\"I blanked for a second.\" Smile and continue more simply."
        }
      ],
      examples: [
        {
          id: "direct-opening",
          category: "opening",
          risk: "low",
          title: "Direct opening",
          when: "Use it in most normal settings when she is not busy and does not look closed off.",
          avoid: "Do not use it if she is clearly rushing, wearing headphones, in another conversation, or trying to leave.",
          line: "Hey, I saw you over here and wanted to come say hi. I'm Artur.",
          why: "It does not try to be brilliant. It opens the door and shows normalness quickly."
        },
        {
          id: "context-opening",
          category: "opening",
          risk: "low",
          title: "Context opening",
          when: "Use it when the room gives you something obvious: music, a line, the venue, a friend group, or an event.",
          avoid: "Do not stretch it into a long rehearsed bit or a performance.",
          line: "Is this place always this loud, or did I pick the right night?",
          why: "You start from shared context instead of putting pressure on her personally."
        },
        {
          id: "new-york-interpretation",
          category: "teasing",
          risk: "medium",
          title: "Light interpretation",
          when: "Use it when there is already a fact or observation to build on.",
          avoid: "Do not lead with a direct attractiveness compliment. It can easily sound like a pickup line.",
          line: "You look like someone who has already assessed this room and has not delivered the final verdict.",
          why: "It is about the situation and her energy, not a direct rating of her appearance. She can agree, disagree, or tell a story."
        },
        {
          id: "soft-follow-up",
          category: "followUp",
          risk: "low",
          title: "Follow-up without personality analysis",
          when: "Use it when she gives a fact: a move, job, choice, story, or accident.",
          avoid: "Do not rush into \"why did you decide that?\" if there is not enough warmth yet.",
          line: "Wait, you said \"at the last minute\". What pushed you to go then instead of postponing it?",
          why: "The question goes deeper, but it stays about the situation and the turn in the story, not an analysis of her personality."
        },
        {
          id: "nurse-tease",
          category: "teasing",
          risk: "medium",
          title: "Teasing with warmth",
          when: "Use it when the tone is already light and she is not answering dryly.",
          avoid: "Do not keep teasing if she seriously defends herself or gets tense.",
          line: "You seem way too nice to spend all day making people afraid of tiny needles.",
          why: "The target is safe: the situation and a job stereotype. After that, add interest instead of another jab."
        },
        {
          id: "transition-contact",
          category: "transition",
          risk: "low",
          title: "Transition to contact",
          when: "Use it when there is mutual engagement: she asks questions, develops topics, laughs naturally, or returns to your words.",
          avoid: "Do not ask like you need a favor, and do not push after an unclear response.",
          line: "I like talking to you. Let's exchange contacts and continue this later.",
          why: "The transition is tied to the live conversation instead of sounding like a separate request."
        },
        {
          id: "awkward-pause",
          category: "recovery",
          risk: "low",
          title: "Awkward pause",
          when: "Use it when you lose your thought or the conversation hangs for a second.",
          avoid: "Do not fill the pause with a long explanation or over-apologize.",
          line: "I blanked for a second.",
          why: "You name the moment briefly and restore normalness instead of trying to save your image."
        },
        {
          id: "step-back",
          category: "nonverbal",
          risk: "low",
          title: "Step back",
          when: "Use it when she turns her body away, scans the room, gives dry answers, or looks for her friends.",
          avoid: "Do not move closer to \"hold\" her attention.",
          line: "Physically take half a step back or end the conversation calmly.",
          why: "Space shows that she can choose not to continue. That lowers pressure more than any line."
        }
      ],
      recovery: [
        {
          id: "forgot",
          situation: "You forgot your words",
          action: "Do not save the image. Name the moment briefly and continue more simply.",
          line: "I lost my train of thought for a second."
        },
        {
          id: "pause",
          situation: "Awkward pause",
          action: "A pause is not a failure. Smile, return to the last topic, or name the moment.",
          line: "I blanked for a second."
        },
        {
          id: "joke-failed",
          situation: "A joke did not land",
          action: "Do not explain it or repeat it. Move toward warmth or a simple question.",
          line: "Okay, leaving that joke in the past."
        },
        {
          id: "joke-hurt",
          situation: "A joke bothered her",
          action: "Add warmth immediately and step back. Lower the intensity.",
          line: "I'm joking, but I did not mean to hit that seriously."
        },
        {
          id: "dry",
          situation: "Dry answer",
          action: "Try one more light cycle. If it stays closed, end calmly.",
          line: "Got it. I won't keep you, have a good night."
        },
        {
          id: "mechanical",
          situation: "You became mechanical",
          action: "Return to her last words, her tone, and what is happening between you right now.",
          line: "Wait, going back to what you said..."
        },
        {
          id: "impressing",
          situation: "You started trying to impress",
          action: "Stop the self-presentation. Bring attention back to contact.",
          line: "Okay, now I sound like I am giving a pitch."
        },
        {
          id: "simple-reaction",
          situation: "No interesting reaction comes to mind",
          action: "Use a simple real reaction instead of forced originality.",
          line: "Seriously? What was that like?"
        }
      ],
      nonverbal: [
        {
          id: "good-distance",
          title: "Comfortable distance",
          body: "You are not too close, and she has room to move or not continue.",
          diagram: "good"
        },
        {
          id: "too-close",
          title: "Too close",
          body: "Even a normal line can feel pressured if you hover over her.",
          diagram: "close"
        },
        {
          id: "blocking-exit",
          title: "Do not block the exit",
          body: "She should physically feel that she can leave without explaining.",
          diagram: "exit"
        },
        {
          id: "step-back",
          title: "Step back",
          body: "If she closes off, physically give more space or end the conversation.",
          diagram: "back"
        }
      ]
    }
  }
};
