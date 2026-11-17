# KALE Riders 브랜드 기준

사용자가 2026-10-23에 확인한 명칭과 의미. 이후 소개 문구나 브랜드 표기가 필요할 때 이 내용을 기준으로 사용한다.

- 명칭: **KALE Riders** (케일 라이더스)
- 공식 도메인: **kaleriders.com** — https://kaleriders.com/
- 공식 문의 메일 및 홈페이지 문의 수신처: **hello@kaleriders.com**
- KALE의 풀네임: **KOLs, Authenticity, Loyalty & Engagement**
- KALE의 의미: **진정성 있는 참여를 오래가는 팬 관계로 이어가다.**
- Riders의 출발점: 해외에 있는 프로젝트를 한국으로 가져오고 연결한다.
- 다듬은 소개: **해외 프로젝트가 한국에 뿌리내리고, 오래가는 팬 관계를 만들 때까지 함께 달리는 팀.**

Riders의 설명은 사전적 번역이 아닌 이름에 담은 브랜드 이야기다. 필요한 맥락에서 사용하며, 모든 화면에 같은 설명을 반복해서 넣지는 않는다.

## 작업 기준

- 이 저장소 `kang88xx/kaleriders`가 실제 운영 소스이며 Vercel의 `kaleriders` 프로젝트에 연결되어 있다.

- 이후 홈페이지 개발은 **https://kaleriders.com/**의 현재 디자인과 소스를 기준으로 한다.
- `kaky/`와 `http://127.0.0.1:4174/#brand`의 이전 프로토타입은 사용자가 제외한 작업이다. 그 레이아웃이나 변경 사항을 운영 사이트에 그대로 이식하지 않는다.
- 현재 레퍼런스 로고 작업은 Renaiss를 제외한다. 나머지 브랜드는 공식 출처의 원본 로고를 사용하고, 파일과 출처를 함께 기록한다.
- 홈페이지 미리보기와 화면 검수는 사용자가 선호하는 **Google Chrome**에서 진행한다.
## 브랜드 색상

2026-11-15에 사용자가 첫 공유 썸네일(`kale-riders-social-en-v1.png`)의 색을 기준으로 정했다. 그 전에는 자료마다 색이 달랐다(잎 심볼 `#0029c3`/`#90c909`, 로고 `#0033b5`/`#8db80d`, 홈페이지 `#254ad8`). 로고, 썸네일, 홈페이지와 이후 만드는 모든 자료에 아래 색을 쓴다.

- 파랑: **`#013DD6`** (글자, 선, 잎 테두리, 로고 글자)
- 초록: **`#A3E816`** (잎, 강조 점)
- 배경: **`#FCFBF9`** (2026-11-17에 사용자가 홈페이지 배경을 더 밝게 해 달라고 요청해 시안 두 가지 중 더 밝은 쪽(시안 B)을 골랐다. 그 전 크림은 `#F4F3EB`이고, 공유 이미지에는 예전 크림이 남아 있다.)
- 연한 라임(면 강조용 보조색): `#C8F173` (새 초록의 연한 톤, 예전 `#D8EE7A`)
- 옅은 파랑(그림 속 보조색): `#ABC1F2` (예전 `#B8C6F3`)
- 진한 파랑(본문 글자, 누름 상태): `#0132B1`

잎 심볼(`favicon-kale-rider.png`, `kale-leaf-128.png`), 로고(`kale-riders-logo-transparent.png`, 흰 배경 `kale-riders-logo.png`), 이름표 리본 세 장(`assets/ribbons/`)은 원본 그림을 그대로 두고 색만 위 값으로 옮겼다. 연한 라임과 옅은 파랑은 사용자가 시안 두 가지 중 은은한 쪽(시안 A)을 골랐다. 살구색(`#E8B58D`)과 팀 사진·PFP는 바꾸지 않았다.

## 영문 외부 표기 및 심볼

- 브라우저 탭 제목과 검색·링크 공유 제목/설명은 화면 언어와 무관하게 영문으로 유지한다.
- 영문 탭 제목: **KALE Riders | Your Local Partner in Korea**.
- 공유 이미지: `public/assets/kale-riders-social-en-v3.png` (1200 × 630, 2026-11-15부터 브랜드 색상 적용). 로고와 영문 헤드라인 두 줄(Global projects. Local connections.)만 넣는다. 2026-11-13에 사용자가 썸네일 글자를 줄여 달라고 요청했다.
- 공유 설명: **KOL campaigns, community management, meetups, press and airdrops for global projects entering Korea.**
- Google 계정 프로필은 배경이 투명한 기존 leaf 심볼 `favicon-kale-rider.png`를 사용한다. Gmail 서명은 영문으로만 구성한다.
- 영문 브랜드 의미: **Turning authentic engagement into lasting fan relationships.**
- Buidlpad는 공식 홈페이지 헤더에서 추출한 원본 가로형 SVG를 사용한다. 추출 근거와 해시는 `reference-logo-sources.json`에 기록한다.
