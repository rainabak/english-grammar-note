// ==========================================
// [Part 1] 왕초보 필수 기초 패턴 & 일상·감정 확장 (1~19강)
// ==========================================
window.INITIAL_LESSONS = window.INITIAL_LESSONS || [];
window.INITIAL_LESSONS.push(
    // [1~10강] 왕초보 필수 기초 패턴
    {
        id: 'lesson-1',
        title: '1강. [기초] I\'m a little full ~, and I\'m not feeling great.',
        sentence: 'I\'m a little full this morning, and I\'m not feeling great.',
        literalMeaning: '나는 오늘 아침에 조금 배가 부르고, 그리고 나는 아주 좋게 느끼고 있지 않다.',
        naturalMeaning: '오늘 아침은 배가 좀 부르고, 기분이 별로 좋지 않아.',
        words: [
            { word: 'I\'m', meaning: '나는 ~이다', desc: 'I am의 줄임말' },
            { word: 'a little', meaning: '조금, 약간', desc: '형용사 앞에서 정도를 부드럽게 표현' },
            { word: 'full', meaning: '배가 부른', desc: '상태를 나타내는 형용사' },
            { word: 'this morning', meaning: '오늘 아침에', desc: '시간을 나타내는 표현' },
            { word: 'not feeling great', meaning: '기분(몸 상태)이 별로 좋지 않은', desc: '부드러운 부정 표현' }
        ],
        chunks: [
            { en: 'I\'m a little full', ko: '나는 조금 배가 부르다' },
            { en: 'this morning,', ko: '오늘 아침에,' },
            { en: 'and', ko: '그리고' },
            { en: 'I\'m not feeling great.', ko: '나는 기분이 별로 좋지 않다.' }
        ],
        chunkSummary: '나는 조금 배가 부르다 / 오늘 아침에 / 그리고 / 나는 기분이 별로 좋지 않다 → 오늘 아침은 배가 좀 부르고, 기분이 별로 좋지 않아.',
        grammarPoints: [
            {
                title: '① I\'m = I am (나는 ~이다)',
                content: 'I am은 "나는 ~이다"라는 뜻이에요. 뒤에 상태를 나타내는 단어를 붙여 컨디션을 말할 수 있어요.\n• I am happy. → 나는 행복하다.\n• I am tired. → 나는 피곤하다.\n• I am full. → 나는 배가 부르다.'
            },
            {
                title: '② a little + 형용사 (조금 ~한)',
                content: 'a little은 "조금"이라는 뜻으로, 뒤에 형용사를 붙여 느낌을 부드럽게 만들어요.\n• a little tired → 조금 피곤한\n• a little hungry → 조금 배고픈\n• a little full → 조금 배부른'
            },
            {
                title: '③ I\'m not feeling great. (기분/몸 상태가 별로야)',
                content: '이 표현은 통째로 기억하면 정말 좋아요! feeling은 feel(~하게 느끼다)에 ing를 붙인 형태이며, 몸 상태나 기분이 모두 좋지 않을 때 부드럽게 쓸 수 있습니다.\n• I\'m feeling great. → 기분이 아주 좋다.\n• I\'m not feeling great. → 기분이 별로 좋지 않다.'
            }
        ],
        structure: [
            { role: '앞 문장 (포만감)', en: 'I\'m a little full this morning,', ko: '오늘 아침은 배가 좀 부르고,' },
            { role: '연결어', en: 'and', ko: '그리고' },
            { role: '뒷 문장 (기분/컨디션)', en: 'I\'m not feeling great.', ko: '기분이 별로 좋지 않아.' }
        ],
        keyPattern: {
            formula: 'I\'m a little [형용사], and I\'m not feeling great.',
            desc: '⭐ 추천 응용: "I\'m a little full this morning, and I\'m not in a good mood." (오늘 아침은 배가 좀 부르고 기분이 별로 좋지 않아.)처럼 기분을 명확히 말할 수도 있어요!'
        },
        examples: [
            { en: 'I\'m full.', ko: '배불러.' },
            { en: 'I\'m a little full.', ko: '조금 배불러.' },
            { en: 'I\'m not feeling great.', ko: '기분이(몸 상태가) 별로야.' },
            { en: 'I\'m not in a good mood.', ko: '기분이 좋지 않아.' },
            { en: 'I feel a little down.', ko: '기분이 조금 가라앉아.' },
            { en: 'I\'m a little full this morning, and I\'m not in a good mood.', ko: '오늘 아침은 배가 좀 부르고 기분이 별로 좋지 않아.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 단어를 골라보세요: "I\'m a ______ full this morning." (오늘 아침은 조금 배가 부르다)',
                hint: '힌트: 형용사 앞에서 "조금, 약간"이라는 뜻을 더해 주는 표현이에요.',
                options: ['few', 'little', 'many'],
                answerIndex: 1,
                explanation: '정답은 little! [a little + 형용사]는 "조금 ~한"이라는 뜻으로 일상에서 자주 씁니다.'
            },
            {
                question: '"I\'m not feeling great."에 대한 설명으로 가장 알맞은 것은?',
                hint: '힌트: feel + ing 형태를 활용한 회화 표현이에요.',
                options: ['기분이 너무 좋아서 날아갈 것 같다는 뜻이다.', '몸 상태나 기분이 모두 좋지 않을 때 쓰는 부드러운 표현이다.', '배가 너무 고프다는 뜻으로만 사용한다.'],
                answerIndex: 1,
                explanation: '정답! not feeling great는 컨디션이나 기분이 별로일 때 원어민이 아주 자연스럽게 쓰는 표현입니다.'
            },
            {
                question: '다음 중 "기분이 좋지 않아"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: mood(기분)를 활용한 추천 표현을 떠올려 보세요.',
                options: ['I\'m not in a good mood.', 'I\'m not on a good mood.', 'I\'m no in a good mood.'],
                answerIndex: 0,
                explanation: '완벽해요! "I\'m not in a good mood."는 기분이 좋지 않다고 말할 때 쓰는 핵심 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-2',
        title: '2강. [기초] I should go to bed early tonight. (~아/어야겠다)',
        sentence: 'I should go to bed early tonight.',
        literalMeaning: '나는 오늘 밤 일찍 잠자리에 들어야 한다.',
        naturalMeaning: '오늘은 일찍 자야겠어요.',
        words: [
            { word: 'I should', meaning: '나는 ~해야겠다 (~하는 게 좋겠다)', desc: 'should + 동사원형 (결심/조언)' },
            { word: 'go to bed', meaning: '잠자리에 들다, 자다', desc: 'sleep보다 "자러 가다"의 생활 표현' },
            { word: 'early', meaning: '일찍', desc: '부사' },
            { word: 'tonight', meaning: '오늘 밤에', desc: '시간 부사' }
        ],
        chunks: [
            { en: 'I should', ko: '나는 ~해야겠어요' },
            { en: 'go to bed early', ko: '일찍 잠자리에 들다' },
            { en: 'tonight.', ko: '오늘 밤에.' }
        ],
        chunkSummary: '나는 ~해야겠어요 / 일찍 자러 가다 / 오늘 밤에 → 오늘은 일찍 자야겠어요.',
        grammarPoints: [
            {
                title: '① I should + 동사원형 (~아/어야겠다)',
                content: '한국어의 "V-아/어야겠다"처럼 스스로 다짐하거나 해야 할 일을 부드럽게 결심할 때 "I should + 동사원형" 또는 "I had better + 동사원형"을 써요.\n• I should go to bed early tonight. (오늘은 일찍 자야겠어요.)\n• I should speak more Korean. (한국어로 더 많이 말해야겠어요.)'
            },
            {
                title: '② should 뒤에는 항상 동사원형!',
                content: 'should는 조동사이므로 뒤에 to를 붙이거나 -ing를 붙이지 않고 동사원형(go, speak)만 바로 씁니다.'
            },
            {
                title: '③ go to bed (자러 가다) vs go to sleep (잠들다)',
                content: '밤에 자려고 침대에 눕는 행동은 관사(the/a) 없이 "go to bed"라고 표현합니다.'
            }
        ],
        structure: [
            { role: '주어 + 결심 조동사', en: 'I should', ko: '나는 ~해야겠어요' },
            { role: '동사원형구 (행동)', en: 'go to bed early', ko: '일찍 잠자리에 들다' },
            { role: '시점', en: 'tonight.', ko: '오늘 밤에.' }
        ],
        keyPattern: {
            formula: 'I should + [동사원형] (~아/어야겠다)',
            desc: '⭐ 문법 카드 04번 핵심 표현: "V-아/어야겠다" = I should ~ / I had better ~! 오늘의 다짐을 말할 때 바로 써보세요.'
        },
        examples: [
            { en: 'I should go to bed early tonight.', ko: '오늘은 일찍 자야겠어요.' },
            { en: 'I should speak more Korean.', ko: '한국어로 더 많이 말해야겠어요.' },
            { en: 'I should study English every day.', ko: '매일 영어를 공부해야겠어요.' },
            { en: 'I had better leave now.', ko: '지금 출발하는 게 좋겠어요(출발해야겠어요).' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I should ______ more English." (영어로 더 많이 말해야겠어요)',
                hint: '힌트: 조동사 should 뒤에는 동사원형이 와요.',
                options: ['speak', 'to speak', 'speaking'],
                answerIndex: 0,
                explanation: '정답은 speak! [should + 동사원형]으로 자신의 결심이나 의무를 표현합니다.'
            },
            {
                question: '"잠자리에 들다(자러 가다)"를 뜻하는 올바른 영어 표현은?',
                hint: '힌트: bed 앞에 관사를 붙이지 않아요.',
                options: ['go to bed', 'go to a bed', 'go the bed'],
                answerIndex: 0,
                explanation: '정답은 go to bed! 일상에서 매일 쓰는 필수 관용 표현입니다.'
            },
            {
                question: '"I should go to bed early tonight."의 자연스러운 해석은?',
                hint: '힌트: early = 일찍, tonight = 오늘 밤',
                options: ['오늘은 일찍 자야겠어요.', '어젯밤에 너무 일찍 잤어요.', '오늘 밤에는 잠을 자지 않을 거예요.'],
                answerIndex: 0,
                explanation: '완벽해요! 오늘 밤 일찍 자야겠다는 다짐 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-3',
        title: '3강. [기초] Could you speed it up a bit? (정중한 부탁 표현)',
        sentence: 'Could you speed it up a bit?',
        literalMeaning: '당신은 그것을 조금 더 속도를 높여 주실 수 있나요?',
        naturalMeaning: '조금 더 빠르게 해 주시겠어요?',
        words: [
            { word: 'Could you', meaning: '~해 주시겠어요?', desc: '상대방에게 정중하게 부탁하는 표현' },
            { word: 'speed ~ up', meaning: '속도를 높이다', desc: '반대말: slow ~ down (속도를 늦추다)' },
            { word: 'it', meaning: '그것을', desc: '속도를 높일 대상 (대명사는 speed와 up 사이!)' },
            { word: 'a bit', meaning: '조금, 약간', desc: '부탁을 부드럽게 만들어 주는 부사구' }
        ],
        chunks: [
            { en: 'Could you', ko: '~해 주시겠어요?' },
            { en: 'speed it up', ko: '그것을 더 빠르게 하다' },
            { en: 'a bit?', ko: '조금' }
        ],
        chunkSummary: '~해 주시겠어요? / 그것을 더 빠르게 하다 / 조금 → 조금 더 빠르게 해 주시겠어요?',
        grammarPoints: [
            {
                title: '① Could you + 동사원형? (~해 주시겠어요?)',
                content: '상대방에게 정중하게 부탁할 때 사용하는 핵심 표현이에요. Could you 뒤에는 반드시 동사의 원래 모습(동사원형)이 와요.\n• Could you help me? → 저 좀 도와주시겠어요?\n• Could you open the door? → 문 좀 열어주시겠어요?\n• Could you speak slowly? → 천천히 말씀해 주시겠어요?'
            },
            {
                title: '② speed up (속도를 높이다) vs slow down (속도를 늦추다)',
                content: 'speed는 "속도"라는 뜻도 있고, 동사로는 "속도를 높이다"라는 뜻도 있어요. 여기서 it은 속도를 높일 대상이며, it 같은 대명사는 반드시 speed와 up 사이에 넣어서 "speed it up"이라고 써야 해요!'
            },
            {
                title: '③ a bit (조금, 약간)',
                content: 'a bit은 "조금"이라는 뜻으로, 부탁이나 묘사를 한결 부드럽게 만들어 줘요.\n• a bit faster → 조금 더 빠르게\n• a bit slower → 조금 더 느리게\n• a bit difficult → 조금 어려운'
            }
        ],
        structure: [
            { role: '정중한 요청', en: 'Could you', ko: '~해 주시겠어요?' },
            { role: '동사원형 + 대상', en: 'speed it up', ko: '그것의 속도를 높이다' },
            { role: '정도 표현', en: 'a bit?', ko: '조금' }
        ],
        keyPattern: {
            formula: 'Could you + 동사원형? (~해 주시겠어요?)',
            desc: '⭐ 오늘의 핵심 문법: Could you + 동사원형? 이 패턴 하나만 기억해도 일상생활에서 정중하게 부탁하는 표현을 정말 많이 만들 수 있어요!'
        },
        examples: [
            { en: 'Could you speed it up?', ko: '조금 더 빠르게 해 주시겠어요?' },
            { en: 'Could you slow it down?', ko: '조금 더 느리게 해 주시겠어요?' },
            { en: 'Could you speak faster?', ko: '좀 더 빨리 말씀해 주시겠어요?' },
            { en: 'Could you repeat that?', ko: '다시 말씀해 주시겠어요?' },
            { en: 'Could you help me?', ko: '저 좀 도와주시겠어요?' },
            { en: 'Could you open the door?', ko: '문 좀 열어주시겠어요?' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태를 골라보세요: "Could you ______ me?" (저 좀 도와주시겠어요?)',
                hint: '힌트: Could you 뒤에는 반드시 동사원형이 와요.',
                options: ['help', 'helped', 'helping'],
                answerIndex: 0,
                explanation: '정답은 help! [Could you + 동사원형?]은 정중하게 부탁할 때 쓰는 만능 패턴입니다.'
            },
            {
                question: '"속도를 높이다"를 뜻하는 speed up의 반대말로 "속도를 늦추다"를 뜻하는 표현은?',
                hint: '힌트: 느린(slow)과 아래로(down)를 결합해 보세요.',
                options: ['slow down', 'speed down', 'fast down'],
                answerIndex: 0,
                explanation: '정답은 slow down! speed up(속도를 높이다)과 함께 짝꿍으로 기억해 두세요.'
            },
            {
                question: '다음 중 "다시 말씀해 주시겠어요?"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: repeat(반복하다, 다시 말하다)를 활용해 보세요.',
                options: ['Could you repeat that?', 'Could you repeated that?', 'Could you repeating that?'],
                answerIndex: 0,
                explanation: '완벽해요! Could you 뒤에 동사원형 repeat을 써서 Could you repeat that?이라고 합니다.'
            }
        ]
    },
    {
        id: 'lesson-4',
        title: '4강. [기초] You know we have a test today. (~잖아요)',
        sentence: 'You know we have a test today.',
        literalMeaning: '너도 우리가 오늘 시험이 있다는 것을 알잖아.',
        naturalMeaning: '오늘 시험이 있잖아요.',
        words: [
            { word: 'You know', meaning: '너도 알잖아 (~잖아요)', desc: '상대방도 이미 아는 사실을 환기할 때 사용' },
            { word: 'we have a test', meaning: '우리가 시험이 있다', desc: 'have a test = 시험이 있다, 시험을 보다' },
            { word: 'today', meaning: '오늘', desc: '시간 부사' }
        ],
        chunks: [
            { en: 'You know', ko: '너도 알잖아 (~잖아요)' },
            { en: 'we have a test', ko: '우리가 시험이 있다는 걸' },
            { en: 'today.', ko: '오늘.' }
        ],
        chunkSummary: '너도 알잖아 / 우리가 시험이 있다는 걸 / 오늘 → 오늘 시험이 있잖아요 (그러니 준비해야지!).',
        grammarPoints: [
            {
                title: '① You know ~ / As you know, ~ (~잖아요)',
                content: '한국어의 "A/V-잖아(요)"처럼 상대방도 이미 알고 있는 사실을 다시 짚어주며 이유나 근거를 댈 때 문장 앞에 "You know" 또는 "As you know,"를 붙여요.\n• You know we have a test today. (오늘 시험이 있잖아요.)\n• As you know, Jaewon cannot eat spicy food. (재원은 매운 음식을 못 먹잖아요.)'
            },
            {
                title: '② cannot + 동사원형 (~할 수 없다)',
                content: '• Jaewon cannot eat spicy food. (재원은 매운 음식을 못 먹어요.)\ncannot(can\'t) 뒤에는 항상 동사원형(eat)이 옵니다.'
            }
        ],
        structure: [
            { role: '공감 유도 (~잖아요)', en: 'You know', ko: '너도 알잖아,' },
            { role: '이미 아는 사실', en: 'we have a test today.', ko: '오늘 시험이 있잖아.' }
        ],
        keyPattern: {
            formula: 'You know + [문장] / As you know, + [문장] (~잖아요)',
            desc: '⭐ 문법 카드 05번 핵심 표현: "A/V-잖아(요)" = You know ~ / As you know, ~! 상대방에게 "그거 알지?"라며 자연스럽게 근거를 댈 때 써보세요.'
        },
        examples: [
            { en: 'You know we have a test today.', ko: '오늘 시험이 있잖아요.' },
            { en: 'As you know, Jaewon cannot eat spicy food.', ko: '재원은 매운 음식을 못 먹잖아요.' },
            { en: 'You know I am busy on Mondays.', ko: '내가 월요일마다 바쁘잖아요.' },
            { en: 'As you know, tomorrow is a holiday.', ko: '내일이 공휴일이잖아요.' }
        ],
        quizzes: [
            {
                question: '상대방도 이미 알고 있는 사실을 언급하며 "~잖아요"라고 말할 때 문장 앞에 붙이는 표현은?',
                hint: '힌트: "너도 알다시피"라는 뜻의 2단어/3단어 표현이에요.',
                options: ['You know / As you know', 'You wish / If you wish', 'You forgot / Never mind'],
                answerIndex: 0,
                explanation: '정답! You know ~ 또는 As you know, ~를 쓰면 한국어의 "~잖아요" 뉘앙스를 정확히 살릴 수 있습니다.'
            },
            {
                question: '"As you know, Jaewon cannot eat spicy food."의 자연스러운 해석은?',
                hint: '힌트: cannot eat = 먹을 수 없다, spicy food = 매운 음식',
                options: ['재원은 매운 음식을 못 먹잖아요.', '재원은 매운 음식을 아주 좋아하잖아요.', '재원은 오늘 매운 음식을 먹었잖아요.'],
                answerIndex: 0,
                explanation: '정답! 재원이가 매운 음식을 못 먹는다는 사실을 상대방에게 환기하는 표현입니다.'
            },
            {
                question: '빈칸에 알맞은 동사 형태는? "He cannot ______ spicy food."',
                hint: '힌트: 조동사 cannot 뒤에는 동사원형이 와요.',
                options: ['eat', 'eats', 'eating'],
                answerIndex: 0,
                explanation: '완벽해요! cannot 뒤에는 동사의 원래 모습인 eat을 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-5',
        title: '5강. [기초] I tend to get up early. (~(으)ㄴ/는 편이다)',
        sentence: 'I tend to get up early.',
        literalMeaning: '나는 일찍 일어나는 경향이 있다.',
        naturalMeaning: '저는 아침에 일찍 일어나는 편이에요.',
        words: [
            { word: 'I tend to', meaning: '나는 ~하는 편이다 (경향이 있다)', desc: 'tend to + 동사원형 (평소 성향/습관)' },
            { word: 'get up', meaning: '일어나다', desc: '잠자리에서 일어나다' },
            { word: 'early', meaning: '일찍', desc: '부사' }
        ],
        chunks: [
            { en: 'I tend to', ko: '저는 ~하는 편이에요' },
            { en: 'get up early.', ko: '일찍 일어나는.' }
        ],
        chunkSummary: '저는 ~하는 편이에요 / 일찍 일어나는 → 평소 성향이나 습관을 단정 짓지 않고 부드럽게 말할 때 써요.',
        grammarPoints: [
            {
                title: '① tend to + 동사원형 (~하는 편이다)',
                content: '한국어의 "A/V-(으)ㄴ/는 편이다"처럼 평소 습관이나 경향을 부드럽게 말할 때 "tend to + 동사원형"을 써요.\n• I tend to get up early. (저는 일찍 일어나는 편이에요.)'
            },
            {
                title: '② rather + 형용사 (꽤/다소 ~한 편이다)',
                content: '형용사와 함께 "꽤 ~한 편이다"라고 말할 때는 rather를 형용사 앞에 붙일 수 있어요.\n• This restaurant is rather spicy. (이 식당은 음식이 매운 편이에요.)'
            }
        ],
        structure: [
            { role: '주어 + 경향 동사', en: 'I tend to', ko: '저는 ~하는 편이에요' },
            { role: '동사원형구 (습관)', en: 'get up early.', ko: '일찍 일어나는.' }
        ],
        keyPattern: {
            formula: 'I tend to + [동사원형] / be + rather + [형용사]',
            desc: '⭐ 문법 카드 06번 핵심 표현: "A/V-(으)ㄴ/는 편이다" = tend to ~ / rather ~! 자기소개나 취향을 말할 때 원어민이 정말 자주 써요.'
        },
        examples: [
            { en: 'I tend to get up early.', ko: '저는 아침에 일찍 일어나는 편이에요.' },
            { en: 'This restaurant is rather spicy.', ko: '이 식당은 음식이 매운 편이에요.' },
            { en: 'I tend to drink coffee every morning.', ko: '저는 매일 아침 커피를 마시는 편이에요.' },
            { en: 'She tends to be quiet.', ko: '그녀는 조용한 편이에요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I tend to ______ up early." (저는 일찍 일어나는 편이에요)',
                hint: '힌트: tend to 뒤에는 동사의 원래 모습(동사원형)이 와요.',
                options: ['get', 'gets', 'getting'],
                answerIndex: 0,
                explanation: '정답은 get! [tend to + 동사원형]은 "~하는 편이다"라는 필수 회화 패턴입니다.'
            },
            {
                question: '"This restaurant is rather spicy."의 자연스러운 뜻은?',
                hint: '힌트: rather = 다소, 꽤 (~한 편인), spicy = 매운',
                options: ['이 식당은 음식이 매운 편이에요.', '이 식당은 음식이 전혀 맵지 않아요.', '이 식당은 매운 음식을 팔지 않아요.'],
                answerIndex: 0,
                explanation: '정답! rather spicy는 "매운 편이다"라는 완곡한 묘사 표현입니다.'
            },
            {
                question: '주어가 "She"일 때 빈칸에 알맞은 형태는? "She ______ to walk a lot."',
                hint: '힌트: 3인칭 단수 주어 She 뒤에는 동사에 -s를 붙여요.',
                options: ['tend', 'tends', 'tending'],
                answerIndex: 1,
                explanation: '완벽해요! 3인칭 단수 주어 She에 맞춰 tends to를 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-6',
        title: '6강. [기초] The response stopped arriving. (stop + ~ing)',
        sentence: 'The response stopped arriving.',
        literalMeaning: '응답이 더 이상 도착하지 않았다.',
        naturalMeaning: '응답이 오다가 멈췄어요.',
        words: [
            { word: 'The', meaning: '그', desc: '특정한 대상을 가리킴' },
            { word: 'response', meaning: '응답, 답변', desc: '명사' },
            { word: 'stopped', meaning: '멈췄다', desc: 'stop의 과거형' },
            { word: 'arriving', meaning: '도착하는 것', desc: 'arrive + ing' }
        ],
        chunks: [
            { en: 'The response', ko: '그 응답은' },
            { en: 'stopped', ko: '멈췄다' },
            { en: 'arriving.', ko: '도착하는 것을' }
        ],
        chunkSummary: '응답이 / 멈췄다 / 도착하는 것을 → 응답이 더 이상 도착하지 않았다.',
        grammarPoints: [
            {
                title: '① stop + ~ing (~하는 것을 멈추다)',
                content: 'stop + 동사ing = "~하는 것을 멈추다"라는 뜻이에요. 일상 영어에서 정말 많이 쓰는 핵심 패턴으로, stop 뒤에는 동사에 ing를 붙여서 사용합니다.'
            },
            {
                title: '② stopped는 왜 과거형일까?',
                content: '동사 stop은 "멈추다"라는 뜻이에요.\n• 현재형: stop (멈추다)\n• 과거형: stopped (멈췄다)\n• ~ing형: stopping (멈추는 중)\n이 문장에서는 이미 응답이 멈춘 상황이므로 stopped를 사용했어요.'
            },
            {
                title: '③ arrive와 arriving의 차이',
                content: '• arrive: 도착하다 (기본 동사)\n• arriving: 도착하는 것 / 도착하고 있는\nstop 뒤에 동사가 올 때는 arriving처럼 ing 형태를 사용해요.'
            }
        ],
        structure: [
            { role: '주어 (누가/무엇이)', en: 'The response', ko: '응답이' },
            { role: '동사 (어떻게 했다)', en: 'stopped', ko: '멈췄다' },
            { role: '목적어 역할 (무엇을)', en: 'arriving', ko: '도착하는 것을' }
        ],
        keyPattern: {
            formula: 'stop + 동사ing = ~하는 것을 멈추다',
            desc: '영어는 문장 전체를 통째로 외우기보다 이런 패턴을 이해하면 새로운 문장을 만들기가 훨씬 쉬워져요!'
        },
        examples: [
            { en: 'I stopped working.', ko: '나는 일하는 것을 멈췄다.' },
            { en: 'He stopped talking.', ko: '그는 말하는 것을 멈췄다.' },
            { en: 'She stopped eating.', ko: '그녀는 먹는 것을 멈췄다.' },
            { en: 'The rain stopped falling.', ko: '비가 내리는 것을 멈췄다.' },
            { en: 'I stopped studying.', ko: '나는 공부하는 것을 멈췄다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태를 골라보세요: "The response stopped ______." (응답이 도착하는 것을 멈췄다)',
                hint: '힌트: stop 뒤에는 동사에 ~ing를 붙여 "~하는 것"을 표현해요.',
                options: ['arrive', 'arriving', 'arrived'],
                answerIndex: 1,
                explanation: '정답은 arriving! stop + 동사ing는 "~하는 것을 멈추다"라는 핵심 패턴이에요.'
            },
            {
                question: '"I stopped eating."의 자연스러운 뜻은 무엇일까요?',
                hint: '힌트: eat(먹다) + ing = 먹는 것',
                options: ['나는 먹기 시작했다.', '나는 먹는 것을 멈췄다.', '나는 먹을 예정이다.'],
                answerIndex: 1,
                explanation: '정답! stopped(멈췄다) + eating(먹는 것을) = 나는 먹는 것을 멈췄다.'
            },
            {
                question: '다음 중 "그는 말하는 것을 멈췄다"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: talk(말하다)를 활용해 보세요.',
                options: ['He stopped talk.', 'He stopping talked.', 'He stopped talking.'],
                answerIndex: 2,
                explanation: '완벽해요! 과거형 stopped 뒤에 talking(말하는 것)을 붙여 He stopped talking.이 됩니다.'
            }
        ]
    },
    {
        id: 'lesson-7',
        title: '7강. [기초] I\'m thinking of ~ing (~할까 생각 중이에요)',
        sentence: 'I\'m thinking of taking an online English class this month.',
        literalMeaning: '나는 이번 달에 온라인 영어 수업을 듣는 것을 생각하고 있다.',
        naturalMeaning: '이번 달에 온라인 영어 수업을 들을까 생각 중이에요.',
        words: [
            { word: 'I\'m thinking of', meaning: '나는 ~할까 생각 중이다', desc: '아직 확정되지 않은 계획/고민 표현' },
            { word: 'taking', meaning: '(수업을) 듣는 것', desc: '전치사 of 뒤라서 동사 + ing 형태!' },
            { word: 'an online English class', meaning: '온라인 영어 수업을', desc: 'take a class = 수업을 듣다' },
            { word: 'this month', meaning: '이번 달에', desc: '시간 표현' }
        ],
        chunks: [
            { en: 'I\'m thinking of', ko: '저는 ~할까 생각 중이에요' },
            { en: 'taking an online English class', ko: '온라인 영어 수업을 듣는 것을' },
            { en: 'this month.', ko: '이번 달에.' }
        ],
        chunkSummary: '저는 ~할까 생각 중이에요 / 온라인 영어 수업을 듣는 것을 / 이번 달에 → 아직 100% 결정하진 않았지만 고려 중인 계획을 말할 때 딱 좋아요!',
        grammarPoints: [
            {
                title: '① I\'m thinking of + 동사ing (~할까 생각 중이에요)',
                content: '이미 결정된 계획(I\'m going to)보다 한결 부드럽게 "요즘 ~할까 고민 중이야"라고 말할 때 원어민이 가장 많이 쓰는 표현이에요.'
            },
            {
                title: '② 전치사(of) 뒤에는 반드시 동사ing!',
                content: '영어의 절대 규칙! of, in, at, for, about 같은 전치사 뒤에 동사가 오면 무조건 -ing를 붙여야 해요.\n• thinking of going (갈까 생각 중)\n• thinking of buying (살까 생각 중)'
            }
        ],
        structure: [
            { role: '고민/계획 시작', en: 'I\'m thinking of', ko: '나는 ~할까 생각 중이에요' },
            { role: '동명사구 (행동)', en: 'taking an online English class', ko: '온라인 영어 수업을 듣는 것을' },
            { role: '시점', en: 'this month.', ko: '이번 달에.' }
        ],
        keyPattern: {
            formula: 'I\'m thinking of + [동사ing] (~할까 생각 중이에요)',
            desc: '주말 계획, 이사, 운동 시작, 쇼핑 등 머릿속으로 구상 중인 일을 자연스럽게 꺼낼 때 사용해 보세요!'
        },
        examples: [
            { en: 'I\'m thinking of taking an online English class this month.', ko: '이번 달에 온라인 영어 수업을 들을까 생각 중이에요.' },
            { en: 'I\'m thinking of going to Jeju Island next month.', ko: '다음 달에 제주도에 갈까 생각 중이에요.' },
            { en: 'I\'m thinking of buying a new laptop.', ko: '새 노트북을 살까 고민 중이에요.' },
            { en: 'We\'re thinking of eating out tonight.', ko: '오늘 밤에 외식할까 생각 중이에요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I\'m thinking of ______ a new hobby." (새 취미를 시작할까 생각 중이에요)',
                hint: '힌트: 전치사 of 뒤에는 동사에 -ing를 붙여야 해요.',
                options: ['starting', 'start', 'started'],
                answerIndex: 0,
                explanation: '정답은 starting! 전치사 of 뒤에는 동명사(-ing)가 옵니다.'
            },
            {
                question: '"We\'re thinking of eating out tonight."의 자연스러운 뜻은?',
                hint: '힌트: eat out = 외식하다',
                options: ['오늘 밤에 외식할까 생각 중이에요.', '어젯밤에 외식을 이미 했어요.', '오늘 밤에는 집에서 요리할 거예요.'],
                answerIndex: 0,
                explanation: '정답! eat out(외식하다)에 -ing를 붙여 외식할까 고려 중이라는 표현입니다.'
            },
            {
                question: '"수업을 듣다"를 영어로 표현할 때 class와 짝을 이루는 동사는?',
                hint: '힌트: 본문에서 "______ an online English class"로 쓰였어요.',
                options: ['take', 'listen', 'hear'],
                answerIndex: 0,
                explanation: '완벽해요! 영어에서는 수업을 듣다를 "take a class"라고 표현합니다.'
            }
        ]
    },
    {
        id: 'lesson-8',
        title: '8강. [기초] Thank you for ~ing (~해 주셔서 감사합니다)',
        sentence: 'Thank you for taking the time to explain everything clearly.',
        literalMeaning: '모든 것을 명확하게 설명하기 위해 시간을 내어 주셔서 감사합니다.',
        naturalMeaning: '시간을 내어 모든 것을 알기 쉽게 설명해 주셔서 감사합니다.',
        words: [
            { word: 'Thank you for', meaning: '~해 주셔서 감사합니다', desc: '감사의 이유를 연결하는 필수 표현' },
            { word: 'taking the time', meaning: '시간을 내어 주는 것', desc: 'for 뒤라서 take → taking' },
            { word: 'to explain', meaning: '설명하기 위해', desc: '시간을 낸 목적 (to + 동사원형)' },
            { word: 'everything clearly', meaning: '모든 것을 명확하게', desc: 'clearly = 분명하게, 알기 쉽게 (부사)' }
        ],
        chunks: [
            { en: 'Thank you for', ko: '~해 주셔서 감사합니다' },
            { en: 'taking the time', ko: '시간을 내어 주신 것에' },
            { en: 'to explain everything clearly.', ko: '모든 것을 알기 쉽게 설명하기 위해.' }
        ],
        chunkSummary: '감사합니다 / 시간을 내어 주셔서 / 모든 것을 알기 쉽게 설명하기 위해 → 상대방의 친절과 배려에 진심을 담아 고마움을 전하는 고급 인사말이에요!',
        grammarPoints: [
            {
                title: '① Thank you for + 명사 / 동사ing',
                content: '단순히 "Thank you."만 말하는 것보다 뒤에 이유를 붙여주면 훨씬 따뜻하고 정중한 영어가 됩니다.\n• Thank you for your help. (도움 주셔서 감사합니다. - 명사)\n• Thank you for helping me. (저를 도와주셔서 감사합니다. - 동사ing)'
            },
            {
                title: '② take the time to + 동사원형 (일부러 시간을 내어 ~하다)',
                content: '바쁜 와중에도 기꺼이 시간을 내어 무언가를 해 주었을 때 "take the time to ~"를 쓰면 상대방이 크게 감동하는 원어민식 표현이 됩니다.'
            }
        ],
        structure: [
            { role: '감사 인사 + 전치사', en: 'Thank you for', ko: '~해 주셔서 감사합니다' },
            { role: '감사 이유 (동명사)', en: 'taking the time', ko: '시간을 내어 주셔서' },
            { role: '목적 (to부정사)', en: 'to explain everything clearly.', ko: '모든 것을 알기 쉽게 설명하기 위해.' }
        ],
        keyPattern: {
            formula: 'Thank you for + [동사ing] (~해 주셔서 감사합니다)',
            desc: '이메일 마무리, 대화 끝인사, 도움을 받았을 때 "Thank you for ~ing" 패턴 하나면 언제든 예의 바른 표현이 가능해요!'
        },
        examples: [
            { en: 'Thank you for taking the time to explain everything clearly.', ko: '시간을 내어 모든 것을 알기 쉽게 설명해 주셔서 감사합니다.' },
            { en: 'Thank you for helping me today.', ko: '오늘 저를 도와주셔서 감사합니다.' },
            { en: 'Thank you for inviting me to dinner.', ko: '저녁 식사에 초대해 주셔서 감사합니다.' },
            { en: 'Thank you for waiting for me.', ko: '저를 기다려 주셔서 감사합니다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "Thank you for ______ me." (저를 도와주셔서 감사합니다)',
                hint: '힌트: 전치사 for 뒤에는 동사에 -ing를 붙여야 해요.',
                options: ['helping', 'help', 'helped'],
                answerIndex: 0,
                explanation: '정답은 helping! [Thank you for + 동사ing]는 일상과 비즈니스 모두에서 쓰이는 필수 표현입니다.'
            },
            {
                question: '"Thank you for waiting for me."의 자연스러운 뜻은?',
                hint: '힌트: wait for = ~를 기다리다',
                options: ['저를 기다려 주셔서 감사합니다.', '저를 기다리지 말아 주세요.', '제가 당신을 기다릴게요.'],
                answerIndex: 0,
                explanation: '정답! 기다려 준 상대방에게 고마움을 전하는 표현입니다.'
            },
            {
                question: '"바쁜 와중에 일부러 시간을 내어 ~하다"를 뜻하는 영어 표현은?',
                hint: '힌트: 본문에서 "______ the time to explain"으로 쓰였어요.',
                options: ['take the time to', 'make the clock to', 'spend a watch to'],
                answerIndex: 0,
                explanation: '완벽해요! take the time to + 동사원형은 시간을 내어 ~한다는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-9',
        title: '9강. [기초] If you want to ~, you must ... (~하려면 ...해야 해요)',
        sentence: 'If you want to work in Korea, you must study Korean hard.',
        literalMeaning: '만약 네가 한국에서 일하기를 원한다면, 너는 한국어를 열심히 공부해야 한다.',
        naturalMeaning: '한국에서 일하려면 한국어를 열심히 공부해야 해요.',
        words: [
            { word: 'If', meaning: '만약 ~라면', desc: '조건을 나타내는 접속사' },
            { word: 'you want to work', meaning: '네가 일하기를 원한다면', desc: 'want + to 동사원형 (~하기를 원하다)' },
            { word: 'in Korea', meaning: '한국에서', desc: '장소를 나타내는 전치사구' },
            { word: 'you must', meaning: '너는 ~해야 한다', desc: 'must + 동사원형 (강한 의무)' },
            { word: 'study Korean hard', meaning: '한국어를 열심히 공부하다', desc: 'hard = 열심히 (부사)' }
        ],
        chunks: [
            { en: 'If you want to work', ko: '만약 일하기를 원한다면 (~하려면)' },
            { en: 'in Korea,', ko: '한국에서,' },
            { en: 'you must study', ko: '너는 공부해야 한다' },
            { en: 'Korean hard.', ko: '한국어를 열심히.' }
        ],
        chunkSummary: '일하기를 원한다면 / 한국에서 / 너는 공부해야 한다 / 한국어를 열심히 → 한국에서 일하려면 한국어를 열심히 공부해야 해요.',
        grammarPoints: [
            {
                title: '① If you want to + 동사원형 (~하려면)',
                content: '한국어의 "V-(으)려면"처럼 의도나 조건을 말할 때 영어에서는 "If you want to + 동사원형" 또는 "To + 동사원형"을 써요.\n• If you want to work in Korea (한국에서 일하려면)\n• To become healthy, exercise regularly. (건강해지려면 규칙적으로 운동하세요.)'
            },
            {
                title: '② must + 동사원형 (~해야 한다)',
                content: '목표를 이루기 위해 꼭 해야 하는 일을 말할 때 조동사 must 뒤에 동사원형을 써요.\n• You must study hard. (열심히 공부해야 해요.)'
            },
            {
                title: '③ hard vs hardly 주의!',
                content: 'study hard에서 hard는 "열심히"라는 뜻의 부사예요. hardly는 "거의 ~하지 않는"이라는 전혀 다른 뜻이므로 주의하세요!'
            }
        ],
        structure: [
            { role: '의도/조건절 (~하려면)', en: 'If you want to work in Korea,', ko: '한국에서 일하려면,' },
            { role: '주절 (필요한 행동)', en: 'you must study Korean hard.', ko: '한국어를 열심히 공부해야 해요.' }
        ],
        keyPattern: {
            formula: 'If you want to [동사원형], you must [동사원형].',
            desc: '⭐ 문법 카드 01번 핵심 표현: "V-(으)려면" = If you want to ~ / To ~! 목표와 실천 방법을 연결할 때 아주 유용해요.'
        },
        examples: [
            { en: 'If you want to work in Korea, you must study Korean hard.', ko: '한국에서 일하려면 한국어를 열심히 공부해야 해요.' },
            { en: 'To become healthy, exercise regularly.', ko: '건강해지려면 규칙적으로 운동하세요.' },
            { en: 'If you want to speak English well, practice every day.', ko: '영어를 잘 말하려면 매일 연습하세요.' },
            { en: 'To save money, cook at home.', ko: '돈을 아끼려면 집에서 요리하세요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "If you want to ______ in Korea, study Korean."',
                hint: '힌트: want to 뒤에는 동사의 원래 모습(동사원형)이 와요.',
                options: ['work', 'working', 'worked'],
                answerIndex: 0,
                explanation: '정답은 work! [want to + 동사원형]으로 "~하기를 원하다"를 표현합니다.'
            },
            {
                question: '"To become healthy, exercise regularly."의 자연스러운 뜻은?',
                hint: '힌트: become healthy = 건강해지다, regularly = 규칙적으로',
                options: ['건강해지려면 규칙적으로 운동하세요.', '건강해졌기 때문에 운동을 그만두세요.', '규칙적으로 운동하면 피곤해집니다.'],
                answerIndex: 0,
                explanation: '정답! [To + 동사원형]도 "~하려면"이라는 목적을 나타내는 핵심 패턴입니다.'
            },
            {
                question: '"열심히 공부해야 한다"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: "열심히"는 hard를 써요.',
                options: ['You must study hard.', 'You must study hardly.', 'You must studying hard.'],
                answerIndex: 0,
                explanation: '완벽해요! must 뒤에는 동사원형 study, 그리고 "열심히"는 hard를 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-10',
        title: '10강. [기초] Even if it rains, I will take a walk. (~아/어도)',
        sentence: 'Even if it rains, I will take a walk.',
        literalMeaning: '비록 비가 온다고 하더라도, 나는 산책을 할 것이다.',
        naturalMeaning: '비가 와도 산책할 거예요.',
        words: [
            { word: 'Even if', meaning: '비록 ~일지라도 (~아/어도)', desc: '가정이나 양보 조건을 나타내는 접속사' },
            { word: 'it rains', meaning: '비가 온다', desc: '날씨 주어 it + 3인칭 단수 rains' },
            { word: 'I will', meaning: '나는 ~할 것이다', desc: '미래의 의지 표현' },
            { word: 'take a walk', meaning: '산책하다', desc: '자주 쓰는 동사구 세트' }
        ],
        chunks: [
            { en: 'Even if it rains,', ko: '비가 와도 (비가 온다고 하더라도),' },
            { en: 'I will take a walk.', ko: '나는 산책할 거예요.' }
        ],
        chunkSummary: '비가 와도 / 나는 산책할 거예요 → 날씨가 안 좋아도 계획대로 산책하겠다는 의지를 표현해요.',
        grammarPoints: [
            {
                title: '① Even if + 주어 + 동사 (~아/어도, 설령 ~일지라도)',
                content: '한국어의 "A/V-아/어도"처럼 어떤 상황이 벌어져도 결과가 달라지지 않음을 나타낼 때 사용해요.\n• Even if it rains, I will take a walk. (비가 와도 산책할 거예요.)'
            },
            {
                title: '② Even if절에서는 미래 일도 현재형(rains)!',
                content: '아직 비가 안 왔더라도 Even if(조건/양보) 안에서는 will rain이 아니라 현재형 rains를 써야 해요!'
            },
            {
                title: '③ Even when I am busy (~할 때조차도)',
                content: '• Even when I am busy, I always eat breakfast. (바빠도 아침은 꼭 먹어요.)처럼 반복되는 습관에는 Even when도 아주 자연스럽습니다.'
            }
        ],
        structure: [
            { role: '양보 조건절 (~아/어도)', en: 'Even if it rains,', ko: '비가 와도,' },
            { role: '주절 (변함없는 행동)', en: 'I will take a walk.', ko: '산책할 거예요.' }
        ],
        keyPattern: {
            formula: 'Even if [현재시제 문장], I will [동사원형].',
            desc: '⭐ 문법 카드 02번 핵심 표현: "A/V-아/어도" = Even if ~! 날씨나 바쁜 상황에도 굴하지 않고 할 일을 말할 때 써보세요.'
        },
        examples: [
            { en: 'Even if it rains, I will take a walk.', ko: '비가 와도 산책할 거예요.' },
            { en: 'Even when I am busy, I always eat breakfast.', ko: '바빠도 아침은 꼭 먹어요.' },
            { en: 'Even if it is cold, I will go out.', ko: '날씨가 추워도 밖에 나갈 거예요.' },
            { en: 'Even if I am tired, I will finish my homework.', ko: '피곤해도 숙제를 끝낼 거예요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "Even if it ______, I will take a walk." (비가 와도 산책할 거예요)',
                hint: '힌트: Even if 절 안에서는 미래 일도 현재형(3인칭 단수 -s)을 써요.',
                options: ['rains', 'will rain', 'raining'],
                answerIndex: 0,
                explanation: '정답은 rains! 조건/양보절(Even if)에서는 미래 대신 현재시제를 사용합니다.'
            },
            {
                question: '"Even when I am busy, I always eat breakfast."의 자연스러운 뜻은?',
                hint: '힌트: busy = 바쁜, always = 항상/꼭',
                options: ['바빠도 아침은 꼭 먹어요.', '바쁘면 아침을 절대 안 먹어요.', '아침을 먹으면 너무 바빠져요.'],
                answerIndex: 0,
                explanation: '정답! 바쁜 상황에서도 아침 식사를 꼭 챙겨 먹는다는 뜻입니다.'
            },
            {
                question: '"산책하다"를 뜻하는 영어 표현으로 알맞은 것은?',
                hint: '힌트: take + a + walk 형태예요.',
                options: ['take a walk', 'make a walk', 'do a walk'],
                answerIndex: 0,
                explanation: '완벽해요! take a walk는 "산책하다"라는 필수 생활 표현입니다.'
            }
        ]
    },

    // [11~19강] 일상·감정·경험 확장
    {
        id: 'lesson-11',
        title: '11강. [일상] I\'m upset because my coworker speaks to me so rudely.',
        sentence: 'I\'m upset because my coworker speaks to me so rudely.',
        literalMeaning: '나는 기분이 상했다 왜냐하면 내 동료가 나에게 너무 무례하게 말하기 때문에.',
        naturalMeaning: '같이 일하는 사람이 나에게 너무 무례하게 말해서 기분이 좋지 않아.',
        words: [
            { word: 'I\'m upset', meaning: '나는 기분이 상했다', desc: 'upset = 기분이 상한, 속상한 (형용사)' },
            { word: 'because', meaning: '~이기 때문에', desc: '이유를 연결하는 접속사' },
            { word: 'my coworker', meaning: '내 직장 동료는', desc: '같이 일하는 사람 (3인칭 단수)' },
            { word: 'speaks to me', meaning: '나에게 말한다', desc: '3인칭 단수 주어라서 speak + s' },
            { word: 'so rudely', meaning: '너무 무례하게', desc: 'rude(무례한) + ly = 부사' }
        ],
        chunks: [
            { en: 'I\'m upset', ko: '나는 기분이 상했다' },
            { en: 'because', ko: '~이기 때문에' },
            { en: 'my coworker', ko: '같이 일하는 사람은' },
            { en: 'speaks to me', ko: '나에게 말한다' },
            { en: 'so rudely.', ko: '너무 무례하게.' }
        ],
        chunkSummary: '나는 기분이 상했다 / 왜냐하면 / 같이 일하는 사람은 / 나에게 말한다 / 너무 무례하게 → 같이 일하는 사람이 나에게 너무 무례하게 말해서 기분이 좋지 않아.',
        grammarPoints: [
            {
                title: '① I\'m upset (나는 기분이 상했어 / 속상해)',
                content: 'upset은 "기분이 상한, 속상한"이라는 뜻의 형용사예요.\n• I\'m happy. → 나는 행복하다.\n• I\'m tired. → 나는 피곤하다.\n• I\'m upset. → 나는 속상하다.'
            },
            {
                title: '② because + 주어 + 동사 (~이기 때문에)',
                content: 'because는 이유를 설명할 때 사용하며, 뒤에 [주어 + 동사] 형태의 완전한 문장이 와요.\n• I\'m tired because I worked a lot. → 일을 많이 해서 피곤해.\n• I\'m happy because it\'s Friday. → 금요일이라서 기분이 좋아.'
            },
            {
                title: '③ speak to someone (누군가에게 말하다)',
                content: '• He speaks to me. → 그는 나에게 말한다.\n• She speaks to him. → 그녀는 그에게 말한다.\n여기서 my coworker speaks에 s가 붙은 이유는 주어가 3인칭 단수(나와 너를 제외한 한 사람)이기 때문이에요.'
            },
            {
                title: '④ 형용사 vs 부사 (rude vs rudely)',
                content: 'rude는 "무례한"(형용사), rudely는 "무례하게"(부사)예요. 동사(speaks)를 꾸며줄 때는 부사를 써요.\n• rude (무례한) → rudely (무례하게)\n• polite (예의 바른) → politely (예의 바르게)\n• kind (친절한) → kindly (친절하게)'
            }
        ],
        structure: [
            { role: '결과 (내 감정)', en: 'I\'m upset', ko: '나는 기분이 상했어' },
            { role: '이유 연결', en: 'because', ko: '왜냐하면 ~이기 때문에' },
            { role: '원인 (상대방 행동)', en: 'my coworker speaks to me so rudely', ko: '동료가 나에게 너무 무례하게 말해서' }
        ],
        keyPattern: {
            formula: 'I\'m upset because + [주어] speaks to me rudely.',
            desc: '⭐ 꼭 기억할 3가지: ① I\'m upset (기분이 상했어) ② because + 문장 (~이기 때문에) ③ speak to me rudely (나에게 무례하게 말하다)'
        },
        examples: [
            { en: 'My coworker is rude.', ko: '내 동료는 무례하다.' },
            { en: 'He talks too casually.', ko: '그는 말을 너무 함부로(격식 없이) 한다.' },
            { en: 'He doesn\'t respect me.', ko: '그는 나를 존중하지 않는다.' },
            { en: 'His words hurt my feelings.', ko: '그의 말이 내 마음을 상하게 한다.' },
            { en: 'I\'m upset because my coworker speaks to me so rudely.', ko: '같이 일하는 사람이 나에게 너무 무례하게 말해서 기분이 좋지 않아.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "My coworker ______ to me so rudely."',
                hint: '힌트: 주어 my coworker는 3인칭 단수(한 사람)예요.',
                options: ['speak', 'speaks', 'speaking'],
                answerIndex: 1,
                explanation: '정답은 speaks! 주어가 3인칭 단수일 때는 현재형 동사에 s를 붙입니다.'
            },
            {
                question: '빈칸에 알맞은 품사 형태는? "He speaks to me so ______." (그는 나에게 너무 무례하게 말한다)',
                hint: '힌트: 동사 speaks를 꾸며주는 "무례하게"라는 부사가 필요해요.',
                options: ['rude', 'rudely', 'rudeness'],
                answerIndex: 1,
                explanation: '정답은 rudely! 동사의 행동을 꾸며줄 때는 형용사(rude)에 -ly를 붙인 부사(rudely)를 씁니다.'
            },
            {
                question: '"His words hurt my feelings."의 자연스러운 뜻은 무엇일까요?',
                hint: '힌트: hurt = 아프게/상하게 하다, feelings = 감정/마음',
                options: ['그의 말이 내 마음을 상하게 한다.', '그의 말은 나를 매우 기쁘게 한다.', '그는 나에게 아무 말도 하지 않는다.'],
                answerIndex: 0,
                explanation: '완벽해요! "hurt my feelings"는 내 마음(감정)을 상하게 한다는 일상 필수 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-12',
        title: '12강. [일상] My daughter will be a high school student ~ (진학·대입)',
        sentence: 'My daughter will be a high school student next year. That means the college admission process is starting.',
        literalMeaning: '내 딸은 내년에 고등학생이 될 것이다. 그것은 대학 입학 절차가 시작되고 있음을 의미한다.',
        naturalMeaning: '큰딸이 내년에 고등학생이 됩니다. 즉, 대입 과정이 시작되는 것이죠.',
        words: [
            { word: 'My daughter', meaning: '내 딸은', desc: '주어 (가족 호칭)' },
            { word: 'will be', meaning: '~이 될 것이다', desc: 'will + 동사원형 (미래 표현)' },
            { word: 'a high school student', meaning: '고등학생', desc: '학교 신분 표현' },
            { word: 'next year', meaning: '내년에', desc: '미래 시점' },
            { word: 'That means', meaning: '그것은 ~을 의미한다 (즉,)', desc: '앞 문장을 받아 부연 설명' },
            { word: 'college admission process', meaning: '대학 입학 절차(대입 과정)', desc: '입시 관련 핵심 명사구' },
            { word: 'is starting', meaning: '시작되고 있다', desc: 'be + ~ing (현재진행형)' }
        ],
        chunks: [
            { en: 'My daughter will be', ko: '내 딸은 ~이 될 것이다' },
            { en: 'a high school student next year.', ko: '내년에 고등학생이.' },
            { en: 'That means', ko: '그것은 ~을 의미한다(즉,)' },
            { en: 'the college admission process is starting.', ko: '대학 입학 절차가 시작되고 있음을.' }
        ],
        chunkSummary: '내 딸은 내년에 고등학생이 될 것이다 / 그것은 의미한다 / 대학 입학 절차가 시작됨을 → 큰딸이 내년에 고등학생이 됩니다. 즉, 대입 과정이 시작되는 것이죠.',
        grammarPoints: [
            {
                title: '① will + 동사원형 (~할 것이다 / ~이 될 것이다)',
                content: '미래에 일어날 일을 표현하는 가장 기본적인 문법이에요.\n• I will go. → 나는 갈 것이다.\n• She will study. → 그녀는 공부할 것이다.\n• My daughter will be a student. → 내 딸은 학생이 될 것이다.'
            },
            {
                title: '② That means ~ (그것은 ~을 의미한다 / 즉, ~라는 뜻이야)',
                content: '앞에서 말한 내용을 받아서 추가 설명을 이어갈 때 원어민들이 정말 자주 쓰는 연결 표현이에요.\n• That means I\'m busy. → 그 말은 내가 바쁘다는 뜻이야.\n• That means we have to hurry. → 그 말은 우리가 서둘러야 한다는 뜻이야.'
            },
            {
                title: '③ is starting (be동사 + 동사ing: 현재진행형)',
                content: '지금 진행되고 있거나 가까운 미래에 곧 시작될 일을 생생하게 표현할 수 있어요.\n• The meeting is starting. → 회의가 시작되고 있어.\n• The school semester is starting. → 학기가 시작되고 있어.'
            }
        ],
        structure: [
            { role: '미래 사실 (1문장)', en: 'My daughter will be a high school student next year.', ko: '딸이 내년에 고등학생이 된다' },
            { role: '의미 연결어', en: 'That means', ko: '즉, 그 말은 ~라는 뜻이다' },
            { role: '진행 상황 (2문장)', en: 'the college admission process is starting.', ko: '대입 과정이 시작되고 있다' }
        ],
        keyPattern: {
            formula: '[미래 상황]. That means [추가 설명/결과].',
            desc: '⭐ 조금 더 자연스러운 일상 회화: "My oldest daughter is starting high school next year. That means we\'ll have to start thinking about college entrance exams." (큰딸이 내년에 고등학교에 입학해. 이제 대학 입시도 생각해야 한다는 뜻이지.)'
        },
        examples: [
            { en: 'high school student / college admission', ko: '고등학생 / 대학 입학' },
            { en: 'college entrance exam', ko: '대학 입학시험 (수능 등 입시 시험)' },
            { en: 'We need to prepare for college.', ko: '우리는 대학 입시를 준비해야 한다.' },
            { en: 'That means we have to hurry.', ko: '그 말은 우리가 서둘러야 한다는 뜻이야.' },
            { en: 'My oldest daughter is starting high school next year. That means we\'ll have to start thinking about college entrance exams.', ko: '큰딸이 내년에 고등학교에 입학해. 이제 대학 입시도 생각해야 한다는 뜻이지.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태를 골라보세요: "My daughter will ______ a high school student next year."',
                hint: '힌트: 조동사 will 뒤에는 동사의 원래 모습(동사원형)이 와요.',
                options: ['is', 'be', 'being'],
                answerIndex: 1,
                explanation: '정답은 be! [will + 동사원형] 규칙에 따라 will be가 됩니다.'
            },
            {
                question: '앞에서 한 말을 받아 "그 말은 ~라는 뜻이야(즉,)"라고 이어 말할 때 쓰는 표현은?',
                hint: '힌트: mean(의미하다)을 활용한 2단어 표현이에요.',
                options: ['That means', 'That stops', 'That feels'],
                answerIndex: 0,
                explanation: '정답은 That means! 앞 문장의 의미를 풀어 설명할 때 필수 연결어입니다.'
            },
            {
                question: '한국의 대학 입시 상황을 영어로 표현할 때 가장 자연스러운 단어 짝꿍은?',
                hint: '힌트: admission(입학) 또는 entrance exam(입학시험)을 활용해요.',
                options: ['college admission / college entrance exam', 'college arriving / college mood', 'college coworking / college issue'],
                answerIndex: 0,
                explanation: '완벽해요! 대입 과정은 college admission, 대학 입학시험은 college entrance exam으로 표현합니다.'
            }
        ]
    },
    {
        id: 'lesson-13',
        title: '13강. [일상] Even though I\'m 45, I still get nervous ~ (영어 울렁증)',
        sentence: 'Even though I\'m 45, I still get nervous whenever I try to speak English. It\'s really hard for me.',
        literalMeaning: '내가 45살임에도 불구하고, 나는 영어로 말하려고 시도할 때마다 여전히 긴장된다. 그것은 나에게 정말 어렵다.',
        naturalMeaning: '45살인 지금도 영어 울렁증이 있어서 영어로 말하려고 하면 긴장되고 정말 힘들다.',
        words: [
            { word: 'Even though', meaning: '~임에도 불구하고', desc: '대조되는 상황을 연결하는 접속사' },
            { word: 'still', meaning: '여전히, 아직도', desc: '과거부터 지금까지 계속되는 상태' },
            { word: 'get nervous', meaning: '긴장하게 되다', desc: 'get(~한 상태가 되다) + 형용사' },
            { word: 'whenever', meaning: '~할 때마다', desc: '반복되는 시점을 나타내는 접속사' },
            { word: 'try to speak', meaning: '말하려고 노력하다', desc: 'try + to부정사 (~하려고 애쓰다)' },
            { word: 'hard for me', meaning: '나에게 어려운', desc: 'for + 사람 (~에게)' }
        ],
        chunks: [
            { en: 'Even though I\'m 45,', ko: '내가 45살임에도 불구하고,' },
            { en: 'I still get nervous', ko: '나는 여전히 긴장한다' },
            { en: 'whenever I try to speak English.', ko: '영어로 말하려고 할 때마다.' },
            { en: 'It\'s really hard for me.', ko: '나에게는 정말 어렵다.' }
        ],
        chunkSummary: '내가 45살임에도 불구하고 / 나는 여전히 긴장한다 / 영어로 말하려고 할 때마다 / 나에게는 정말 어렵다 → 45살인 지금도 영어로 말하려고 하면 긴장되고 정말 힘들어요.',
        grammarPoints: [
            {
                title: '① Even though + 주어 + 동사 (~임에도 불구하고)',
                content: '앞뒤 내용이 서로 반대될 때 사용해요.\n• Even though I\'m tired, I study English. → 피곤하지만 영어를 공부한다.\n• Even though it\'s difficult, I keep trying. → 어렵지만 계속 노력한다.'
            },
            {
                title: '② still (여전히, 아직도)',
                content: '과거부터 지금까지 계속되는 상황을 표현할 때 동사 앞에 위치해요.\n• I still work here. → 나는 아직도 여기서 일한다.\n• I still feel nervous. → 나는 여전히 긴장된다.'
            },
            {
                title: '③ get nervous (긴장하게 되다)',
                content: 'get(~한 상태가 되다) 뒤에 형용사를 붙여 감정·상태 변화를 표현해요.\n• get tired (피곤해지다) / get angry (화가 나다)\n• get hungry (배고파지다) / get excited (신이 나다)'
            },
            {
                title: '④ whenever + 주어 + 동사 (~할 때마다)',
                content: '특정 행동을 할 때마다 항상 같은 결과가 일어날 때 써요.\n• Whenever I study English, I feel nervous. → 영어를 공부할 때마다 긴장된다.\n• Whenever I speak English, I make mistakes. → 영어를 말할 때마다 실수를 한다.'
            }
        ],
        structure: [
            { role: '양보절 (~임에도)', en: 'Even though I\'m 45,', ko: '45살임에도 불구하고,' },
            { role: '주절 (현재 감정)', en: 'I still get nervous', ko: '나는 여전히 긴장된다' },
            { role: '시간/조건절 (~할 때마다)', en: 'whenever I try to speak English.', ko: '영어로 말하려고 할 때마다.' }
        ],
        keyPattern: {
            formula: 'Even though [상황], I still get nervous whenever [행동].',
            desc: '⭐ 추천 3단계 연습 문장: ① I\'m 45 years old. ② I still get nervous when I speak English. ③ But I want to improve my English. (45살에 시작해도 전혀 늦지 않았어요! 한 문장씩 소리 내어 읽어보세요.)'
        },
        examples: [
            { en: 'I\'m afraid of speaking English.', ko: '나는 영어로 말하는 게 두렵다.' },
            { en: 'I have a fear of English.', ko: '나는 영어에 대한 두려움이 있다.' },
            { en: 'I get nervous when I speak English.', ko: '영어로 말하면 긴장된다.' },
            { en: 'I\'m not confident in my English.', ko: '나는 영어에 자신이 없다.' },
            { en: 'I feel uncomfortable speaking English.', ko: '영어로 말하는 것이 불편하다.' },
            { en: 'I\'m 45 years old. I still get nervous when I speak English. But I want to improve my English.', ko: '저는 45살입니다. 여전히 영어로 말하면 긴장되지만, 영어 실력을 향상시키고 싶습니다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 접속사를 골라보세요: "______ I\'m 45, I still get nervous." (45살임에도 불구하고)',
                hint: '힌트: "~임에도 불구하고"라는 뜻의 2단어 표현이에요.',
                options: ['Even though', 'Because of', 'So that'],
                answerIndex: 0,
                explanation: '정답은 Even though! [Even though + 주어 + 동사]는 "~임에도 불구하고"라는 뜻입니다.'
            },
            {
                question: '"get + 형용사" 패턴으로 "긴장하게 되다"를 뜻하는 표현은?',
                hint: '힌트: get tired(피곤해지다)와 같은 구조예요.',
                options: ['get nervous', 'get nervously', 'get nerve'],
                answerIndex: 0,
                explanation: '정답은 get nervous! get 뒤에 형용사 nervous를 붙여 "~한 상태가 되다"를 표현합니다.'
            },
            {
                question: '다음 중 "영어로 말할 때마다 실수를 한다"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: "~할 때마다"는 whenever를 써요.',
                options: ['Whenever I speak English, I make mistakes.', 'Whoever I speak English, I make mistakes.', 'Whatever I speak English, I make mistakes.'],
                answerIndex: 0,
                explanation: '완벽해요! "~할 때마다"를 뜻하는 whenever를 사용해 Whenever I speak English, I make mistakes.가 됩니다.'
            }
        ]
    },
    {
        id: 'lesson-14',
        title: '14강. [일상] Preparing breakfast ~ is harder than I expected.',
        sentence: 'Preparing breakfast for my kids every morning is harder than I expected.',
        literalMeaning: '매일 아침 내 아이들을 위해 아침 식사를 준비하는 것은 내가 예상했던 것보다 더 어렵다.',
        naturalMeaning: '매일 아침 아이들 아침밥을 준비하는 것은 생각보다 어렵다.',
        words: [
            { word: 'Preparing', meaning: '준비하는 것', desc: 'prepare + ing (동명사 주어)' },
            { word: 'breakfast', meaning: '아침 식사', desc: '명사' },
            { word: 'for my kids', meaning: '내 아이들을 위해', desc: 'for + 대상 (~을 위해)' },
            { word: 'every morning', meaning: '매일 아침', desc: '시간 부사구' },
            { word: 'harder', meaning: '더 어려운, 더 힘든', desc: 'hard의 비교급' },
            { word: 'than I expected', meaning: '내가 예상했던 것보다', desc: 'expect의 과거형 expected 활용' }
        ],
        chunks: [
            { en: 'Preparing breakfast', ko: '아침 식사를 준비하는 것은' },
            { en: 'for my kids', ko: '내 아이들을 위해' },
            { en: 'every morning', ko: '매일 아침' },
            { en: 'is harder', ko: '더 어렵다' },
            { en: 'than I expected.', ko: '내가 예상했던 것보다.' }
        ],
        chunkSummary: '아침 식사를 준비하는 것은 / 내 아이들을 위해 / 매일 아침 / 더 어렵다 / 내가 예상했던 것보다 → 매일 아침 아이들 아침밥을 준비하는 것은 생각보다 어려워요.',
        grammarPoints: [
            {
                title: '① 동사 + ing가 주어가 될 수 있어! (동명사)',
                content: 'Preparing은 prepare(준비하다)에 ing를 붙인 형태예요. 동사에 ing를 붙이면 "~하는 것"이라는 의미로 문장의 주어 역할을 할 수 있어요. (단수 취급해서 뒤에 동사 is가 와요!)\n• Cooking is fun. → 요리하는 것은 재미있다.\n• Learning English is difficult. → 영어를 배우는 것은 어렵다.\n• Driving is tiring. → 운전하는 것은 피곤하다.\n• Preparing breakfast is hard. → 아침을 준비하는 것은 어렵다.'
            },
            {
                title: '② harder than ~ (~보다 더 어렵다)',
                content: 'harder는 hard(어려운, 힘든)의 비교급이에요.\n• hard → harder (어려운 → 더 어려운)\n• easy → easier (쉬운 → 더 쉬운)\n• fast → faster (빠른 → 더 빠른)\n• big → bigger (큰 → 더 큰)\n예문: English is harder than Korean. (영어는 한국어보다 어렵다.)'
            },
            {
                title: '③ than I expected (내가 예상했던 것보다)',
                content: 'expect는 "예상하다, 기대하다"라는 뜻이에요. 이미 예상했던 과거 시점이므로 과거형 expected를 씁니다.\n• I expect it. → 나는 그것을 예상한다.\n• I expected it. → 나는 그것을 예상했다.\n• than I expected → 내가 예상했던 것보다'
            }
        ],
        structure: [
            { role: '동명사 주어 (~하는 것은)', en: 'Preparing breakfast for my kids every morning', ko: '매일 아침 아이들 아침밥을 준비하는 것은' },
            { role: '동사 + 비교급', en: 'is harder', ko: '더 어렵다' },
            { role: '비교 대상 (~보다)', en: 'than I expected', ko: '내가 예상했던 것보다' }
        ],
        keyPattern: {
            formula: '~ing is harder than I expected (thought).',
            desc: '⭐ 꼭 기억할 두 가지 패턴: "~ing is harder than I expected." / "~ing is harder than I thought." 둘 다 "내가 생각했던 것보다 ~하는 것이 더 어렵다"라는 뜻이에요!'
        },
        examples: [
            { en: 'Cooking is fun.', ko: '요리하는 것은 재미있다.' },
            { en: 'Learning English is difficult.', ko: '영어를 배우는 것은 어렵다.' },
            { en: 'Cooking is harder than I thought.', ko: '요리는 내가 생각했던 것보다 어렵다.' },
            { en: 'Taking care of my kids is harder than I expected.', ko: '아이들을 돌보는 것은 생각보다 어렵다.' },
            { en: 'Getting up early every morning is harder than I thought.', ko: '매일 아침 일찍 일어나는 것은 생각보다 어렵다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태를 골라보세요: "______ breakfast every morning is hard." (매일 아침 식사를 준비하는 것은 어렵다)',
                hint: '힌트: 동사에 ~ing를 붙여 "~하는 것"이라는 주어 역할을 만들어요.',
                options: ['Prepare', 'Preparing', 'Prepared'],
                answerIndex: 1,
                explanation: '정답은 Preparing! 동사 + ing(동명사)가 문장 맨 앞에서 "~하는 것은"이라는 주어 역할을 합니다.'
            },
            {
                question: '빈칸에 알맞은 비교급 형태는? "This work is ______ than I expected." (이 일은 내가 예상했던 것보다 더 어렵다)',
                hint: '힌트: hard(어려운) 뒤에 -er을 붙여 비교급을 만들어요.',
                options: ['harder', 'more hard', 'hardest'],
                answerIndex: 0,
                explanation: '정답은 harder! [비교급 + than] 패턴으로 "~보다 더 어려운"을 표현합니다.'
            },
            {
                question: '"Getting up early every morning is harder than I thought."의 자연스러운 뜻은?',
                hint: '힌트: get up early = 일찍 일어나다, thought = 생각했다',
                options: ['매일 아침 일찍 일어나는 것은 생각보다 어렵다.', '매일 아침 일찍 일어나는 것은 생각보다 쉽다.', '나는 내일 아침 일찍 일어날 생각이다.'],
                answerIndex: 0,
                explanation: '완벽해요! "~ing is harder than I thought(expected)"는 생각보다 ~하는 것이 더 어렵다는 필수 패턴입니다.'
            }
        ]
    },
    {
        id: 'lesson-15',
        title: '15강. [일상] It takes ~ to ... (~하는 데 시간이/노력이 걸리다)',
        sentence: 'It takes a lot of patience to learn a new language.',
        literalMeaning: '새로운 언어를 배우는 것은 많은 인내심을 필요로 한다.',
        naturalMeaning: '새로운 언어를 배우는 데는 많은 인내심이 필요해요.',
        words: [
            { word: 'It takes', meaning: '~이 걸린다 / ~이 필요하다', desc: '시간·노력이 필요하다는 핵심 표현' },
            { word: 'a lot of patience', meaning: '많은 인내심', desc: 'patience = 인내심 (명사)' },
            { word: 'to learn', meaning: '배우는 것', desc: 'to + 동사원형 (진짜 주어 역할)' },
            { word: 'a new language', meaning: '새로운 언어를', desc: 'learn의 목적어' }
        ],
        chunks: [
            { en: 'It takes', ko: '~이 걸린다(필요하다)' },
            { en: 'a lot of patience', ko: '많은 인내심이' },
            { en: 'to learn a new language.', ko: '새로운 언어를 배우는 데는.' }
        ],
        chunkSummary: '많은 인내심이 필요하다 / 새로운 언어를 배우는 데는 → 시간이나 노력이 얼마나 드는지 말할 때 쓰는 원어민 필수 구문이에요!',
        grammarPoints: [
            {
                title: '① It takes + [시간/노력] + to 동사원형',
                content: '어떤 일을 하는 데 시간이나 노력, 비용이 든다고 말할 때 가장 많이 쓰는 공식이에요.\n• It takes 10 minutes to walk there. (거기까지 걸어가는 데 10분 걸려요.)\n• It takes time to get used to it. (그것에 익숙해지는 데는 시간이 걸려요.)'
            },
            {
                title: '② a lot of + 셀 수 없는 명사(patience)',
                content: 'patience(인내심)나 time(시간)처럼 하나둘 셀 수 없는 명사 앞에 "많은"을 붙일 때는 a lot of를 쓰면 언제든 안전하고 자연스럽습니다.'
            }
        ],
        structure: [
            { role: '가주어 + 동사', en: 'It takes', ko: '~이 걸린다 / 필요하다' },
            { role: '필요한 시간/노력', en: 'a lot of patience', ko: '많은 인내심이' },
            { role: '진주어 (행동)', en: 'to learn a new language.', ko: '새로운 언어를 배우는 데.' }
        ],
        keyPattern: {
            formula: 'It takes + [시간/노력] + to + [동사원형]',
            desc: '소요 시간("10분 걸려요")이나 필요한 노력("시간이 좀 걸려요")을 영어로 말할 때 무조건 이 패턴으로 시작해 보세요!'
        },
        examples: [
            { en: 'It takes a lot of patience to learn a new language.', ko: '새로운 언어를 배우는 데는 많은 인내심이 필요해요.' },
            { en: 'It takes 30 minutes to get to work.', ko: '출근하는 데 30분이 걸려요.' },
            { en: 'It takes time to build a good habit.', ko: '좋은 습관을 만드는 데는 시간이 걸려요.' },
            { en: 'It took me two hours to finish the report.', ko: '그 보고서를 끝내는 데 2시간이 걸렸어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "It takes 20 minutes to ______ there." (거기 가는 데 20분 걸려요)',
                hint: '힌트: [It takes + 시간 + to 동사원형] 패턴을 떠올려 보세요.',
                options: ['walk', 'walking', 'walked'],
                answerIndex: 0,
                explanation: '정답은 walk! to 뒤에는 동사원형이 와서 to walk가 됩니다.'
            },
            {
                question: '"It takes time to get used to it."의 자연스러운 뜻은?',
                hint: '힌트: get used to = ~에 익숙해지다',
                options: ['그것에 익숙해지는 데는 시간이 걸려요.', '그것을 사용하는 데 시간이 없어요.', '그것은 이미 나에게 익숙한 일이에요.'],
                answerIndex: 0,
                explanation: '정답! 익숙해지는 데 시간이 걸린다는 일상 회화 단골 문장입니다.'
            },
            {
                question: '과거에 "2시간이 걸렸다"라고 말할 때 takes 대신 쓰는 과거형은?',
                hint: '힌트: take의 불규칙 과거형을 골라보세요.',
                options: ['took', 'taked', 'taken'],
                answerIndex: 0,
                explanation: '완벽해요! take의 과거형은 took입니다.'
            }
        ]
    },
    {
        id: 'lesson-16',
        title: '16강. [일상] Yesterday, I went to a briefing session ~ (과거·had to)',
        sentence: 'Yesterday, I went to a high school admissions briefing session and it was hard because I had to listen for two hours. It\'s really hard to get into a good university after high school.',
        literalMeaning: '어제, 나는 고등학교 입학 설명회에 갔고 그것은 힘들었다 왜냐하면 내가 두 시간 동안 들어야 했기 때문이다. 고등학교 이후 좋은 대학에 들어가는 것은 정말 어렵다.',
        naturalMeaning: '어제 고등학교 입학 설명회에 다녀왔는데, 두 시간 동안 들어야 해서 힘들었다. 고등학교를 졸업하고 좋은 대학에 들어가는 것은 정말 어렵다.',
        words: [
            { word: 'Yesterday', meaning: '어제', desc: '과거 시점을 나타내는 부사' },
            { word: 'went to', meaning: '~에 갔다', desc: 'go(가다)의 과거형' },
            { word: 'admissions briefing session', meaning: '입학 설명회', desc: 'admission(입학) + briefing(설명) + session(모임)' },
            { word: 'had to listen', meaning: '들어야 했다', desc: 'have to(~해야 한다)의 과거형 + 동사원형' },
            { word: 'for two hours', meaning: '두 시간 동안', desc: 'for + 시간의 길이 (~동안)' },
            { word: 'get into a good university', meaning: '좋은 대학에 입학하다', desc: 'go to(다니다)보다 입학/합격을 강조' }
        ],
        chunks: [
            { en: 'Yesterday, I went to', ko: '어제, 나는 ~에 갔다' },
            { en: 'a high school admissions briefing session', ko: '고등학교 입학 설명회에' },
            { en: 'and it was hard', ko: '그리고 그것은 힘들었다' },
            { en: 'because I had to listen for two hours.', ko: '두 시간 동안 들어야 했기 때문에.' },
            { en: 'It\'s really hard to get into a good university', ko: '좋은 대학에 들어가는 것은 정말 어렵다' },
            { en: 'after high school.', ko: '고등학교 졸업 후에.' }
        ],
        chunkSummary: '어제 고등학교 입학 설명회에 갔고 / 두 시간 동안 들어야 해서 힘들었다 / 그리고 고등학교 졸업 후 좋은 대학에 들어가는 것은 정말 어렵다.',
        grammarPoints: [
            {
                title: '① go → went (불규칙 과거형)',
                content: 'Yesterday(어제)처럼 과거 일을 말할 때는 동사도 과거형을 써요. went 자체가 과거형이므로 "I did went"처럼 쓰지 않도록 주의해요.\n• go → went (가다 → 갔다) / come → came (오다 → 왔다)\n• eat → ate (먹다 → 먹었다) / see → saw (보다 → 보았다)'
            },
            {
                title: '② It was hard & had to + 동사원형 (~해야 했다)',
                content: '• It is hard (힘들다) → It was hard (힘들었다: 과거 상태)\n• have to (~해야 한다) → had to (~해야 했다: 과거 의무)\nhad to 뒤에는 반드시 동사원형이 와요! (had to listen O / had to listened X)'
            },
            {
                title: '③ for + 시간의 길이 (~동안)',
                content: '얼마나 오래 걸렸는지 말할 때 for를 써요.\n• for 10 minutes (10분 동안) / for 1 hour (1시간 동안)\n• for two hours (2시간 동안) / for three days (3일 동안)'
            },
            {
                title: '④ It is + 형용사 + to 동사원형 & get into university',
                content: '"It\'s hard to study(공부하는 것은 어렵다)"처럼 가짜 주어 It으로 시작해 뒤의 to부정사를 설명해요.\n• go to university (대학에 다니다) vs get into university (대학에 입학하다/합격하다)'
            }
        ],
        structure: [
            { role: '과거 사건 (1문장)', en: 'Yesterday, I went to a briefing session', ko: '어제 입학 설명회에 갔다' },
            { role: '과거 감정 + 의무 (이유)', en: 'and it was hard because I had to listen', ko: '들어야 해서 힘들었다' },
            { role: '가주어 It ~ to부정사', en: 'It\'s really hard to get into a good university', ko: '좋은 대학에 들어가는 것은 정말 어렵다' }
        ],
        keyPattern: {
            formula: 'Yesterday I went to ~ / I had to [동사원형] / It\'s hard to [동사원형]',
            desc: '⭐ 자연스러운 원어민 다듬기: "Yesterday, I went to a high school admissions briefing session. It was exhausting because I had to listen for two hours. Getting into a good university after high school is really difficult." (hard 대신 exhausting을 쓰면 녹초가 될 정도로 지쳤다는 느낌이 잘 살아나요!)'
        },
        examples: [
            { en: 'Yesterday, I went to school.', ko: '어제 나는 학교에 갔다.' },
            { en: 'I had to study English for two hours yesterday.', ko: '어제 나는 두 시간 동안 영어를 공부해야 했다.' },
            { en: 'It\'s important to study.', ko: '공부하는 것은 중요하다.' },
            { en: 'It\'s difficult to wake up early.', ko: '일찍 일어나는 것은 어렵다.' },
            { en: 'Yesterday, I went to a high school admissions briefing session. It was exhausting because I had to listen for two hours. Getting into a good university after high school is really difficult.', ko: '어제 고등학교 입학 설명회에 다녀왔어. 두 시간 동안 들어야 해서 정말 녹초가 됐어. 고등학교 졸업 후 좋은 대학에 들어가는 건 정말 어렵지.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태를 골라보세요: "It was hard because I had to ______ for two hours." (두 시간 동안 들어야 했다)',
                hint: '힌트: had to 뒤에는 반드시 동사의 원래 모습(동사원형)이 와요.',
                options: ['listen', 'listened', 'listening'],
                answerIndex: 0,
                explanation: '정답은 listen! [had to + 동사원형] 규칙에 따라 had to listen이 올바른 표현입니다.'
            },
            {
                question: '연습 영작 퀴즈! "어제 나는 두 시간 동안 영어를 공부해야 했다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: Yesterday / had to / study / for two hours를 연결해 보세요.',
                options: ['Yesterday, I had to study English for two hours.', 'Yesterday, I have to studied English for two hours.', 'Yesterday, I did went to study English for two hours.'],
                answerIndex: 0,
                explanation: '완벽해요! 과거 의무(had to study)와 기간(for two hours)을 정확히 연결했습니다.'
            },
            {
                question: '"대학에 입학하다(합격하다)"라는 입시의 어려움을 표현할 때 더 정확한 표현은?',
                hint: '힌트: 단순히 대학에 재학 중이라는 뜻(go to)과 구별해 보세요.',
                options: ['get into a good university', 'go to a good university', 'arrive a good university'],
                answerIndex: 0,
                explanation: '정답! get into university는 대학에 입학·합격한다는 의미를 정확하게 전달합니다.'
            }
        ]
    },
    {
        id: 'lesson-17',
        title: '17강. [일상] Have you ever + p.p.? (~해 본 적 있나요? · 현재완료)',
        sentence: 'Have you ever tried making Korean food at home?',
        literalMeaning: '너는 집에서 한국 음식을 만들어 본 적이 있니?',
        naturalMeaning: '집에서 한국 음식을 만들어 본 적 있나요?',
        words: [
            { word: 'Have you ever', meaning: '너는 지금까지 ~해 본 적 있니?', desc: '과거부터 현재까지의 경험을 묻는 공식' },
            { word: 'tried', meaning: '시도해 본 (해 본)', desc: 'try(시도하다)의 과거분사(p.p.)' },
            { word: 'making Korean food', meaning: '한국 음식을 만드는 것을', desc: 'try + ~ing = 시험 삼아 한 번 해보다' },
            { word: 'at home', meaning: '집에서', desc: '장소 표현 (관사 없이 at home)' }
        ],
        chunks: [
            { en: 'Have you ever tried', ko: '혹시 ~해 본 적 있나요?' },
            { en: 'making Korean food', ko: '한국 음식을 만들어 보는 것을' },
            { en: 'at home?', ko: '집에서?' }
        ],
        chunkSummary: '혹시 해 본 적 있나요? / 한국 음식을 만들어 보는 것을 / 집에서? → 상대방에게 경험 유무를 물을 때 쓰는 가장 대표적인 현재완료 패턴이에요!',
        grammarPoints: [
            {
                title: '① Have you ever + 과거분사(p.p.)? (~해 본 적 있나요?)',
                content: '태어나서 지금까지 한 번이라도 해 본 경험이 있는지 물어볼 때 씁니다.\n• Have you ever been to Paris? (파리에 가 본 적 있나요?)\n• Have you ever seen this movie? (이 영화 본 적 있나요?)'
            },
            {
                title: '② try + ~ing (시험 삼아 한 번 해보다)',
                content: '• try to + 동사원형: ~하려고 애쓰다, 노력하다\n• try + 동사ing: 재미삼아/경험삼아 한 번 해보다\n예문: try making Korean food (한국 음식을 한 번 만들어 보다)'
            }
        ],
        structure: [
            { role: '경험 질문 공식', en: 'Have you ever tried', ko: '~해 본 적 있나요?' },
            { role: '경험 내용 (~ing)', en: 'making Korean food', ko: '한국 음식을 만드는 것을' },
            { role: '장소', en: 'at home?', ko: '집에서?' }
        ],
        keyPattern: {
            formula: 'Have you ever + [과거분사 p.p.]? (~해 본 적 있나요?)',
            desc: '여행지, 음식, 영화, 취미 등 대화 주제를 넓힐 때 "혹시 ~해 본 적 있어요?"라고 물으면 대화가 술술 풀려요!'
        },
        examples: [
            { en: 'Have you ever tried making Korean food at home?', ko: '집에서 한국 음식을 만들어 본 적 있나요?' },
            { en: 'Have you ever been to Jeju Island?', ko: '제주도에 가 본 적 있나요?' },
            { en: 'Have you ever eaten spicy rice cakes?', ko: '떡볶이를 먹어 본 적 있나요?' },
            { en: 'Yes, I have. / No, I haven\'t.', ko: '네, 해 본 적 있어요. / 아니요, 해 본 적 없어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "Have you ever ______ to London?" (런던에 가 본 적 있나요?)',
                hint: '힌트: "어디에 가 본 적 있다"는 been을 써요.',
                options: ['been', 'went', 'go'],
                answerIndex: 0,
                explanation: '정답은 been! [Have you ever been to + 장소?]는 "~에 가 본 적 있나요?"라는 필수 공식입니다.'
            },
            {
                question: '"Have you ever seen this movie?"에 대한 올바른 긍정 대답은?',
                hint: '힌트: Have you ~?로 물었으므로 have로 대답해요.',
                options: ['Yes, I have.', 'Yes, I did.', 'Yes, I am.'],
                answerIndex: 0,
                explanation: '정답! Have you ever ~? 질문에는 "Yes, I have." 또는 "No, I haven\'t."로 답합니다.'
            },
            {
                question: '"시험 삼아 한 번 만들어 보다"처럼 경험을 말할 때 try 뒤에 오는 형태는?',
                hint: '힌트: 본문에서 "tried ______ Korean food"로 쓰였어요.',
                options: ['making', 'to make', 'made'],
                answerIndex: 0,
                explanation: '완벽해요! try + 동사ing는 "시험 삼아 한 번 해보다"라는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-18',
        title: '18강. [일상] Your gut expects tomorrow to look like today.',
        sentence: 'Your gut expects tomorrow to look like today.',
        literalMeaning: '너의 직감은 내일이 오늘처럼 보일 것이라고 예상한다.',
        naturalMeaning: '사람의 직감은 내일도 오늘과 비슷할 것이라고 생각한다.',
        words: [
            { word: 'Your gut', meaning: '너의 직감은', desc: '오타 주의(Yout X → Your O) / gut = 직감, 본능' },
            { word: 'expects', meaning: '예상한다, 기대한다', desc: '3인칭 단수 주어(Your gut)라서 expect + s' },
            { word: 'tomorrow', meaning: '내일이', desc: 'to look의 의미상 주어 역할' },
            { word: 'to look like', meaning: '~처럼 보일 것이라고', desc: 'look like = ~처럼 보이다, 비슷하다' },
            { word: 'today', meaning: '오늘', desc: '비교 대상 시점' }
        ],
        chunks: [
            { en: 'Your gut', ko: '너의 직감은' },
            { en: 'expects', ko: '예상한다' },
            { en: 'tomorrow', ko: '내일이' },
            { en: 'to look like today.', ko: '오늘처럼 보일 것이라고' }
        ],
        chunkSummary: '너의 직감은 / 예상한다 / 내일이 / 오늘처럼 보일 것이라고 → 사람의 직감은 내일도 오늘과 비슷할 것이라고 생각한다.',
        grammarPoints: [
            {
                title: '① Your + 명사 (오타 주의: Yout → Your)',
                content: 'Your는 "너의, 당신의"라는 뜻으로 반드시 뒤에 명사가 와야 해요.\n• Your car : 너의 자동차\n• Your computer : 너의 컴퓨터\n• Your idea : 너의 생각\n• Your gut : 너의 직감 (여기서 gut은 배가 아니라 직감·본능이라는 뜻!)'
            },
            {
                title: '② expect + 목적어 + to 동사원형 ⭐',
                content: '이번 문장에서 가장 중요한 5형식 핵심 패턴이에요! "사람이나 사물이 ~할 것이라고 예상하다"라는 뜻입니다.\n• I expect you to come. → 나는 네가 올 것이라고 예상한다.\n• I expect him to win. → 나는 그가 이길 것이라고 예상한다.\n• She expects me to help. → 그녀는 내가 도와줄 것이라고 예상한다.\n• I expect tomorrow to be sunny. → 나는 내일 날씨가 맑을 것이라고 예상한다.'
            },
            {
                title: '③ look vs look like (~처럼 보이다, ~와 비슷하다)',
                content: 'look(보다)과 look like(~처럼 보이다)는 의미가 달라요.\n• You look like your mother. → 너는 엄마를 닮았다.\n• It looks like rain. → 비가 올 것 같다.\n• Tomorrow looks like today. → 내일은 오늘과 비슷해 보인다.'
            }
        ],
        structure: [
            { role: '주어 (누가?)', en: 'Your gut', ko: '너의 직감은' },
            { role: '동사 (무엇을 해?)', en: 'expects', ko: '예상한다' },
            { role: '목적어 + to부정사', en: 'tomorrow to look like today', ko: '내일이 오늘처럼 보일 것이라고' }
        ],
        keyPattern: {
            formula: 'expect + 목적어 + to 동사원형 (~가 ...할 것이라고 예상/기대하다)',
            desc: '⭐ 문법 연습 정답: "나는 네가 성공할 것이라고 기대한다." → "I expect you to succeed." (expect + 목적어 you + to 동사원형 succeed!)'
        },
        examples: [
            { en: 'I expect you to come.', ko: '나는 네가 올 것이라고 예상한다.' },
            { en: 'I expect him to win.', ko: '나는 그가 이길 것이라고 예상한다.' },
            { en: 'She expects me to help.', ko: '그녀는 내가 도와줄 것이라고 예상한다.' },
            { en: 'I expect tomorrow to be sunny.', ko: '나는 내일 날씨가 맑을 것이라고 예상한다.' },
            { en: 'Tomorrow looks like today.', ko: '내일은 오늘과 비슷해 보인다.' },
            { en: 'I expect you to succeed.', ko: '나는 네가 성공할 것이라고 기대한다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태를 골라보세요: "Your gut expects tomorrow ______ like today."',
                hint: '힌트: [expect + 목적어 + to 동사원형] 패턴을 떠올려 보세요.',
                options: ['look', 'to look', 'looking'],
                answerIndex: 1,
                explanation: '정답은 to look! [expect + 목적어 + to 동사원형] 규칙에 따라 tomorrow to look이 됩니다.'
            },
            {
                question: '문법 연습 퀴즈! "나는 네가 성공할 것이라고 기대한다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: expect + you + to succeed 순서로 연결해 보세요.',
                options: ['I expect you to succeed.', 'I expect you succeed.', 'I expect to you succeeding.'],
                answerIndex: 0,
                explanation: '완벽해요! I expect(나는 기대한다) + you(네가) + to succeed(성공할 것이라고)로 연결합니다.'
            },
            {
                question: '다음 중 "~처럼 보이다 / ~와 비슷하다"라는 뜻으로 빈칸에 알맞은 것은? "Tomorrow ______ today."',
                hint: '힌트: look 뒤에 전치사 like를 붙여야 "~처럼 보이다"가 돼요.',
                options: ['looks', 'looks like', 'looking'],
                answerIndex: 1,
                explanation: '정답은 looks like! look은 "보다", look like는 "~처럼 보이다"라는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-19',
        title: '19강. [일상] might be vs might have been (조동사 might 문법)',
        sentence: 'I left early because I was worried I might be late.',
        literalMeaning: '나는 일찍 출발했다 왜냐하면 내가 늦을지도 모른다고 걱정되었기 때문이다.',
        naturalMeaning: '늦을지도 모른다고 걱정돼서(늦을까 봐) 일찍 출발했어요.',
        words: [
            { word: 'I left early', meaning: '나는 일찍 출발했다', desc: 'leave(출발하다)의 과거형 left' },
            { word: 'because I was worried', meaning: '걱정되었기 때문에', desc: '과거의 걱정 이유 연결' },
            { word: 'I might be late', meaning: '내가 늦을지도 모른다', desc: 'might + 동사원형(be) + 형용사' },
            { word: 'might have been', meaning: '~였을지도 모른다', desc: '과거 일에 대한 추측 (might have + p.p.)' }
        ],
        chunks: [
            { en: 'I left early', ko: '나는 일찍 출발했어요' },
            { en: 'because I was worried', ko: '걱정되었기 때문에' },
            { en: 'I might be late.', ko: '내가 늦을지도 모른다고.' }
        ],
        chunkSummary: '나는 일찍 출발했어요 / 걱정되었기 때문에 / 내가 늦을지도 모른다고 → 조동사 might 뒤에 반드시 동사원형(be)을 쓰는 핵심 문법이에요!',
        grammarPoints: [
            {
                title: '① 조동사 뒤에는 항상 동사원형! (might is X → might be O)',
                content: '조동사 might 뒤에는 절대 is나 was를 쓰지 않고 동사의 원래 모습인 be를 써요. 이 원칙은 may, will, can, could에도 똑같이 적용됩니다!\n• might be + 형용사 : ~한 상태일지도 모른다 (I might be late. / I might be busy.)'
            },
            {
                title: '② might be (현재·미래) vs might have been (과거) ⭐',
                content: '• I might be late. → 늦을지도 모른다. (현재·미래)\n• I might have been late. → 늦었을지도 모른다. (과거)\n• I might be busy. → 바쁠지도 모른다.\n• I might have been busy. → 바빴을지도 모른다.'
            },
            {
                title: '③ might have + 과거분사 (~했을지도 모른다)',
                content: '이미 지나간 과거의 일에 대해 "~했을지도 몰라"라고 추측할 때는 [might have + 과거분사(p.p.)] 형태를 사용해요.'
            }
        ],
        structure: [
            { role: '현재·미래 추측', en: 'might + 동사원형 (might be)', ko: '~할지도 / ~일지도 모른다' },
            { role: '과거 추측', en: 'might have + p.p. (might have been)', ko: '~했을지도 / ~였을지도 모른다' },
            { role: '핵심 원칙', en: 'might be (O) / might is (X)', ko: '조동사 뒤엔 항상 동사원형!' }
        ],
        keyPattern: {
            formula: 'might + 동사원형 (~일지도) vs might have + 과거분사 (~였을지도)',
            desc: '⭐ 오늘의 핵심 패턴 4가지:\n• might + 동사원형 : ~할지도 모른다\n• might be + 형용사 : ~한 상태일지도 모른다\n• might have + 과거분사 : ~했을지도 모른다\n• might have been + 형용사 : ~한 상태였을지도 모른다'
        },
        examples: [
            { en: 'I left early because I was worried I might be late.', ko: '늦을지도 모른다고 걱정돼서 일찍 출발했어요.' },
            { en: 'I might be late.', ko: '늦을지도 모른다. (현재·미래)' },
            { en: 'I might have been late.', ko: '늦었을지도 모른다. (과거)' },
            { en: 'I might be busy.', ko: '바쁠지도 모른다. (현재·미래)' },
            { en: 'I might have been busy.', ko: '바빴을지도 모른다. (과거)' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태를 골라보세요: "I was worried I might ______ late." (늦을지도 모른다고 걱정했다)',
                hint: '힌트: 조동사 might 뒤에는 항상 동사의 원래 모습(동사원형)이 와요.',
                options: ['be', 'is', 'was'],
                answerIndex: 0,
                explanation: '정답은 be! 조동사(might, may, will, can, could) 뒤에는 반드시 동사원형 be를 씁니다.'
            },
            {
                question: '"I might have been busy."의 자연스러운 뜻은 무엇일까요?',
                hint: '힌트: might have been + 형용사는 과거 상태에 대한 추측이에요.',
                options: ['바쁠지도 모른다. (현재·미래)', '바빴을지도 모른다. (과거)', '절대 바쁘지 않았다.'],
                answerIndex: 1,
                explanation: '정답! [might have been + 형용사]는 "~한 상태였을지도 모른다"라는 과거 추측 표현입니다.'
            },
            {
                question: '다음 중 문법적으로 올바른 문장은?',
                hint: '힌트: 조동사 might 뒤에는 is를 쓸 수 없어요.',
                options: ['She might be tired.', 'She might is tired.', 'She might been tired.'],
                answerIndex: 0,
                explanation: '완벽해요! 조동사 might 뒤에 동사원형 be를 쓴 She might be tired.가 올바릅니다.'
            }
        ]
    }
);
