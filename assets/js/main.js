/* 공통 헤더·푸터를 모든 페이지에 넣습니다. 메뉴를 바꾸려면 NAV 배열만 고치세요. */
(function () {
  var S = window.SITE || {};
  var NAV = [
    { href: "about.html", label: "소개" },
    { href: "programs.html", label: "사업" },
    { href: "shop.html", label: "숍 · Shop" },
    { href: "support.html", label: "후원", cta: true }
  ];

  var LOGO =
    '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">' +
    '<circle cx="20" cy="20" r="20" fill="#2f5d46"/>' +
    '<path d="M20 31v-9" stroke="#fbf6ee" stroke-width="2.4" stroke-linecap="round"/>' +
    '<circle cx="20" cy="16" r="7" fill="#f2c14e"/>' +
    '<circle cx="14.5" cy="19.5" r="4.5" fill="#d9663b"/>' +
    '<circle cx="25.5" cy="19.5" r="4.5" fill="#fbf6ee"/></svg>';

  var here = location.pathname.split("/").pop() || "index.html";

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container">' +
      '<a class="logo" href="index.html">' + LOGO +
      '<span>' + S.name + '<small>LITTLE LIBRARY</small></span></a>' +
      '<button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false">☰</button>' +
      '<nav class="nav">' +
      NAV.map(function (n) {
        var cls = [n.cta ? "nav-cta" : "", here === n.href ? "active" : ""].join(" ").trim();
        return '<a href="' + n.href + '"' + (cls ? ' class="' + cls + '"' : "") + ">" + n.label + "</a>";
      }).join("") +
      "</nav></div>";
    var btn = header.querySelector(".menu-btn");
    var nav = header.querySelector(".nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    var c = S.contact || {}, b = S.business || {}, sns = S.sns || {};
    var snsLinks = [
      sns.instagram && '<li><a href="' + sns.instagram + '" target="_blank" rel="noopener">Instagram</a></li>',
      sns.blog && '<li><a href="' + sns.blog + '" target="_blank" rel="noopener">Blog</a></li>',
      sns.kakao && '<li><a href="' + sns.kakao + '" target="_blank" rel="noopener">KakaoTalk</a></li>'
    ].filter(Boolean).join("");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container"><div class="top">' +
      '<div><div class="brand">' + S.fullName + '</div><p>' + S.tagline + '</p>' +
      '<p>' + c.address + '<br>' + c.addressEn + '</p></div>' +
      '<div><h4>바로가기</h4><ul>' +
      '<li><a href="about.html">단체소개</a></li><li><a href="programs.html">주요사업</a></li>' +
      '<li><a href="shop.html">숍 · Shop</a></li><li><a href="support.html">후원 · 자원봉사</a></li></ul></div>' +
      '<div><h4>문의 · Contact</h4><ul>' +
      '<li><a href="tel:' + c.phone + '">' + c.phone + '</a></li>' +
      '<li><a href="mailto:' + c.email + '">' + c.email + '</a></li>' + snsLinks +
      '</ul></div></div>' +
      '<div class="biz">' +
      '<span>상호 ' + b.company + '</span><span>대표 ' + b.ceo + '</span>' +
      '<span>사업자등록번호 ' + b.bizNo + '</span><span>통신판매업신고 ' + b.mailOrderNo + '</span>' +
      '<span>개인정보보호책임자 ' + b.privacyOfficer + '</span><br>' +
      '© ' + new Date().getFullYear() + ' ' + S.fullName + ' (Baraka Little Library). All rights reserved.' +
      '</div></div>';
  }

  /* 기존 사이트 이미지: data-img="파일명" 을 imgBase 와 합칩니다 */
  document.querySelectorAll("img[data-img]").forEach(function (img) {
    img.src = (S.imgBase || "") + img.getAttribute("data-img");
    img.loading = "lazy";
    img.onerror = function () { this.style.visibility = "hidden"; };
  });
})();
