// ==========================================
// [Part 2] 장소·공간 고급 묘사 마스터 (20~30강)
// ==========================================
window.INITIAL_LESSONS = window.INITIAL_LESSONS || [];
window.INITIAL_LESSONS.push(
    {
        id: 'lesson-20',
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
        id: 'lesson-21',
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
        id: 'lesson-22',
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
        id: 'lesson-23',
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
        id: 'lesson-24',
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
        id: 'lesson-25',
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
        id: 'lesson-26',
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
        id: 'lesson-27',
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
        id: 'lesson-28',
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
        id: 'lesson-29',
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
        id: 'lesson-30',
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
    }
);
