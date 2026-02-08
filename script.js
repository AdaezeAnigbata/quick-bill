"use strict";

// 1. SELECT DOM ELEMENTS
const labelDate = document.querySelector(".date-now");
const containerItems = document.querySelector(".invoice__items");
const labelSum = document.querySelector(".summary__value");

// Input Fields (Client Info)
const inputClientName = document.querySelector(".input-client-name");
const inputClientAddress = document.querySelector(".input-client-address");
const inputClientPhone = document.querySelector(".input-client-phone");

// Display Fields (Preview Invoice)
const displayClientName = document.querySelector(".display-client-name");
const displayClientAddress = document.querySelector(".display-client-address");
const displayClientPhone = document.querySelector(".display-client-phone");

// Input Fields (Product Info)
const inputDesc = document.querySelector(".input-desc");
const inputPrice = document.querySelector(".input-price");
const inputQty = document.querySelector(".input-qty");

// Buttons
const btnAdd = document.querySelector(".btn--add");
const btnPrint = document.querySelector(".btn--print");
const btnWhatsapp = document.querySelector(".btn--whatsapp");

// APP STATE
let items = [];

// 2. HELPER FUNCTIONS

// Format Currency to Naira (₦)
const formatCur = function (value) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(value);
};

// Format Date
const formatDate = function () {
  const now = new Date();
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
};

// Render UI (Loop through array + Calculate Total)
const updateUI = function () {
  // Clear the current list
  containerItems.innerHTML = "";

  let grandTotal = 0;

  items.forEach(function (item, i) {
    const total = item.price * item.qty;
    grandTotal += total;

    const html = `
      <div class="row item-row" data-id="${i}">
        <span class="item-desc">${item.description}</span>
        <span class="item-qty">${item.qty}</span>
        <span class="item-price">${formatCur(item.price)}</span>
        <span class="item-total">${formatCur(total)}</span>
        <button class="btn--delete"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    containerItems.insertAdjacentHTML("beforeend", html);
  });

  // Update Grand Total Text
  labelSum.textContent = formatCur(grandTotal);
};

// 3. EVENT HANDLERS

// Set Date on Load
labelDate.textContent = formatDate();

// REAL-TIME UPDATES (Client Info)
inputClientName.addEventListener("input", function (e) {
  displayClientName.textContent = e.target.value || "Client Name";
});

inputClientAddress.addEventListener("input", function (e) {
  displayClientAddress.textContent = e.target.value || "Client Address";
});

inputClientPhone.addEventListener("input", function (e) {
  displayClientPhone.textContent = e.target.value || "Client Phone";
});

// ADD ITEM BUTTON
btnAdd.addEventListener("click", function (e) {
  e.preventDefault();

  const desc = inputDesc.value;
  const price = Number(inputPrice.value);
  const qty = Number(inputQty.value);

  // Guard Clause (Validation)
  if (!desc || price <= 0 || qty <= 0) return;

  // Add to State
  items.push({ description: desc, price: price, qty: qty });

  // Update Screen
  updateUI();

  // Reset Inputs
  inputDesc.value = inputPrice.value = "";
  inputQty.value = 1;
  inputDesc.focus();
});

// DELETE ITEM BUTTON (Event Delegation)
containerItems.addEventListener("click", function (e) {
  const btn = e.target.closest(".btn--delete");
  if (!btn) return;

  const index = btn.closest(".item-row").dataset.id;
  items.splice(index, 1);
  updateUI();
});

// PRINT BUTTON
btnPrint.addEventListener("click", function () {
  window.print();
});

// WHATSAPP BUTTON (The Logic)
btnWhatsapp.addEventListener("click", function () {
  const clientName = inputClientName.value || "Client";
  const totalAmount = labelSum.textContent;

  const myPhoneNumber = "2348100164984";

  const message = `Hello Adaeze, I have received the invoice for *${clientName}*. The total amount is *${totalAmount}*. I will make the payment to your GTBank account now.`;

  const url = `https://wa.me/${myPhoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});
