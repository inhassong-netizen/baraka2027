/*
 * 숍 페이지: 상품 목록 표시
 *  - 국내 구매  → 아임웹 상품 페이지로 이동 (아임웹에서 결제)
 *  - 해외 구매  → PayPal 결제창 (이 페이지 안에서 결제)
 */
(function () {
  var S = window.SITE || {};
  var PP = S.paypal || {};
  var PRODUCTS = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var grid = document.getElementById("products");
  var filterBox = document.getElementById("filters");
  var sortSel = document.getElementById("sort");
  var state = { cat: "all", sort: "default" };

  function krw(n) { return n == null ? "가격 준비 중" : n.toLocaleString("ko-KR") + "원"; }
  function usd(n) { return "US$" + Number(n).toFixed(2); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function canIntl(p) { return p.international && p.priceUsd != null; }

  /* ---------- 필터 ---------- */
  filterBox.innerHTML = CATS.map(function (c) {
    return '<button data-cat="' + c.id + '"' + (c.id === "all" ? ' class="active"' : "") + ">" + c.label + " <small>" + c.en + "</small></button>";
  }).join("");
  filterBox.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    state.cat = b.dataset.cat;
    filterBox.querySelectorAll("button").forEach(function (x) { x.classList.toggle("active", x === b); });
    render();
  });
  sortSel.addEventListener("change", function () { state.sort = sortSel.value; render(); });

  /* ---------- 목록 ---------- */
  function render() {
    var list = PRODUCTS.filter(function (p) { return state.cat === "all" || p.category === state.cat; });
    if (state.sort === "low") list = list.slice().sort(function (a, b) { return (a.price || 9e9) - (b.price || 9e9); });
    if (state.sort === "high") list = list.slice().sort(function (a, b) { return (b.price || 0) - (a.price || 0); });
    if (state.sort === "intl") list = list.filter(canIntl);

    if (!list.length) { grid.innerHTML = '<p style="color:var(--muted)">해당하는 상품이 없습니다. / No products found.</p>'; return; }

    grid.innerHTML = list.map(function (p) {
      var blocked = p.soldOut || p.comingSoon;
      var status = p.soldOut ? '<span class="badge out">SOLD OUT</span>' : p.comingSoon ? '<span class="badge soon">준비 중 · Soon</span>' : "";
      var domesticUrl = p.imwebUrl || S.shopUrl;
      var intlBtn = canIntl(p)
        ? '<button class="btn btn-paypal' + (blocked ? " disabled" : "") + '" data-buy="' + esc(p.id) + '"' + (blocked ? " disabled" : "") + '>Buy (Global)<br><small>PayPal</small></button>'
        : '<span class="no-intl">해외 배송 불가<br>Korea only</span>';
      return (
        '<article class="product">' +
        '<div class="product-img"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") + status + "</div>" +
        '<div class="product-body">' +
        "<h3>" + esc(p.name) + "</h3>" +
        '<div class="en">' + esc(p.nameEn) + "</div>" +
        '<p class="maker">' + esc(p.maker) + "</p>" +
        '<div class="prices"><span class="krw">' + krw(p.price) + "</span>" +
        (canIntl(p) ? '<span class="usd">' + usd(p.priceUsd) + "</span>" : "") + "</div>" +
        '<div class="buy-row">' +
        '<a class="btn btn-primary' + (blocked ? " disabled" : "") + '" href="' + esc(domesticUrl) + '" target="_blank" rel="noopener">국내 구매<br><small>아임웹</small></a>' +
        intlBtn + "</div></div></article>"
      );
    }).join("");
  }
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]"); if (!b) return;
    openModal(PRODUCTS.find(function (p) { return p.id === b.dataset.buy; }));
  });
  render();

  /* ---------- PayPal 해외 결제 ---------- */
  var modal = document.getElementById("paypal-modal");
  var body = modal.querySelector(".modal-body");
  var cur = null, qty = 1;

  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  function closeModal() { modal.classList.remove("open"); document.body.style.overflow = ""; }

  function totals() {
    var items = +(cur.priceUsd * qty).toFixed(2);
    var ship = +Number(PP.intlShippingUsd || 0).toFixed(2);
    return { items: items, ship: ship, total: +(items + ship).toFixed(2) };
  }

  function openModal(p) {
    if (!p) return;
    cur = p; qty = 1;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    body.innerHTML =
      '<div class="modal-product"><img src="' + esc(p.image) + '" alt=""><div><h3>' + esc(p.nameEn) + "</h3><p>" + esc(p.name) + "</p><p>" + esc(p.makerEn || "") + "</p></div></div>" +
      '<div class="qty"><b>Quantity</b><div class="qty-ctrl"><button data-q="-1" aria-label="decrease">−</button><span id="qty">1</span><button data-q="1" aria-label="increase">+</button></div></div>' +
      '<div class="summary" id="summary"></div>' +
      '<div id="paypal-buttons"></div>' +
      '<p class="modal-note">Payments are processed securely by PayPal. You can pay with a PayPal account or a credit/debit card. Shipping address is collected in the PayPal window. Ships from Seoul, Korea.<br>해외 배송 전용 결제입니다. 국내 구매는 "국내 구매" 버튼을 이용해 주세요.</p>';
    body.querySelector(".qty-ctrl").addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]"); if (!b) return;
      qty = Math.min(20, Math.max(1, qty + Number(b.dataset.q)));
      document.getElementById("qty").textContent = qty;
      drawSummary();
    });
    drawSummary();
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
    if (!PP.clientId) {
      msg("PayPal 결제가 아직 설정되지 않았습니다 (config.js 의 paypal.clientId).<br>" +
        'Online payment is being set up. To order now, please email us: <a href="mailto:' + esc(c.email) + "?subject=" +
        encodeURIComponent("International order: " + cur.nameEn) + '">' + esc(c.email) + "</a>");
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
            msg("<b>Thank you" + (name ? ", " + esc(name) : "") + "!</b><br>Your payment is complete. Order ID: <b>" + esc(d.id) +
              "</b><br>A receipt has been sent to your PayPal email. We will email you the tracking number once shipped.<br>" +
              "결제가 완료되었습니다. 감사합니다!", "ok");
          });
        },
        onCancel: function () { /* 사용자가 창을 닫음 — 버튼 그대로 유지 */ },
        onError: function (err) {
          console.error(err);
          msg('Payment failed. Please try again or contact <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>.", "err");
        }
      }).render("#paypal-buttons");
    }).catch(function () {
      msg('Could not load PayPal. Please check your connection or contact <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>.", "err");
    });
  }
})();
