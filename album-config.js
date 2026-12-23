// 파일을 assets/album/에 넣고 여기에 순서대로 추가하면 앨범에 표시됩니다.
// 사진: { type: 'image', src: './assets/album/photo-02.jpg', alt: '사진 설명', caption: '함께한 순간' }
// 영상: { type: 'video', src: './assets/album/film.mp4', poster: './assets/album/film-cover.jpg', caption: '우리의 영상' }
// 영상 자막(선택): captions: './assets/album/film-ko.vtt'
export const album = [
  {
    type: 'image',
    src: './assets/studio.webp',
    alt: '아이보리 슈트에 베일을 쓴 이지연과 블랙 슈트를 입은 노지성의 AI 화보',
    caption: '우리, 함께',
  },
  {
    type: 'image',
    src: './assets/wedding-portrait.jpg',
    alt: '웨딩드레스와 턱시도를 입고 함께 선 이지연과 노지성',
    caption: '우리의 첫 번째 장',
  },
];
