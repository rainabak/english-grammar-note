// ==========================================
// 왕초보 영어 문법 복습 노트 - 학습 문장 데이터 (1~30강)
// 새 강의를 추가하거나 수정할 때 이 파일만 편집하면 됩니다.
// ==========================================
window.INITIAL_LESSONS = [
    // [Part 1: 1~10강] 왕초보 필수 기초 패턴
    {
        id: 'lesson-13',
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
        id: 'lesson-24',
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
        id: 'lesson-19',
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
        id: 'lesson-25',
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
        id: 'lesson-26',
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
        id: 'lesson-12',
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
        id: 'lesson-27',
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
        id: 'lesson-28',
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
        id: 'lesson-21',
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
        id: 'lesson-22',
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

    // [Part 2: 11~19강] 일상·감정·경험 확장
    {
        id: 'lesson-14',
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
        id: 'lesson-15',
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
        id: 'lesson-16',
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
        id: 'lesson-17',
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
        id: 'lesson-23',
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
        id: 'lesson-18',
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
        id: 'lesson-29',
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
        id: 'lesson-20',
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
        id: 'lesson-30',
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
    },

    // [Part 3: 20~30강] 장소·공간 고급 묘사 마스터 (오픽/회화 고득점 11선)
    {
        id: 'lesson-1',
        title: '20강. [장소] The place where I live is ~ (내가 사는 곳)',
        sentence: 'The place where I live is very quiet and peaceful.',
        literalMeaning: '내가 사는 그 장소는 매우 조용하고 평화롭다.',
        naturalMeaning: '내가 사는 곳은 아주 조용하고 평화로워요.',
        words: [
            { word: 'The place', meaning: '그 장소', desc: '주어 역할을 하는 선행사' },
            { word: 'where', meaning: '~하는 (곳)', desc: '장소를 설명하는 관계부사' },
            { word: 'I live', meaning: '내가 사는', desc: '주어 + 동사의 완전한 문장' },
            { word: 'is', meaning: '~이다', desc: '상태를 연결하는 be동사' },
            { word: 'very quiet', meaning: '매우 조용한', desc: '장소의 분위기 묘사' },
            { word: 'and peaceful', meaning: '그리고 평화로운', desc: '형용사 추가 설명' }
        ],
        chunks: [
            { en: 'The place', ko: '그 장소는' },
            { en: 'where I live', ko: '내가 사는' },
            { en: 'is very quiet and peaceful.', ko: '매우 조용하고 평화롭다.' }
        ],
        chunkSummary: '그 장소는 / 내가 사는 / 매우 조용하고 평화롭다 → 내가 사는 곳은 매우 조용하고 평화로워요.',
        grammarPoints: [
            {
                title: '① The place + where + 주어 동사',
                content: 'The place(그 장소)를 뒤에서 자세히 꾸며줄 때 관계부사 where를 써요. live는 "살다"라는 완전한 느낌의 동사라서 where 뒤에 I live만 오면 문장이 깔끔하게 완성됩니다.'
            },
            {
                title: '② 말할 때는 where를 빼도 돼요!',
                content: '원어민들은 일상 회화에서 where를 생략해서 "The place I live is ~"라고 훨씬 자주 말해요. 둘 다 완벽하게 같은 뜻입니다.'
            },
            {
                title: '③ 주의! what은 쓸 수 없어요',
                content: '앞에 이미 "The place(장소)"라는 말이 나와 있기 때문에 "~하는 것"이라는 뜻의 what은 함께 쓸 수 없어요.'
            }
        ],
        structure: [
            { role: '주어 (핵심 대상)', en: 'The place where I live', ko: '내가 사는 곳은' },
            { role: '동사 (연결)', en: 'is', ko: '~이다' },
            { role: '보어 (설명)', en: 'very quiet and peaceful', ko: '매우 조용하고 평화로운' }
        ],
        keyPattern: {
            formula: 'The place (where) I live is + 장소/특징',
            desc: '내가 거주하는 도시, 동네, 아파트의 분위기나 특징을 소개할 때 가장 먼저 꺼내는 만능 첫 문장이에요!'
        },
        examples: [
            { en: 'The place where I live is Seoul.', ko: '내가 사는 곳은 서울이다.' },
            { en: 'The place I live is near a subway station.', ko: '내가 사는 곳은 지하철역 근처이다.' },
            { en: 'The place where I live is a small apartment downtown.', ko: '내가 사는 곳은 시내에 있는 작은 아파트이다.' },
            { en: 'Where I live is surrounded by mountains.', ko: '내가 사는 곳은 산으로 둘러싸여 있다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 들어갈 말로 가장 자연스러운 것은? "The place ______ I live is very safe."',
                hint: '힌트: 앞에 장소(The place)가 있고 뒤에 완전한 문장(I live)이 와요.',
                options: ['what', 'where', 'who'],
                answerIndex: 1,
                explanation: '정답은 where! 선행사 The place 뒤에서 장소를 꾸며줄 때는 관계부사 where를 씁니다.'
            },
            {
                question: '"The place I live is near the park."에서 생략된 단어는 무엇일까요?',
                hint: '힌트: 구어체에서는 이 단어를 자주 생략해요.',
                options: ['where', 'what', 'which'],
                answerIndex: 0,
                explanation: '정답! The place와 I live 사이에 관계부사 where가 생략된 자연스러운 구어체 표현이에요.'
            },
            {
                question: '다음 중 "내가 사는 곳은 편리하다"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: convenient = 편리한',
                options: ['The place what I live is convenient.', 'The place where I live is convenient.', 'The place where I live are convenient.'],
                answerIndex: 1,
                explanation: '완벽해요! 단수 주어 The place이므로 동사 is와 함께 The place where I live is convenient.가 됩니다.'
            }
        ]
    },
    {
        id: 'lesson-2',
        title: '21강. [장소] The place I visit most often is ~ (가장 자주 가는 곳)',
        sentence: 'The place I visit most often is the cozy cafe near my house.',
        literalMeaning: '내가 가장 자주 방문하는 그 장소는 우리 집 근처의 아늑한 카페이다.',
        naturalMeaning: '내가 가장 자주 드나드는 곳은 집 근처 아늑한 카페예요.',
        words: [
            { word: 'The place', meaning: '그 장소', desc: '주어 (선행사)' },
            { word: 'I visit', meaning: '내가 방문하는', desc: 'visit은 장소를 바로 받는 동사' },
            { word: 'most often', meaning: '가장 자주', desc: '빈도를 나타내는 부사구' },
            { word: 'is', meaning: '~이다', desc: '본동사' },
            { word: 'the cozy cafe', meaning: '그 아늑한 카페', desc: '단골 장소 소개' }
        ],
        chunks: [
            { en: 'The place', ko: '그 장소는' },
            { en: 'I visit most often', ko: '내가 가장 자주 방문하는' },
            { en: 'is the cozy cafe.', ko: '그 아늑한 카페이다.' }
        ],
        chunkSummary: '그 장소는 / 내가 가장 자주 방문하는 / 아늑한 카페이다 → 내가 가장 자주 드나드는 곳은 아늑한 카페예요.',
        grammarPoints: [
            {
                title: '① visit 뒤에는 전치사 없이 바로 장소!',
                content: 'visit은 "어디를 방문하다"라는 뜻으로 뒤에 바로 목적어가 와요. 그래서 "The place (that) I visit"처럼 that이 생략된 구조가 가장 자연스럽습니다.'
            },
            {
                title: '② most often = 가장 자주',
                content: 'often(자주) 앞에 most(가장)를 붙여서 "가장 빈번하게"라는 최상급 표현을 만들었어요.'
            }
        ],
        structure: [
            { role: '주어 (단골 장소)', en: 'The place I visit most often', ko: '내가 가장 자주 가는 곳은' },
            { role: '동사 (연결)', en: 'is', ko: '~이다' },
            { role: '보어 (장소명)', en: 'the cozy cafe', ko: '그 아늑한 카페' }
        ],
        keyPattern: {
            formula: 'The place I visit most often is + 단골 장소',
            desc: '카페, 헬스장, 도서관 등 내가 평소 습관처럼 자주 들르는 장소를 말할 때 아주 유용해요!'
        },
        examples: [
            { en: 'The place I visit most often is the local library.', ko: '내가 가장 자주 드나드는 곳은 동네 도서관이다.' },
            { en: 'The place I visit most often is a 24-hour gym.', ko: '내가 가장 자주 가는 곳은 24시간 헬스장이다.' },
            { en: 'The place that I visit most often is the riverside park.', ko: '내가 가장 자주 방문하는 곳은 강변 공원이다.' },
            { en: 'The place I visit most often is my favorite bakery.', ko: '내가 가장 자주 들르는 곳은 내가 제일 좋아하는 빵집이다.' }
        ],
        quizzes: [
            {
                question: '"내가 가장 자주 드나드는 곳은 도서관이다"를 영어로 바르게 만든 것은?',
                hint: '힌트: 가장 자주 = most often',
                options: ['The place I visit most often is the library.', 'The place I visit often most is the library.', 'The place visiting most often is the library.'],
                answerIndex: 0,
                explanation: '정답! I visit most often(내가 가장 자주 방문하는) 어순이 정확합니다.'
            },
            {
                question: '다음 중 빈칸에 들어갈 말로 어색한 것은? "The place ______ I visit most often is the gym."',
                hint: '힌트: visit은 타동사로 목적격 관계대명사(that/which)나 생략을 씁니다.',
                options: ['that', 'what', '(생략)'],
                answerIndex: 1,
                explanation: '정답은 what! 앞에 선행사 The place가 있으므로 what은 들어갈 수 없어요.'
            },
            {
                question: '"The place I visit most often is a coffee shop."의 자연스러운 해석은?',
                hint: '힌트: visit = 방문하다, most often = 가장 자주',
                options: ['내가 가끔 가는 곳은 커피숍이다.', '내가 가장 자주 드나드는 곳은 커피숍이다.', '내가 처음 방문한 곳은 커피숍이다.'],
                answerIndex: 1,
                explanation: '완벽해요! most often은 "가장 자주"라는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-3',
        title: '22강. [장소] It is located ~ minutes from ... (~에서 몇 분 거리)',
        sentence: 'It is located 10 minutes from the subway station.',
        literalMeaning: '그것은 지하철역으로부터 10분 거리에 위치되어 있다.',
        naturalMeaning: '그곳은 지하철역에서 10분 거리에 위치해 있어요.',
        words: [
            { word: 'It', meaning: '그곳은', desc: '앞서 말한 장소를 가리킴' },
            { word: 'is located', meaning: '위치해 있다', desc: 'be + located (위치한 상태)' },
            { word: '10 minutes', meaning: '10분 (거리에)', desc: '소요 시간 표현' },
            { word: 'from', meaning: '~로부터', desc: '출발 기준점을 나타냄' },
            { word: 'the subway station', meaning: '지하철역', desc: '기준이 되는 장소' }
        ],
        chunks: [
            { en: 'It is located', ko: '그곳은 위치해 있다' },
            { en: '10 minutes', ko: '10분 거리에' },
            { en: 'from the subway station.', ko: '지하철역으로부터.' }
        ],
        chunkSummary: '그곳은 위치해 있다 / 10분 거리에 / 지하철역으로부터 → 지하철역에서 10분 거리에 있어요.',
        grammarPoints: [
            {
                title: '① be located = ~에 위치해 있다',
                content: '장소의 위치를 알려줄 때 가장 많이 쓰는 공식이에요. It is located 뒤에 바로 거리나 장소를 붙이면 됩니다.'
            },
            {
                title: '② 숫자 + minutes + from + 기준 장소',
                content: '영어에서는 거리 대신 "걸리는 시간(분)"으로 거리를 자주 말해요. 기준이 되는 역이나 건물 앞에 from(~로부터)을 꼭 붙여주세요.'
            }
        ],
        structure: [
            { role: '주어 + 동사 (위치)', en: 'It is located', ko: '그곳은 위치해 있다' },
            { role: '시간 거리', en: '10 minutes', ko: '10분 거리에' },
            { role: '기준점', en: 'from the subway station', ko: '지하철역에서' }
        ],
        keyPattern: {
            formula: 'It is located + [숫자] minutes from + [기준 장소]',
            desc: '집, 회사, 맛집 등이 역이나 버스 정류장에서 얼마나 가까운지 설명할 때 필수 패턴이에요!'
        },
        examples: [
            { en: 'It is located 5 minutes from the bus stop.', ko: '그곳은 버스 정류장에서 5분 거리에 위치해 있다.' },
            { en: 'It is located 20 minutes from downtown.', ko: '그곳은 시내에서 20분 거리에 위치해 있다.' },
            { en: 'It is located 15 minutes from my office on foot.', ko: '그곳은 내 사무실에서 걸어서 15분 거리에 있다.' },
            { en: 'It is located just 3 minutes from Exit 2.', ko: '그곳은 2번 출구에서 불과 3분 거리에 위치해 있다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 전치사는? "It is located 5 minutes ______ the station."',
                hint: '힌트: "~로부터"라는 뜻의 전치사가 필요해요.',
                options: ['to', 'from', 'at'],
                answerIndex: 1,
                explanation: '정답은 from! "~에서 몇 분 거리"를 말할 때는 [시간 + from + 기준 장소]를 씁니다.'
            },
            {
                question: '"그곳은 위치해 있다"를 영어로 바르게 표현한 것은?',
                hint: '힌트: locate는 "위치를 정하다"이므로 수동태(be + p.p.)를 써요.',
                options: ['It locates', 'It is located', 'It locating'],
                answerIndex: 1,
                explanation: '정답! 장소를 주어로 쓸 때는 It is located라고 표현합니다.'
            },
            {
                question: '"It is located 15 minutes from the airport."의 뜻은?',
                hint: '힌트: airport = 공항',
                options: ['공항에서 15분 거리에 위치하고 있다.', '공항까지 15시까지 가야 한다.', '공항 안에 15분 동안 있었다.'],
                answerIndex: 0,
                explanation: '완벽해요! 공항으로부터 15분 거리에 위치해 있다는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-4',
        title: '23강. [장소] ~ is based in ... (~는 ...에 위치해/기반을 두고 있다)',
        sentence: 'The company is based in Seoul.',
        literalMeaning: '그 회사는 서울에 기반을 두고 있다.',
        naturalMeaning: '그 회사는 서울에 위치해 있어요(본사가 서울에 있어요).',
        words: [
            { word: 'The company', meaning: '그 회사는', desc: '주어 (단체, 브랜드, 사람 등)' },
            { word: 'is based in', meaning: '~에 위치해 있다 / 근거지를 두다', desc: '활동 거점을 나타내는 표현' },
            { word: 'Seoul', meaning: '서울', desc: '도시나 국가 이름' }
        ],
        chunks: [
            { en: 'The company', ko: '그 회사는' },
            { en: 'is based in', ko: '~에 위치해(기반을 두고) 있다' },
            { en: 'Seoul.', ko: '서울에.' }
        ],
        chunkSummary: '그 회사는 / 기반을 두고 있다 / 서울에 → 그 회사는 서울에 위치해 있어요.',
        grammarPoints: [
            {
                title: '① is located in vs is based in',
                content: '단순히 건물이 어디에 서 있는지는 is located in을 쓰지만, 회사 본사, 스타트업, 브랜드, 또는 사람이 활동 거점을 두고 있을 때는 "is based in + 도시/나라"를 쓰면 훨씬 세련된 영어가 됩니다.'
            },
            {
                title: '② 넓은 지역 앞에는 전치사 in!',
                content: '서울(Seoul), 한국(Korea), 뉴욕(New York)처럼 도시나 국가 이름 앞에는 전치사 in을 짝꿍으로 씁니다.'
            }
        ],
        structure: [
            { role: '주어 (대상)', en: 'The company', ko: '그 회사는' },
            { role: '동사구 (거점)', en: 'is based in', ko: '~에 위치해 있다' },
            { role: '장소 (도시/지역)', en: 'Seoul', ko: '서울에' }
        ],
        keyPattern: {
            formula: '[주어] is based in + [도시/지역]',
            desc: '내가 다니는 직장, 좋아하는 브랜드, 또는 활동 거점을 소개할 때 원어민이 정말 자주 쓰는 표현이에요!'
        },
        examples: [
            { en: 'Our team is based in Busan.', ko: '우리 팀은 부산에 위치해(거점을 두고) 있다.' },
            { en: 'This famous brand is based in Paris.', ko: '이 유명한 브랜드는 파리에 본사를 두고 있다.' },
            { en: 'I am currently based in Tokyo.', ko: '나는 현재 도쿄에 거주하며 활동하고 있다.' },
            { en: 'Their main office is based in Gangnam.', ko: '그들의 주 사무실은 강남에 위치해 있다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 전치사는? "The startup is based ______ Pangyo."',
                hint: '힌트: 지역이나 도시 이름 앞에는 이 전치사를 써요.',
                options: ['on', 'in', 'to'],
                answerIndex: 1,
                explanation: '정답은 in! [be based in + 지역/도시] 형태로 외워두세요.'
            },
            {
                question: '"My company is based in London."의 자연스러운 해석은?',
                hint: '힌트: based in = ~에 기반을 둔, 위치한',
                options: ['내 회사는 런던으로 이사할 것이다.', '내 회사는 런던에 위치해 있다.', '내 회사는 런던을 방문했다.'],
                answerIndex: 1,
                explanation: '정답! 회사의 본사나 거점이 런던에 있다는 뜻입니다.'
            },
            {
                question: '주어가 "We"일 때 빈칸에 알맞은 형태는? "We ______ based in Korea."',
                hint: '힌트: 주어 We에 어울리는 be동사를 골라보세요.',
                options: ['is', 'am', 'are'],
                answerIndex: 2,
                explanation: '완벽해요! 복수 주어 We 뒤에는 are를 써서 We are based in Korea.가 됩니다.'
            }
        ]
    },
    {
        id: 'lesson-5',
        title: '24강. [장소] What sets ~ apart from others is ... (돋보이게 하는 것)',
        sentence: 'What sets this cafe apart from others is its rooftop garden.',
        literalMeaning: '이 카페를 다른 곳들로부터 구별 짓는 것은 옥상 정원이다.',
        naturalMeaning: '이 카페를 다른 곳보다 돋보이게 하는 것은 옥상 정원이에요.',
        words: [
            { word: 'What', meaning: '~하는 것은', desc: '문장 전체의 주어 역할을 하는 말' },
            { word: 'sets ~ apart', meaning: '~를 돋보이게 하다 / 구별 짓다', desc: '주의! seats가 아니라 sets' },
            { word: 'from others', meaning: '다른 곳들보다', desc: '비교 대상' },
            { word: 'is', meaning: '~이다', desc: '단수 취급하는 본동사' },
            { word: 'its rooftop garden', meaning: '그곳의 옥상 정원', desc: '핵심 차별점' }
        ],
        chunks: [
            { en: 'What sets this cafe apart', ko: '이 카페를 돋보이게 하는 것은' },
            { en: 'from others', ko: '다른 곳들보다' },
            { en: 'is its rooftop garden.', ko: '바로 옥상 정원이다.' }
        ],
        chunkSummary: '이 카페를 돋보이게 하는 것은 / 다른 곳들보다 / 옥상 정원이다 → 이 카페를 다른 곳보다 돋보이게 하는 건 옥상 정원이에요.',
        grammarPoints: [
            {
                title: '① 철자 주의! seats(좌석)가 아니라 sets!',
                content: '"set A apart from B"는 "A를 B와 다르게 돋보이게 만들다"라는 핵심 숙어예요. What(단수 취급) 뒤이므로 s를 붙여서 sets라고 씁니다.'
            },
            {
                title: '② What으로 시작하는 긴 주어 + is',
                content: '"What sets ~ apart from others" 전체가 하나의 주어 덩어리("~하는 것")예요. 덩어리 주어는 항상 단수로 취급해서 뒤에 동사 is가 옵니다.'
            }
        ],
        structure: [
            { role: '긴 주어절 (~하는 것)', en: 'What sets this cafe apart from others', ko: '이 카페를 다른 곳보다 돋보이게 하는 것은' },
            { role: '본동사 (단수)', en: 'is', ko: '~이다' },
            { role: '보어 (핵심 장점)', en: 'its rooftop garden', ko: '옥상 정원' }
        ],
        keyPattern: {
            formula: 'What sets [장소] apart from others is + [차별점]',
            desc: '맛집, 동네, 호텔 등을 추천할 때 남들과 다른 "결정적 한 방"을 강조하는 고급 회화 패턴이에요!'
        },
        examples: [
            { en: 'What sets this park apart from others is its clean air.', ko: '이 공원을 다른 곳보다 돋보이게 하는 것은 맑은 공기이다.' },
            { en: 'What sets this bakery apart from others is fresh bread.', ko: '이 빵집을 다른 곳보다 돋보이게 하는 것은 갓 구운 빵이다.' },
            { en: 'What sets this town apart from others is its friendly people.', ko: '이 마을을 다른 곳과 다르게 돋보이게 하는 것은 친절한 사람들이다.' },
            { en: 'What sets that hotel apart from others is the ocean view.', ko: '그 호텔을 다른 곳보다 돋보이게 하는 것은 바다 전망이다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 들어갈 올바른 동사 형태는? "What ______ this place apart from others is the view."',
                hint: '힌트: "구별 짓다/돋보이게 하다"는 set이며, What은 단수 취급해요.',
                options: ['seats', 'sets', 'set'],
                answerIndex: 1,
                explanation: '정답은 sets! What sets ~ apart from others는 필수 관용 패턴입니다.'
            },
            {
                question: '"What sets this restaurant apart from others ______ its service."의 빈칸은?',
                hint: '힌트: 긴 What절 주어는 단수 취급해요.',
                options: ['are', 'is', 'were'],
                answerIndex: 1,
                explanation: '정답은 is! 주어가 길어도 "돋보이게 하는 것(1가지)"이므로 단수 동사 is를 씁니다.'
            },
            {
                question: '"set A apart from others"의 뜻으로 알맞은 것은?',
                hint: '힌트: apart = 떨어져서, 구별되어',
                options: ['A를 다른 곳보다 돋보이게 하다', 'A를 다른 곳과 똑같이 만들다', 'A에서 다른 곳으로 이사하다'],
                answerIndex: 0,
                explanation: '완벽해요! 다른 곳들과 구별되어 특별히 돋보이게 만든다는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-6',
        title: '25강. [장소] What makes that place so attractive is ~ (매력 포인트)',
        sentence: 'What makes that place so attractive is its cozy atmosphere.',
        literalMeaning: '그 장소를 그토록 매력적으로 만드는 것은 아늑한 분위기이다.',
        naturalMeaning: '그곳을 매력적으로 만드는 것은 아늑한 분위기예요.',
        words: [
            { word: 'What makes', meaning: '만드는 것은', desc: '주어 역할을 하는 What절' },
            { word: 'that place', meaning: '그 장소를', desc: '목적어' },
            { word: 'so attractive', meaning: '그토록 매력적으로', desc: '상태를 설명하는 형용사' },
            { word: 'is', meaning: '~이다', desc: '본동사' },
            { word: 'its cozy atmosphere', meaning: '그곳의 아늑한 분위기', desc: '매력 포인트' }
        ],
        chunks: [
            { en: 'What makes that place', ko: '그 장소를 만드는 것은' },
            { en: 'so attractive', ko: '그토록 매력적으로' },
            { en: 'is its cozy atmosphere.', ko: '바로 아늑한 분위기이다.' }
        ],
        chunkSummary: '그 장소를 만드는 것은 / 그토록 매력적으로 / 아늑한 분위기이다 → 그곳을 매력적으로 만드는 건 아늑한 분위기예요.',
        grammarPoints: [
            {
                title: '① make + 장소 + 형용사(attractive)',
                content: '"make + 대상 + 형용사"는 "대상을 ~한 상태로 만들다"라는 5형식 핵심 구조예요. 여기에 What을 붙여서 "그곳을 매력적으로 만드는 것"이라는 주어를 만들었습니다.'
            },
            {
                title: '② 부사 attractively가 아니라 형용사 attractive!',
                content: 'make 뒤에서 목적어(that place)의 성질을 설명할 때는 "~하게"라고 해석되더라도 꼭 형용사(attractive)를 써야 합니다.'
            }
        ],
        structure: [
            { role: '주어절 (~하는 것)', en: 'What makes that place so attractive', ko: '그곳을 매력적으로 만드는 것은' },
            { role: '본동사', en: 'is', ko: '~이다' },
            { role: '보어 (매력 요소)', en: 'its cozy atmosphere', ko: '아늑한 분위기' }
        ],
        keyPattern: {
            formula: 'What makes that place so attractive is + [매력 포인트]',
            desc: '여행지, 데이트 장소, 동네의 가장 큰 장점을 자연스럽고 설득력 있게 말할 때 딱 좋아요!'
        },
        examples: [
            { en: 'What makes that place so attractive is the sunset view.', ko: '그곳을 매력적으로 만드는 것은 일몰 전망이다.' },
            { en: 'What makes that place so attractive is the reasonable price.', ko: '그곳을 매력적으로 만드는 것은 합리적인 가격이다.' },
            { en: 'What makes that place so attractive is its quiet vibe.', ko: '그곳을 매력적으로 만드는 것은 조용한 분위기이다.' },
            { en: 'What makes that place so attractive is the live music.', ko: '그곳을 매력적으로 만드는 것은 라이브 음악이다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 단어 형태는? "What makes that place so ______ is the view."',
                hint: '힌트: make + 목적어 뒤에는 형용사가 와야 해요.',
                options: ['attractively', 'attractive', 'attraction'],
                answerIndex: 1,
                explanation: '정답은 형용사 attractive! 목적어의 상태를 설명할 때는 형용사를 씁니다.'
            },
            {
                question: '"What makes that place so attractive is the food."의 뜻은?',
                hint: '힌트: attractive = 매력적인',
                options: ['그곳을 매력적으로 만드는 것은 음식이다.', '그곳의 음식은 별로 매력적이지 않다.', '나는 그곳의 음식을 매력적으로 만들었다.'],
                answerIndex: 0,
                explanation: '정답! 그곳을 매력 있게 만드는 요소가 바로 음식이라는 표현입니다.'
            },
            {
                question: '다음 중 문법적으로 올바른 문장은?',
                hint: '힌트: What절 주어 뒤에는 단수 동사 is가 와요.',
                options: ['What make that place attractive is the park.', 'What makes that place attractive is the park.', 'What makes that place attractive are the park.'],
                answerIndex: 1,
                explanation: '완벽해요! What 뒤에는 단수 동사 makes, 본동사도 is로 짝을 맞춥니다.'
            }
        ]
    },
    {
        id: 'lesson-7',
        title: '26강. [장소] To top it all off, there\'s ~ (그 모든 것에 더해 ~이 있다)',
        sentence: 'To top it all off, there\'s a free swimming pool.',
        literalMeaning: '그 모든 것의 꼭대기를 장식하기 위해, 무료 수영장이 있다.',
        naturalMeaning: '그 모든 것에 더해(화룡점정으로), 그곳에는 무료 수영장도 있어요.',
        words: [
            { word: 'To top it all off,', meaning: '그 모든 것에 더해 / 금상첨화로', desc: '결정적 장점을 덧붙이는 관용구' },
            { word: 'there\'s', meaning: '~이 있다', desc: 'there is의 줄임말' },
            { word: 'a free swimming pool', meaning: '무료 수영장', desc: '추가로 소개하는 하이라이트' }
        ],
        chunks: [
            { en: 'To top it all off,', ko: '그 모든 것에 더해(금상첨화로),' },
            { en: 'there\'s', ko: '그곳에는 ~이 있다' },
            { en: 'a free swimming pool.', ko: '무료 수영장이.' }
        ],
        chunkSummary: '그 모든 것에 더해 / 그곳에는 있다 / 무료 수영장이 → 게다가 화룡점정으로, 무료 수영장까지 있어요.',
        grammarPoints: [
            {
                title: '① To top it all off = 화룡점정으로, 게다가',
                content: 'top은 "꼭대기를 덮다/마무리하다"라는 뜻이에요. 이미 여러 장점을 말한 뒤에 "거기에 더해 결정적으로!"라고 하이라이트를 추가할 때 쓰는 원어민 필수 관용 표현입니다.'
            },
            {
                title: '② there\'s + 단수 명사 = ~이 있다',
                content: '뒤에 오는 명사가 하나(a free swimming pool)일 때는 there\'s (there is)를 쓰고, 여러 개일 때는 there are를 씁니다.'
            }
        ],
        structure: [
            { role: '관용 부사구 (강조)', en: 'To top it all off,', ko: '그 모든 것에 더해,' },
            { role: '존재 표현', en: 'there\'s', ko: '~이 있다' },
            { role: '추가 장점 (주어)', en: 'a free swimming pool', ko: '무료 수영장이' }
        ],
        keyPattern: {
            formula: 'To top it all off, there\'s + [결정적 추가 장점]',
            desc: '장점을 2~3가지 나열한 뒤 마지막 문장에서 "게다가 ~까지 있어요!"라고 마무리할 때 쓰면 원어민처럼 들려요!'
        },
        examples: [
            { en: 'To top it all off, there\'s free parking.', ko: '그 모든 것에 더해, 무료 주차장도 있다.' },
            { en: 'To top it all off, there\'s a nice bakery downstairs.', ko: '금상첨화로, 아래층에 멋진 빵집도 있다.' },
            { en: 'To top it all off, there\'s high-speed Wi-Fi.', ko: '게다가 결정적으로, 초고속 와이파이도 있다.' },
            { en: 'To top it all off, there\'s a huge park right across the street.', ko: '그 모든 것에 더해, 길 건너편에 거대한 공원까지 있다.' }
        ],
        quizzes: [
            {
                question: '"그 모든 것에 더해(화룡점정으로)"를 뜻하는 관용구는?',
                hint: '힌트: 맨 꼭대기(top)를 장식한다는 느낌의 표현이에요.',
                options: ['To bottom it all,', 'To top it all off,', 'To side it all up,'],
                answerIndex: 1,
                explanation: '정답은 To top it all off,! 결정적 장점을 덧붙일 때 씁니다.'
            },
            {
                question: '빈칸에 알맞은 표현은? "To top it all off, ______ a rooftop lounge."',
                hint: '힌트: 뒤에 단수 명사(a rooftop lounge)가 와요.',
                options: ['there\'s', 'there are', 'it have'],
                answerIndex: 0,
                explanation: '정답은 there\'s (there is)! 뒤에 단수 명사가 오므로 there\'s를 씁니다.'
            },
            {
                question: '"To top it all off, there\'s a lovely garden."의 자연스러운 해석은?',
                hint: '힌트: lovely garden = 사랑스러운 정원',
                options: ['그 모든 것에 더해, 그곳에는 사랑스러운 정원이 있다.', '정원 꼭대기에는 아무것도 없다.', '그곳에는 정원 말고는 좋은 점이 없다.'],
                answerIndex: 0,
                explanation: '완벽해요! 앞선 장점들에 더해 멋진 정원까지 있다는 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-8',
        title: '27강. [장소] ~ is an ideal place to ... (~하기에 훌륭한 장소)',
        sentence: 'This park is an ideal place to take a walk.',
        literalMeaning: '이 공원은 산책하기에 이상적인 장소이다.',
        naturalMeaning: '이 공원은 산책하기에 정말 훌륭한 장소예요.',
        words: [
            { word: 'This park', meaning: '이 공원은', desc: '추천하는 장소' },
            { word: 'is', meaning: '~이다', desc: 'be동사' },
            { word: 'an ideal place', meaning: '이상적인(훌륭한) 장소', desc: 'ideal = 더할 나위 없이 좋은' },
            { word: 'to take a walk', meaning: '산책하기에', desc: 'to + 동사원형 (장소 수식)' }
        ],
        chunks: [
            { en: 'This park', ko: '이 공원은' },
            { en: 'is an ideal place', ko: '훌륭한(이상적인) 장소이다' },
            { en: 'to take a walk.', ko: '산책하기에.' }
        ],
        chunkSummary: '이 공원은 / 훌륭한 장소이다 / 산책하기에 → 이 공원은 산책하기에 정말 훌륭한 장소예요.',
        grammarPoints: [
            {
                title: '① an ideal place + to + 동사원형',
                content: 'place(장소) 뒤에 "to + 동사원형"을 붙이면 "~하기 위한 장소 / ~하기에 좋은 장소"라는 뜻이 됩니다. to 뒤에는 반드시 동사의 원래 모습(원형)을 써야 해요!'
            },
            {
                title: '② ideal 앞에는 관사 an!',
                content: 'ideal은 모음 소리(아이-)로 시작하기 때문에 a가 아니라 an을 붙여서 "an ideal place"라고 발음합니다.'
            }
        ],
        structure: [
            { role: '주어 (추천 장소)', en: 'This park', ko: '이 공원은' },
            { role: '동사 + 명사 보어', en: 'is an ideal place', ko: '훌륭한 장소이다' },
            { role: 'to부정사 (용도/목적)', en: 'to take a walk', ko: '산책하기에' }
        ],
        keyPattern: {
            formula: '[장소] is an ideal place to + [동사원형]',
            desc: '독서하기 좋은 카페, 운동하기 좋은 공원 등 장소의 용도를 추천할 때 쓰기 좋은 핵심 패턴이에요!'
        },
        examples: [
            { en: 'This cafe is an ideal place to read a book.', ko: '이 카페는 책을 읽기에 훌륭한 장소이다.' },
            { en: 'The library is an ideal place to focus on studying.', ko: '도서관은 공부에 집중하기에 이상적인 장소이다.' },
            { en: 'Jeju Island is an ideal place to relax.', ko: '제주도는 휴식을 취하기에 훌륭한 장소이다.' },
            { en: 'That restaurant is an ideal place to celebrate a birthday.', ko: '그 식당은 생일을 축하하기에 딱 좋은 장소이다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 들어갈 올바른 동사 형태는? "This cafe is an ideal place to ______."',
                hint: '힌트: to부정사의 to 뒤에는 동사원형이 와요.',
                options: ['studying', 'study', 'studied'],
                answerIndex: 1,
                explanation: '정답은 study! [to + 동사원형]으로 "~하기에 좋은 장소"를 표현합니다.'
            },
            {
                question: '빈칸에 알맞은 관사는? "Seoul is ______ ideal place to experience Korean culture."',
                hint: '힌트: ideal은 모음 발음으로 시작해요.',
                options: ['a', 'an', 'the'],
                answerIndex: 1,
                explanation: '정답은 an! an ideal place로 자연스럽게 이어집니다.'
            },
            {
                question: '"The beach is an ideal place to swim."의 자연스러운 뜻은?',
                hint: '힌트: ideal = 이상적인, 아주 훌륭한',
                options: ['그 해변은 수영하기에 훌륭한 장소이다.', '그 해변은 수영하기에 너무 위험하다.', '그 해변에서는 수영이 금지되어 있다.'],
                answerIndex: 0,
                explanation: '완벽해요! 수영하기에 더할 나위 없이 좋은 장소라는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-9',
        title: '28강. [장소] Visiting ~ helps me unwind. (방문하면 긴장이 풀려요)',
        sentence: 'Visiting the botanical garden helps me unwind.',
        literalMeaning: '식물원을 방문하는 것은 내가 긴장을 풀도록 돕는다.',
        naturalMeaning: '식물원을 방문하는 것은 긴장을 푸는 데 도움이 돼요.',
        words: [
            { word: 'Visiting', meaning: '방문하는 것은', desc: '동사 visit + ing (주어 역할)' },
            { word: 'the botanical garden', meaning: '식물원을', desc: '방문 대상 장소' },
            { word: 'helps', meaning: '도움이 된다 (돕는다)', desc: '단수 취급하므로 s 부착' },
            { word: 'me', meaning: '내가 ~하도록', desc: '도움을 받는 대상' },
            { word: 'unwind', meaning: '긴장을 풀다, 휴식하다', desc: '주의! unvind가 아니라 unwind' }
        ],
        chunks: [
            { en: 'Visiting the botanical garden', ko: '식물원을 방문하는 것은' },
            { en: 'helps me', ko: '내가 ~하도록 돕는다(도움이 된다)' },
            { en: 'unwind.', ko: '긴장을 풀도록.' }
        ],
        chunkSummary: '식물원을 방문하는 것은 / 도움이 된다 / 내가 긴장을 푸는 데 → 식물원에 가면 긴장이 풀려요.',
        grammarPoints: [
            {
                title: '① 철자 주의! unvind가 아니라 unwind!',
                content: 'wind(감다, 팽팽하게 하다) 앞에 반대말 un-을 붙여서 "감긴 것을 풀다 → 긴장을 풀고 편히 쉬다"라는 뜻의 동사 unwind가 됩니다.'
            },
            {
                title: '② 동사ing 주어 + helps me + 동사원형',
                content: '"Visiting ~(방문하는 것)"처럼 ~ing로 시작하는 주어는 단수 취급해서 helps라고 s를 붙여요. 그리고 help 뒤에는 동사원형(unwind)이 바로 옵니다!'
            }
        ],
        structure: [
            { role: '동명사 주어 (~하는 것)', en: 'Visiting the botanical garden', ko: '식물원을 방문하는 것은' },
            { role: '동사 + 목적어', en: 'helps me', ko: '내가 ~하도록 돕는다' },
            { role: '원형 보어 (행동)', en: 'unwind', ko: '긴장을 풀다' }
        ],
        keyPattern: {
            formula: 'Visiting [장소] helps me unwind.',
            desc: '스트레스를 받거나 지칠 때 나만의 힐링 스팟을 소개할 때 원어민들이 정말 사랑하는 문장입니다!'
        },
        examples: [
            { en: 'Visiting the park helps me unwind after work.', ko: '퇴근 후 공원을 방문하는 것은 긴장을 푸는 데 도움이 된다.' },
            { en: 'Visiting an art museum helps me unwind.', ko: '미술관을 방문하는 것은 긴장을 푸는 데 도움이 된다.' },
            { en: 'Visiting that quiet tea house helps me unwind.', ko: '그 조용한 찻집을 방문하는 것은 긴장을 푸는 데 도움이 된다.' },
            { en: 'Visiting the beach always helps me unwind.', ko: '해변을 방문하는 것은 언제나 긴장을 푸는 데 도움이 된다.' }
        ],
        quizzes: [
            {
                question: '"긴장을 풀다"라는 뜻의 올바른 영어 단어 철자는?',
                hint: '힌트: wind(감다) 앞에 un-이 붙은 형태예요.',
                options: ['unvind', 'unwind', 'unwine'],
                answerIndex: 1,
                explanation: '정답은 unwind! 발음은 [언와인드]입니다.'
            },
            {
                question: '빈칸에 알맞은 동사 형태는? "Visiting the forest ______ me unwind."',
                hint: '힌트: ~ing로 시작하는 동명사 주어는 단수 취급해요.',
                options: ['help', 'helps', 'helping'],
                answerIndex: 1,
                explanation: '정답은 helps! Visiting ~ 주어는 3인칭 단수 취급하므로 s를 붙입니다.'
            },
            {
                question: '"Visiting the spa helps me unwind."의 자연스러운 해석은?',
                hint: '힌트: spa = 스파/온천',
                options: ['스파를 방문하는 것은 긴장을 푸는 데 도움이 된다.', '나는 긴장을 풀기 위해 스파를 예약해야 한다.', '스파에 가면 오히려 긴장이 된다.'],
                answerIndex: 0,
                explanation: '완벽해요! 스파 방문이 긴장 완화에 도움이 된다는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-10',
        title: '29강. [장소] The only issue I have with ~ is ... (유일한 단점)',
        sentence: 'The only issue I have with this cafe is the noise.',
        literalMeaning: '내가 이 카페에 대해 가진 유일한 문제점은 소음이다.',
        naturalMeaning: '이 카페에서 유일하게 마음에 들지 않는 점은 소음이에요.',
        words: [
            { word: 'The only issue', meaning: '유일한 문제점(아쉬운 점)', desc: 'issue = 문제, 불만 사항' },
            { word: 'I have with', meaning: '내가 ~에 대해 가진', desc: '앞의 issue를 꾸며줌' },
            { word: 'this cafe', meaning: '이 카페', desc: '평가 대상 장소' },
            { word: 'is', meaning: '~이다', desc: '본동사 (단수)' },
            { word: 'the noise', meaning: '소음', desc: '유일한 단점 내용' }
        ],
        chunks: [
            { en: 'The only issue', ko: '유일한 아쉬운 점은' },
            { en: 'I have with this cafe', ko: '내가 이 카페에 대해 가진' },
            { en: 'is the noise.', ko: '바로 소음이다.' }
        ],
        chunkSummary: '유일한 아쉬운 점은 / 내가 이 카페에 대해 가진 / 소음이다 → 이 카페에서 유일하게 마음에 들지 않는 점은 소음이에요.',
        grammarPoints: [
            {
                title: '① have an issue with ~ = ~에 대해 불만/문제가 있다',
                content: '영어에서 "I have an issue with A"는 "A에 대해 마음에 걸리는 점(불만)이 있다"라는 정중하고 세련된 표현이에요. 공격적이지 않게 단점을 말할 때 최고입니다.'
            },
            {
                title: '② The only issue (that) I have with ~ is ...',
                content: 'The only issue 뒤에 that이 생략된 구조예요. 주어가 "유일한 한 가지 문제(The only issue)"이므로 동사는 단수 is를 씁니다.'
            }
        ],
        structure: [
            { role: '주어 + 수식절', en: 'The only issue I have with this cafe', ko: '이 카페에서 유일하게 아쉬운 점은' },
            { role: '본동사 (단수)', en: 'is', ko: '~이다' },
            { role: '보어 (단점)', en: 'the noise', ko: '소음' }
        ],
        keyPattern: {
            formula: 'The only issue I have with [장소] is + [아쉬운 점]',
            desc: '전체적으로 좋지만 딱 한 가지 아쉬운 점을 콕 집어 말할 때 원어민처럼 자연스럽게 구사할 수 있어요!'
        },
        examples: [
            { en: 'The only issue I have with this apartment is the parking.', ko: '이 아파트에서 유일하게 마음에 들지 않는 점은 주차 문제이다.' },
            { en: 'The only issue I have with this area is the heavy traffic.', ko: '이 지역에서 유일하게 아쉬운 점은 심한 교통체증이다.' },
            { en: 'The only issue I have with that restaurant is the long wait.', ko: '그 식당에서 유일하게 마음에 들지 않는 점은 긴 대기 시간이다.' },
            { en: 'The only issue I have with my room is the lack of sunlight.', ko: '내 방에서 유일하게 아쉬운 점은 햇빛이 부족하다는 것이다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 전치사는? "The only issue I have ______ this place is the price."',
                hint: '힌트: "~에 대해 문제를 가지고 있다"는 have an issue with를 써요.',
                options: ['with', 'at', 'for'],
                answerIndex: 0,
                explanation: '정답은 with! [issue I have with ~]는 세트 표현으로 기억해 주세요.'
            },
            {
                question: '"The only issue I have with this gym is the crowd."의 자연스러운 뜻은?',
                hint: '힌트: crowd = 인파, 붐빔',
                options: ['이 헬스장에서 유일하게 마음에 들지 않는 점은 사람이 너무 붐빈다는 것이다.', '이 헬스장은 아무런 문제가 없이 완벽하다.', '이 헬스장의 유일한 장점은 사람이 많다는 것이다.'],
                answerIndex: 0,
                explanation: '정답! 유일하게 아쉬운 점이 인파(붐빔)라는 뜻입니다.'
            },
            {
                question: '다음 중 본동사 자리에 알맞은 것은? "The only issue I have with the hotel ______ the Wi-Fi."',
                hint: '힌트: 주어가 The only issue(단수)예요.',
                options: ['are', 'is', 'were'],
                answerIndex: 1,
                explanation: '완벽해요! 단수 주어 The only issue에 맞춰 is를 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-11',
        title: '30강. [장소] The place is ~ than I would\'ve liked. (원했던 것보다 ~하다)',
        sentence: 'The place is a bit smaller than I would\'ve liked.',
        literalMeaning: '이곳은 내가 바랐을 법했던 것보다 약간 더 작다.',
        naturalMeaning: '이곳은 내가 원했던 것보다 조금 더 작아요.',
        words: [
            { word: 'The place is', meaning: '이곳은 ~하다', desc: '주어 + be동사' },
            { word: 'a bit smaller', meaning: '약간 더 작은', desc: '비교급 형용사 (-er)' },
            { word: 'than', meaning: '~보다', desc: '비교 대상 연결' },
            { word: 'I would\'ve liked', meaning: '내가 원했던(바랐던) 것', desc: 'would have liked의 줄임말' }
        ],
        chunks: [
            { en: 'The place is', ko: '이곳은 ~하다' },
            { en: 'a bit smaller', ko: '약간 더 작다' },
            { en: 'than I would\'ve liked.', ko: '내가 원했던 것보다.' }
        ],
        chunkSummary: '이곳은 ~하다 / 약간 더 작다 / 내가 원했던 것보다 → 이곳은 내가 원했던 것보다 조금 작아요.',
        grammarPoints: [
            {
                title: '① 비교급(-er / more) + than',
                content: '"~보다 더 ...한"을 말할 때는 형용사에 -er을 붙이거나(smaller, noisier), 긴 단어 앞에 more를 붙인 뒤(more expensive) 뒤에 than을 씁니다.'
            },
            {
                title: '② than I would\'ve liked = 내가 바랐던 것보다',
                content: 'would\'ve liked는 "would have liked"의 줄임말이에요. 직접적으로 "너무 좁다!"라고 불평하기보다 "내가 기대했던 것보다는 조금 작네요"라고 부드럽고 세련되게 아쉬움을 표현하는 원어민 회화 공식입니다.'
            }
        ],
        structure: [
            { role: '주어 + 동사', en: 'The place is', ko: '이곳은 ~하다' },
            { role: '비교급 표현', en: 'a bit smaller', ko: '약간 더 작은' },
            { role: '기대치 비교절', en: 'than I would\'ve liked', ko: '내가 원했던 것보다' }
        ],
        keyPattern: {
            formula: 'The place is + [비교급] + than I would\'ve liked.',
            desc: '방 크기, 소음, 거리, 가격 등이 내 기대치에 살짝 못 미칠 때 완곡하게 말하는 원어민식 표현이에요!'
        },
        examples: [
            { en: 'The place is noisier than I would\'ve liked.', ko: '이곳은 내가 원했던 것보다 더 시끄럽다.' },
            { en: 'The place is further away than I would\'ve liked.', ko: '이곳은 내가 원했던 것보다 더 멀리 떨어져 있다.' },
            { en: 'The place is more crowded than I would\'ve liked.', ko: '이곳은 내가 원했던 것보다 더 붐빈다.' },
            { en: 'The place is a little pricier than I would\'ve liked.', ko: '이곳은 내가 생각했던 예산보다 약간 더 비싸다.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 비교 표현은? "The place is smaller ______ I would\'ve liked."',
                hint: '힌트: 비교급 뒤에는 "~보다"라는 뜻의 단어가 와요.',
                options: ['then', 'than', 'that'],
                answerIndex: 1,
                explanation: '정답은 than! 철자(then X, than O)에 주의하세요.'
            },
            {
                question: '"would\'ve liked"는 어떤 표현의 줄임말일까요?',
                hint: '힌트: \'ve는 조동사 have의 축약형이에요.',
                options: ['would of liked', 'would have liked', 'would had liked'],
                answerIndex: 1,
                explanation: '정답! would have liked를 자연스럽게 줄여서 would\'ve liked라고 읽고 씁니다.'
            },
            {
                question: '"The place is noisier than I would\'ve liked."의 자연스러운 해석은?',
                hint: '힌트: noisier = 더 시끄러운',
                options: ['이곳은 내가 원했던 것보다 더 시끄럽다.', '이곳은 내가 좋아할 만큼 조용하다.', '이곳은 예전보다 훨씬 덜 시끄럽다.'],
                answerIndex: 0,
                explanation: '완벽해요! 내가 기대했던 것보다 더 시끄럽다는 완곡한 평가 표현입니다.'
            }
        ]
    },

    // [신규 추가: 31강] 과거완료 (had + 과거분사)
    {
        id: 'lesson-31-past-perfect',
        title: '31강. [시제] 과거완료 had + p.p. (더 먼저 일어난 과거)',
        sentence: 'When I arrived at the station, the train had already left.',
        literalMeaning: '내가 역에 도착했을 때, 그 기차는 이미 떠나버린 상태였다.',
        naturalMeaning: '내가 역에 도착했을 때, 기차는 이미 떠난 뒤였어요.',
        words: [
            { word: 'When I arrived', meaning: '내가 도착했을 때', desc: '기준이 되는 과거 시점 (과거시제)' },
            { word: 'at the station,', meaning: '역에', desc: '장소를 나타내는 전치사구' },
            { word: 'the train', meaning: '그 기차는', desc: '주절의 주어' },
            { word: 'had already left', meaning: '이미 떠나버렸었다', desc: 'had + p.p. (도착보다 먼저 일어난 과거완료!)' }
        ],
        chunks: [
            { en: 'When I arrived', ko: '내가 도착했을 때 (과거)' },
            { en: 'at the station,', ko: '역에,' },
            { en: 'the train had already left.', ko: '기차는 이미 떠난 뒤였어요. (대과거)' }
        ],
        chunkSummary: '내가 역에 도착했을 때(과거) / 기차는 이미 떠나버렸다(그보다 더 이전 과거) → 과거의 두 사건 중 어느 일이 먼저 일어났는지 순서를 정확히 보여줍니다!',
        grammarPoints: [
            {
                title: '① 과거완료란? (had + 과거분사 p.p.)',
                content: '과거의 두 가지 사건 중 **"어떤 일이 더 먼저 일어났는지"** 시간 순서를 명확히 알려줄 때 쓰는 시제예요. 주어가 I, He, They 무엇이든 상관없이 무조건 **had + p.p.** 형태를 씁니다!\n• 사건 ① (더 먼저): 기차가 떠남 → had left\n• 사건 ② (나중): 내가 역에 도착함 → arrived'
            },
            {
                title: '② 단골 짝꿍 부사: already(이미), just(막), never(한 번도 ~않았다)',
                content: '• The movie had already started when we got there. (우리가 거기 도착했을 때 영화는 이미 시작했었다.)\n• I realized I had left my wallet at home. (나는 지갑을 집에 두고 왔다는 것을 깨달았다.)\n• She had never seen snow before she visited Korea. (그녀는 한국에 오기 전까지 눈을 본 적이 없었다.)'
            },
            {
                title: '③ 단순과거(left) vs 과거완료(had left) 차이',
                content: '단순과거만 두 번 쓰면 동시에 일어난 것처럼 들리지만, **had + p.p.**를 쓰면 "도착하기 전부터 이미 기차가 없었음"을 원어민처럼 정확히 전달할 수 있어요.'
            }
        ],
        structure: [
            { role: '나중 과거 (기준 시점)', en: 'When I arrived at the station,', ko: '내가 역에 도착했을 때 (과거 2)' },
            { role: '더 먼저 일어난 과거 (대과거)', en: 'the train had already left.', ko: '기차는 이미 떠난 뒤였다 (과거 1)' }
        ],
        keyPattern: {
            formula: 'When [과거시제 문장], [주어] had already + [과거분사 p.p.].',
            desc: '⭐ 꼭 기억할 과거완료 핵심 3가지:\n1. 형태: 주어 상관없이 had + 과거분사(p.p.)\n2. 의미: 과거보다 더 먼저 일어난 일(대과거) 표현\n3. 실전 팁: I realized I had forgotten ~ (내가 ~를 깜빡했다는 걸 깨달았다) 패턴도 회화에서 정말 자주 써요!'
        },
        examples: [
            { en: 'When I arrived at the station, the train had already left.', ko: '내가 역에 도착했을 때, 기차는 이미 떠난 뒤였어요.' },
            { en: 'The movie had already started when we got to the theater.', ko: '우리가 극장에 도착했을 때 영화는 이미 시작했었어요.' },
            { en: 'I realized that I had left my phone at home.', ko: '나는 휴대폰을 집에 두고 왔다는 것을 깨달았어요.' },
            { en: 'She had never tried Korean food before she came to Seoul.', ko: '그녀는 서울에 오기 전에는 한국 음식을 먹어 본 적이 없었어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "When I arrived at the station, the train had already ______." (기차는 이미 떠난 뒤였다)',
                hint: '힌트: 과거완료는 [had + 과거분사(p.p.)] 형태예요. leave의 과거분사는?',
                options: ['leave', 'left', 'leaving'],
                answerIndex: 1,
                explanation: '정답은 left! leave - left - left이므로 had already left가 됩니다.'
            },
            {
                question: '다음 문장에서 시간상 가장 먼저 일어난 사건은? "I realized I had forgotten my umbrella."',
                hint: '힌트: realized(깨달았다)와 had forgotten(잊어버렸다)의 시제를 비교해 보세요.',
                options: ['우산을 두고 온 것 (had forgotten)', '우산이 없다는 걸 깨달은 것 (realized)', '두 사건이 동시에 일어났다.'],
                answerIndex: 0,
                explanation: '정답! 과거완료(had forgotten)로 쓰인 "우산을 두고 온 것"이 깨달은 시점보다 더 먼저 일어난 일입니다.'
            },
            {
                question: '"그녀는 한국에 오기 전까지 눈을 한 번도 본 적이 없었다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: 과거 이전까지의 경험을 부정할 때는 [had never + p.p.]를 써요.',
                options: ['She had never seen snow before she came to Korea.', 'She has never saw snow before she came to Korea.', 'She never see snow before she came to Korea.'],
                answerIndex: 0,
                explanation: '완벽해요! 과거 시점(came)보다 이전의 경험이므로 과거완료 부정형 [had never seen]을 사용합니다.'
            }
        ]
    },

    // [신규 추가: 32~37강] 영어 6대 핵심 시제 마스터
    {
        id: 'lesson-32-present-simple',
        title: '32강. [시제] 현재시제 (평소 습관·변하지 않는 사실)',
        sentence: 'I drink a cup of warm coffee every morning.',
        literalMeaning: '나는 매일 아침 따뜻한 커피 한 잔을 마신다.',
        naturalMeaning: '저는 매일 아침 따뜻한 커피 한 잔을 마셔요.',
        words: [
            { word: 'I drink', meaning: '나는 마신다', desc: '주어가 I/You/We/They면 동사원형' },
            { word: 'a cup of', meaning: '한 잔의', desc: '액체를 세는 단위 표현' },
            { word: 'warm coffee', meaning: '따뜻한 커피', desc: '형용사 + 명사' },
            { word: 'every morning', meaning: '매일 아침', desc: '현재시제의 단골 시간 표현 (습관)' }
        ],
        chunks: [
            { en: 'I drink', ko: '나는 마신다' },
            { en: 'a cup of warm coffee', ko: '따뜻한 커피 한 잔을' },
            { en: 'every morning.', ko: '매일 아침마다.' }
        ],
        chunkSummary: '나는 마신다 / 따뜻한 커피 한 잔을 / 매일 아침 → 지금 당장 마시는 중이 아니라 "평소 매일 반복하는 습관"을 말할 때 현재시제를 써요!',
        grammarPoints: [
            {
                title: '① 현재시제는 언제 쓸까? (습관 · 반복 · 일반적 사실)',
                content: '현재시제는 지금 눈앞에서 일어나는 동작보다 **어제도, 오늘도, 내일도 반복되는 습관이나 변하지 않는 사실**을 말할 때 사용해요.\n• I exercise three times a week. (나는 일주일에 세 번 운동한다.)\n• Water boils at 100 degrees. (물은 100도에서 끓는다.)'
            },
            {
                title: '② 3인칭 단수 주어(He, She, It)일 때는 동사에 -s / -es!',
                content: '• I drink coffee. (나는 커피를 마신다.)\n• She drinks coffee. (그녀는 커피를 마신다.)\n• He goes to work by bus. (그는 버스로 출근한다.)'
            },
            {
                title: '③ 단골 짝꿍 부사: always, usually, often, every day',
                content: '빈도부사(always 항상, usually 보통, often 자주)나 every day(매일)가 보이면 현재시제를 씁니다.'
            }
        ],
        structure: [
            { role: '주어 + 현재동사', en: 'I drink', ko: '나는 마신다' },
            { role: '목적어', en: 'a cup of warm coffee', ko: '따뜻한 커피 한 잔을' },
            { role: '반복 시간 부사구', en: 'every morning.', ko: '매일 아침.' }
        ],
        keyPattern: {
            formula: '[주어] + [동사원형 / 동사-s] + every day (morning).',
            desc: '⭐ 현재시제 핵심 포인트: 평소 루틴, 취미, 직업, 변하지 않는 과학적 사실을 말할 때 사용하며, 3인칭 단수 주어(He/She/It) 뒤에는 동사에 -s를 꼭 붙여요!'
        },
        examples: [
            { en: 'I drink a cup of warm coffee every morning.', ko: '저는 매일 아침 따뜻한 커피 한 잔을 마셔요.' },
            { en: 'She walks her dog every evening.', ko: '그녀는 매일 저녁 반려견을 산책시켜요.' },
            { en: 'The sun rises in the east.', ko: '태양은 동쪽에서 뜹니다.' },
            { en: 'We usually have dinner at 7 PM.', ko: '우리는 보통 저녁 7시에 저녁을 먹어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "She ______ coffee every morning."',
                hint: '힌트: 주어가 3인칭 단수(She)이고 매일 반복되는 습관이에요.',
                options: ['drink', 'drinks', 'drinking'],
                answerIndex: 1,
                explanation: '정답은 drinks! 현재시제에서 주어가 3인칭 단수(He/She/It)일 때는 동사에 -s를 붙입니다.'
            },
            {
                question: '다음 중 현재시제를 사용하는 상황으로 가장 알맞은 것은?',
                hint: '힌트: 현재시제의 핵심 쓰임을 떠올려 보세요.',
                options: ['평소 반복되는 습관이나 변하지 않는 사실', '어제 이미 끝난 일', '내일 일어날 미래의 계획'],
                answerIndex: 0,
                explanation: '정답! 현재시제는 매일 반복되는 습관이나 일반적 진리를 표현할 때 사용합니다.'
            },
            {
                question: '"그는 버스로 출근한다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: go의 3인칭 단수형은 goes예요.',
                options: ['He goes to work by bus.', 'He go to work by bus.', 'He going to work by bus.'],
                answerIndex: 0,
                explanation: '완벽해요! 3인칭 단수 주어 He에 맞춰 goes를 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-33-past-simple',
        title: '33강. [시제] 과거시제 (이미 끝난 과거의 사건·상태)',
        sentence: 'I watched a great movie with my family last night.',
        literalMeaning: '나는 어젯밤에 내 가족과 함께 멋진 영화를 보았다.',
        naturalMeaning: '어젯밤에 가족들과 정말 재미있는 영화를 봤어요.',
        words: [
            { word: 'I watched', meaning: '나는 보았다', desc: 'watch(보다) + ed (과거형)' },
            { word: 'a great movie', meaning: '멋진 영화 한 편을', desc: '목적어' },
            { word: 'with my family', meaning: '내 가족과 함께', desc: 'with + 사람 (~와 함께)' },
            { word: 'last night', meaning: '어젯밤에', desc: '과거시제의 단골 시간 표현' }
        ],
        chunks: [
            { en: 'I watched', ko: '나는 보았어요' },
            { en: 'a great movie', ko: '멋진 영화를' },
            { en: 'with my family', ko: '가족들과 함께' },
            { en: 'last night.', ko: '어젯밤에.' }
        ],
        chunkSummary: '나는 보았어요 / 멋진 영화를 / 가족들과 함께 / 어젯밤에 → 현재와는 단절된 "어제·지난주에 이미 끝난 일"을 말할 때 과거시제를 써요!',
        grammarPoints: [
            {
                title: '① 규칙 과거형(-ed) vs 불규칙 과거형',
                content: '• 규칙 변화 (동사 + ed): watch → watched, play → played, study → studied\n• 불규칙 변화 (꼭 암기!): go → went, eat → ate, buy → bought, see → saw, have → had'
            },
            {
                title: '② 과거시제 단골 짝꿍: yesterday, last ~, ~ ago',
                content: '• yesterday (어제)\n• last night / last week / last year (어젯밤 / 지난주 / 작년)\n• two days ago / an hour ago (이틀 전 / 한 시간 전)\n이런 명백한 과거 시점 표현이 있으면 반드시 과거시제를 씁니다!'
            },
            {
                title: '③ 부정문과 의문문에서는 동사원형으로 복귀!',
                content: '• 부정: I didn\'t watch TV. (watched X → watch O)\n• 의문: Did you watch the movie? (watched X → watch O)'
            }
        ],
        structure: [
            { role: '주어 + 과거동사', en: 'I watched', ko: '나는 보았다' },
            { role: '목적어 + 동반', en: 'a great movie with my family', ko: '가족과 함께 멋진 영화를' },
            { role: '과거 시점', en: 'last night.', ko: '어젯밤에.' }
        ],
        keyPattern: {
            formula: '[주어] + [과거동사 (-ed / 불규칙)] + yesterday / last ~ / ~ ago.',
            desc: '⭐ 과거시제 핵심 포인트: 이미 지나가서 끝난 과거의 사건을 말할 때 사용하며, 부정문(didn\'t)이나 의문문(Did you) 뒤에는 동사원형을 씁니다!'
        },
        examples: [
            { en: 'I watched a great movie with my family last night.', ko: '어젯밤에 가족들과 정말 재미있는 영화를 봤어요.' },
            { en: 'She bought a new bag yesterday.', ko: '그녀는 어제 새 가방을 샀어요.' },
            { en: 'We met two years ago.', ko: '우리는 2년 전에 만났어요.' },
            { en: 'I didn\'t sleep well last night.', ko: '어젯밤에 잠을 잘 못 잤어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "She ______ a new phone yesterday." (그녀는 어제 새 휴대폰을 샀다)',
                hint: '힌트: yesterday(어제)가 있으므로 buy(사다)의 불규칙 과거형이 와요.',
                options: ['buy', 'bought', 'buyed'],
                answerIndex: 1,
                explanation: '정답은 bought! buy의 과거형은 불규칙 변화인 bought입니다.'
            },
            {
                question: '다음 중 문법적으로 올바른 과거 부정문은?',
                hint: '힌트: didn\'t 뒤에는 동사의 원래 모습(동사원형)이 와요.',
                options: ['I didn\'t go to work yesterday.', 'I didn\'t went to work yesterday.', 'I wasn\'t go to work yesterday.'],
                answerIndex: 0,
                explanation: '정답! 조동사 didn\'t 뒤에는 동사원형 go를 씁니다.'
            },
            {
                question: '"우리는 3일 전에 도착했다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: "~ 전에"는 ago를 써요.',
                options: ['We arrived three days ago.', 'We arrive three days ago.', 'We arriving three days ago.'],
                answerIndex: 0,
                explanation: '완벽해요! three days ago(3일 전에)와 함께 과거형 arrived를 씁니다.'
            }
        ]
    },
    {
        id: 'lesson-34-future-simple',
        title: '34강. [시제] 미래시제 (will vs be going to 차이)',
        sentence: 'I am going to visit my parents this weekend.',
        literalMeaning: '나는 이번 주말에 나의 부모님을 방문할 예정이다.',
        naturalMeaning: '이번 주말에 부모님 댁에 찾아뵐 예정이에요.',
        words: [
            { word: 'I am going to', meaning: '나는 ~할 예정이다', desc: '미리 정해둔 계획 (be going to + 동사원형)' },
            { word: 'visit', meaning: '방문하다, 찾아뵙다', desc: '동사원형' },
            { word: 'my parents', meaning: '나의 부모님을', desc: '목적어' },
            { word: 'this weekend', meaning: '이번 주말에', desc: '가까운 미래 시점' }
        ],
        chunks: [
            { en: 'I am going to', ko: '저는 ~할 예정이에요' },
            { en: 'visit my parents', ko: '부모님 댁을 방문하다' },
            { en: 'this weekend.', ko: '이번 주말에.' }
        ],
        chunkSummary: '저는 ~할 예정이에요 / 부모님 댁을 방문하다 / 이번 주말에 → 이미 머릿속으로 계획해 둔 미래 일은 be going to를 쓰면 가장 자연스러워요!',
        grammarPoints: [
            {
                title: '① be going to + 동사원형 vs will + 동사원형 차이 ⭐',
                content: '둘 다 "~할 것이다"라는 미래 표현이지만 원어민은 뉘앙스를 구분해서 써요!\n• **be going to + 동사원형**: 이전부터 **미리 계획·예정해 둔 일** (I\'m going to visit my parents this weekend.)\n• **will + 동사원형**: 말하는 순간 **즉흥적으로 결정한 일**이나 단순 예측 (Oh, it\'s cold. I will close the window. 어, 춥네. 창문 닫을게.)'
            },
            {
                title: '② 주어에 따른 be동사 변화 (am / is / are going to)',
                content: '• I am going to ~ (나는 ~할 예정이다)\n• He / She is going to ~ (그/그녀는 ~할 예정이다)\n• You / We / They are going to ~ (너/우리/그들은 ~할 예정이다)'
            }
        ],
        structure: [
            { role: '계획 표현', en: 'I am going to', ko: '나는 ~할 예정이다' },
            { role: '동사원형 + 목적어', en: 'visit my parents', ko: '부모님을 방문하다' },
            { role: '미래 시점', en: 'this weekend.', ko: '이번 주말에.' }
        ],
        keyPattern: {
            formula: '[be going to + 동사원형] (계획된 미래) vs [will + 동사원형] (즉흥 결정·예측)',
            desc: '⭐ 미래시제 핵심 포인트: 주말 계획이나 여행 일정처럼 미리 정한 일에는 be going to를, 대화 중 방금 결심한 일에는 will을 써보세요!'
        },
        examples: [
            { en: 'I am going to visit my parents this weekend.', ko: '이번 주말에 부모님 댁에 찾아뵐 예정이에요.' },
            { en: 'She is going to start a new job next Monday.', ko: '그녀는 다음 주 월요일에 새 직장을 시작할 예정이에요.' },
            { en: 'The phone is ringing. I will answer it!', ko: '전화벨이 울리네요. 제가 받을게요! (즉흥 결정)' },
            { en: 'It will be sunny tomorrow.', ko: '내일은 날씨가 맑을 거예요. (단순 예측)' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "We ______ going to travel to Busan next month."',
                hint: '힌트: 복수 주어 We에 어울리는 be동사를 골라보세요.',
                options: ['am', 'is', 'are'],
                answerIndex: 2,
                explanation: '정답은 are! [We are going to + 동사원형]으로 미래 계획을 표현합니다.'
            },
            {
                question: '대화 중 갑자기 "제가 문 열어 드릴게요!"처럼 즉흥적으로 결정할 때 더 자연스러운 표현은?',
                hint: '힌트: 말하는 순간 방금 결심한 일에는 will을 써요.',
                options: ['I will open the door for you.', 'I was opening the door for you.', 'I opened the door for you.'],
                answerIndex: 0,
                explanation: '정답! 즉흥적인 의지나 제안에는 [will + 동사원형]을 사용합니다.'
            },
            {
                question: '"I am going to ______ English harder."의 빈칸에 알맞은 단어는?',
                hint: '힌트: be going to 뒤에는 반드시 동사의 원래 모습(동사원형)이 와요.',
                options: ['study', 'studying', 'studied'],
                answerIndex: 0,
                explanation: '완벽해요! be going to 뒤에는 동사원형 study가 옵니다.'
            }
        ]
    },
    {
        id: 'lesson-35-present-continuous',
        title: '35강. [시제] 현재진행형 (지금 이 순간 ~하는 중이다)',
        sentence: 'I am studying English grammar in my room right now.',
        literalMeaning: '나는 지금 당장 내 방에서 영어 문법을 공부하고 있는 중이다.',
        naturalMeaning: '저는 지금 방에서 영어 문법을 공부하고 있어요.',
        words: [
            { word: 'I am studying', meaning: '나는 공부하고 있는 중이다', desc: 'am/is/are + 동사ing (현재진행형)' },
            { word: 'English grammar', meaning: '영어 문법을', desc: '목적어' },
            { word: 'in my room', meaning: '내 방에서', desc: '장소 표현' },
            { word: 'right now', meaning: '지금 당장', desc: '현재진행형의 단골 시점 표현' }
        ],
        chunks: [
            { en: 'I am studying', ko: '저는 공부하고 있어요' },
            { en: 'English grammar', ko: '영어 문법을' },
            { en: 'in my room', ko: '제 방에서' },
            { en: 'right now.', ko: '지금 당장.' }
        ],
        chunkSummary: '저는 공부하고 있어요 / 영어 문법을 / 제 방에서 / 지금 당장 → 바로 지금 눈앞에서 진행 중인 생생한 동작을 말할 때 현재진행형을 써요!',
        grammarPoints: [
            {
                title: '① 현재진행형 공식: am / is / are + 동사ing',
                content: '"지금 ~하는 중이다"라는 뜻으로, 반드시 앞에 **be동사(am/is/are)**와 뒤의 **-ing**가 세트로 와야 해요!\n• I am working. (나는 일하는 중이다.)\n• He is cooking dinner. (그는 저녁을 요리하는 중이다.)\n• They are waiting for the bus. (그들은 버스를 기다리는 중이다.)'
            },
            {
                title: '② 현재시제 vs 현재진행형 완벽 비교 ⭐',
                content: '• **I study English every day.** (현재시제: 매일 공부하는 평소 습관)\n• **I am studying English right now.** (현재진행형: 바로 지금 공부하고 있는 중)'
            },
            {
                title: '③ 동사 -ing 만드는 철자 규칙',
                content: '• e로 끝나면 e를 빼고 -ing: make → making, write → writing\n• 단모음+단자음은 자음 한 번 더: run → running, sit → sitting'
            }
        ],
        structure: [
            { role: '주어 + 진행동사', en: 'I am studying', ko: '나는 공부하고 있다' },
            { role: '목적어 + 장소', en: 'English grammar in my room', ko: '내 방에서 영어 문법을' },
            { role: '진행 시점', en: 'right now.', ko: '지금 당장.' }
        ],
        keyPattern: {
            formula: '[주어] + am / is / are + [동사ing] + right now (at the moment).',
            desc: '⭐ 현재진행형 핵심 포인트: be동사(am/is/are)를 빠뜨리지 않도록 주의하세요! (I studying X → I am studying O)'
        },
        examples: [
            { en: 'I am studying English grammar in my room right now.', ko: '저는 지금 방에서 영어 문법을 공부하고 있어요.' },
            { en: 'She is talking on the phone at the moment.', ko: '그녀는 지금 통화 중이에요.' },
            { en: 'It is raining outside now.', ko: '지금 밖에 비가 오고 있어요.' },
            { en: 'We are having lunch together.', ko: '우리는 함께 점심을 먹고 있어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "Look! It ______ outside." (봐! 밖에 비가 오고 있어)',
                hint: '힌트: 지금 일어나는 일이므로 [is + 동사ing]가 와야 해요.',
                options: ['rains', 'is raining', 'rained'],
                answerIndex: 1,
                explanation: '정답은 is raining! 지금 눈앞에서 비가 내리는 중이므로 현재진행형을 씁니다.'
            },
            {
                question: '다음 중 문법적으로 올바른 문장은?',
                hint: '힌트: 현재진행형은 be동사(am/is/are)가 꼭 필요해요.',
                options: ['They are waiting for us.', 'They waiting for us.', 'They is waiting for us.'],
                answerIndex: 0,
                explanation: '정답! 복수 주어 They에 맞춰 are waiting으로 씁니다.'
            },
            {
                question: 'make와 sit에 각각 -ing를 바르게 붙인 것은?',
                hint: '힌트: e로 끝나면 e를 빼고, 단모음+단자음은 자음을 한 번 더 써요.',
                options: ['making / sitting', 'makeing / siting', 'making / siting'],
                answerIndex: 0,
                explanation: '완벽해요! making과 sitting이 올바른 철자입니다.'
            }
        ]
    },
    {
        id: 'lesson-36-past-continuous',
        title: '36강. [시제] 과거진행형 (과거의 그 순간 ~하고 있었다)',
        sentence: 'I was cooking dinner when you called me.',
        literalMeaning: '네가 나에게 전화했을 때 나는 저녁을 요리하고 있는 중이었다.',
        naturalMeaning: '네가 전화했을 때 나는 저녁을 요리하고 있었어.',
        words: [
            { word: 'I was cooking', meaning: '나는 요리하고 있었다', desc: 'was/were + 동사ing (과거진행형)' },
            { word: 'dinner', meaning: '저녁 식사를', desc: '목적어' },
            { word: 'when you called me', meaning: '네가 나에게 전화했을 때', desc: '기준이 되는 과거의 특정 시점' }
        ],
        chunks: [
            { en: 'I was cooking dinner', ko: '나는 저녁을 요리하고 있었어요' },
            { en: 'when you called me.', ko: '네가 나에게 전화했을 때.' }
        ],
        chunkSummary: '나는 저녁을 요리하고 있었어요 / 네가 나에게 전화했을 때 → 과거의 특정 시점에 한창 진행 중이던 배경 동작을 묘사할 때 과거진행형을 써요!',
        grammarPoints: [
            {
                title: '① 과거진행형 공식: was / were + 동사ing',
                content: '과거의 특정 순간에 "~하는 중이었다"라고 말할 때 사용해요.\n• I / He / She / It + **was + 동사ing**\n• You / We / They + **were + 동사ing**'
            },
            {
                title: '② 단골 스토리 공식: [과거진행형] + when + [단순과거] ⭐',
                content: '길게 이어지던 배경 행동(**was/were + ~ing**) 도중에 짧은 사건(**과거동사**)이 끼어들 때 원어민이 가장 많이 쓰는 이야기 패턴이에요!\n• I **was walking** home when it **started** to rain. (집에 걸어가고 있을 때 비가 내리기 시작했다.)\n• He **was sleeping** when the alarm **rang**. (알람이 울렸을 때 그는 자고 있었다.)'
            },
            {
                title: '③ 특정 시각과 함께 쓰기: at 8 PM yesterday',
                content: '• What were you doing at 9 PM last night? (어젯밤 9시에 뭐 하고 있었어?)\n• I was watching TV. (TV 보고 있었어.)'
            }
        ],
        structure: [
            { role: '진행 중이던 배경 행동', en: 'I was cooking dinner', ko: '나는 저녁을 요리하고 있었다' },
            { role: '끼어든 과거 사건', en: 'when you called me.', ko: '네가 나에게 전화했을 때.' }
        ],
        keyPattern: {
            formula: '[주어] + was / were + [동사ing] + when [과거시제 문장].',
            desc: '⭐ 과거진행형 핵심 포인트: 단수 주어(I, He, She)에는 was, 복수 주어(You, We, They)에는 were를 쓰고 뒤에 -ing를 붙입니다!'
        },
        examples: [
            { en: 'I was cooking dinner when you called me.', ko: '네가 전화했을 때 나는 저녁을 요리하고 있었어.' },
            { en: 'We were walking in the park when it started to rain.', ko: '비가 내리기 시작했을 때 우리는 공원을 걷고 있었어요.' },
            { en: 'What were you doing at 8 PM yesterday?', ko: '어제 저녁 8시에 무엇을 하고 있었나요?' },
            { en: 'They were having a meeting at that time.', ko: '그들은 그 당시에 회의를 하고 있었어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I ______ taking a shower when the phone rang."',
                hint: '힌트: 주어 I에 어울리는 과거 be동사를 골라보세요.',
                options: ['was', 'were', 'am'],
                answerIndex: 0,
                explanation: '정답은 was! [I was taking a shower]로 "샤워하고 있는 중이었다"를 표현합니다.'
            },
            {
                question: '빈칸에 알맞은 형태는? "What ______ you doing at 10 PM last night?"',
                hint: '힌트: 주어 you에는 was가 아니라 were를 써요.',
                options: ['was', 'were', 'did'],
                answerIndex: 1,
                explanation: '정답은 were! "What were you doing ~?"는 과거에 무엇을 하고 있었는지 묻는 필수 회화 질문입니다.'
            },
            {
                question: '"집에 걸어가고 있을 때 비가 내리기 시작했다."를 영어로 바르게 옮긴 것은?',
                hint: '힌트: 길게 진행되던 행동(was walking) + 끼어든 사건(started)',
                options: ['I was walking home when it started to rain.', 'I walked home when it was starting to rain.', 'I walking home when it started to rain.'],
                answerIndex: 0,
                explanation: '완벽해요! 배경 동작은 과거진행형(was walking), 순간 사건은 단순과거(started)로 짝을 맞춥니다.'
            }
        ]
    },
    {
        id: 'lesson-37-present-perfect',
        title: '37강. [시제] 현재완료형 (have / has + p.p. · 과거부터 지금까지)',
        sentence: 'I have lived in Seoul for five years.',
        literalMeaning: '나는 5년 동안 서울에 살아오고 있다.',
        naturalMeaning: '저는 5년째 서울에 살고 있어요.',
        words: [
            { word: 'I have lived', meaning: '나는 (계속) 살아오고 있다', desc: 'have/has + 과거분사(p.p.)' },
            { word: 'in Seoul', meaning: '서울에서', desc: '장소 표현' },
            { word: 'for five years', meaning: '5년 동안 (5년째)', desc: 'for + 기간 (현재완료의 핵심 짝꿍)' }
        ],
        chunks: [
            { en: 'I have lived', ko: '저는 계속 살아왔어요 (지금도 살아요)' },
            { en: 'in Seoul', ko: '서울에서' },
            { en: 'for five years.', ko: '5년 동안 (5년째).' }
        ],
        chunkSummary: '5년 전에 서울에 살기 시작해서 지금도 계속 살고 있어요! → 과거에 시작된 일이 현재까지 이어지거나 영향을 줄 때 현재완료(have/has + p.p.)를 써요.',
        grammarPoints: [
            {
                title: '① 현재완료 공식: have / has + 과거분사(p.p.)',
                content: '과거와 현재를 하나로 연결하는 다리 역할을 하는 시제예요!\n• I / You / We / They + **have + p.p.**\n• He / She / It + **has + p.p.**'
            },
            {
                title: '② 단순과거 vs 현재완료 결정적 차이 ⭐',
                content: '• **I lived in Seoul for five years.** (단순과거: 예전에 5년 살았지만 **지금은 안 삶**)\n• **I have lived in Seoul for five years.** (현재완료: 5년 전부터 **지금도 계속 살고 있음**)'
            },
            {
                title: '③ 현재완료의 4가지 핵심 쓰임 & 단골 힌트 단어',
                content: '1. **계속 (~해 오고 있다)**: for + 기간 (5년 동안), since + 시점 (2021년 이래로)\n2. **경험 (~해 본 적 있다)**: ever, never, before\n3. **완료 (막 ~을 끝냈다)**: just(방금), already(이미), yet(아직)\n4. **결과 (~해버려서 지금 ~하다)**: I have lost my key. (열쇠를 잃어버려서 지금 없다.)'
            }
        ],
        structure: [
            { role: '주어 + 현재완료', en: 'I have lived', ko: '나는 (계속) 살아오고 있다' },
            { role: '장소', en: 'in Seoul', ko: '서울에서' },
            { role: '지속 기간', en: 'for five years.', ko: '5년 동안.' }
        ],
        keyPattern: {
            formula: '[주어] + have / has + [과거분사 p.p.] + for [기간] / since [시작 시점].',
            desc: '⭐ 시제 총정리 팁: 과거에 시작해 지금도 이어지면 [have/has + p.p.], 과거보다 더 먼저 끝난 일(31강)은 [had + p.p.]를 씁니다!'
        },
        examples: [
            { en: 'I have lived in Seoul for five years.', ko: '저는 5년째 서울에 살고 있어요. (계속)' },
            { en: 'She has studied English since 2022.', ko: '그녀는 2022년부터 계속 영어를 공부해 오고 있어요. (계속)' },
            { en: 'I have just finished my homework.', ko: '저는 방금 숙제를 끝냈어요. (완료)' },
            { en: 'He has lost his wallet.', ko: '그는 지갑을 잃어버렸어요(그래서 지금 없어요). (결과)' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "She ______ worked at this company for three years." (그녀는 3년째 이 회사에서 일하고 있다)',
                hint: '힌트: 주어가 3인칭 단수(She)일 때는 have 대신 has를 써요.',
                options: ['have', 'has', 'had'],
                answerIndex: 1,
                explanation: '정답은 has! 3인칭 단수 주어 She 뒤에는 [has + 과거분사(worked)]를 씁니다.'
            },
            {
                question: '"I have lived in Busan for 10 years."와 "I lived in Busan for 10 years."의 차이는?',
                hint: '힌트: 현재완료는 과거의 일이 지금까지 이어져요.',
                options: ['have lived는 지금도 부산에 살고 있다는 뜻이다.', 'lived는 지금도 부산에 살고 있다는 뜻이다.', '두 문장은 완전히 똑같은 뜻이다.'],
                answerIndex: 0,
                explanation: '정답! 현재완료(have lived)는 10년 전부터 현재까지 계속 살고 있음을 나타냅니다.'
            },
            {
                question: '다음 중 "2020년 이래로 쭉"을 뜻하는 현재완료 짝꿍 단어는?',
                hint: '힌트: 구체적인 시작 연도 앞에는 since를 써요.',
                options: ['since 2020', 'for 2020', 'ago 2020'],
                answerIndex: 0,
                explanation: '완벽해요! [for + 기간(숫자)] vs [since + 시작 시점(연도/과거시점)]으로 구분합니다.'
            }
        ]
    },

    // [신규 추가: 38~43강] 왕초보 필수 기초 문법 6선 완성
    {
        id: 'lesson-38-passive-voice',
        title: '38강. [필수] 수동태 be + p.p. (~되다 / ~당하다)',
        sentence: 'This book was written in English.',
        literalMeaning: '이 책은 영어로 쓰여졌다.',
        naturalMeaning: '이 책은 영어로 쓰였어요.',
        words: [
            { word: 'This book', meaning: '이 책은', desc: '행동을 당하는 사물 주어' },
            { word: 'was written', meaning: '쓰여졌다', desc: 'be동사 + 과거분사(p.p.) 수동태' },
            { word: 'in English', meaning: '영어로', desc: 'in + 언어 (~어로)' }
        ],
        chunks: [
            { en: 'This book', ko: '이 책은' },
            { en: 'was written', ko: '쓰였어요 (작성되었어요)' },
            { en: 'in English.', ko: '영어로.' }
        ],
        chunkSummary: '이 책은 / 쓰였어요 / 영어로 → 사물이 주어일 때는 직접 행동을 하는 게 아니라 "~되다"라는 수동태(be + p.p.)를 씁니다!',
        grammarPoints: [
            {
                title: '① 수동태 공식: be동사 + 과거분사(p.p.)',
                content: '주어가 직접 하는 게 아니라 "~되다, ~당하다"라는 뜻을 나타낼 때 사용해요.\n• 능동태: Someone wrote this book. (누군가 이 책을 썼다.)\n• 수동태: **This book was written** in English. (이 책은 영어로 쓰였다.)'
            },
            {
                title: '② 실생활에 정말 많이 쓰는 수동태 짝꿍 표현',
                content: '• It was made in Korea. (그것은 한국에서 만들어졌어요.)\n• The package will be delivered tomorrow. (택배는 내일 배달될 거예요.)\n• English is spoken all over the world. (영어는 전 세계에서 사용돼요.)'
            },
            {
                title: '③ 동작을 한 사람(행위자)을 밝힐 때는 by + 사람!',
                content: '• This song was written **by** my favorite singer. (이 노래는 내가 가장 좋아하는 가수에 의해 쓰였어요.)'
            }
        ],
        structure: [
            { role: '대상 주어 (사물)', en: 'This book', ko: '이 책은' },
            { role: '수동태 동사 (be + p.p.)', en: 'was written', ko: '쓰여졌다' },
            { role: '수단/언어', en: 'in English.', ko: '영어로.' }
        ],
        keyPattern: {
            formula: '[사물 주어] + is / was + [과거분사 p.p.] (+ by 행위자).',
            desc: '⭐ 수동태 핵심 포인트: 책(book), 소포(package), 제품(product)처럼 스스로 행동할 수 없는 사물이 주어라면 [be동사 + p.p.]를 떠올리세요!'
        },
        examples: [
            { en: 'This book was written in English.', ko: '이 책은 영어로 쓰였어요.' },
            { en: 'This smartphone was made in Korea.', ko: '이 스마트폰은 한국에서 만들어졌어요.' },
            { en: 'The package was delivered this morning.', ko: '택배가 오늘 아침에 배달되었어요.' },
            { en: 'The window was broken by the wind.', ko: '창문이 바람에 의해 깨졌어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "This bag was ______ in Italy." (이 가방은 이탈리아에서 만들어졌다)',
                hint: '힌트: 수동태는 [be동사 + 과거분사(p.p.)] 형태예요. make의 과거분사는?',
                options: ['make', 'made', 'making'],
                answerIndex: 1,
                explanation: '정답은 made! [was made in + 나라]는 "어디에서 만들어졌다"라는 필수 수동태 패턴입니다.'
            },
            {
                question: '"The package was delivered yesterday."의 자연스러운 뜻은?',
                hint: '힌트: deliver = 배달하다 → was delivered = 배달되었다',
                options: ['택배가 어제 배달되었어요.', '내가 어제 택배를 직접 배달했어요.', '택배가 내일 배달될 거예요.'],
                answerIndex: 0,
                explanation: '정답! 주어인 택배(The package)가 배달된 것이므로 수동태 was delivered를 씁니다.'
            },
            {
                question: '수동태 문장에서 "~에 의해"라는 행위자를 나타낼 때 쓰는 전치사는?',
                hint: '힌트: "written ______ Shakespeare" (셰익스피어에 의해 쓰인)',
                options: ['by', 'to', 'at'],
                answerIndex: 0,
                explanation: '완벽해요! 수동태에서 동작의 주체를 밝힐 때는 전치사 by를 사용합니다.'
            }
        ]
    },
    {
        id: 'lesson-39-relative-pronouns',
        title: '39강. [필수] 주격 관계대명사 who / which (~하는 사람·사물)',
        sentence: 'I have a friend who lives in Canada.',
        literalMeaning: '나는 캐나다에 사는 친구 한 명을 가지고 있다.',
        naturalMeaning: '저에게는 캐나다에 사는 친구가 한 명 있어요.',
        words: [
            { word: 'I have a friend', meaning: '나는 친구가 한 명 있다', desc: '선행사(꾸밈을 받는 명사) = a friend' },
            { word: 'who', meaning: '~하는 (사람)', desc: '사람(a friend)을 뒤에서 설명하는 관계대명사' },
            { word: 'lives in Canada', meaning: '캐나다에 사는', desc: 'a friend가 단수이므로 live + s!' }
        ],
        chunks: [
            { en: 'I have a friend', ko: '저는 친구가 한 명 있어요' },
            { en: 'who lives in Canada.', ko: '캐나다에 사는.' }
        ],
        chunkSummary: '저는 친구가 있어요 / 어떤 친구냐면요 → 캐나다에 사는! → 명사 뒤에 who(사람)나 which(사물)를 붙이면 두 문장을 하나로 세련되게 연결할 수 있어요.',
        grammarPoints: [
            {
                title: '① 사람 뒤에는 who, 사물·동물 뒤에는 which (둘 다 that 가능!)',
                content: '앞에 나온 명사(선행사)를 뒤에서 길게 설명해 주는 접착제 역할을 해요.\n• 사람 + **who** (또는 that): I know a girl **who** speaks four languages. (나는 4개 국어를 하는 소녀를 알아.)\n• 사물 + **which** (또는 that): I want a phone **which** has a good camera. (나는 좋은 카메라가 달린 휴대폰을 원해.)'
            },
            {
                title: '② who / which 뒤의 동사는 앞의 명사(선행사)에 수 일치! ⭐',
                content: '• I have **a friend** who **lives** in Canada. (친구 1명 = 단수 → lives)\n• I have **friends** who **live** in Canada. (친구들 여러 명 = 복수 → live)'
            }
        ],
        structure: [
            { role: '앞 문장 + 선행사(사람)', en: 'I have a friend', ko: '나는 친구가 한 명 있다' },
            { role: '관계대명사 + 설명절', en: 'who lives in Canada.', ko: '캐나다에 사는.' }
        ],
        keyPattern: {
            formula: '[사람] + who + [동사~] / [사물] + which + [동사~]',
            desc: '⭐ 관계대명사 핵심 팁: who와 which 헷갈릴 때는 만능 치트키 **that**을 쓰면 사람·사물 모두 자연스럽게 통합니다!'
        },
        examples: [
            { en: 'I have a friend who lives in Canada.', ko: '저에게는 캐나다에 사는 친구가 한 명 있어요.' },
            { en: 'She is a teacher who is very kind to students.', ko: '그녀는 학생들에게 매우 친절한 선생님이에요.' },
            { en: 'I bought a book which is very popular these days.', ko: '나는 요즘 아주 인기 있는 책을 한 권 샀어요.' },
            { en: 'Do you know the man who is standing over there?', ko: '저기 서 있는 남자분을 아시나요?' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 관계대명사는? "I have a friend ______ speaks English well."',
                hint: '힌트: 앞에 꾸밈을 받는 명사가 사람(a friend)이에요.',
                options: ['who', 'which', 'where'],
                answerIndex: 0,
                explanation: '정답은 who! 사람 선행사 뒤에는 주격 관계대명사 who(또는 that)를 씁니다.'
            },
            {
                question: '빈칸에 알맞은 동사 형태는? "I want a laptop which ______ very light." (매우 가벼운 노트북을 원한다)',
                hint: '힌트: 선행사 a laptop이 단수(1대)예요.',
                options: ['is', 'are', 'be'],
                answerIndex: 0,
                explanation: '정답은 is! 선행사 a laptop이 단수이므로 관계대명사 뒤에도 단수 동사 is가 옵니다.'
            },
            {
                question: '다음 중 사람과 사물 선행사 모두에 쓸 수 있는 만능 관계대명사는?',
                hint: '힌트: who와 which 대신 모두 쓸 수 있는 4글자 단어예요.',
                options: ['that', 'what', 'whose'],
                answerIndex: 0,
                explanation: '완벽해요! 관계대명사 that은 사람과 사물 모두를 꾸며줄 수 있습니다.'
            }
        ]
    },
    {
        id: 'lesson-40-indirect-questions',
        title: '40강. [필수] 간접의문문 (의문사 + 주어 + 동사 어순)',
        sentence: 'Do you know what time it is?',
        literalMeaning: '당신은 지금이 몇 시인지를 아시나요?',
        naturalMeaning: '지금 몇 시인지 아세요?',
        words: [
            { word: 'Do you know', meaning: '당신은 아시나요?', desc: '질문을 여는 앞 문장' },
            { word: 'what time', meaning: '몇 시인지', desc: '의문사 덩어리' },
            { word: 'it is?', meaning: '그것이 ~이다 (평서문 어순!)', desc: '주의! is it? (X) → it is (O)' }
        ],
        chunks: [
            { en: 'Do you know', ko: '혹시 아시나요?' },
            { en: 'what time', ko: '몇 시인지' },
            { en: 'it is?', ko: '지금이.' }
        ],
        chunkSummary: '혹시 아시나요? / 몇 시인지 / 지금이 → 다른 문장 속으로 들어간 질문은 물음표 어순(is it)이 아니라 평서문 어순(it is)으로 씁니다!',
        grammarPoints: [
            {
                title: '① 간접의문문 황금 어순: [의문사 + 주어 + 동사] ⭐',
                content: '한국인이 회화에서 가장 자주 실수하는 문법 1위예요! 질문이 다른 문장(Do you know ~, I don\'t know ~, Can you tell me ~) 뒤에 붙을 때는 **주어 + 동사** 순서로 얌전하게 바뀝니다.\n• 직접 질문: What time **is it**? (지금 몇 시예요?)\n• 간접의문문: Do you know what time **it is**? (지금 몇 시인지 아세요?)'
            },
            {
                title: '② 실생활 초빈출 간접의문문 3종 세트',
                content: '• Where is the station? → Can you tell me **where the station is**? (역이 어디 있는지 말씀해 주시겠어요?)\n• Who is she? → I don\'t know **who she is**. (그녀가 누구인지 모르겠어요.)\n• How much is this? → Do you know **how much this is**? (이거 얼마인지 아세요?)'
            }
        ],
        structure: [
            { role: '앞 문장 (질문 도입)', en: 'Do you know', ko: '아시나요?' },
            { role: '의문사', en: 'what time', ko: '몇 시인지' },
            { role: '주어 + 동사 (평서문 어순!)', en: 'it is?', ko: '지금이.' }
        ],
        keyPattern: {
            formula: 'Do you know / Can you tell me + [의문사 + 주어 + 동사]?',
            desc: '⭐ 간접의문문 핵심 포인트: "의·주·동(의문사 + 주어 + 동사)" 순서만 기억하면 길을 묻거나 정보를 물어볼 때 원어민처럼 자연스럽게 말할 수 있어요!'
        },
        examples: [
            { en: 'Do you know what time it is?', ko: '지금 몇 시인지 아세요?' },
            { en: 'Can you tell me where the subway station is?', ko: '지하철역이 어디 있는지 알려주시겠어요?' },
            { en: 'I don\'t know why he is angry.', ko: '그가 왜 화가 났는지 모르겠어요.' },
            { en: 'Do you know how much this bag is?', ko: '이 가방이 얼마인지 아세요?' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 어순은? "Do you know ______?" (지금 몇 시인지 아세요?)',
                hint: '힌트: 간접의문문은 [의문사 + 주어 + 동사] 순서예요.',
                options: ['what time it is', 'what time is it', 'what is time it'],
                answerIndex: 0,
                explanation: '정답은 what time it is! Do you know 뒤에서는 평서문 어순(it is)을 씁니다.'
            },
            {
                question: '"역이 어디 있는지 알려주시겠어요?"를 영어로 바르게 옮긴 것은?',
                hint: '힌트: where(의문사) + the station(주어) + is(동사)',
                options: ['Can you tell me where the station is?', 'Can you tell me where is the station?', 'Can you tell me where the station are?'],
                answerIndex: 0,
                explanation: '정답! [where + the station + is] 어순이 완벽합니다.'
            },
            {
                question: '"I don\'t know why she is late."의 자연스러운 뜻은?',
                hint: '힌트: why = 왜, late = 늦은',
                options: ['그녀가 왜 늦는지 모르겠어요.', '그녀는 왜 항상 일찍 오나요?', '나는 그녀가 늦을 거라는 걸 알아요.'],
                answerIndex: 0,
                explanation: '완벽해요! [why + she + is]의 간접의문문 어순으로 쓰인 자연스러운 문장입니다.'
            }
        ]
    },
    {
        id: 'lesson-41-causative-verbs',
        title: '41강. [필수] 사역동사 let / make + 목적어 + 동사원형',
        sentence: 'Let me check my schedule first.',
        literalMeaning: '내가 먼저 나의 일정을 확인하도록 허락해 주세요.',
        naturalMeaning: '먼저 제 일정 좀 확인해 볼게요.',
        words: [
            { word: 'Let', meaning: '~하게 하다 / 허락하다', desc: '사역동사 (동사원형으로 시작하는 명령/청유)' },
            { word: 'me', meaning: '내가', desc: '목적어 (I가 아니라 목적격 me!)' },
            { word: 'check', meaning: '확인하다', desc: '사역동사 뒤에는 반드시 동사원형!' },
            { word: 'my schedule first', meaning: '내 일정을 먼저', desc: 'first = 먼저, 우선' }
        ],
        chunks: [
            { en: 'Let me', ko: '제가 ~할게요 (하도록 해주세요)' },
            { en: 'check my schedule', ko: '제 일정을 확인하다' },
            { en: 'first.', ko: '먼저.' }
        ],
        chunkSummary: '제가 ~할게요 / 제 일정을 확인하다 / 먼저 → 일상 회화에서 "제가 ~해 볼게요 / ~해 드릴게요"라고 말할 때 쓰는 초필수 패턴이에요!',
        grammarPoints: [
            {
                title: '① 사역동사(let, make, have) + 목적어 + 동사원형 ⭐',
                content: '남에게 어떤 행동을 하게 만들거나 허락할 때 쓰는 동사들이에요. 가장 중요한 규칙은 목적어 뒤에 **to 없이 동사원형**만 온다는 점입니다!\n• **Let me + 동사원형**: 제가 ~할게요 (Let me check / Let me help you)\n• **make + 목적어 + 동사원형**: ~를 ...하게 만들다 (This song makes me feel happy.)'
            },
            {
                title: '② 회화에서 매일 쓰는 "Let me ~" 4대 표현',
                content: '• Let me check. (확인해 볼게요.)\n• Let me think. (생각 좀 해 볼게요.)\n• Let me know. (저에게 알려주세요.)\n• Let me help you. (제가 도와드릴게요.)'
            }
        ],
        structure: [
            { role: '사역동사 + 목적어', en: 'Let me', ko: '내가 ~하도록 하다' },
            { role: '동사원형 (행동)', en: 'check my schedule', ko: '내 일정을 확인하다' },
            { role: '부사', en: 'first.', ko: '먼저.' }
        ],
        keyPattern: {
            formula: 'Let me + [동사원형] (제가 ~할게요) / make + [목적어] + [동사원형]',
            desc: '⭐ 사역동사 핵심 포인트: Let me to check (X) → Let me check (O)! 목적어 뒤에는 무조건 동사원형이 옵니다.'
        },
        examples: [
            { en: 'Let me check my schedule first.', ko: '먼저 제 일정 좀 확인해 볼게요.' },
            { en: 'Please let me know when you arrive.', ko: '도착하시면 저에게 알려주세요.' },
            { en: 'Let me help you with those heavy bags.', ko: '그 무거운 가방들 제가 들어드릴게요.' },
            { en: 'You always make me laugh.', ko: '너는 항상 나를 웃게 만들어.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "Let me ______ my schedule first." (먼저 일정 좀 확인해 볼게요)',
                hint: '힌트: 사역동사 let + 목적어 뒤에는 반드시 동사원형이 와요.',
                options: ['check', 'to check', 'checking'],
                answerIndex: 0,
                explanation: '정답은 check! [Let me + 동사원형]은 회화에서 매일 쓰는 필수 패턴입니다.'
            },
            {
                question: '"Please let me know if you need help."의 자연스러운 뜻은?',
                hint: '힌트: let me know = 나에게 알려주다',
                options: ['도움이 필요하시면 저에게 알려주세요.', '내가 당신을 도울 필요가 없어요.', '도움이 필요할 때 제가 모른 척할게요.'],
                answerIndex: 0,
                explanation: '정답! "let me know"는 상대방에게 소식이나 의사를 알려달라고 할 때 쓰는 핵심 표현입니다.'
            },
            {
                question: '다음 중 문법적으로 올바른 문장은?',
                hint: '힌트: make + 목적어 뒤에도 동사원형이 와요.',
                options: ['He makes me smile.', 'He makes me to smile.', 'He makes me smiling.'],
                answerIndex: 0,
                explanation: '완벽해요! 사역동사 make 뒤에 목적어(me)와 동사원형(smile)이 바르게 쓰였습니다.'
            }
        ]
    },
    {
        id: 'lesson-42-second-conditional',
        title: '42강. [필수] 가정법 과거 (If I had ~, I would ... 상상·조언)',
        sentence: 'If I had more time, I would travel around the world.',
        literalMeaning: '만약 내가 더 많은 시간을 가지고 있다면, 나는 세계 여행을 할 텐데.',
        naturalMeaning: '시간이 더 많다면 세계 여행을 할 텐데요.',
        words: [
            { word: 'If I had', meaning: '만약 내가 ~을 가지고 있다면', desc: '현재 사실과 반대되는 상상은 과거형(had)으로 표현!' },
            { word: 'more time,', meaning: '더 많은 시간을,', desc: '가정 조건' },
            { word: 'I would travel', meaning: '나는 여행할 텐데', desc: 'would + 동사원형 (~할 텐데)' },
            { word: 'around the world', meaning: '전 세계를', desc: '관용 부사구' }
        ],
        chunks: [
            { en: 'If I had more time,', ko: '만약 나에게 시간이 더 많다면,' },
            { en: 'I would travel', ko: '나는 여행을 다닐 텐데' },
            { en: 'around the world.', ko: '전 세계를.' }
        ],
        chunkSummary: '만약 시간이 더 많다면(현실은 바쁘지만) / 전 세계를 여행할 텐데 → 지금 당장 불가능한 즐거운 상상이나 부드러운 조언을 할 때 쓰는 공식이에요!',
        grammarPoints: [
            {
                title: '① 가정법 과거 공식: If + 주어 + 과거동사, 주어 + would + 동사원형 ⭐',
                content: '이름은 "가정법 과거"이지만 뜻은 **현재에 대한 반대 상상**이에요! 현실과 거리를 두기 위해 동사만 한 시제 뒤로(과거형) 보낸다고 이해하면 쉬워요.\n• If I **had** more money, I **would buy** a bigger house. (돈이 더 많다면 더 큰 집을 살 텐데.)\n• If I **knew** his number, I **would call** him. (그의 번호를 안다면 전화할 텐데.)'
            },
            {
                title: '② 원어민 조언 치트키: "If I were you, I would ~" (내가 너라면 ~할 텐데)',
                content: '가정법에서는 주어가 I여도 was 대신 **were**를 즐겨 써요!\n• **If I were you, I would** take a rest. (내가 너라면 휴식을 취할 텐데.)'
            }
        ],
        structure: [
            { role: '상상 조건절 (If + 과거동사)', en: 'If I had more time,', ko: '시간이 더 많다면,' },
            { role: '결과 주절 (would + 동사원형)', en: 'I would travel around the world.', ko: '세계 여행을 할 텐데.' }
        ],
        keyPattern: {
            formula: 'If I [과거동사], I would [동사원형]. / If I were you, I would ~.',
            desc: '⭐ 가정법 핵심 포인트: 현실은 그렇지 않지만 "만약 ~라면 ...할 텐데"라고 상상할 때 앞에는 과거동사, 뒤에는 would + 동사원형을 짝지어 주세요!'
        },
        examples: [
            { en: 'If I had more time, I would travel around the world.', ko: '시간이 더 많다면 세계 여행을 할 텐데요.' },
            { en: 'If I were you, I would accept the offer.', ko: '내가 너라면 그 제안을 받아들일 텐데.' },
            { en: 'If I lived near the beach, I would swim every day.', ko: '해변 근처에 산다면 매일 수영할 텐데.' },
            { en: 'If I had a car, I would drive to work.', ko: '차가 있다면 운전해서 출근할 텐데.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "If I ______ more money, I would buy a new car." (돈이 더 많다면 새 차를 살 텐데)',
                hint: '힌트: 현재 사실과 반대되는 가정법에서는 If절에 과거동사를 써요.',
                options: ['have', 'had', 'will have'],
                answerIndex: 1,
                explanation: '정답은 had! 가정법 과거 공식 [If + 주어 + 과거동사, 주어 + would + 동사원형]에 따라 had를 씁니다.'
            },
            {
                question: '상대방에게 "내가 너라면 좀 쉴 텐데"라고 부드럽게 조언할 때 쓰는 표현은?',
                hint: '힌트: 가정법에서는 I 뒤에도 were를 씁니다.',
                options: ['If I were you, I would take a rest.', 'If I am you, I took a rest.', 'If I was your, I will take a rest.'],
                answerIndex: 0,
                explanation: '정답! "If I were you, I would ~"는 원어민이 조언할 때 가장 많이 쓰는 관용 문장입니다.'
            },
            {
                question: '빈칸에 알맞은 형태는? "If I knew the answer, I ______ tell you."',
                hint: '힌트: If절에 과거동사(knew)가 왔으니 주절에는 [would + 동사원형]이 와요.',
                options: ['would', 'will', 'am'],
                answerIndex: 0,
                explanation: '완벽해요! 앞의 knew와 짝을 이루는 조동사는 would입니다.'
            }
        ]
    },
    {
        id: 'lesson-43-as-as-comparison',
        title: '43강. [필수] 원급 비교 as + 형용사/부사 + as (~만큼 ...한)',
        sentence: 'This phone is as light as a feather.',
        literalMeaning: '이 휴대폰은 깃털만큼 가볍다.',
        naturalMeaning: '이 휴대폰은 깃털처럼 정말 가벼워요.',
        words: [
            { word: 'This phone is', meaning: '이 휴대폰은 ~이다', desc: '비교 대상 A' },
            { word: 'as light as', meaning: '~만큼 가벼운', desc: 'as + 원래 모양 형용사 + as' },
            { word: 'a feather', meaning: '깃털 (하나)', desc: '비교 대상 B' }
        ],
        chunks: [
            { en: 'This phone is', ko: '이 휴대폰은' },
            { en: 'as light as', ko: '~만큼 가벼워요' },
            { en: 'a feather.', ko: '깃털.' }
        ],
        chunkSummary: '이 휴대폰은 / ~만큼 가벼워요 / 깃털 → 두 대상을 나란히 놓고 "~만큼 똑같이 ...하다"라고 생생하게 비유할 때 쓰는 표현이에요!',
        grammarPoints: [
            {
                title: '① 원급 비교 공식: as + [형용사/부사 원래 모양] + as',
                content: 'as와 as 사이에는 비교급(-er)이나 최상급(-est)이 아니라 **원래 모양(원급)**을 넣어야 해요!\n• as **light** as (O) / as lighter as (X)\n• She is **as tall as** her mother. (그녀는 엄마만큼 키가 크다.)\n• He runs **as fast as** a cheetah. (그는 치타만큼 빠르게 달린다.)'
            },
            {
                title: '② 부정문: not as ~ as (~만큼 ...하지는 않다)',
                content: '• Today is **not as cold as** yesterday. (오늘은 어제만큼 춥지는 않아요.)\n• English is **not as difficult as** you think. (영어는 네 생각만큼 어렵지 않아요!)'
            },
            {
                title: '③ 회화 치트키: as soon as possible (가능한 한 빨리 = ASAP)',
                content: '• Please reply **as soon as possible**. (가능한 한 빨리 답장해 주세요.)'
            }
        ],
        structure: [
            { role: '대상 A + 동사', en: 'This phone is', ko: '이 휴대폰은' },
            { role: 'as + 원급 + as', en: 'as light as', ko: '~만큼 가볍다' },
            { role: '비교 대상 B', en: 'a feather.', ko: '깃털.' }
        ],
        keyPattern: {
            formula: '[A] is as [형용사 원급] as [B] (~만큼 ...한) / not as ~ as (~만큼 ...하지 않은)',
            desc: '⭐ 비교 표현 총정리: 더 ~한 것은 [비교급 -er than], 똑같이 ~한 것은 [as 원급 as]! 특히 "not as difficult as you think(생각만큼 어렵지 않아)"는 꼭 써보세요!'
        },
        examples: [
            { en: 'This phone is as light as a feather.', ko: '이 휴대폰은 깃털처럼 정말 가벼워요.' },
            { en: 'English is not as difficult as you think.', ko: '영어는 당신이 생각하는 것만큼 어렵지 않아요.' },
            { en: 'Today is not as cold as yesterday.', ko: '오늘은 어제만큼 춥지는 않네요.' },
            { en: 'Please call me back as soon as possible.', ko: '가능한 한 빨리 다시 전화해 주세요.' }
        ],
        quizzes: [
            {
                question: '이메일이나 대화에서 "가능한 한 빨리"를 뜻하는 관용 표현은?',
                hint: '힌트: soon(빨리)과 possible(가능한)을 as ~ as 사이에 넣어보세요.',
                options: ['as soon as possible', 'as sooner as possible', 'as soon than possible'],
                answerIndex: 0,
                explanation: '완벽해요! as soon as possible (줄여서 ASAP)은 원어민이 정말 자주 쓰는 표현입니다.'
            }
        ]
    },

    // [신규 추가: 44~50강] 2027 회화 마스터 실전 핵심 표현 7선
    {
        id: 'lesson-44-cushion-expressions',
        title: '44강. [회화] 말문 여는 쿠션 표현 (To be honest, Let me think)',
        sentence: 'To be honest, I am still getting used to speaking English.',
        literalMeaning: '솔직히 말하면, 나는 여전히 영어로 말하는 것에 익숙해지고 있는 중이다.',
        naturalMeaning: '솔직히 말하면, 아직 영어로 말하는 게 익숙해지는 중이에요.',
        words: [
            { word: 'To be honest,', meaning: '솔직히 말하면,', desc: '대화를 자연스럽게 여는 쿠션 표현' },
            { word: 'I am still', meaning: '나는 여전히 ~이다', desc: '계속 진행 중인 상태' },
            { word: 'getting used to', meaning: '~에 익숙해지고 있는', desc: 'get used to + ~ing (~에 익숙해지다)' },
            { word: 'speaking English', meaning: '영어로 말하는 것', desc: '전치사 to 뒤라서 speak + ing' }
        ],
        chunks: [
            { en: 'To be honest,', ko: '솔직히 말하면,' },
            { en: 'I am still getting used to', ko: '저는 아직 익숙해지는 중이에요' },
            { en: 'speaking English.', ko: '영어로 말하는 것에.' }
        ],
        chunkSummary: '솔직히 말하면 / 저는 아직 익숙해지는 중이에요 / 영어로 말하는 것에 → 머릿속으로 문장을 고를 때 침묵 대신 시간을 벌어주는 최고의 회화 오프닝이에요!',
        grammarPoints: [
            {
                title: '① 말문을 열고 시간을 벌어주는 원어민 3대 쿠션 표현',
                content: '갑자기 영어로 질문을 받았을 때 당황하지 말고 아래 표현부터 먼저 내뱉어 보세요!\n• **To be honest,** ~ (솔직히 말하면, ~)\n• **Let me think...** (음, 생각 좀 해볼게요...)\n• **Actually,** ~ (사실은 말이죠, ~)'
            },
            {
                title: '② get used to + 동사ing (~에 익숙해지다)',
                content: '여기서 to는 전치사이므로 뒤에 동사원형이 아니라 **-ing**가 옵니다!\n• getting used to **speaking** English (영어로 말하는 것에 익숙해지는 중)'
            }
        ],
        structure: [
            { role: '쿠션 오프닝', en: 'To be honest,', ko: '솔직히 말하면,' },
            { role: '주어 + 진행동사', en: 'I am still getting used to', ko: '나는 여전히 익숙해지는 중이다' },
            { role: '대상 (~ing)', en: 'speaking English.', ko: '영어로 말하는 것에.' }
        ],
        keyPattern: {
            formula: 'To be honest, ~ / Let me think... / Actually, ~',
            desc: '⭐ 회화 생존 팁: 영어가 막힐 때 "음..." 하고 멈추는 대신 "To be honest,"나 "Let me think," 한 마디만 먼저 꺼내도 훨씬 유창하게 들립니다!'
        },
        examples: [
            { en: 'To be honest, I am still getting used to speaking English.', ko: '솔직히 말하면, 아직 영어로 말하는 게 익숙해지는 중이에요.' },
            { en: 'Let me think for a second.', ko: '잠시만 생각 좀 해볼게요.' },
            { en: 'To be honest, I was a bit nervous at first.', ko: '솔직히 처음에는 조금 긴장했어요.' },
            { en: 'Actually, this is my first time trying this.', ko: '사실은, 저도 이거 해보는 건 처음이에요.' }
        ],
        quizzes: [
            {
                question: '대화에서 "솔직히 말하면,"이라고 말문을 열 때 쓰는 자연스러운 표현은?',
                hint: '힌트: honest(솔직한)를 활용한 3단어 표현이에요.',
                options: ['To be honest,', 'To be heavy,', 'To be hurry,'],
                answerIndex: 0,
                explanation: '정답은 To be honest,! 원어민이 대화를 부드럽게 시작할 때 가장 많이 쓰는 표현입니다.'
            },
            {
                question: '빈칸에 알맞은 형태는? "I am getting used to ______ English."',
                hint: '힌트: get used to의 to는 전치사이므로 뒤에 -ing가 와요.',
                options: ['speaking', 'speak', 'spoke'],
                answerIndex: 0,
                explanation: '정답은 speaking! [get used to + ~ing]는 "~에 익숙해지다"라는 핵심 패턴입니다.'
            },
            {
                question: '"Let me think for a second."의 자연스러운 뜻은?',
                hint: '힌트: for a second = 잠깐, 1초만',
                options: ['잠시만 생각 좀 해볼게요.', '생각할 시간이 전혀 없어요.', '내 생각은 당신과 완전히 달라요.'],
                answerIndex: 0,
                explanation: '완벽해요! 대답하기 전 시간을 벌 때 쓰는 아주 자연스러운 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-45-reactions',
        title: '45강. [회화] 원어민 리액션 & 맞장구 (That makes sense, No wonder!)',
        sentence: 'That makes sense! No wonder you were so tired.',
        literalMeaning: '그것은 이치에 맞다! 네가 그토록 피곤했던 것이 전혀 놀랍지 않다.',
        naturalMeaning: '말이 되네요(이해가 가요)! 어쩐지 그렇게 피곤해 보이셨군요.',
        words: [
            { word: 'That makes sense!', meaning: '말이 되네요! / 이해가 가요!', desc: '상대방 말에 공감할 때 쓰는 최고 빈출 리액션' },
            { word: 'No wonder', meaning: '어쩐지 ~하더라 / 당연하지', desc: '이유를 듣고 납득할 때 쓰는 감탄 표현' },
            { word: 'you were so tired', meaning: '네가 그렇게 피곤했던 게', desc: '과거 상태 설명' }
        ],
        chunks: [
            { en: 'That makes sense!', ko: '아, 이해가 가요(말이 되네요)!' },
            { en: 'No wonder', ko: '어쩐지 ~하더라' },
            { en: 'you were so tired.', ko: '그렇게 피곤해 보이셨던 게.' }
        ],
        chunkSummary: '아, 이제 이해가 가요! / 어쩐지 그렇게 피곤해 보이셨군요 → 회화의 절반은 듣기와 리액션! 이 두 표현만 써도 대화가 살아납니다.',
        grammarPoints: [
            {
                title: '① That makes sense! (아, 이제 이해가 가요 / 일리가 있네요)',
                content: '상대방의 설명을 듣고 "오, 그렇군요! 납득이 되네요"라고 반응할 때 I understand보다 원어민이 10배 더 많이 쓰는 표현이에요.'
            },
            {
                title: '② No wonder + [주어 + 동사] (어쩐지 ~하더라!)',
                content: '원인을 알고 나서 "어쩐지 그랬구나!"라고 맞장구칠 때 문장 맨 앞에 No wonder만 붙이면 됩니다.\n• **No wonder** you were so tired. (어쩐지 그렇게 피곤하셨군요.)\n• **No wonder** it is so cold today. (어쩐지 오늘 엄청 춥더라니.)'
            }
        ],
        structure: [
            { role: '공감 리액션 1', en: 'That makes sense!', ko: '이해가 가요!' },
            { role: '감탄 연결어', en: 'No wonder', ko: '어쩐지' },
            { role: '납득한 사실', en: 'you were so tired.', ko: '그렇게 피곤하셨군요.' }
        ],
        keyPattern: {
            formula: 'That makes sense! / No wonder + [주어 + 동사].',
            desc: '⭐ 회화 리액션 4대 천왕: ① That makes sense! (이해가 가요) ② No wonder! (어쩐지!) ③ I totally agree. (완전 동의해요) ④ Good for you! (잘됐네요!)'
        },
        examples: [
            { en: 'That makes sense! No wonder you were so tired.', ko: '이해가 가요! 어쩐지 그렇게 피곤해 보이셨군요.' },
            { en: 'Oh, now that makes total sense.', ko: '아, 이제 완전히 이해가 되네요.' },
            { en: 'No wonder the restaurant is always full.', ko: '어쩐지 그 식당에 항상 사람이 꽉 차 있더라니.' },
            { en: 'I totally agree with your idea.', ko: '당신 생각에 전적으로 동의해요.' }
        ],
        quizzes: [
            {
                question: '상대방의 설명을 듣고 "아, 말이 되네요(이해가 가요)!"라고 반응할 때 쓰는 원어민 표현은?',
                hint: '힌트: sense(의미, 이치)를 활용한 3단어 문장이에요.',
                options: ['That makes sense!', 'That makes noise!', 'That makes time!'],
                answerIndex: 0,
                explanation: '정답은 That makes sense!! 일상 대화에서 가장 자주 쓰는 공감 리액션입니다.'
            },
            {
                question: '"어쩐지 오늘 엄청 춥더라니."를 영어로 자연스럽게 시작할 때 쓰는 표현은?',
                hint: '힌트: "전혀 놀랍지 않다 → 어쩐지 ~하더라"라는 뜻의 2단어예요.',
                options: ['No wonder it is so cold today.', 'No problem it is so cold today.', 'No way it is so cold today.'],
                answerIndex: 0,
                explanation: '정답은 No wonder! 이유를 알고 납득할 때 문장 앞에 붙여 씁니다.'
            },
            {
                question: '"I totally agree with you."의 자연스러운 뜻은?',
                hint: '힌트: totally = 완전히, 전적으로 / agree = 동의하다',
                options: ['당신 말에 전적으로 동의해요.', '나는 당신과 전혀 동의할 수 없어요.', '나는 당신의 의견을 아직 못 들었어요.'],
                answerIndex: 0,
                explanation: '완벽해요! 상대방 의견에 강하게 맞장구칠 때 쓰는 핵심 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-46-emotion-to-infinitive',
        title: '46강. [회화] 감정 표현 + to부정사 (I\'m glad to hear that)',
        sentence: 'I am really glad to hear that everything went well.',
        literalMeaning: '모든 것이 잘 진행되었다는 것을 들어서 나는 정말 기쁘다.',
        naturalMeaning: '모든 일이 잘 풀렸다니 정말 기쁘네요.',
        words: [
            { word: 'I am really glad', meaning: '나는 정말 기쁘다', desc: '감정을 나타내는 형용사 (glad, happy, sorry)' },
            { word: 'to hear', meaning: '듣게 되어서', desc: '감정의 원인을 설명하는 to + 동사원형' },
            { word: 'that everything went well', meaning: '모든 일이 잘 풀렸다는 것을', desc: 'go well = 일이 잘 풀리다 (과거형 went well)' }
        ],
        chunks: [
            { en: 'I am really glad', ko: '저는 정말 기뻐요' },
            { en: 'to hear that', ko: '그 소식을 듣게 되어서' },
            { en: 'everything went well.', ko: '모든 일이 잘 풀렸다니.' }
        ],
        chunkSummary: '저는 정말 기뻐요 / 듣게 되어서 / 모든 일이 잘 풀렸다는 것을 → 기쁘다, 유감이다, 놀랍다 등 감정의 이유를 바로 붙이는 필수 패턴이에요!',
        grammarPoints: [
            {
                title: '① 감정 형용사 + to 동사원형 (~해서 기쁘다/유감이다/놀랍다)',
                content: '감정을 나타내는 형용사(glad, happy, sorry, surprised) 뒤에 **to + 동사원형**을 붙이면 "왜 그런 감정을 느끼는지" 바로 설명할 수 있어요.\n• I\'m glad **to meet** you. (만나서 반가워요.)\n• I\'m sorry **to hear** that. (그 말을 들으니 정말 안됐네요/유감이에요.)\n• I was surprised **to see** him there. (거기서 그를 보고 놀랐어요.)'
            },
            {
                title: '② go well (일이 순조롭게 잘 풀리다)',
                content: '• Everything will go well. (모든 일이 잘 풀릴 거예요.)\n• Everything went well. (모든 일이 잘 풀렸어요.)'
            }
        ],
        structure: [
            { role: '감정 표현', en: 'I am really glad', ko: '나는 정말 기쁘다' },
            { role: '감정의 원인 (to부정사)', en: 'to hear', ko: '듣게 되어서' },
            { role: '소식 내용', en: 'that everything went well.', ko: '모든 일이 잘 풀렸다는 것을.' }
        ],
        keyPattern: {
            formula: 'I\'m glad to hear that ~ (기쁘네요) / I\'m sorry to hear that ~ (안됐네요)',
            desc: '⭐ 회화 감정 짝꿍: 좋은 소식엔 "I\'m glad to hear that!", 안타까운 소식엔 "I\'m sorry to hear that." 이 두 문장만 입에 붙여도 따뜻한 대화가 가능해요!'
        },
        examples: [
            { en: 'I am really glad to hear that everything went well.', ko: '모든 일이 잘 풀렸다니 정말 기쁘네요.' },
            { en: 'I am sorry to hear that you are sick.', ko: '아프시다니 정말 안됐네요(유감이에요).' },
            { en: 'I am happy to help you anytime.', ko: '언제든 기꺼이 도와드릴게요.' },
            { en: 'I was surprised to hear the news.', ko: '그 소식을 듣고 깜짝 놀랐어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I am glad to ______ you again." (다시 만나서 반가워요)',
                hint: '힌트: 감정 형용사 뒤의 to 다음에는 동사원형이 와요.',
                options: ['see', 'seeing', 'saw'],
                answerIndex: 0,
                explanation: '정답은 see! [glad to + 동사원형]으로 반가움의 이유를 표현합니다.'
            },
            {
                question: '친구가 "어제 감기에 걸렸어"라고 말했을 때 건네는 가장 자연스러운 위로 표현은?',
                hint: '힌트: 안타까운 소식을 들었을 때 쓰는 표현이에요.',
                options: ['I\'m sorry to hear that.', 'I\'m glad to hear that.', 'I\'m surprised to eat that.'],
                answerIndex: 0,
                explanation: '정답! "I\'m sorry to hear that."은 사과가 아니라 "그 소식을 들으니 참 안됐네요"라는 위로 표현입니다.'
            },
            {
                question: '"Everything went well."의 자연스러운 뜻은?',
                hint: '힌트: go well = 일이 잘 풀리다',
                options: ['모든 일이 잘 풀렸어요.', '모든 것이 사라졌어요.', '모든 일이 아직 시작되지 않았어요.'],
                answerIndex: 0,
                explanation: '완벽해요! go well의 과거형 went well을 써서 모든 일이 순조롭게 잘 되었다는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-47-used-to',
        title: '47강. [회화] 과거의 나와 지금의 나 (used to + 동사원형)',
        sentence: 'I used to be afraid of English, but now I enjoy practicing.',
        literalMeaning: '나는 예전에 영어를 두려워하곤 했지만, 지금은 연습하는 것을 즐긴다.',
        naturalMeaning: '예전에는 영어가 두려웠지만, 지금은 연습하는 게 즐거워요.',
        words: [
            { word: 'I used to be', meaning: '나는 예전에 ~하곤 했다 (지금은 아님)', desc: 'used to + 동사원형 (과거의 습관·상태)' },
            { word: 'afraid of English,', meaning: '영어를 두려워하는,', desc: 'be afraid of = ~를 두려워하다' },
            { word: 'but now', meaning: '하지만 지금은', desc: '과거와 현재의 극적인 대비' },
            { word: 'I enjoy practicing', meaning: '나는 연습하는 것을 즐긴다', desc: 'enjoy + ~ing (~하는 것을 즐기다)' }
        ],
        chunks: [
            { en: 'I used to be afraid of English,', ko: '예전에는 영어가 두려웠지만,' },
            { en: 'but now', ko: '하지만 지금은' },
            { en: 'I enjoy practicing.', ko: '연습하는 것을 즐겨요.' }
        ],
        chunkSummary: '예전에는 영어가 두려웠지만 / 지금은 연습하는 걸 즐겨요 → 과거의 습관이나 상태가 지금과 달라졌음을 보여줄 때 쓰는 원어민 필수 공식이에요!',
        grammarPoints: [
            {
                title: '① used to + 동사원형 (예전에는 ~하곤 했다 / ~였다)',
                content: '과거에는 그랬지만 **지금은 더 이상 그렇지 않을 때** 쓰는 아주 유용한 표현이에요.\n• I **used to** drink three cups of coffee a day. (예전엔 하루에 커피를 세 잔씩 마시곤 했어. → 지금은 안 마심)\n• There **used to** be a small bakery here. (예전엔 여기에 작은 빵집이 있었어.)'
            },
            {
                title: '② enjoy + 동사ing (~하는 것을 즐기다)',
                content: 'enjoy 뒤에는 to부정사가 아니라 반드시 **-ing**가 옵니다!\n• I enjoy **practicing** English. (O) / I enjoy to practice (X)'
            }
        ],
        structure: [
            { role: '과거의 상태 (used to)', en: 'I used to be afraid of English,', ko: '예전엔 영어가 두려웠지만,' },
            { role: '현재의 변화 (but now)', en: 'but now I enjoy practicing.', ko: '지금은 연습하는 걸 즐긴다.' }
        ],
        keyPattern: {
            formula: 'I used to + [동사원형], but now [현재 변화].',
            desc: '⭐ 회화 스토리텔링 치트키: "예전엔 ~했는데, 지금은 달라졌어요"라고 내 경험담을 이야기할 때 이 공식 하나면 원어민처럼 매끄럽게 말할 수 있어요!'
        },
        examples: [
            { en: 'I used to be afraid of English, but now I enjoy practicing.', ko: '예전에는 영어가 두려웠지만, 지금은 연습하는 게 즐거워요.' },
            { en: 'I used to live in Busan when I was young.', ko: '어렸을 때는 부산에 살곤 했어요.' },
            { en: 'She used to have long hair.', ko: '그녀는 예전에 긴 머리를 하고 있었어요.' },
            { en: 'I used to hate waking up early.', ko: '예전에는 일찍 일어나는 걸 정말 싫어했어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "I used to ______ in a small town." (예전에는 작은 마을에 살곤 했다)',
                hint: '힌트: [used to + 동사원형] 규칙을 떠올려 보세요.',
                options: ['live', 'living', 'lived'],
                answerIndex: 0,
                explanation: '정답은 live! 과거의 상태나 습관을 나타내는 used to 뒤에는 동사원형이 옵니다.'
            },
            {
                question: '빈칸에 알맞은 형태는? "Now I really enjoy ______ English."',
                hint: '힌트: 동사 enjoy 뒤에는 -ing 형태가 와요.',
                options: ['studying', 'to study', 'studied'],
                answerIndex: 0,
                explanation: '정답은 studying! [enjoy + ~ing]는 "~하는 것을 즐기다"라는 필수 패턴입니다.'
            },
            {
                question: '"I used to drink a lot of soda."가 내포하는 현재의 상태는?',
                hint: '힌트: used to는 과거와 현재의 대비를 나타내요.',
                options: ['지금은 탄산음료를 예전처럼 많이 마시지 않는다.', '지금도 매일 탄산음료를 아주 많이 마신다.', '앞으로 탄산음료를 많이 마실 예정이다.'],
                answerIndex: 0,
                explanation: '완벽해요! used to는 과거에는 그랬지만 지금은 그렇지 않다는 의미를 담고 있습니다.'
            }
        ]
    },
    {
        id: 'lesson-48-would-you-mind',
        title: '48강. [회화] 정중한 부탁의 정점 (Would you mind + ~ing?)',
        sentence: 'Would you mind speaking a little more slowly?',
        literalMeaning: '조금 더 천천히 말씀하시는 것을 꺼리시겠습니까?',
        naturalMeaning: '실례지만 조금만 더 천천히 말씀해 주시겠어요?',
        words: [
            { word: 'Would you mind', meaning: '~해 주시겠어요? (꺼리시겠어요?)', desc: '가장 정중하고 세련된 부탁 표현' },
            { word: 'speaking', meaning: '말씀하시는 것', desc: 'mind 뒤에는 반드시 동사 + ing!' },
            { word: 'a little more slowly', meaning: '조금 더 천천히', desc: 'more slowly = 더 천천히 (비교급 부사)' }
        ],
        chunks: [
            { en: 'Would you mind', ko: '실례지만 ~해 주시겠어요?' },
            { en: 'speaking', ko: '말씀하시는 것을' },
            { en: 'a little more slowly?', ko: '조금만 더 천천히?' }
        ],
        chunkSummary: '실례지만 ~해 주시겠어요? / 말씀하시는 것을 / 조금만 더 천천히? → 외국인과 대화할 때 말이 너무 빠르면 이 문장 하나로 정중하게 속도를 조절할 수 있어요!',
        grammarPoints: [
            {
                title: '① Would you mind + 동사ing? (실례지만 ~해 주시겠어요?)',
                content: 'mind는 "꺼리다, 싫어하다"라는 뜻이에요. 그래서 "제가 ~하는 걸 부탁드려도 기분 나쁘지 않으실까요?"라는 최고급 정중 요청이 됩니다. 중요한 규칙은 **mind 뒤에 반드시 -ing**가 온다는 점!\n• Would you mind **opening** the window? (창문 좀 열어주시겠어요?)\n• Would you mind **waiting** a moment? (잠시만 기다려 주시겠어요?)'
            },
            {
                title: '② 대답할 때 주의! 승낙할 때는 "Not at all! (전혀 꺼리지 않아요 = 물론이죠!)"',
                content: '• "Would you mind helping me?" → "Not at all! / Of course not!" (전혀요, 기꺼이 도와드릴게요!)'
            }
        ],
        structure: [
            { role: '최고급 정중 요청', en: 'Would you mind', ko: '실례지만 ~해 주시겠어요?' },
            { role: '요청 행동 (~ing)', en: 'speaking', ko: '말씀해 주시는 것을' },
            { role: '부사구', en: 'a little more slowly?', ko: '조금만 더 천천히?' }
        ],
        keyPattern: {
            formula: 'Would you mind + [동사ing]? (실례지만 ~해 주시겠어요?)',
            desc: '⭐ 해외여행·원어민 대화 필수 생존 문장: "Would you mind speaking a little more slowly?" (조금만 더 천천히 말씀해 주시겠어요?)'
        },
        examples: [
            { en: 'Would you mind speaking a little more slowly?', ko: '실례지만 조금만 더 천천히 말씀해 주시겠어요?' },
            { en: 'Would you mind repeating that one more time?', ko: '한 번만 더 다시 말씀해 주시겠어요?' },
            { en: 'Would you mind taking a picture of us?', ko: '실례지만 저희 사진 좀 찍어주시겠어요?' },
            { en: 'Not at all! I\'d be happy to help.', ko: '전혀 꺼리지 않아요(물론이죠)! 기꺼이 도와드릴게요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 동사 형태는? "Would you mind ______ the door?" (문 좀 닫아주시겠어요?)',
                hint: '힌트: 동사 mind 뒤에는 반드시 -ing 형태가 와요.',
                options: ['closing', 'close', 'to close'],
                answerIndex: 0,
                explanation: '정답은 closing! [Would you mind + ~ing?]는 가장 정중한 부탁 표현입니다.'
            },
            {
                question: '"Would you mind helping me?"라는 부탁에 "물론이죠, 기꺼이 도와드릴게요!"라고 승낙하는 대답은?',
                hint: '힌트: mind가 "꺼리다"이므로 "전혀 꺼리지 않아요"라고 답해야 승낙이에요.',
                options: ['Not at all!', 'Yes, I mind.', 'Yes, I hate it.'],
                answerIndex: 0,
                explanation: '정답! "Not at all!(전혀 꺼리지 않아요)"이 정중한 승낙 표현입니다.'
            },
            {
                question: '"Would you mind taking a picture of us?"의 자연스러운 뜻은?',
                hint: '힌트: take a picture = 사진을 찍다',
                options: ['실례지만 저희 사진 좀 찍어주시겠어요?', '저희 사진을 절대 찍지 말아 주세요.', '제가 당신의 사진을 찍어드릴까요?'],
                answerIndex: 0,
                explanation: '완벽해요! 여행지에서 외국인에게 사진을 부탁할 때 최고의 표현입니다.'
            }
        ]
    },
    {
        id: 'lesson-49-so-that',
        title: '49강. [회화] 원인과 결과 연결 (so + 형용사 + that ...)',
        sentence: 'The session was so long that I was completely exhausted.',
        literalMeaning: '그 설명회는 너무 길어서 그 결과 나는 완전히 녹초가 되었다.',
        naturalMeaning: '설명회가 너무 길어서 완전히 녹초가 되었어요.',
        words: [
            { word: 'The session was', meaning: '그 설명회(시간)는 ~였다', desc: '주어 + 과거동사' },
            { word: 'so long', meaning: '너무 길어서', desc: 'so + 형용사/부사 (원인 강조)' },
            { word: 'that', meaning: '그래서 ~하다', desc: '결과를 이어주는 접속사' },
            { word: 'I was completely exhausted', meaning: '나는 완전히 녹초가 되었다', desc: 'completely = 완전히 / exhausted = 기진맥진한' }
        ],
        chunks: [
            { en: 'The session was so long', ko: '설명회가 너무 길어서' },
            { en: 'that', ko: '그 결과' },
            { en: 'I was completely exhausted.', ko: '나는 완전히 녹초가 되었어요.' }
        ],
        chunkSummary: '설명회가 너무 길어서 / 나는 완전히 녹초가 되었어요 → 짧은 두 문장을 하나로 유창하게 이어주는 중급 회화 핵심 연결고리예요!',
        grammarPoints: [
            {
                title: '① so + [형용사/부사] + that + [결과 문장] (너무 ~해서 ...하다)',
                content: '원인과 결과를 한 호흡으로 길게 말하고 싶을 때 쓰는 만능 공식이에요!\n• I was **so** tired **that** I fell asleep right away. (너무 피곤해서 바로 잠들었어요.)\n• The food was **so** delicious **that** I ate too much. (음식이 너무 맛있어서 과식했어요.)'
            },
            {
                title: '② tired(피곤한) 대신 exhausted(완전히 녹초가 된)',
                content: '정말 기진맥진할 정도로 힘들었을 때는 very tired 대신 **exhausted**를 쓰면 원어민처럼 생생한 감정 전달이 됩니다.'
            }
        ],
        structure: [
            { role: '원인 (so + 형용사)', en: 'The session was so long', ko: '설명회가 너무 길어서' },
            { role: '결과 연결 + 문장', en: 'that I was completely exhausted.', ko: '완전히 녹초가 되었다.' }
        ],
        keyPattern: {
            formula: '[주어 + 동사] + so [형용사/부사] that [결과 주어 + 동사].',
            desc: '⭐ 문장 길이 늘리기 비법: "I was tired. I went to bed early." 두 문장을 "I was so tired that I went to bed early." 한 문장으로 합쳐보세요!'
        },
        examples: [
            { en: 'The session was so long that I was completely exhausted.', ko: '설명회가 너무 길어서 완전히 녹초가 되었어요.' },
            { en: 'I was so tired that I went to bed early.', ko: '너무 피곤해서 일찍 잠자리에 들었어요.' },
            { en: 'The movie was so good that I watched it twice.', ko: '영화가 너무 재미있어서 두 번이나 봤어요.' },
            { en: 'She speaks so fast that I can\'t understand her.', ko: '그녀는 너무 빨리 말해서 이해할 수가 없어요.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 짝꿍 단어는? "I was ______ tired that I fell asleep immediately."',
                hint: '힌트: [so + 형용사 + that ~] 공식을 떠올려 보세요.',
                options: ['so', 'too', 'such'],
                answerIndex: 0,
                explanation: '정답은 so! 형용사(tired) 앞에서 "너무 ~해서 ...하다"를 연결할 때는 [so ~ that]을 씁니다.'
            },
            {
                question: '"The movie was so good that I watched it twice."의 자연스러운 뜻은?',
                hint: '힌트: twice = 두 번',
                options: ['영화가 너무 좋아서 두 번이나 봤어요.', '영화가 너무 지루해서 중간에 나왔어요.', '나는 영화를 두 번 볼 시간이 없어요.'],
                answerIndex: 0,
                explanation: '정답! 원인(so good)과 결과(watched it twice)를 자연스럽게 연결한 문장입니다.'
            },
            {
                question: '"기진맥진한, 완전히 녹초가 된"을 뜻하는 고급 형용사는?',
                hint: '힌트: very tired를 한 단어로 줄인 느낌의 단어예요.',
                options: ['exhausted', 'excited', 'expected'],
                answerIndex: 0,
                explanation: '완벽해요! exhausted는 "완전히 녹초가 된"이라는 뜻입니다.'
            }
        ]
    },
    {
        id: 'lesson-50-should-have-pp',
        title: '50강. [회화] 과거의 아쉬움 표현 (should have + p.p. ~했어야 했는데)',
        sentence: 'I should have started earlier, but better late than never!',
        literalMeaning: '나는 더 일찍 시작했어야 했지만, 아예 안 하는 것보다는 늦는 편이 낫다!',
        naturalMeaning: '더 일찍 시작했어야 했는데, 그래도 안 하는 것보단 늦게라도 하는 게 낫죠!',
        words: [
            { word: 'I should have started', meaning: '나는 시작했어야 했는데 (못 해서 아쉽다)', desc: 'should have + 과거분사(p.p.)' },
            { word: 'earlier,', meaning: '더 일찍,', desc: 'early의 비교급' },
            { word: 'but', meaning: '하지만,', desc: '전환 접속사' },
            { word: 'better late than never!', meaning: '안 하는 것보단 늦게라도 하는 게 낫다!', desc: '영어권 최고의 응원 속담' }
        ],
        chunks: [
            { en: 'I should have started earlier,', ko: '더 일찍 시작했어야 했는데,' },
            { en: 'but', ko: '그래도' },
            { en: 'better late than never!', ko: '안 하는 것보단 늦게라도 하는 게 낫죠!' }
        ],
        chunkSummary: '더 일찍 시작했어야 했는데 / 그래도 안 하는 것보단 늦게라도 하는 게 낫죠! → 2027년 영어 회화 목표를 향해 나아가는 당신을 응원하는 50강 피날레 문장입니다!',
        grammarPoints: [
            {
                title: '① should have + 과거분사(p.p.) (~했어야 했는데 · 과거의 후회/아쉬움)',
                content: '과거에 하지 못해서 아쉬운 일을 돌아보며 말할 때 쓰는 핵심 조동사 표현이에요.\n• I **should have studied** harder. (공부를 더 열심히 했어야 했는데.)\n• I **should have brought** an umbrella. (우산을 가져왔어야 했는데.)\n• I **should have gone** to bed earlier. (더 일찍 잤어야 했는데.)'
            },
            {
                title: '② Better late than never! (늦더라도 안 하는 것보다 낫다!)',
                content: '나이나 시기가 늦었다고 느껴질 때 원어민들이 서로를 격려하며 가장 많이 쓰는 명언입니다. 지금 시작하신 여러분의 2027년 영어 회화 도전을 진심으로 응원합니다!'
            }
        ],
        structure: [
            { role: '과거 아쉬움 (should have + p.p.)', en: 'I should have started earlier,', ko: '더 일찍 시작했어야 했는데,' },
            { role: '긍정 전환 속담', en: 'but better late than never!', ko: '안 하는 것보단 늦게라도 하는 게 낫죠!' }
        ],
        keyPattern: {
            formula: 'I should have + [과거분사 p.p.] (~했어야 했는데) / Better late than never!',
            desc: '🎉 50강 완주 축하합니다! ① 매일 5분 원어민 발음 따라 읽기 ② 4번 탭 [말하기 훈련]으로 3초 안에 입으로 내뱉기 ③ 오늘 겪은 일 한 문장씩 노트에 추가하기 — 2027년 유창한 영어 회화 목표를 꼭 이루실 거예요!'
        },
        examples: [
            { en: 'I should have started earlier, but better late than never!', ko: '더 일찍 시작했어야 했는데, 그래도 안 하는 것보단 늦게라도 하는 게 낫죠!' },
            { en: 'I should have brought my umbrella today.', ko: '오늘 우산을 가져왔어야 했는데 (안 가져와서 아쉽네요).' },
            { en: 'I should have called you first.', ko: '내가 너에게 먼저 전화했어야 했는데.' },
            { en: 'You should have seen that movie with us.', ko: '너도 우리랑 그 영화를 같이 봤어야 했는데.' }
        ],
        quizzes: [
            {
                question: '빈칸에 알맞은 형태는? "I should have ______ an umbrella." (우산을 가져왔어야 했는데)',
                hint: '힌트: [should have + 과거분사(p.p.)] 공식이에요. bring의 과거분사는?',
                options: ['brought', 'bring', 'bringing'],
                answerIndex: 0,
                explanation: '정답은 brought! [should have + p.p.]는 과거에 하지 못해 아쉬운 일을 표현합니다.'
            },
            {
                question: '"Better late than never!"의 의미로 가장 알맞은 것은?',
                hint: '힌트: late(늦은)가 never(전혀 안 함)보다 better(더 낫다)',
                options: ['안 하는 것보다는 늦게라도 하는 게 낫다!', '늦을 바에는 아예 시작하지 않는 게 낫다.', '일찍 시작하는 사람은 절대 늦지 않는다.'],
                answerIndex: 0,
                explanation: '정답! 무언가를 시작하기에 늦었다고 생각될 때 용기를 주는 최고의 영어 표현입니다.'
            },
            {
                question: '"I should have gone to bed earlier."의 자연스러운 뜻은?',
                hint: '힌트: gone = go의 과거분사, earlier = 더 일찍',
                options: ['더 일찍 잠자리에 들었어야 했는데.', '나는 어제 너무 일찍 자버렸다.', '오늘 밤에는 더 일찍 잘 예정이다.'],
                answerIndex: 0,
                explanation: '완벽해요! 과거에 일찍 자지 못해 아쉽다는 뜻입니다.'
            }
        ]
    }
];
