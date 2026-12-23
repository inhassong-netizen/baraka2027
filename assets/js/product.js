/*
 * 상품 상세 페이지 (product.html?id=상품id)
 *  - 상품 정보는 data/products.js 에서 가져옵니다.
 *  - 아임웹 연동 전(imwebUrl 비어 있음): "주문 신청하기"가 주문 내용이 채워진 이메일을 엽니다.
 *  - 아임웹 연동 후(imwebUrl 입력): "구매하기"가 아임웹 상품 페이지로 이동해 결제합니다.
 */
(function () {
  var S = window.SITE || {};
  var C = S.contact || {};
  var box = document.getElementById("pd");
  if (!box) return;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function krw(n) { return n.toLocaleString("ko-KR") + "원"; }

  var id = new URLSearchParams(location.search).get("id");
  var p = (window.PRODUCTS || []).find(function (x) { return x.id === id; });
  var crumb = document.getElementById("crumb-name");

  if (!p) {
    box.innerHTML = '<section class="band"><div class="wrap"><h1 class="pd-missing">상품을 찾을 수 없습니다</h1><p>주소가 바뀌었거나 판매가 끝난 상품입니다.</p><a class="btn" href="shop.html">후원 가게로 가기</a></div></section>';
    if (crumb) crumb.textContent = "없는 상품";
    return;
  }

  document.title = p.name + " | 바라카작은도서관";
  if (crumb) crumb.textContent = p.name;
  var md = document.querySelector('meta[name="description"]');
  if (md && p.maker) md.setAttribute("content", p.name + ". " + p.maker);

  var images = (p.images && p.images.length) ? p.images : [p.image];
  var options = p.options || [];
  var blocked = p.soldOut || p.comingSoon;
  var state = { opt: options.length ? 0 : -1, qty: 1 };
  var live = !!p.imwebUrl;
  var smart = !live && !!p.smartstoreUrl; // 스마트스토어로 바로 연결하는 상품

  function unitPrice() {
    if (state.opt >= 0 && options[state.opt].price != null) return options[state.opt].price;
    return p.price;
  }

  var thumbs = images.length > 1
    ? '<div class="pd-thumbs">' + images.map(function (src, i) {
        return '<button type="button" data-img="' + i + '" aria-label="사진 ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"><img src="' + esc(src) + '" alt=""></button>';
      }).join("") + "</div>"
    : "";

  var optHtml = options.length
    ? '<fieldset class="pd-options"><legend>옵션</legend>' + options.map(function (o, i) {
        return '<label><input type="radio" name="opt" value="' + i + '"' + (i === 0 ? " checked" : "") + (o.soldOut ? " disabled" : "") + ">" +
          "<span>" + esc(o.name) + (o.soldOut ? " (품절)" : "") + "</span>" +
          "<b>" + (o.price != null ? krw(o.price) : "") + "</b></label>";
      }).join("") + "</fieldset>"
    : "";

  var shipText = p.shippingKrw == null ? "주문 확인 후 안내"
    : p.shippingKrw === 0 ? "무료"
    : krw(p.shippingKrw) + (p.freeShippingOver ? " (" + krw(p.freeShippingOver) + " 이상 무료)" : "");

  var buyBtn = live
    ? '<a class="btn pd-buy' + (blocked ? " is-disabled" : "") + '" href="' + esc(p.imwebUrl) + '">구매하기</a>'
    : smart
    ? '<a class="btn btn-naver pd-buy' + (blocked ? " is-disabled" : "") + '" href="' + esc(p.smartstoreUrl) + '" target="_blank" rel="noopener">네이버 스마트스토어에서 구매하기</a>'
    : '<a class="btn pd-buy' + (blocked ? " is-disabled" : "") + '" id="order-mail" href="#">주문 신청하기</a>';
  var phoneBtn = (!live && C.phone)
    ? '<a class="btn btn-ghost pd-buy' + (blocked ? " is-disabled" : "") + '" href="tel:' + esc(C.phone.replace(/[^0-9+]/g, "")) + '">전화로 주문하기</a>'
    : "";
  var notice = blocked
    ? '<p class="pd-notice">' + (p.soldOut ? "지금은 품절입니다." : "판매 준비 중인 상품입니다.") + "</p>"
    : live ? ""
    : smart ? '<p class="pd-notice">가격과 배송비는 스마트스토어에서 확인하고 바로 결제할 수 있습니다.</p>'
    : '<p class="pd-notice">온라인 결제는 준비 중입니다. 지금은 이메일이나 전화로 주문을 받습니다. 주문 내용을 확인한 뒤 결제 방법과 배송비를 안내해 드립니다.</p>';
  var intlNote = (p.international && p.priceUsd != null)
    ? '<p class="pd-intl">Ordering from outside Korea? Use <a href="shop.html">Buy from abroad</a> on the shop page.</p>'
    : '<p class="pd-intl">국내 배송만 합니다. Ships within Korea only.</p>';

  var info = (p.info || []).filter(function (r) { return r && r.text; });
  var desc = p.description ? [].concat(p.description) : [];
  var detailHtml = (desc.length || info.length)
    ? '<section class="band band-white pd-detail"><div class="wrap"><h2>상품 설명</h2>' +
      desc.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      (info.length ? '<dl class="pd-info">' + info.map(function (r) { return "<div><dt>" + esc(r.label) + "</dt><dd>" + esc(r.text) + "</dd></div>"; }).join("") + "</dl>" : "") +
      "</div></section>"
    : "";

  box.innerHTML =
    '<section class="pd"><div class="wrap pd-grid">' +
      '<div class="pd-gallery">' +
        '<div class="product-img pd-main"><img id="pd-img" src="' + esc(images[0]) + '" alt="' + esc(p.name) + '">' +
          (p.badge ? '<span class="tag left">' + esc(p.badge) + "</span>" : "") +
          (p.soldOut ? '<span class="tag">품절</span>' : p.comingSoon ? '<span class="tag">준비 중</span>' : "") +
        "</div>" + thumbs +
      "</div>" +
      '<div class="pd-panel">' +
        "<h1>" + esc(p.name) + "</h1>" +
        '<p class="en">' + esc(p.nameEn) + "</p>" +
        (p.maker ? '<p class="pd-maker">' + esc(p.maker) + "</p>" : "") +
        '<p class="pd-price" id="pd-price"></p>' +
        '<hr class="stitch">' +
        (smart ? "" : optHtml +
        '<div class="qty"><b>수량</b><div class="qty-ctrl"><button type="button" data-q="-1" aria-label="수량 줄이기">−</button><span id="qty" aria-live="polite">1</span><button type="button" data-q="1" aria-label="수량 늘리기">+</button></div></div>' +
        '<div class="summary" id="pd-summary"></div>' +
        "") +
        '<div class="pd-actions">' + buyBtn + phoneBtn + "</div>" +
        notice + intlNote +
      "</div>" +
    "</div></section>" + detailHtml;

  function draw() {
    var u = unitPrice();
    document.getElementById("pd-price").textContent = u == null ? (smart ? "가격은 스토어에서 확인" : "가격 준비 중") : krw(u) + (p.priceFrom ? "부터" : "");
    if (smart) return;
    document.getElementById("qty").textContent = state.qty;
    document.getElementById("pd-summary").innerHTML =
      "<div><span>상품 금액</span><span>" + (u == null ? "준비 중" : krw(u * state.qty)) + "</span></div>" +
      "<div><span>배송비</span><span>" + esc(shipText) + "</span></div>" +
      '<div class="total"><span>합계</span><span>' + (u == null ? "주문 확인 후 안내" : krw(u * state.qty + (p.shippingKrw || 0)) + (p.shippingKrw == null ? " + 배송비" : "")) + "</span></div>";
  }

  box.addEventListener("change", function (e) {
    if (e.target.name === "opt") { state.opt = Number(e.target.value); draw(); }
  });
  box.addEventListener("click", function (e) {
    var q = e.target.closest("[data-q]");
    if (q) { state.qty = Math.min(50, Math.max(1, state.qty + Number(q.dataset.q))); draw(); return; }
    var t = e.target.closest("[data-img]");
    if (t) {
      document.getElementById("pd-img").src = images[Number(t.dataset.img)];
      box.querySelectorAll("[data-img]").forEach(function (b) { b.setAttribute("aria-pressed", b === t); });
      return;
    }
    if (e.target.closest("#order-mail")) {
      e.preventDefault();
      var u = unitPrice();
      var lines = [
        "바라카 후원 가게 주문 신청",
        "",
        "상품: " + p.name,
        state.opt >= 0 ? "옵션: " + options[state.opt].name : null,
        "수량: " + state.qty,
        "상품 금액: " + (u == null ? "가격 문의" : krw(u * state.qty)),
        "",
        "받는 분 성함:",
        "연락처:",
        "배송 주소:",
        "요청 사항:",
        "",
        "(이 메일을 보내 주시면 주문 내용을 확인한 뒤 결제 방법과 배송비를 안내해 드립니다.)"
      ].filter(function (l) { return l !== null; });
      location.href = "mailto:" + (C.email || "") + "?subject=" + encodeURIComponent("[주문 신청] " + p.name) + "&body=" + encodeURIComponent(lines.join("\n"));
    }
  });
  draw();
})();
