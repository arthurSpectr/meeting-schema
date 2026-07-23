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
        example: "Пример"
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
      examples: [],
      recovery: []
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
        example: "Example"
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
      examples: [],
      recovery: []
    }
  }
};
