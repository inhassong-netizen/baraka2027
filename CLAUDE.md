# 바라카작은도서관 웹사이트 — 먼저 읽을 것

Claude Code가 새 대화를 시작하면 이 파일을 자동으로 읽습니다. 프로젝트를 이어가기 전에 이 파일을 끝까지 읽으세요.
마지막 정리: 2026-12-13

## 한 줄 요약
이주배경 엄마와 아이들을 돕는 **바라카작은도서관**(서울 종로구 창신동)의 새 웹사이트입니다. 기존 사이트는 Weebly로 만든 www.barakakorea.com입니다.
**GitHub Pages**에서 돌아가는 정적 사이트로 만들었고, 결제는 이렇게 나눕니다.
- 국내 구매: **아임웹** 쇼핑몰로 연결
- 해외 구매: 사이트 안의 **PayPal** 결제창

- 배포 주소: https://inhassong-netizen.github.io/baraka2027/
- 저장소: https://github.com/inhassong-netizen/baraka2027 (Public, `main` 브랜치 → Pages `/ (root)`)
- 사용자는 한국어로 소통합니다. 비개발자 직원도 관리할 수 있게 만드는 것이 목표입니다.

## 파일 구조
```
index.html / about.html / programs.html / shop.html / support.html   페이지 5개
assets/js/config.js    연락처, 사업자정보, 아임웹 주소(shopUrl), PayPal 설정, 사진 경로(imgBase)
data/products.js       상품 목록 (상품 추가는 여기서. 형식은 파일 상단 주석에 있음)
assets/js/main.js      공통 헤더·푸터를 JS로 넣음, 다크 모드, 서울 시각, data-img 사진 로딩
assets/js/shop.js      상품 그리드 렌더링, 분류·정렬, PayPal 결제창 (홈 미리보기는 data-limit="4")
assets/css/style.css   디자인 전체 (토큰은 :root, 다크 모드는 [data-theme="dark"])
assets/img/photos/     활동 사진 14장 (기존 Weebly 사이트에서 옮겨 옴)
assets/img/product-*.svg  상품 임시 그림 (실제 사진으로 바꿔야 함)
docs/DESIGN.md         디자인 기준: 레퍼런스 분석, 색·글꼴 토큰, AI티 줄이기 규칙
README.md              직원용 운영 가이드 (상품 추가, 배포, 도메인, 아임웹·PayPal 설정)
tools/serve.ps1        로컬 미리보기 서버 (포트 8765)
.claude/launch.json    미리보기 서버 실행 설정 (preview_start "baraka-preview")
.claude/skills/        frontend-design, korean-humanizer, site-design-replication
```
- 헤더와 푸터는 각 HTML에 직접 쓰지 않고 `main.js`가 `#site-header`, `#site-footer`에 넣습니다. 메뉴를 바꾸려면 `main.js`의 `NAV`만 고칩니다.
- 각 페이지 `<head>`에는 다크 모드 깜빡임을 막는 한 줄짜리 인라인 스크립트가 있습니다.
- 빌드 과정은 없습니다. 순수 HTML/CSS/JS이고, `fetch`를 쓰지 않아 파일을 직접 열어도 데이터가 나옵니다.

## 지금까지 정한 것 (다시 묻지 말 것)
- **호스팅:** GitHub Pages가 메인입니다.
- **결제:** 국내는 아임웹, 해외는 PayPal입니다. 아임웹 주소(`shopUrl`)는 아직 가짜 값 `https://shop.barakakorea.com`입니다. 계획은 `shop.barakakorea.com` 서브도메인을 아임웹에 연결하는 것입니다.
- **PayPal 방식:** 서버 없이 JS SDK의 `actions.order.create`로 결제 금액을 만듭니다.
  - 브라우저에서 금액을 만들기 때문에 조작 위험이 있습니다. 그래서 README에 "발송 전 PayPal 대시보드에서 금액 확인"을 안내했습니다.
  - `paypal.clientId`가 비어 있으면 결제 버튼 대신 이메일 주문 안내가 나옵니다.
  - 해외 배송비는 주문 1건당 고정 `intlShippingUsd: 15`입니다.
- **밀키트(식품):** 해외 판매를 막아 두었습니다(`international: false`). 나라마다 식품 수입 규정이 다르기 때문입니다.
- **디자인:**
  - smcc.co에서 가져온 것: 거대한 타이포그래피, 섹션별 색 띠, 펼침 목록, 다크 모드, 서울 시각
  - davida.co.kr에서 가져온 것: 숍 그리드
  - 바라카의 정체성: 창신동 봉제골목. 코발트 실 색 `#2340D8`, 패턴지 배경 `#F1F1EC`, 바늘땀 점선 `.stitch`, 제목 글꼴 Black Han Sans, 본문 글꼴 Pretendard
  - 레퍼런스의 코드와 이미지는 복사하지 않았습니다. 토큰과 구조만 참고했습니다.
- **AI티 줄이기 규칙** (docs/DESIGN.md §3):
  - 영문 대문자 라벨, `A · B` 가운뎃점 나열, 이모지 아이콘, 버튼 끝 `→`, 고정폭 글꼴 라벨을 쓰지 않습니다.
  - 제목에서 한 단어만 색을 바꾸지 않습니다.
  - 번호는 실제 순서가 있을 때만 붙입니다.
  - 애니메이션은 히어로 한 번만 씁니다.
- **문구:** 합니다체로 씁니다. 기존 사이트에 없는 사실(숫자, 성과, 날짜)은 만들어 넣지 않습니다. 새 한국어 문구는 `korean-humanizer` 스킬 기준으로 다듬습니다.
- **커밋 작성자:** git user.name은 `Baraka`, user.email은 사용자 이메일입니다(저장소 로컬 설정).

## 남은 일 (우선순위 순)
1. **barakakorea.com 도메인 연결.** 도메인을 어느 업체가 관리하는지 사용자에게 물어봐야 합니다.
   - DNS: `www`는 CNAME `inhassong-netizen.github.io`, 루트는 A 레코드 185.199.108–111.153
   - Pages 설정의 Custom domain 칸에 입력하면 저장소에 `CNAME` 파일이 생깁니다. 그다음 HTTPS를 켭니다.
   - `shop` 서브도메인은 아임웹으로 연결합니다.
2. **아임웹 쇼핑몰 개설과 PG 신청.** 사용자가 직접 해야 합니다. 개설 후 `config.js`의 `shopUrl`과 각 상품의 `imwebUrl`을 채웁니다.
3. **PayPal 비즈니스 계정.** Sandbox Client ID로 먼저 시험하고, 확인되면 Live Client ID로 바꿉니다.
4. **필수 정보 받기.** 사업자등록번호, 통신판매업 신고번호, 정확한 상호(푸터에 법적으로 꼭 표시해야 함), 후원 계좌(`support.html`), SNS 주소(`config.sns`)
5. **이태원라볶이 밀키트 정보.** 가격, 사진, 설명이 필요합니다. 네이버 스마트스토어는 자동 수집이 차단되어 있으니 사용자에게 붙여넣기나 캡처를 부탁해야 합니다.
6. **상품 임시 이미지 교체.** 파우치와 에코백은 예시 상품(`comingSoon: true`)입니다. 실제 상품이 정해지면 교체하거나 삭제합니다.
7. **기존 사이트 정보 확인.**
   - 두 번째 전화번호 `010-55631-2507`은 자릿수가 이상합니다. 그래서 사이트에는 넣지 않았습니다.
   - 인사말 전문을 쓸지 정해야 합니다. 지금은 요약본입니다.

## 작업 방법과 함정
- **미리보기:** `preview_start` 이름 `baraka-preview`를 쓰거나, `tools/serve.ps1`을 실행한 뒤 http://localhost:8765 로 접속합니다.
  - 이 PC에는 Python과 Node가 없습니다. `python`은 Windows 스토어 연결 파일일 뿐입니다.
  - 앱의 파일 미리보기(file://, data:)에서는 상대 경로 JS가 실행되지 않아 헤더가 비어 보입니다. 꼭 서버로 확인하세요.
- **git:** Git 2.56을 2026-12-13에 winget으로 설치했습니다.
  - 이미 열려 있던 셸에서는 PATH에 없을 수 있습니다. 그때는 `$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")`를 먼저 실행합니다.
  - GitHub 로그인 정보가 Git Credential Manager에 저장되어 있어서 `git push origin main`이 바로 됩니다. 실패하면 사용자 터미널(run_in_terminal)에서 실행하고, 브라우저 로그인은 사용자가 직접 합니다.
- **배포:** `main`에 push하면 1~2분 안에 Pages에 반영됩니다.
  - 브라우저가 옛 JS를 캐시로 보여줄 수 있습니다. 확인할 때는 `fetch(url, {cache:'reload'})` 후 새로고침하세요.
- **GitHub 웹 설정:** 앱의 브라우저 창에 사용자가 로그인해 둔 상태입니다. 설정을 바꾸기 전에는 사용자에게 확인을 받습니다.
- **차단된 사이트:** 네이버 스마트스토어(smartstore.naver.com)는 WebFetch와 브라우저 창 모두 차단됩니다.
- **스킬:**
  - 디자인을 바꿀 때는 `frontend-design`을 먼저 읽습니다.
  - 한국어 문구를 쓸 때는 `korean-humanizer`를 씁니다. 교정 전에 `references/ko-ai-signals.md`를 읽어야 합니다.
  - 새 레퍼런스를 분석할 때는 `site-design-replication`을 씁니다. 토큰만 뽑고 코드·이미지·문구는 복사하지 않습니다.
- **수정 후 확인:** PC(1280px)와 모바일(375px), 다크 모드를 모두 봅니다. 콘솔 오류도 확인합니다.

## 참고 링크
- 기존 사이트: https://www.barakakorea.com (Weebly. 연혁, 팀, 미션 원문이 있음)
- 스마트스토어: https://smartstore.naver.com/rabboggikit/products/4588283085 (자동 접근 차단)
- 디자인 레퍼런스: https://smcc.co/ , https://davida.co.kr/category/bags/49/
