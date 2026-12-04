
/* FRAGRANCE NET SHOPPING CART */
(() => {
  const WHATSAPP = "15758327844";
  const PAYMENT_METHODS = [
    "CASHAPP", "PAYPAL", "ZELLE", "CHIME", "US BANK",
    "Western Union", "APPLE PAY", "VENMO", "GIFT CARD",
    "BITCOIN", "E-Transfer", "OnePay", "GCash"
  ];

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("fragranceCart") || "[]");
  } catch (e) {}

  const save = () =>
    localStorage.setItem("fragranceCart", JSON.stringify(cart));

  const money = n => "$" + Number(n).toFixed(2);

  const css = document.createElement("style");
  css.textContent = `
    .fn-add,.fn-open,.fn-submit {
      background:#c9a45c;color:#111;border:0;padding:12px;
      border-radius:6px;font-weight:bold;cursor:pointer;
    }
    .fn-add{width:100%;margin-top:10px}
    .fn-open{position:fixed;right:15px;bottom:18px;z-index:9998}
    .fn-window{display:none;position:fixed;inset:0;background:#000b;
      z-index:99999;align-items:center;justify-content:center;padding:12px}
    .fn-box{background:white;color:#222;padding:20px;border-radius:10px;
      width:100%;max-width:520px;max-height:90vh;overflow:auto;font-family:Arial}
    .fn-box input,.fn-box textarea,.fn-box select{
      width:100%;box-sizing:border-box;padding:12px;margin:5px 0 12px;
      border:1px solid #bbb;border-radius:5px
    }
    .fn-submit{width:100%;margin-top:12px}
    .fn-item{padding:12px 0;border-bottom:1px solid #ddd}
    .fn-close{float:right;font-size:24px;background:none;border:0}
  `;
  document.head.appendChild(css);

  const open = document.createElement("button");
  open.className = "fn-open";
  open.type = "button";
  open.innerHTML = 'MY CART (<span id="fn-count">0</span>)';
  document.body.appendChild(open);

  const windowBox = document.createElement("div");
  windowBox.className = "fn-window";
  windowBox.innerHTML = `
    <div class="fn-box">
      <button class="fn-close" type="button">×</button>
      <div id="fn-content"></div>
    </div>`;
  document.body.appendChild(windowBox);

  const content = windowBox.querySelector("#fn-content");

  function count() {
    document.getElementById("fn-count").textContent =
      cart.reduce((s,p) => s + p.qty, 0);
  }

  function add(name, price) {
    const item = cart.find(p => p.name === name);
    if (item) item.qty++;
    else cart.push({name,price,qty:1});
    save();
    count();
    showCart();
    windowBox.style.display = "flex";
  }

  function showCart() {
    if (!cart.length) {
      content.innerHTML = "<h2>Your cart is empty</h2>";
      return;
    }

    const total = cart.reduce((s,p) => s + p.price*p.qty, 0);

    content.innerHTML = `
      <h2>Your Shopping Cart</h2>
      ${cart.map((p,i) => `
        <div class="fn-item">
          <strong>${escapeText(p.name)}</strong><br>
          ${money(p.price)} each<br>
          Quantity:
          <input type="number" min="1" value="${p.qty}"
            data-quantity="${i}">
          <button type="button" data-remove="${i}">Remove</button>
        </div>
      `).join("")}
      <h3>Total: ${money(total)}</h3>
      <button class="fn-submit" id="fn-next" type="button">
        PROCEED TO CHECKOUT
      </button>
    `;

    content.querySelectorAll("[data-quantity]").forEach(el => {
      el.addEventListener("change", () => {
        cart[Number(el.dataset.quantity)].qty =
          Math.max(1,parseInt(el.value)||1);
        save(); showCart(); count();
      });
    });

    content.querySelectorAll("[data-remove]").forEach(el => {
      el.addEventListener("click", () => {
        cart.splice(Number(el.dataset.remove),1);
        save(); showCart(); count();
      });
    });

    content.querySelector("#fn-next").onclick = checkout;
  }

  function checkout() {
    content.innerHTML = `
      <h2>Customer Checkout</h2>
      <p>Please enter your delivery details.</p>
      <form id="fn-form">
        <label>Full name</label>
        <input name="name" required>
        <label>Phone number</label>
        <input name="phone" required>
        <label>Delivery address</label>
        <textarea name="address" required></textarea>
        <label>Preferred payment method</label>
        <select name="payment" required>
          <option value="">Choose payment method</option>
          ${PAYMENT_METHODS.map(p =>
            `<option>${p}</option>`).join("")}
        </select>
        <p style="font-size:13px">
          For payment instructions, contact our sales team through
          WhatsApp or email after placing your order.
        </p>
        <button class="fn-submit" type="submit">
          SUBMIT ORDER ON WHATSAPP
        </button>
      </form>
    `;

    document.getElementById("fn-form").onsubmit = e => {
  e.preventDefault();
  const form = e.target;
  if (!form.reportValidity()) return;

  const f = new FormData(form);
  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);
  const items = cart.map(p =>
    p.name + " x " + p.qty + " = " + money(p.price * p.qty)
  ).join("\n");

  const message =
    "NEW FRAGRANCE NET ORDER\n\n" +
    items + "\n\nTOTAL: " + money(total) +
    "\n\nCustomer: " + f.get("name") +
    "\nPhone: " + f.get("phone") +
    "\nAddress: " + f.get("address") +
    "\nPayment: " + f.get("payment") +
    "\n\nPlease confirm my order and send payment instructions.";

  const submission = new FormData();
  submission.append("customer_name", f.get("name"));
  submission.append("phone_number", f.get("phone"));
  submission.append("delivery_address", f.get("address"));
  submission.append("preferred_payment_method", f.get("payment"));
  submission.append("order_items", items);
  submission.append("order_total", money(total));
  submission.append("_subject", "New Fragrance Net website order");
  submission.append("_gotcha", "");

  window.open(
    "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message),
    "_blank"
  );

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "SENDING ORDER DETAILS...";

  fetch("https://formsubmit.app/f/4xjkqke7ft", {
    method: "POST",
    headers: { "Accept": "application/json" },
    body: submission
  })
  .then(async response => {
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.error?.message || "Submission failed");
    }
    const status = document.createElement("p");
    status.style.cssText = "color:green;font-weight:bold";
    status.textContent = "Order details submitted! Please send the WhatsApp message to complete your order.";
    form.appendChild(status);
    button.textContent = "ORDER DETAILS SUBMITTED";
  })
  .catch(error => {
    const status = document.createElement("p");
    status.style.cssText = "color:#b00020;font-weight:bold";
    status.textContent = "Email notification could not be confirmed. Please send your WhatsApp order message. " + error.message;
    form.appendChild(status);
    button.disabled = false;
    button.textContent = "TRY AGAIN";
  });
};
      ).join("\n");

      const message =
        "NEW FRAGRANCE NET ORDER\n\n" +
        items + "\n\nTOTAL: " + money(total) +
        "\n\nCustomer: " + f.get("name") +
        "\nPhone: " + f.get("phone") +
        "\nAddress: " + f.get("address") +
        "\nPayment: " + f.get("payment") +
        "\n\nPlease confirm my order and send payment instructions.";

      window.open(
        "https://wa.me/" + WHATSAPP +
        "?text=" + encodeURIComponent(message),
        "_blank"
      );
    };
  }

  function escapeText(value) {
    return String(value).replace(/[&<>"']/g,
      c => ({"&":"&amp;","<":"&lt;",">":"&gt;",
             '"':"&quot;","'":"&#39;"}[c]));
  }

  function addButtons() {
    document.querySelectorAll("article.card").forEach(card => {
      if (card.querySelector(".fn-add")) return;

      const name = card.querySelector(".info h3")?.textContent.trim();
      const retail = [...card.querySelectorAll(".prices > div")]
        .find(d => d.querySelector("label")?.textContent.trim().toUpperCase()
          === "RETAIL");
      const price = parseFloat(
        (retail?.querySelector("b")?.textContent || "")
          .replace(/[^0-9.]/g,"")
      );

      if (!name || !price) return;

      const button = document.createElement("button");
      button.className = "fn-add";
      button.type = "button";
      button.textContent = "ADD TO CART";
      button.onclick = () => add(name,price);
      card.querySelector(".info").appendChild(button);
    });
  }

  open.onclick = () => {
    showCart();
    windowBox.style.display = "flex";
  };

  windowBox.querySelector(".fn-close").onclick = () => {
    windowBox.style.display = "none";
  };

  new MutationObserver(addButtons).observe(
    document.body,{childList:true,subtree:true}
  );

  addButtons();
  count();
})();
