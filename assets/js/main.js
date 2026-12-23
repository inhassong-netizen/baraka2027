/* 공통 헤더·푸터·다크 모드. cta: true 인 메뉴는 테두리 버튼으로 보입니다. 메뉴를 바꾸려면 NAV 배열만 고치세요. */
(function () {
  var S = window.SITE || {};
  var NAV = [
    { href: "about.html", label: "소개" },
    { href: "programs.html", label: "교실" },
    { href: "stories.html", label: "이야기" },
    { href: "shop.html", label: "후원 가게" },
    { href: "support.html", label: "후원하기", cta: true }
  ];

  /* 다크 모드: 저장된 선택 → 없으면 기기 설정 */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var theme = saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  /* 로고: 전체 그림은 assets/img/logo.png, 메뉴에는 아랍어 부분(logo-mark.png)만 씁니다 */
  var LOGO = '<img src="assets/img/logo-mark.png" alt="" width="180" height="103">';

  var SNS = S.sns || {};
  var IG_ICON = '<svg class="ig" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".7" fill="currentColor"/></svg>';

  var here = location.pathname.split("/").pop() || "index.html";

  /* 키보드 사용자를 위한 '본문 바로가기' 링크 */
  var main = document.querySelector("main");
  if (main) {
    if (!main.id) main.id = "main";
    main.setAttribute("tabindex", "-1");
    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#" + main.id;
    skip.textContent = "본문 바로가기";
    document.body.insertBefore(skip, document.body.firstChild);
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="바라카작은도서관 홈">' + LOGO + "<b>바라카작은도서관</b></a>" +
      '<nav class="nav" id="nav" aria-label="주 메뉴">' +
      NAV.map(function (n) {
        return '<a' + (n.cta ? ' class="nav-cta"' : "") + ' href="' + n.href + '"' + (here === n.href ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
      }).join("") +
      (SNS.smartstore ? '<a class="nav-sns nav-buy" href="' + SNS.smartstore + '" target="_blank" rel="noopener">구매하기</a>' : "") +
      (SNS.instagram ? '<a class="nav-sns nav-ig" href="' + SNS.instagram + '" target="_blank" rel="noopener">' + IG_ICON + "<span>인스타그램</span></a>" : "") +
      "</nav>" +
      '<div class="header-tools">' +
      '<button class="theme-btn" type="button"></button>' +
      "</div>" +
      '<button class="menu-btn" type="button" aria-controls="nav" aria-expanded="false">메뉴</button>' +
      "</div>";

    var nav = header.querySelector(".nav");
    var menuBtn = header.querySelector(".menu-btn");
    function setMenu(open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open);
      menuBtn.textContent = open ? "닫기" : "메뉴";
    }
    menuBtn.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });
    /* Esc로 모바일 메뉴 닫기 */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });

    var themeBtn = header.querySelector(".theme-btn");
    function paintThemeBtn() { themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "밝게 보기" : "어둡게 보기"; }
    paintThemeBtn();
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paintThemeBtn();
    });

  }

  /* data-sns="smartstore" 처럼 적은 링크는 config.js 의 sns 주소를 따릅니다 */
  document.querySelectorAll("a[data-sns]").forEach(function (a) {
    var k = a.getAttribute("data-sns");
    if (SNS[k]) a.href = SNS[k];
    if (k === "instagram") a.insertAdjacentHTML("afterbegin", IG_ICON);
  });

  var footer = document.getElementById("site-footer");
  if (footer) {
    var c = S.contact || {}, b = S.business || {}, sns = S.sns || {};
    var snsLinks = [
      sns.blog && '<li><a href="' + sns.blog + '" target="_blank" rel="noopener">블로그</a></li>',
      sns.kakao && '<li><a href="' + sns.kakao + '" target="_blank" rel="noopener">카카오톡 채널</a></li>'
    ].filter(Boolean).join("");
    var socialBtns = '<div class="actions">' +
      (sns.smartstore ? '<a class="btn btn-naver" href="' + sns.smartstore + '" target="_blank" rel="noopener">네이버 스마트스토어</a>' : "") +
      (sns.instagram ? '<a class="btn btn-ghost" href="' + sns.instagram + '" target="_blank" rel="noopener">' + IG_ICON + "인스타그램</a>" : "") + "</div>";
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap">' +
      '<h2 class="sr-only">사이트 정보</h2>' +
      '<div class="cols">' +
      '<div><h3><img class="footer-logo" src="assets/img/logo.png" alt="' + S.fullName + '" width="607" height="150"></h3><p>' + (S.tagline || "") + "</p><p>" + c.address + "</p><p>" + c.addressEn + "</p>" + socialBtns + "</div>" +
      "<div><h3>둘러보기</h3><ul>" +
      NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
      "</ul></div>" +
      "<div><h3>연락하기</h3><ul>" +
      '<li><a href="tel:' + c.phone + '">' + c.phone + "</a></li>" +
      '<li><a href="mailto:' + c.email + '">' + c.email + "</a></li>" + snsLinks +
      "</ul></div></div>" +
      '<div class="biz">' +
      "<span>상호 " + b.company + "</span><span>대표 " + b.ceo + "</span>" +
      "<span>사업자등록번호 " + b.bizNo + "</span><span>통신판매업신고 " + b.mailOrderNo + "</span>" +
      "<span>개인정보보호책임자 " + b.privacyOfficer + "</span><br>" +
      "© " + new Date().getFullYear() + " " + S.fullName + " (Baraka Little Library)" +
      "</div></div>";
  }

  /* 기존 사이트 이미지: data-img="파일명" 을 imgBase 와 합칩니다 */
  document.querySelectorAll("img[data-img]").forEach(function (img) {
    img.src = (S.imgBase || "") + img.getAttribute("data-img");
    img.loading = "lazy";
    img.onerror = function () { this.style.visibility = "hidden"; };
  });
})();
