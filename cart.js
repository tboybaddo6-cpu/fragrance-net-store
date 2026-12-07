
/* FRAGRANCE NET - COMPLETE SHOPPING CART */
(function () {
  "use strict";

  const WHATSAPP = "15758327844";
  const ORDER_FORM = "https://formsubmit.app/f/4xjkqke7ft";

  const PAYMENT_METHODS = [
    "CASHAPP",
    "PAYPAL",
    "ZELLE",
    "CHIME",
    "US BANK",
    "Western Union",
    "APPLE PAY",
    "VENMO",
    "GIFT CARD",
    "BITCOIN",
    "E-Transfer",
    "OnePay",
    "GCash"
  ];

  let cart = [];

  try {
    cart = JSON.parse(
      localStorage.getItem("fragranceCart") || "[]"
    );

    if (!Array.isArray(cart)) cart = [];
  } catch (error) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(
        "fragranceCart",
        JSON.stringify(cart)
      );
    } catch (error) {
      console.warn("Cart could not be saved.", error);
    }
  }

  function money(amount) {
    return "$" + Number(amount).toFixed(2);
  }

  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function createCart() {
    if (!document.getElementById("fn-cart-style")) {
      const style = document.createElement("style");
      style.id = "fn-cart-style";

      style.textContent = `
      #fn-cart-button {
        position:fixed;
        display:block;
        visibility:visible;
        opacity:1;
        pointer-events:auto;
        top:118px;
        right:16px;
        bottom:auto;
        z-index:99998;
        background:#c9a45c;
        color:#111;
        border:0;
        border-radius:7px;
        padding:14px 18px;
        font-weight:bold;
        font-size:13px;
        cursor:pointer;
        box-shadow:0 3px 12px #0008;
      }

      .fn-add {
        display:block;
        width:100%;
        margin-top:10px;
        padding:13px;
        background:#c9a45c;
        color:#111;
        border:0;
        border-radius:5px;
        font-weight:bold;
        cursor:pointer;
      }

      #fn-cart-overlay {
        display:none;
        position:fixed;
        inset:0;
        z-index:2147483646;
        background:rgba(0,0,0,.82);
        align-items:center;
        justify-content:center;
        padding:14px;
      }

      .fn-cart-box {
        width:100%;
        max-width:520px;
        max-height:90vh;
        overflow-y:auto;
        background:#fff;
        color:#222;
        padding:20px;
        border-radius:10px;
        font-family:Arial,sans-serif;
      }

      .fn-cart-box h2 {
        margin-top:8px;
        color:#17130c;
      }

      .fn-close {
        float:right;
        border:0;
        background:none;
        font-size:28px;
        cursor:pointer;
      }

      .fn-item {
        padding:13px 0;
        border-bottom:1px solid #ddd;
      }

      .fn-quantity-control {
        display:inline-flex;
        align-items:center;
        gap:0;
        margin:8px 10px 8px 8px;
        border:1px solid #d6c8b8;
        border-radius:6px;
        overflow:hidden;
        vertical-align:middle;
        background:#fff;
      }
      .fn-quantity-control button {
        width:38px;
        height:38px;
        border:0;
        background:#f1e8de;
        color:#351c27;
        font-size:22px;
        font-weight:bold;
        cursor:pointer;
        touch-action:manipulation;
      }
      .fn-quantity-control button:active { background:#dfcfbd; }
      .fn-quantity-control input {
        width:48px!important;
        height:38px;
        box-sizing:border-box;
        border:0!important;
        border-left:1px solid #e5dbd1!important;
        border-right:1px solid #e5dbd1!important;
        border-radius:0!important;
        margin:0!important;
        padding:4px!important;
        text-align:center;
        font-weight:bold;
        font-size:15px;
      }
      .fn-quantity-control input::-webkit-inner-spin-button,
      .fn-quantity-control input::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }
      .fn-quantity-control input { -moz-appearance:textfield; }

      .fn-remove {
        padding:7px 10px;
        background:#eee;
        border:0;
        border-radius:4px;
        cursor:pointer;
      }

      .fn-cart-box input,
      .fn-cart-box textarea,
      .fn-cart-box select {
        display:block;
        width:100%;
        box-sizing:border-box;
        padding:12px;
        margin:7px 0 14px;
        border:1px solid #ccc;
        border-radius:5px;
        font-size:14px;
      }

      .fn-checkout,
      .fn-submit {
        width:100%;
        padding:14px;
        margin-top:12px;
        background:#c9a45c;
        color:#111;
        border:0;
        border-radius:5px;
        font-weight:bold;
        cursor:pointer;
      }

      .fn-note {
        font-size:13px;
        line-height:1.6;
        color:#d8cfb8;
      }
      /* Black and gold luxury cart */
      #fn-cart-button,.fn-add,.fn-checkout,.fn-submit{
        background:linear-gradient(120deg,#9d7922,#e4c65e)!important;
        color:#080808!important;
        border:1px solid #d4af37!important;
      }
      .fn-cart-box{
        background:#101010!important;
        color:#f5f0e3!important;
        border:1px solid #b18b2e!important;
        box-shadow:0 18px 55px rgba(0,0,0,.65);
      }
      .fn-cart-box h2,.fn-cart-box h3,.fn-cart-box strong{color:#f0d77d!important}
      .fn-close{color:#e4c65e!important}
      .fn-item{border-bottom:1px solid #55431b!important;color:#f2ecdc!important}
      .fn-quantity-control{background:#171717!important;border-color:#806522!important}
      .fn-quantity-control button{background:#2a2417!important;color:#f0d77d!important}
      .fn-quantity-control button:active{background:#4a3a19!important}
      .fn-quantity-control input{background:#101010!important;color:#f5f0e3!important;border-color:#806522!important}
      .fn-remove{background:#292929!important;color:#f0d77d!important;border:1px solid #806522!important}
      .fn-cart-box input,.fn-cart-box textarea,.fn-cart-box select{
        background:#181818!important;color:#f5f0e3!important;
        border:1px solid #806522!important;
      }
      .fn-cart-box input::placeholder,.fn-cart-box textarea::placeholder{color:#a99d80!important}
      .fn-note{color:#d8cfb8!important}
    `;

      document.head.appendChild(style);
    }

    let button = document.getElementById("fn-cart-button");
    if (!button) {
      button = document.createElement("button");
      button.id = "fn-cart-button";
      document.body.appendChild(button);
    }
    button.type = "button";
    button.innerHTML = '🛒 <span id="fn-count">0</span>';
    button.style.cssText += ";position:fixed!important;top:118px!important;right:16px!important;bottom:auto!important;z-index:2147483000!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;touch-action:manipulation!important;";
    const positionCartButton = function () {
      const mobile = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
      button.style.setProperty("top", mobile ? "84px" : "118px", "important");
      button.style.setProperty("right", mobile ? "12px" : "16px", "important");
      button.style.setProperty("padding", mobile ? "11px 14px" : "14px 18px", "important");
    };
    positionCartButton();
    if (!button.dataset.fnResponsivePosition) {
      button.dataset.fnResponsivePosition = "1";
      window.addEventListener("resize", positionCartButton, { passive: true });
    }
    button.setAttribute("aria-label", "Open shopping cart");

    let overlay = document.getElementById("fn-cart-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "fn-cart-overlay";
      document.body.appendChild(overlay);
    }
    if (!overlay.querySelector("#fn-cart-content")) {
      overlay.innerHTML = `
        <div class="fn-cart-box">
          <button class="fn-close" type="button" aria-label="Close cart">×</button>
          <div id="fn-cart-content"></div>
        </div>
      `;
    }
    const closeButton = overlay.querySelector(".fn-close");
    if (closeButton && !closeButton.dataset.fnBound) {
      closeButton.dataset.fnBound = "1";
      closeButton.addEventListener("click", function (event) {
        event.preventDefault();
        closeCart();
      });
    }
    if (!overlay.dataset.fnBound) {
      overlay.dataset.fnBound = "1";
      overlay.addEventListener("click", function (event) {
        if (event.target === overlay) closeCart();
      });
    }

    // Bind both the native click and a delegated fallback for mobile browsers.
    const handleCartOpen = function (event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      showCart();
      openCart();
    };
    button.onclick = handleCartOpen;
    if (!document.documentElement.dataset.fnCartDelegate) {
      document.documentElement.dataset.fnCartDelegate = "1";
      document.addEventListener("click", function (event) {
        const target = event.target && event.target.closest
          ? event.target.closest("#fn-cart-button")
          : null;
        if (target) handleCartOpen(event);
      }, true);
    }

    updateCount();
  }

  function openCart() {
    const overlay = document.getElementById(
      "fn-cart-overlay"
    );

    if (overlay) {
      overlay.style.display = "flex";
      overlay.style.visibility = "visible";
      overlay.style.pointerEvents = "auto";
    }
  }

  function closeCart() {
    const overlay = document.getElementById(
      "fn-cart-overlay"
    );

    if (overlay) overlay.style.display = "none";
  }

  function updateCount() {
    const count = document.getElementById("fn-count");

    if (!count) return;

    count.textContent = cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  function addToCart(name, price, minimum, purchaseType) {
    const moq = Math.max(1, parseInt(minimum, 10) || 1);
    const type = purchaseType || "Retail";
    const existing = cart.find(function (item) {
      return item.name === name && (item.type || "Retail") === type;
    });

    if (existing) {
      existing.qty = Math.max(moq, existing.qty + 1);
      existing.moq = Math.max(existing.moq || 1, moq);
    } else {
      cart.push({
        name: name,
        price: price,
        qty: moq,
        moq: moq,
        type: type
      });
    }

    saveCart();
    updateCount();
    // Adding a product must never open the cart automatically.
  }

  function showCart() {
    const content = document.getElementById(
      "fn-cart-content"
    );

    if (!content) {
      console.error("Fragrance Net cart panel is missing.");
      return;
    }

    if (cart.length === 0) {
      content.innerHTML = `
        <h2>Your Shopping Cart</h2>
        <button type="button" class="fn-remove" id="fn-track-order">TRACK AN ORDER</button>
        <p>Your cart is currently empty.</p>
        <p>Add your favourite perfumes to get started.</p>
      `;

      const trackButton = content.querySelector("#fn-track-order");
      if (trackButton) trackButton.addEventListener("click", showTrackingForm);
      openCart();
      return;
    }

    const total = cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);

    let html = '<h2>Your Shopping Cart</h2><button type="button" class="fn-remove" id="fn-track-order">TRACK AN ORDER</button>';

    cart.forEach(function (item, index) {
      html += `
        <div class="fn-item">
          <strong>${escapeText(item.name)}</strong>
          <p>${money(item.price)} each</p>
          <label>Quantity:</label>
          <div class="fn-quantity-control" aria-label="Adjust quantity">
            <button type="button" data-quantity-minus="${index}" aria-label="Decrease quantity">−</button>
            <input
              type="number"
              inputmode="numeric"
              min="${item.moq || 1}"
              step="1"
              value="${item.qty}"
              data-quantity="${index}"
              aria-label="Item quantity"
            >
            <button type="button" data-quantity-plus="${index}" aria-label="Increase quantity">+</button>
          </div>
          <button
            type="button"
            class="fn-remove"
            data-remove="${index}"
          >
            Remove
          </button>
        </div>
      `;
    });

    html += `
      <p class="fn-note">Items subtotal: ${money(total)}<br>Shipping and any applicable taxes are quoted separately after we confirm your delivery destination.</p>
      <h3>Order subtotal: ${money(total)}</h3>
      <button
        type="button"
        class="fn-checkout"
        id="fn-proceed"
      >
        PROCEED TO CHECKOUT
      </button>
    `;

    content.innerHTML = html;

    content.querySelectorAll("[data-quantity]").forEach(
      function (input) {
        input.addEventListener("change", function () {
          const index = Number(input.dataset.quantity);
          const quantity = parseInt(input.value, 10);

          if (cart[index]) {
            cart[index].qty = Math.max(cart[index].moq || 1, quantity || 1);
            saveCart();
            updateCount();
            showCart();
          }
        });
      }
    );

    function changeItemQuantity(index, change) {
      if (!cart[index]) return;
      const minimum = Math.max(1, Number(cart[index].moq) || 1);
      const current = Math.max(minimum, parseInt(cart[index].qty, 10) || minimum);
      cart[index].qty = Math.max(minimum, current + change);
      saveCart();
      updateCount();
      showCart();
    }

    content.querySelectorAll("[data-quantity-minus]").forEach(function(button) {
      button.addEventListener("click", function() {
        changeItemQuantity(Number(button.dataset.quantityMinus), -1);
      });
    });

    content.querySelectorAll("[data-quantity-plus]").forEach(function(button) {
      button.addEventListener("click", function() {
        changeItemQuantity(Number(button.dataset.quantityPlus), 1);
      });
    });

    content.querySelectorAll("[data-remove]").forEach(
      function (button) {
        button.addEventListener("click", function () {
          const index = Number(button.dataset.remove);

          cart.splice(index, 1);
          saveCart();
          updateCount();
          showCart();
        });
      }
    );

    content.querySelector("#fn-proceed").addEventListener(
      "click",
      checkout
    );
    const trackButton = content.querySelector("#fn-track-order");
    if (trackButton) trackButton.addEventListener("click", showTrackingForm);
    openCart();
  }

  function checkout() {
    const content = document.getElementById("fn-cart-content");
    if (!content || cart.length === 0) return;

    const options = PAYMENT_METHODS.map(function (method) {
      return `<option value="${escapeText(method)}">${escapeText(method)}</option>`;
    }).join("");

    content.innerHTML = `
      <h2>Customer Checkout</h2>
      <p>Please provide your delivery details, then choose how you want to submit your order.</p>

      <form id="fn-order-form">
        <label>Full name</label>
        <input name="name" autocomplete="name" required>

        <label>Email address</label>
        <input name="email" type="email" autocomplete="email" required>

        <label>Phone number</label>
        <input name="phone" type="tel" autocomplete="tel" required>

        <label>Delivery address</label>
        <textarea name="address" rows="3" required></textarea>

        <label>Order notes (optional)</label>
        <textarea name="notes" rows="2" placeholder="Any preferences or delivery instructions"></textarea>

        <label>Preferred payment method</label>
        <select name="payment" required>
          <option value="">Choose payment method</option>
          ${options}
        </select>

        <p class="fn-note">
          Your order is a request, not an online payment. Our team will confirm stock, final pricing, shipping and payment instructions before you pay. Choose how to send your request:
        </p>

        <button class="fn-submit" type="button" id="fn-email-order">
          SUBMIT ORDER VIA EMAIL
        </button>
        <button class="fn-checkout" type="button" id="fn-whatsapp-order">
          SUBMIT ORDER VIA WHATSAPP
        </button>
      </form>
    `;

    const form = document.getElementById("fn-order-form");
    document.getElementById("fn-email-order").addEventListener("click", function () {
      submitOrder(form, "email");
    });
    document.getElementById("fn-whatsapp-order").addEventListener("click", function () {
      submitOrder(form, "whatsapp");
    });
  }

  function clearCompletedCart(channel) {
    cart = [];
    try {
      localStorage.removeItem("fragranceCart");
    } catch (error) {}
    saveCart();
    updateCount();

    const content = document.getElementById("fn-cart-content");
    if (content) {
      content.innerHTML = channel === "whatsapp"
        ? "<h2>Order ready in WhatsApp</h2><p>Your cart has been cleared. Please press Send in WhatsApp to place your order.</p>"
        : "<h2>Thank you for your order!</h2><p>Your order has been submitted by email and your cart is now empty.</p>";
    }
  }

  function submitOrder(form, channel) {
    if (!form || !form.reportValidity() || cart.length === 0) return;

    const details = new FormData(form);
    const orderReference = "FN-" + Date.now().toString(36).toUpperCase();
    const total = cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    const newline = String.fromCharCode(10);
    const items = cart.map(function (item) {
      return item.name + " (" + (item.type || "Wholesale") + ") x " + item.qty + " = " + money(item.price * item.qty);
    }).join(newline);

    const message = [
      "FRAGRANCE NET WEBSITE ORDER",
      "",
      items,
      "",
      "TOTAL: " + money(total),
      "",
      "Order reference: " + orderReference,
      "Customer: " + details.get("name"),
      "Email: " + details.get("email"),
      "Phone: " + details.get("phone"),
      "Address: " + details.get("address"),
      "Payment: " + details.get("payment"),
      "Order notes: " + (details.get("notes") || "None"),
      "",
      "Please confirm my order and send payment instructions."
    ].join(newline);

    try {
      localStorage.setItem("fnLastOrderReference", orderReference);
      localStorage.setItem("fnLastOrderEmail", String(details.get("email") || ""));
    } catch (error) {}

    if (channel === "whatsapp") {
      const whatsappURL = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message);
      window.open(whatsappURL, "_blank");
      clearCompletedCart("whatsapp");
      alert("Your cart has been cleared. Please press Send in WhatsApp to complete your order.");
      return;
    }

    const submission = new FormData();
    submission.append("order_reference", orderReference);
    submission.append("customer_name", details.get("name"));
    submission.append("customer_email", details.get("email"));
    submission.append("phone_number", details.get("phone"));
    submission.append("delivery_address", details.get("address"));
    submission.append("preferred_payment_method", details.get("payment"));
    submission.append("customer_notes", details.get("notes") || "");
    submission.append("order_items", items);
    submission.append("order_total", money(total));
    submission.append("order_message", message);
    submission.append("_subject", "New Fragrance Net website order - " + orderReference);
    submission.append("_replyto", details.get("email"));

    const emailButton = document.getElementById("fn-email-order");
    if (emailButton) {
      emailButton.disabled = true;
      emailButton.textContent = "SENDING ORDER...";
    }

    // Keep the cart until the email service confirms successful submission.
    fetch(ORDER_FORM, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: submission
    }).then(function (response) {
      if (!response.ok) throw new Error("Email order submission failed");
      clearCompletedCart("email");
      alert("Your order has been submitted to Fragrance Net by email. Your cart is now empty. Our team will contact you shortly.");
    }).catch(function () {
      if (emailButton) {
        emailButton.disabled = false;
        emailButton.textContent = "SUBMIT ORDER VIA EMAIL";
      }
      alert("We couldn't confirm that your email order was received. Your cart has been kept so you can try again or submit through WhatsApp.");
    });
  }


  function showTrackingForm() {
    const content = document.getElementById("fn-cart-content");
    if (!content) return;
    let savedReference = "";
    let savedEmail = "";
    try {
      savedReference = localStorage.getItem("fnLastOrderReference") || "";
      savedEmail = localStorage.getItem("fnLastOrderEmail") || "";
    } catch (error) {}

    content.innerHTML = `
      <h2>Track Your Order</h2>
      <p class="fn-note">Enter the order reference and email address used at checkout. Our team will confirm your latest order status.</p>
      <form id="fn-track-form">
        <label>Order reference</label>
        <input name="order_reference" value="${escapeText(savedReference)}" placeholder="e.g. FN-ABC123" required>
        <label>Checkout email address</label>
        <input name="customer_email" type="email" value="${escapeText(savedEmail)}" placeholder="you@example.com" required>
        <button class="fn-submit" type="submit">REQUEST UPDATE BY EMAIL</button>
        <button class="fn-checkout" type="button" id="fn-track-whatsapp">REQUEST UPDATE ON WHATSAPP</button>
      </form>
    `;

    const trackForm = document.getElementById("fn-track-form");
    trackForm.addEventListener("submit", function(event) {
      event.preventDefault();
      if (!trackForm.reportValidity()) return;
      const data = new FormData(trackForm);
      const ref = String(data.get("order_reference") || "").trim();
      const email = String(data.get("customer_email") || "").trim();
      const request = new FormData();
      request.append("order_reference", ref);
      request.append("customer_email", email);
      request.append("_subject", "Order status update request - " + ref);
      request.append("request_type", "Customer requested an order status update by email.");
      fetch(ORDER_FORM, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: request
      }).then(function(response) {
        if (!response.ok) throw new Error("Request could not be sent");
        alert("Your update request has been sent. Our team will reply to your checkout email.");
        trackForm.reset();
      }).catch(function() {
        alert("We couldn't send the email request right now. Please use the WhatsApp option.");
      });
    });

    document.getElementById("fn-track-whatsapp").addEventListener("click", function() {
      if (!trackForm.reportValidity()) return;
      const data = new FormData(trackForm);
      const ref = String(data.get("order_reference") || "").trim();
      const email = String(data.get("customer_email") || "").trim();
      const message = "Hello Fragrance Net, I would like an update on my order.\nOrder reference: " + ref + "\nCheckout email: " + email;
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message), "_blank");
    });
  }

  function addButtons() {
    document.querySelectorAll("article.card").forEach(
      function (card) {
        if (card.querySelector(".fn-add")) return;

        const nameElement = card.querySelector(".info h3");

        if (!nameElement) return;

        const name = nameElement.textContent.trim();

        const retail = Array.from(
          card.querySelectorAll(".prices > div")
        ).find(function (element) {
          const label = element.querySelector("label");

          return label &&
            ["RETAIL", "PRICE", "WHOLESALE PRICE"].includes(label.textContent.trim().toUpperCase());
        });

        if (!retail) return;

        const priceElement = retail.querySelector("b");

        if (!priceElement) return;

        const price = parseFloat(
          priceElement.textContent.replace(/[^0-9.]/g, "")
        );

        if (!name || !Number.isFinite(price) || price <= 0) {
          return;
        }

        const button = document.createElement("button");

        button.type = "button";
        button.className = "fn-add";
        button.textContent = "ADD TO CART";
        button.setAttribute("data-product-name", name);
        button.setAttribute("data-product-price", price);
        button.setAttribute("data-product-moq", "1");
        button.setAttribute("data-product-type", "Retail");

        button.addEventListener("click", function () {
          addToCart(name, price, 1, "Retail");
        });

        const info = card.querySelector(".info");

        if (info) info.appendChild(button);
      }
    );
  }

  function initialize() {
    try {
      createCart();

      // Bind directly to catalogue buttons, including cards rendered after page load.
      if (!document.documentElement.dataset.fnAddDelegate) {
        document.documentElement.dataset.fnAddDelegate = "1";
        document.addEventListener("click", function (event) {
          const button = event.target && event.target.closest
            ? event.target.closest(".fn-add")
            : null;
          if (!button) return;
          event.preventDefault();
          event.stopPropagation();
          const name = button.getAttribute("data-product-name") || "";
          const price = Number(button.getAttribute("data-product-price"));
          const moq = Number(button.getAttribute("data-product-moq")) || 1;
          const type = button.getAttribute("data-product-type") || "Retail";
          if (name && Number.isFinite(price) && price > 0) {
            addToCart(name, price, moq, type);
            const original = button.textContent;
            button.textContent = "ADDED ✓";
            window.setTimeout(function () {
              if (button.isConnected) button.textContent = original;
            }, 1200);
          }
        }, true);
      }

      addButtons();
      const observer = new MutationObserver(function () {
        addButtons();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      updateCount();
    } catch (error) {
      console.error("Fragrance Net cart error:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
