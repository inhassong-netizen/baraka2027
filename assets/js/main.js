/* 공통 헤더·푸터·다크 모드·서울 시각. 메뉴를 바꾸려면 NAV 배열만 고치세요. */
(function () {
  var S = window.SITE || {};
  var NAV = [
    { href: "about.html", label: "소개" },
    { href: "programs.html", label: "사업" },
    { href: "shop.html", label: "숍" },
    { href: "support.html", label: "후원" }
  ];

  /* 다크 모드: 저장된 선택 → 없으면 기기 설정 */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var theme = saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  var LOGO =
    '<svg viewBox="0 0 32 32" aria-hidden="true">' +
    '<circle cx="16" cy="16" r="16" fill="#2340d8"/>' +
    '<path d="M7 19c4-7 14-7 18 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="3.2 3"/>' +
    '<circle cx="16" cy="12" r="2.6" fill="#fff"/></svg>';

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
      '<a class="logo" href="index.html" aria-label="바라카작은도서관 홈">' + LOGO + "<b>바라카</b></a>" +
      '<nav class="nav" id="nav" aria-label="주 메뉴">' +
      NAV.map(function (n) {
        return '<a href="' + n.href + '"' + (here === n.href ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
      }).join("") +
      "</nav>" +
      '<div class="header-tools">' +
      '<button class="theme-btn" type="button"></button>' +
      '<span class="clock"></span>' +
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

    var clock = header.querySelector(".clock");
    function tick() {
      var t = new Date().toLocaleTimeString("ko-KR", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hour12: false });
      clock.textContent = "서울 " + t;
    }
    tick();
    setInterval(tick, 30000);
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    var c = S.contact || {}, b = S.business || {}, sns = S.sns || {};
    var snsLinks = [
      sns.instagram && '<li><a href="' + sns.instagram + '" target="_blank" rel="noopener">인스타그램</a></li>',
      sns.blog && '<li><a href="' + sns.blog + '" target="_blank" rel="noopener">블로그</a></li>',
      sns.kakao && '<li><a href="' + sns.kakao + '" target="_blank" rel="noopener">카카오톡 채널</a></li>'
    ].filter(Boolean).join("");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap">' +
      '<h2 class="sr-only">사이트 정보</h2>' +
      '<p class="big" aria-hidden="true">BARAKA</p>' +
      '<div class="cols">' +
      "<div><h3>" + S.fullName + "</h3><p>" + c.address + "</p><p>" + c.addressEn + "</p></div>" +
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
