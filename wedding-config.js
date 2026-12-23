// 이름과 장소가 정해지면 이 파일만 수정하세요. 빈 값은 준비 중으로 표시합니다.
export const wedding = {
  groom: "노지성",
  bride: "이지연",
  profiles: {
    bride: {
      english: "Jiyeon",
      bio: `안녕하세요, 신부 이지연입니다.

지성 씨와 함께 나이 든 모습을 상상해 봐요. 저녁을 먹고 나란히 산책하다가, 할 말이 남아서 한 바퀴 더 걷는 두 사람이면 좋겠어요.

우리의 첫걸음에 함께해 주셔서 고맙습니다.`,
      photos: [
        ["./assets/profiles/bride-suit.webp", "나뭇잎 그림자 앞에 아이보리 슈트를 입고 선 신부"],
        ["./assets/profiles/bride-1.webp", "리본으로 묶은 흰 꽃다발"],
        ["./assets/profiles/bride-veil.webp", "긴 베일을 흩날리는 신부의 흑백 옆모습"],
        ["./assets/profiles/bride-garden.webp", "올리브 정원에서 뒤돌아보는 신부"],
      ],
    },
    groom: {
      english: "Jiseong",
      bio: `반갑습니다, 신랑 노지성입니다.

앞으로 지연 씨에게 가장 자주 하고 싶은 말은 “오늘 어땠어?”입니다. 무슨 대답이 돌아오든, 하던 일을 내려놓고 끝까지 듣는 남편이 되고 싶습니다.

예식 날엔 제가 먼저 반갑게 인사드릴게요.`,
      photos: [
        ["./assets/profiles/groom-suit.webp", "나뭇잎 그림자 앞에 블랙 슈트를 입고 선 신랑"],
        ["./assets/profiles/groom-1.webp", "나무 탁자 위의 부토니에와 커프스 단추"],
        ["./assets/profiles/groom-cuff.webp", "소매를 매만지는 신랑의 흑백 옆모습"],
        ["./assets/profiles/groom-garden.webp", "올리브 정원에 선 신랑"],
      ],
    },
  },
  date: "2027-06-12T11:00:00+09:00",
  venue: "엘리에나 호텔 서울 강남",
  hall: "",
  address: "서울특별시 강남구 논현로 645",
  mapUrl: "",
  transport: "",
  contacts: [
    { label: "신랑", name: "노지성", phone: "010-0000-0000", example: true },
    { label: "신부", name: "이지연", phone: "010-0000-0000", example: true },
  ],
  accounts: [
    { side: "신랑 측", bank: "예시은행", owner: "노지성", number: "000-0000-000000", example: true },
    { side: "신부 측", bank: "예시은행", owner: "이지연", number: "111-1111-111111", example: true },
  ],
  travelGuide: [
    { title: "자동차", lines: ["내비게이션에 ‘엘리에나 호텔’ 또는 ‘서울 강남구 논현로 645’를 입력해 주세요.", "호텔 도착 후 주차 안내에 따라 입차해 주세요. 무료 주차 시간과 발렛 비용은 호텔에 확인해 주세요."] },
    { title: "지하철", lines: ["7호선 학동역 4번 출구 · 도보 약 4분", "9호선 언주역 2번 출구 · 도보 약 6~7분"] },
    { title: "버스", lines: ["‘논현동고개’ 정류장에서 내려 주세요.", "23-119 정류장: 147 · 241 · 463 · 3412 · 4211번, 하차 후 도보 약 130m.", "23-146 정류장: 147 · 463 · 4211번, 호텔 맞은편에서 하차 후 도보 약 140m. 횡단보도를 이용해 주세요."] },
    { title: "도보", lines: ["학동역 4번 출구 또는 언주역 2번 출구에서 호텔까지 걸어오실 수 있어요.", "처음 오시는 분은 지도 앱에서 ‘엘리에나 호텔’을 목적지로 선택하고 도보 길찾기를 이용해 주세요."] },
  ],
};
