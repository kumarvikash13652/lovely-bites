/* =====================================================================
   Lovely Bites - shared layout (header, cart drawer, footer, WhatsApp, GA)
   One file for every customer page. How a page uses it:

     <body>
     <div id="lb-header" data-lang-bar></div>      (data-whatsapp="off" hides the chat button)
     <script src="site-layout.js"></script>
     ... page content ...
     <div id="lb-footer"></div>                    (data-variant="mini" for the short footer)
     <script> Firebase SDKs + firebase-init.js </script>

   Pages without a header (login, success) just load this script in <head>
   and only get Google Analytics.
   ===================================================================== */
(function () {
  "use strict";
  if (window.__LB_LAYOUT__) return;
  window.__LB_LAYOUT__ = true;

  var GA_ID = "G-Q7KE84LF36";

  /* ---------- Google Analytics 4 ---------- */
  (function initAnalytics() {
    if (window.__LB_GA__) return;
    window.__LB_GA__ = true;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  })();

  var CSS = ":root{--brand-red:#e31e24;--brand-yellow:#ffcb05;--brand-blue:#0054a6;--brand-orange:#f58220;--bg-cream:#fffdf5;--text-dark:#2d2926;--white:#ffffff}\n\n/* ---------- Language bar ---------- */\n.lb-lang-bar{background:var(--brand-blue);padding:8px;text-align:center;display:flex;justify-content:center;align-items:center;gap:10px}\n.lb-lang-bar button{background:rgba(255,255,255,.2);border:1px solid #fff;color:#fff;padding:4px 12px;cursor:pointer;font-size:12px;border-radius:20px;transition:.2s;font-family:inherit}\n.lb-lang-bar button:hover{background:rgba(255,255,255,.4)}\n\n/* ---------- Header ---------- */\n.lb-header,.lb-header *,.cart-drawer,.cart-drawer *,.lb-footer,.lb-footer *{box-sizing:border-box}\n.lb-header{background:var(--white);padding:1rem 2rem;text-align:center;position:relative;z-index:1000;box-shadow:0 4px 20px rgba(0,0,0,.06);border-bottom:4px solid var(--brand-red)}\n.lb-gstin{position:absolute;top:20px;right:20px;color:#777;font-size:.75rem;text-align:right;font-family:monospace;background:#f8f9fa;padding:4px 10px;border-radius:6px;border:1px solid #e5e7eb}\n.lb-logo{display:inline-block}\n.lb-logo img{display:block;max-height:90px;width:auto;filter:drop-shadow(2px 2px 0 var(--brand-blue));padding:5px;transition:transform .3s ease}\n.lb-logo img:hover{transform:scale(1.02)}\n.lb-nav-wrapper{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:5px 10px;position:relative;width:100%}\n.lb-nav{display:flex;list-style:none;margin:0;padding:0;gap:28px;align-items:center}\n.lb-nav li{margin:0;padding:0}\n.lb-nav-link{text-decoration:none;color:var(--text-dark);font-weight:700;font-size:.95rem;padding:8px 12px;display:block;cursor:pointer;transition:color .3s,background .3s;border-radius:8px;background:none;border:0;font-family:inherit;line-height:1.5}\n.lb-nav-link:hover,.lb-nav-link.lb-active{color:var(--brand-red);background:rgba(227,30,36,.05)}\n.lb-auth-btn{background:var(--brand-red);color:#fff;border:0;padding:10px 22px;border-radius:20px;font-weight:700;font-size:.95rem;cursor:pointer;transition:all .3s ease;box-shadow:0 4px 12px rgba(227,30,36,.25);font-family:inherit}\n@media (hover:hover){.lb-auth-btn:hover{background:#b7171c;transform:translateY(-1px);box-shadow:0 6px 15px rgba(227,30,36,.35)}}\n\n/* Burger: sits INSIDE the header layer, so the cart drawer always covers it */\n.lb-burger{display:none;background:#f8f9fa;border:1px solid #e5e7eb;border-radius:10px;cursor:pointer;padding:10px 12px}\n.lb-burger-bar{display:block;width:22px;height:2.5px;margin:4px auto;background:var(--text-dark);border-radius:2px}\n.lb-burger.lb-burger-open{background:#fee2e2;border-color:#fca5a5}\n@media (hover:hover){.lb-burger:hover{background:#fee2e2;border-color:#fca5a5}}\n\n@keyframes lbSlideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}\n\n@media (max-width:768px){\n  .lb-header{padding:.8rem 1rem}\n  .lb-gstin{display:none}\n  .lb-burger{display:block}\n  .lb-nav{display:none;position:absolute;top:calc(100% + 12px);left:15px;right:15px;background:var(--white);flex-direction:column;align-items:center;text-align:center;padding:18px;gap:6px;box-shadow:0 15px 35px rgba(0,0,0,.12);border-radius:16px;border:1px solid rgba(0,0,0,.06);border-top:4px solid var(--brand-red);animation:lbSlideDown .25s cubic-bezier(.16,1,.3,1)}\n  .lb-nav.lb-open{display:flex}\n  .lb-nav li{width:100%}\n  .lb-nav-link{padding:12px 16px;font-size:1rem;text-align:center;width:100%}\n  .lb-auth-btn{padding:10px 36px;margin-top:6px}\n}\n\n/* ---------- Cart drawer (always above everything else) ---------- */\nhtml.lb-no-scroll,html.lb-no-scroll body{overflow:hidden}\n.cart-overlay{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.5);backdrop-filter:blur(3px);z-index:100000;opacity:0;visibility:hidden;transition:all .3s ease}\n.cart-overlay.open{opacity:1;visibility:visible}\n.cart-drawer{position:fixed;top:0;right:-420px;width:100%;max-width:380px;height:100%;background:#fff;box-shadow:-5px 0 25px rgba(0,0,0,.15);z-index:100001;display:flex;flex-direction:column;visibility:hidden;transition:right .35s cubic-bezier(.16,1,.3,1),visibility 0s linear .35s}\n.cart-drawer.open{right:0;visibility:visible;transition:right .35s cubic-bezier(.16,1,.3,1),visibility 0s}\n.cart-drawer-header{padding:16px 20px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center}\n.cart-drawer-header h3{margin:0;font-size:1.2rem;color:var(--text-dark)}\n.close-drawer-btn{background:none;border:none;font-size:28px;line-height:1;width:40px;height:40px;cursor:pointer;color:#777;border-radius:8px}\n.cart-drawer-body{flex:1;overflow-y:auto;padding:20px;overscroll-behavior:contain}\n.cart-drawer-item{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px;padding-bottom:15px;border-bottom:1px solid #f0f0f0}\n.cart-item-info h4{margin:0 0 5px 0;font-size:.95rem}\n.cart-item-info p{margin:0;color:var(--brand-red);font-weight:bold;font-size:.9rem}\n.cart-item-controls{display:flex;align-items:center;gap:8px}\n.cart-qty-btn{background:#eee;border:none;width:30px;height:30px;border-radius:6px;font-weight:bold;font-size:16px;cursor:pointer}\n.cart-drawer-footer{padding:20px;border-top:1px solid #eee;background:#fafafa}\n.cart-total-row{display:flex;justify-content:space-between;margin-bottom:15px;font-weight:bold;font-size:1.1rem}\n.btn-checkout-drawer{display:block;width:100%;background:var(--brand-red);color:#fff;text-align:center;padding:14px;border-radius:30px;font-weight:800;text-decoration:none;transition:.3s}\n.btn-checkout-drawer:hover{background:#b7171c}\n.lb-cart-empty{text-align:center;color:#777;margin-top:40px}\n.lb-cart-empty a{color:var(--brand-red);font-weight:700;text-decoration:none}\n\n/* ---------- WhatsApp button (below the cart overlay) ---------- */\n.lb-wa{position:fixed;bottom:20px;right:20px;background:#25d366;color:#fff;border-radius:50px;padding:12px 20px;display:flex;align-items:center;gap:8px;text-decoration:none;font-weight:bold;box-shadow:0 4px 10px rgba(0,0,0,.3);z-index:900;font-size:14px}\n.lb-wa img{width:24px;height:24px}\n\n/* ---------- Footer ---------- */\n.lb-footer{background:var(--text-dark);color:#aaa;padding:3rem 2rem;font-size:.9rem;margin-top:50px}\n.lb-footer-container{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:40px;text-align:left}\n.lb-footer h5{color:#fff;margin:0 0 15px;text-transform:uppercase;letter-spacing:1px;font-size:.95rem}\n.lb-footer p{margin:0 0 8px}\n.lb-footer a{color:inherit}\n.footer-platforms{margin:10px 0;display:flex;flex-wrap:wrap;gap:15px;align-items:center}\n.platform-link img{height:25px;filter:grayscale(1) brightness(2);opacity:.7;transition:.3s}\n.platform-link:hover img{filter:grayscale(0) brightness(1);opacity:1}\n.msme-logo{height:60px;margin-top:10px}\n.lb-footer-policy{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:center;padding-top:24px;margin-top:6px;border-top:1px solid rgba(255,255,255,.1)}\n.lb-footer-policy a{color:#ddd;text-decoration:none;font-size:.85rem}\n.lb-footer-policy a:hover{color:#fff;text-decoration:underline}\n.lb-footer-policy a.lb-noreturn{color:var(--brand-yellow);font-weight:700}\n.lb-footer-bottom{grid-column:1/-1;text-align:center;font-size:11px;opacity:.6}\n.lb-footer-mini{padding:1.5rem 1.25rem;margin-top:30px}\n.lb-footer-mini .lb-footer-container{display:block}\n.lb-footer-mini .lb-footer-policy{border-top:0;padding-top:0;margin-bottom:12px}\n@media (max-width:768px){\n  .lb-footer{padding:2.5rem 1.25rem}\n  .lb-footer-container{grid-template-columns:1fr;gap:28px}\n  .lb-footer-mini{padding:1.5rem 1rem}\n}";
  var LANG_BAR = "<div class=\"lb-lang-bar\"><button type=\"button\" onclick=\"location.reload()\">English</button><button type=\"button\">हिंदी</button></div>";
  var HEADER = "<header class=\"lb-header\"><div class=\"lb-gstin\">K L ENTERPRISE | GSTIN: 10JQBPK5246N1ZO</div><div class=\"lb-nav-wrapper\"><a class=\"lb-logo\" href=\"index.html\"><img src=\"https://i.ibb.co/mFyGcMzs/Whats-App-Image-2026-04-21-at-12-22-57-removebg-preview.png\" alt=\"Lovely Bites\"></a><button type=\"button\" class=\"lb-burger\" id=\"lb-burger\" aria-label=\"Open menu\" aria-expanded=\"false\" aria-controls=\"lb-nav\"><span class=\"lb-burger-bar\"></span><span class=\"lb-burger-bar\"></span><span class=\"lb-burger-bar\"></span></button><ul class=\"lb-nav\" id=\"lb-nav\"><li><a href=\"index.html\" class=\"lb-nav-link\">Home</a></li><li><a href=\"plp.html\" class=\"lb-nav-link\">Products</a></li><li><button type=\"button\" class=\"lb-nav-link\" id=\"lb-cart-open\">🛒 Cart (<span id=\"cart-count-badge\">0</span>)</button></li><li><a href=\"orders.html\" class=\"lb-nav-link\">📦 My Orders</a></li><li><button type=\"button\" id=\"auth-btn\" class=\"lb-auth-btn\">Login</button></li></ul></div></header>";
  var DRAWER = "<div class=\"cart-overlay\" id=\"cart-overlay\"></div><div class=\"cart-drawer\" id=\"cart-drawer\" aria-hidden=\"true\"><div class=\"cart-drawer-header\"><h3>Your Shopping Cart</h3><button type=\"button\" class=\"close-drawer-btn\" id=\"lb-cart-close\" aria-label=\"Close cart\">&times;</button></div><div class=\"cart-drawer-body\" id=\"cart-drawer-items-container\"><p class=\"lb-cart-empty\">Cart is empty</p></div><div class=\"cart-drawer-footer\"><div class=\"cart-total-row\"><span>Subtotal:</span><span id=\"cart-drawer-subtotal\">₹0</span></div><a href=\"checkout.html\" class=\"btn-checkout-drawer\">Proceed to Checkout</a></div></div>";
  var FOOTER_FULL = "<footer class=\"lb-footer\"><div class=\"lb-footer-container\"><div class=\"lb-footer-col\"><h5>Quality &amp; Certification</h5><p><strong>FSSAI: 20426290000095</strong></p><img src=\"https://i.ibb.co/ds7NhrHf/New-Project-5.png\" class=\"msme-logo\" alt=\"MSME\"></div><div class=\"lb-footer-col\"><h5>Shop Online</h5><p>Find us on Marketplaces:</p><div class=\"footer-platforms\"><a href=\"#\" class=\"platform-link\"><img src=\"https://i.ibb.co/hRB8h7zS/Amazon-Logo-White-PNG.png\" alt=\"Amazon\"></a><a href=\"#\" class=\"platform-link\"><img src=\"https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Meesho_logo.png/250px-Meesho_logo.png\" alt=\"Meesho\"></a><a href=\"#\" class=\"platform-link\"><img src=\"https://i.ibb.co/HT14SWjR/tradeindia-logo-rounded-glossy-icon-with-transparent-background-free-png.webp\" alt=\"TradeIndia\"></a></div></div><div class=\"lb-footer-col\"><h5>Contact Us</h5><p>Shiv Kala Bhawan, Maharshi Menhi Nagar, Madhepura, Bihar 852113</p><p>Email: <a href=\"mailto:support@lovelybites.online\">support@lovelybites.online</a></p><p>Phone / WhatsApp: <a href=\"tel:+919546773070\">+91 95467 73070</a></p></div><div class=\"lb-footer-policy\"><a href=\"policies.html#terms\">Terms &amp; Conditions</a><a href=\"policies.html#shipping\">Shipping &amp; Delivery</a><a href=\"policies.html#cancellation\">Order Cancellation</a><a href=\"policies.html#no-return\" class=\"lb-noreturn\">No Return &amp; No Refund Policy</a><a href=\"policies.html#privacy\">Privacy Policy</a><a href=\"policies.html#contact\">Contact &amp; Grievance</a></div><div class=\"lb-footer-bottom\">© 2026 Lovely Bites (K L ENTERPRISE). All Rights Reserved.</div></div></footer>";
  var FOOTER_MINI = "<footer class=\"lb-footer lb-footer-mini\"><div class=\"lb-footer-container\"><div class=\"lb-footer-policy\"><a href=\"policies.html#terms\">Terms &amp; Conditions</a><a href=\"policies.html#shipping\">Shipping &amp; Delivery</a><a href=\"policies.html#cancellation\">Order Cancellation</a><a href=\"policies.html#no-return\" class=\"lb-noreturn\">No Return &amp; No Refund Policy</a><a href=\"policies.html#privacy\">Privacy Policy</a><a href=\"policies.html#contact\">Contact &amp; Grievance</a></div><div class=\"lb-footer-bottom\">FSSAI: 20426290000095 | © 2026 Lovely Bites. All Rights Reserved.</div></div></footer>";
  var WHATSAPP = "<a class=\"lb-wa\" id=\"lb-wa\" href=\"https://wa.me/919546773070?text=Hello%20Lovely%20Bites%2C%20mujhe%20products%20ke%20bare%20me%20jaanna%20hai\" target=\"_blank\" rel=\"noopener\"><img src=\"https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg\" alt=\"WhatsApp\">Chat with Us</a>";

  var headerHost = document.getElementById("lb-header");
  var state = { user: null, authCallbacks: [] };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "\x26amp;", "<": "\x26lt;", ">": "\x26gt;", '"': "\x26quot;", "'": "\x26#39;" }[c];
    });
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  /* Public helpers (also used by page scripts) */
  window.LB = {
    getUser: function () { return state.user; },
    onAuth: function (cb) { state.authCallbacks.push(cb); if (state.user !== null) cb(state.user); },
    track: function (name, params) { try { window.gtag("event", name, params || {}); } catch (e) {} },
    openCart: function () { window.toggleCartDrawer(true); },
    closeCart: function () { window.toggleCartDrawer(false); }
  };

  if (!headerHost) return; // analytics-only page

  /* ---------- Render header + drawer ---------- */
  var style = document.createElement("style");
  style.id = "lb-layout-css";
  style.textContent = CSS;
  document.head.appendChild(style);

  headerHost.innerHTML = (headerHost.hasAttribute("data-lang-bar") ? LANG_BAR : "") + HEADER;
  document.body.insertAdjacentHTML("beforeend", DRAWER);
  if (headerHost.getAttribute("data-whatsapp") !== "off") {
    document.body.insertAdjacentHTML("beforeend", WHATSAPP);
  }

  var burger = document.getElementById("lb-burger");
  var nav = document.getElementById("lb-nav");
  var drawer = document.getElementById("cart-drawer");
  var overlay = document.getElementById("cart-overlay");

  /* highlight the current page in the menu */
  (function markActive() {
    var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var links = nav.querySelectorAll("a.lb-nav-link");
    for (var i = 0; i < links.length; i++) {
      if ((links[i].getAttribute("href") || "").toLowerCase() === here) links[i].classList.add("lb-active");
    }
  })();

  /* ---------- Menu + cart drawer behaviour ---------- */
  function setMenu(open) {
    nav.classList.toggle("lb-open", open);
    burger.classList.toggle("lb-burger-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  window.toggleCartDrawer = function (open) {
    if (open) setMenu(false);
    drawer.classList.toggle("open", !!open);
    overlay.classList.toggle("open", !!open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.documentElement.classList.toggle("lb-no-scroll", !!open);
  };

  window.updateCartItemQty = async function (productId, newQty) {
    var user = state.user;
    if (!user || !window.firebase) return;
    var ref = firebase.firestore().collection("users").doc(user.uid).collection("cart").doc(productId);
    try {
      if (newQty <= 0) await ref.delete();
      else await ref.update({ qty: newQty });
    } catch (e) { console.error("Cart update failed:", e); }
  };

  burger.addEventListener("click", function (e) {
    e.stopPropagation();
    var willOpen = !nav.classList.contains("lb-open");
    if (willOpen) window.toggleCartDrawer(false);
    setMenu(willOpen);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("lb-open") && !nav.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); window.toggleCartDrawer(false); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 768) setMenu(false); });

  document.getElementById("lb-cart-open").addEventListener("click", function () { window.toggleCartDrawer(true); });
  document.getElementById("lb-cart-close").addEventListener("click", function () { window.toggleCartDrawer(false); });
  overlay.addEventListener("click", function () { window.toggleCartDrawer(false); });

  document.getElementById("cart-drawer-items-container").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lb-qty]");
    if (!btn) return;
    window.updateCartItemQty(btn.getAttribute("data-lb-id"), Number(btn.getAttribute("data-lb-qty")));
  });

  /* ---------- Footer ---------- */
  ready(function () {
    var f = document.getElementById("lb-footer");
    if (f) f.innerHTML = f.getAttribute("data-variant") === "mini" ? FOOTER_MINI : FOOTER_FULL;
  });

  /* ---------- Login button + live cart (Firebase) ---------- */
  var badge = document.getElementById("cart-count-badge");
  var body = document.getElementById("cart-drawer-items-container");
  var subtotalEl = document.getElementById("cart-drawer-subtotal");
  var authBtn = document.getElementById("auth-btn");
  var unsubscribeCart = null;

  function renderCart(snapshot, user) {
    var count = 0, subtotal = 0, html = "";
    if (!user) {
      html = '<p class="lb-cart-empty">Pehle login karein</p>';
    } else if (!snapshot || snapshot.empty) {
      html = '<p class="lb-cart-empty">Cart is empty. <a href="plp.html">Browse products</a></p>';
    } else {
      snapshot.forEach(function (doc) {
        var item = doc.data();
        var qty = Number(item.qty || 1);
        var price = Number(item.price || 0);
        count += qty;
        subtotal += price * qty;
        html += '<div class="cart-drawer-item"><div class="cart-item-info"><h4>' + esc(item.productName) + '</h4><p>₹' + price + ' × ' + qty + '</p></div>' +
          '<div class="cart-item-controls">' +
          '<button type="button" class="cart-qty-btn" data-lb-id="' + esc(doc.id) + '" data-lb-qty="' + (qty - 1) + '" aria-label="Decrease quantity">-</button>' +
          '<span style="font-weight:bold;font-size:14px;">' + qty + '</span>' +
          '<button type="button" class="cart-qty-btn" data-lb-id="' + esc(doc.id) + '" data-lb-qty="' + (qty + 1) + '" aria-label="Increase quantity">+</button>' +
          '</div></div>';
      });
    }
    if (badge) badge.textContent = String(count);
    body.innerHTML = html;
    subtotalEl.textContent = "₹" + subtotal;
  }

  function startFirebase() {
    if (!window.firebase || !firebase.apps || !firebase.apps.length) return false;

    authBtn.addEventListener("click", function () {
      if (state.user) {
        firebase.auth().signOut();
      } else {
        firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (err) {
          if (err && err.code !== "auth/popup-closed-by-user" && err.code !== "auth/cancelled-popup-request") {
            alert("Login nahi ho paya: " + (err.message || err));
          }
        });
      }
    });

    firebase.auth().onAuthStateChanged(function (user) {
      state.user = user;
      authBtn.textContent = user ? "Logout" : "Login";
      if (unsubscribeCart) { unsubscribeCart(); unsubscribeCart = null; }
      if (user) {
        unsubscribeCart = firebase.firestore().collection("users").doc(user.uid).collection("cart").onSnapshot(
          function (snap) { renderCart(snap, user); },
          function (err) { console.error("Cart fetch error:", err); }
        );
      } else {
        renderCart(null, null);
      }
      state.authCallbacks.forEach(function (cb) { try { cb(user); } catch (e) { console.error(e); } });
    });
    return true;
  }

  ready(function () {
    if (startFirebase()) return;
    var tries = 0;
    var timer = setInterval(function () {
      if (startFirebase() || ++tries > 20) clearInterval(timer);
    }, 250);
  });
})();
