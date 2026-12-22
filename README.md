# Wedding Invitation — 모바일 청첩장

PC와 모바일에서 사진과 초대 문구를 다르게 배치하는 반응형 청첩장입니다.
예식은 **2027년 6월 12일 토요일 오전 11시 (Asia/Seoul)**로 설정되어 있습니다.

## 내용 수정

`wedding-config.js`에서 신랑·신부 이름, 날짜, 예식장, 홀, 주소, 지도 URL, 교통 안내를 수정하세요. 현재 신랑 노지성, 신부 이지연, 예식장 엘리에나 호텔 서울 강남으로 설정되어 있습니다. 홀과 층수는 확인 후 추가할 수 있습니다. 첫 화면은 AI 화보 `assets/garden-tall.webp`(모바일)와 `assets/garden-wide.webp`(PC)를 화면 전체에 표시합니다. 사용자가 제공한 `assets/wedding-portrait.jpg`는 사진첩에 있습니다. 연락처와 계좌는 사용자가 요청한 디자인 확인용 예시이며 `example: true`로 표시합니다. 실제 정보로 바꾸고 `example: false`로 변경하면 전화·문자 링크가 활성화됩니다. 계좌 복사는 예시 상태에서도 가능합니다.

예식장 주소: 서울특별시 강남구 논현로 645. 주소 확인 출처: [강남구 관광안내 책자](https://visitgangnam.net/images/guidebooks/gangnam-guide-2025.pdf).

- 두 사람의 영문 이름, 소개글과 화보 네 장씩은 `wedding-config.js`의 `profiles`에서 수정합니다. 현재 소개 화보는 AI로 제작했으며 기존 사진첩과 분리되어 있습니다.
- 날짜를 바꾸면 달력·디데이·일정 저장이 함께 갱신됩니다.
- 링크 미리보기는 JavaScript를 실행하지 않는 서비스가 많으므로 `index.html`의 title, description, Open Graph 문구와 기본 날짜도 함께 수정하세요.
- 디자인 색상과 글꼴은 `tokens.css`에 모았습니다.
- 이름·주소 등 소스 내용은 공개 GitHub 저장소 및 Pages에서 누구나 볼 수 있습니다.

## 로컬 실행

```sh
npm run dev
```

http://127.0.0.1:4173 에서 확인합니다. Node.js 22와 Python 3가 있으면 되며 npm 설치 과정은 필요 없습니다.

```sh
npm test
npm run build
```

빌드 결과는 `dist/`입니다. 상대 경로를 사용하여 GitHub Pages 저장소 하위 경로에서도 동작합니다.

## GitHub Pages

GitHub 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정합니다. `main` 브랜치에 push하면 `.github/workflows/pages.yml`이 테스트와 빌드를 거쳐 배포합니다. 사이트 파일만 배포하며 테스트 및 개발 파일은 배포하지 않습니다.

공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## 디자인

표지의 건축 풍경과 반지, 테이블은 AI로 만든 연출 이미지입니다. 실제 예식장 안내는 wedding-config.js에서 관리합니다. 영문 서체 Stack Sans Headline 및 Italianno의 라이선스는 assets/fonts에 있습니다.

### 스크롤 연출

`scroll-motion.js`가 스크롤 진행도를 CSS 변수로 전달하고, 움직임의 모양과 세기는 `styles.css`의 `Scroll story` 구역에서 정합니다. 기기에서 ‘동작 줄이기’를 켜면 모든 연출이 꺼지고 완성된 화면이 바로 보입니다.

## 사진·영상 앨범

[관리자 화면](https://generobam.github.io/marry/admin.html)의 **청첩장 사진첩**에서 사진·영상을 선택하고 설명을 적은 뒤 **청첩장에 게시하기**를 누르세요. 추가 배포 없이 방문자가 청첩장을 새로 열면 사진첩에 표시됩니다. 사진은 JPG/PNG/WEBP 최대 8MB, 영상은 MP4/WEBM 최대 50MB입니다. 관리자만 게시·설명 수정·삭제할 수 있으며 게시된 파일은 공개됩니다. 하객 사진 업로드 기능은 없습니다.

현재 제공받은 기본 사진 한 장 뒤에 업로드 순서대로 추가됩니다. 기본 사진과 파일 기반 영상은 `assets/album/` 및 `album-config.js`에서도 관리할 수 있습니다. 파일 기반 항목은 아래처럼 추가한 뒤 배포하세요.

```js
{ type: 'image', src: './assets/album/photo-02.jpg', alt: '사진 설명', caption: '함께한 날' },
{ type: 'video', src: './assets/album/film.mp4', poster: './assets/album/film-cover.jpg', caption: '우리의 영상' },
```

사진·영상을 누르면 크게 열립니다. 사진 확대, 이전·다음 버튼, 좌우 방향키, 모바일 좌우 스와이프를 지원합니다. 사진이 한 장일 때 이동 버튼은 비활성화됩니다. 영상은 자동 재생하지 않으며 이동하거나 닫으면 정지합니다. 모바일 호환성을 위해 MP4(H.264/AAC)를 권장하며 필요하면 `captions`에 한국어 WebVTT 자막 경로를 지정할 수 있습니다.

## 기타 기능

한국 시간 기준 카운트다운, 달력, ICS 일정 다운로드, 네이티브 공유 또는 링크 복사, 주소 복사 및 지도 링크를 제공합니다. 예식 시간은 사진 아래와 날짜 안내에 ‘오전 11:00’ 형식으로 표시합니다. Google Fonts 글꼴과 Google Maps 삽입 지도를 외부에서 불러옵니다. 지도 아래에는 네이버지도·카카오맵 링크도 제공합니다.

## 참여 기능과 관리 화면

- 공개 축하 방명록: 받는 사람 선택, 최근 3개/더 보기, 작성 비밀번호로 삭제, 관리자 숨김/삭제.
- 비공개 참석 응답: 신랑·신부 측, 참석/불참/미정, 본인 포함 인원, 식사 인원, 메모. 응답번호와 비밀번호로 수정.
- 관리자 사진첩: 사진·영상 게시, 설명 수정, 삭제. 게시 즉시 청첩장 공개 앨범에서 조회.
- `/admin.html`: 관리자 로그인, 참석 인원 집계, CSV 내보내기, 글 관리, 사진첩 게시/수정/삭제. 로그인 토큰은 메모리에만 보관하며 만료 시 화면을 비움.

**Supabase 서울 리전의 실제 저장 서비스에 연결되어 있습니다.** 방명록·참석 응답·사진첩은 서버에 저장되며 다른 기기에서도 확인할 수 있습니다. 관리자 화면은 [admin.html](https://generobam.github.io/marry/admin.html)에서 직접 생성한 관리자 계정으로 로그인하세요. 공개 회원가입은 차단되어 있습니다. 운영 및 새 프로젝트 연결은 [설정 안내](BACKEND_SETUP.md)를 참고하세요. GitHub Pages에는 화면 파일과 공개 연결 키만 배포하며 `supabase/`, 테스트, 비밀 환경 변수는 포함하지 않습니다.

## 교통 안내

`wedding-config.js`의 `travelGuide`에서 자동차·지하철·버스·도보 안내를 수정합니다. 2026-10-22 기준 [와이즈웨딩](https://app.wisewedding.co.kr/weddinghall/weddinghall_share.asp?code=1366) 및 [라인테크시스템의 호텔 행사 교통 안내](https://linetek.co.kr/?lang=kr&mId=124&mode=view)를 교차 확인했습니다. 호텔 공식 홈페이지는 조회 시 열리지 않았습니다. 주차 무료 시간은 자료마다 달라 확정값을 게시하지 않았습니다. 예식 전 호텔 확인 후 주차 조건과 변경된 버스 노선을 갱신하세요.
