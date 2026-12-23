/*
 * 후원 가게: 상품 목록
 *  - 국내 구매 → 아임웹 상품 페이지에서 결제
 *  - 해외 구매 → 이 페이지에서 PayPal 결제창
 * 홈의 "후원 가게 미리보기"에서도 이 파일을 씁니다 (data-limit 속성).
 */
(function () {
  var S = window.SITE || {};
  var PP = S.paypal || {};
  var PRODUCTS = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var grid = document.getElementById("products");
  if (!grid) return;
  var limit = Number(grid.getAttribute("data-limit")) || 0;
  var catBox = document.getElementById("cats");
  var sortSel = document.getElementById("sort");
  var state = { cat: "all", sort: "default" };

  function krw(n) { return n == null ? "가격 준비 중" : n.toLocaleString("ko-KR") + "원"; }
  function usd(n) { return "US$" + Number(n).toFixed(2); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function canIntl(p) { return p.international && p.priceUsd != null; }

  if (catBox) {
    catBox.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (c.id === "all") + '">' + c.label + "</button>";
    }).join("");
    catBox.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state.cat = b.dataset.cat;
      catBox.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      render();
    });
  }
  if (sortSel) sortSel.addEventListener("change", function () { state.sort = sortSel.value; render(); });

  function render() {
    var list = PRODUCTS.filter(function (p) { return state.cat === "all" || p.category === state.cat; });
    if (state.sort === "low") list = list.slice().sort(function (a, b) { return (a.price || 9e9) - (b.price || 9e9); });
    if (state.sort === "high") list = list.slice().sort(function (a, b) { return (b.price || 0) - (a.price || 0); });
    if (state.sort === "intl") list = list.filter(canIntl);
    if (limit) list = list.slice(0, limit);

    if (!list.length) { grid.innerHTML = '<p>이 분류에는 아직 상품이 없습니다. 다른 분류를 골라 보세요.</p>'; return; }

    grid.innerHTML = list.map(function (p) {
      var blocked = p.soldOut || p.comingSoon;
      var state = p.soldOut ? '<span class="tag">품절</span>' : p.comingSoon ? '<span class="tag">준비 중</span>' : "";
      var badge = p.badge ? '<span class="tag left">' + esc(p.badge) + "</span>" : "";
      var detailUrl = "product.html?id=" + encodeURIComponent(p.id);
      var smart = !p.imwebUrl && p.smartstoreUrl; // 스마트스토어 상품은 바로 연결
      var domesticUrl = p.imwebUrl || p.smartstoreUrl || detailUrl; // 둘 다 없으면 상세 페이지에서 주문 신청
      var intl = canIntl(p)
        ? '<button type="button" class="btn btn-paypal' + (blocked ? " is-disabled" : "") + '" data-buy="' + esc(p.id) + '"' + (blocked ? " disabled" : "") + ">Buy from abroad</button>"
        : '<span class="korea-only">국내 배송만<br>Korea only</span>';
      return (
        '<article class="product">' +
        '<div class="product-img"><a href="' + esc(detailUrl) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(p.image) + '" alt="" loading="lazy"></a>' + badge + state + "</div>" +
        '<div class="product-info">' +
        '<h3><a href="' + esc(detailUrl) + '">' + esc(p.name) + "</a></h3>" +
        '<p class="en">' + esc(p.nameEn) + "</p>" +
        '<p class="price">' + (smart && p.price == null ? "가격은 스토어에서 확인" : krw(p.price) + (p.priceFrom ? "부터" : "")) + (canIntl(p) ? "<small>" + usd(p.priceUsd) + "</small>" : "") + "</p>" +
        (p.maker ? '<p class="note">' + esc(p.maker) + "</p>" : "") +
        '<div class="buy">' +
        '<a class="btn' + (smart ? " btn-naver" : "") + (blocked ? " is-disabled" : "") + '" href="' + esc(domesticUrl) + '"' + (p.imwebUrl || smart ? ' target="_blank" rel="noopener"' : "") + ">" + (smart ? "네이버에서 구매" : "국내 구매") + "</a>" +
        intl + "</div></div></article>"
      );
    }).join("");
  }
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]"); if (!b) return;
    openModal(PRODUCTS.find(function (p) { return p.id === b.dataset.buy; }));
  });
  render();

  /* ---------- PayPal ---------- */
  var modal = document.getElementById("paypal-modal");
  if (!modal) return;
  var body = modal.querySelector(".modal-body");
  var cur = null, qty = 1, lastFocus = null;

  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
  function closeModal() { modal.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }

  function totals() {
    var items = +(cur.priceUsd * qty).toFixed(2);
    var ship = +Number(PP.intlShippingUsd || 0).toFixed(2);
    return { items: items, ship: ship, total: +(items + ship).toFixed(2) };
  }

  function openModal(p) {
    if (!p) return;
    cur = p; qty = 1; lastFocus = document.activeElement;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    body.innerHTML =
      '<div class="modal-product"><img src="' + esc(p.image) + '" alt=""><div><h3>' + esc(p.nameEn) + "</h3><p>" + esc(p.name) + "</p><p>" + esc(p.makerEn || "") + "</p></div></div>" +
      '<div class="qty"><b>Quantity</b><div class="qty-ctrl"><button type="button" data-q="-1" aria-label="Decrease">−</button><span id="qty">1</span><button type="button" data-q="1" aria-label="Increase">+</button></div></div>' +
      '<div class="summary" id="summary"></div>' +
      '<div id="paypal-buttons"></div>' +
      '<p class="modal-note">Pay with a PayPal account or a credit/debit card. Enter your shipping address in the PayPal window. We ship from Seoul, Korea.<br>해외 배송 주문만 여기서 결제합니다. 국내 주문은 "국내 구매"를 눌러 주세요.</p>';
    body.querySelector(".qty-ctrl").addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]"); if (!b) return;
      qty = Math.min(20, Math.max(1, qty + Number(b.dataset.q)));
      document.getElementById("qty").textContent = qty;
      drawSummary();
    });
    drawSummary();
    modal.querySelector(".modal-close").focus();
    mountPaypal();
  }

  function drawSummary() {
    var t = totals();
    document.getElementById("summary").innerHTML =
      "<div><span>Items (" + qty + ")</span><span>" + usd(t.items) + "</span></div>" +
      "<div><span>International shipping</span><span>" + usd(t.ship) + "</span></div>" +
      '<div class="total"><span>Total</span><span>' + usd(t.total) + "</span></div>";
  }

  var sdkPromise = null;
  function loadSdk() {
    if (window.paypal) return Promise.resolve();
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PP.clientId) +
        "&currency=" + encodeURIComponent(PP.currency || "USD") + "&components=buttons&intent=capture";
      s.onload = resolve;
      s.onerror = function () { sdkPromise = null; reject(new Error("PayPal SDK load failed")); };
      document.head.appendChild(s);
    });
    return sdkPromise;
  }

  function msg(html, type) {
    document.getElementById("paypal-buttons").innerHTML = '<div class="modal-msg ' + (type || "") + '">' + html + "</div>";
  }

  function mountPaypal() {
    var c = S.contact || {};
    var mail = '<a href="mailto:' + esc(c.email) + "?subject=" + encodeURIComponent("International order: " + cur.nameEn) + '">' + esc(c.email) + "</a>";
    if (!PP.clientId) {
      msg("Online payment isn't open yet. To order now, email us at " + mail + ".<br>(관리자: config.js 의 paypal.clientId 를 입력하면 결제 버튼이 나타납니다)");
      return;
    }
    msg("Loading PayPal…");
    loadSdk().then(function () {
      document.getElementById("paypal-buttons").innerHTML = "";
      window.paypal.Buttons({
        style: { layout: "vertical", shape: "pill", label: "pay" },
        createOrder: function (data, actions) {
          var t = totals(), cc = PP.currency || "USD";
          return actions.order.create({
            purchase_units: [{
              description: "BARAKA - " + cur.nameEn,
              custom_id: cur.id,
              amount: {
                currency_code: cc, value: t.total.toFixed(2),
                breakdown: {
                  item_total: { currency_code: cc, value: t.items.toFixed(2) },
                  shipping: { currency_code: cc, value: t.ship.toFixed(2) }
                }
              },
              items: [{
                name: cur.nameEn, sku: cur.id, quantity: String(qty), category: "PHYSICAL_GOODS",
                unit_amount: { currency_code: cc, value: Number(cur.priceUsd).toFixed(2) }
              }]
            }],
            application_context: { brand_name: "BARAKA Little Library", shipping_preference: "GET_FROM_FILE" }
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (d) {
            var name = d.payer && d.payer.name ? d.payer.name.given_name : "";
            msg("<b>Payment complete" + (name ? ", " + esc(name) : "") + ".</b><br>Order ID: <b>" + esc(d.id) +
              "</b><br>PayPal has emailed your receipt. We'll email the tracking number when your order ships.<br>결제가 끝났습니다. 고맙습니다.");
          });
        },
        onError: function (err) {
          console.error(err);
          msg("The payment didn't go through, and you weren't charged. Try again, or email " + mail + ".", "err");
        }
      }).render("#paypal-buttons");
    }).catch(function () {
      msg("PayPal couldn't load. Check your internet connection and reopen this window, or email " + mail + ".", "err");
    });
  }
})();
