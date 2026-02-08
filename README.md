# ⚡ QuickBill - Invoice Generator

**QuickBill** is an intuitive, fast invoice generator I built to help freelancers and small business owners in Nigeria create professional invoices instantly.

I wanted to build something that solves a real problem: typing out invoices in Word or Excel is slow and annoying. QuickBill lets you type, preview, and send an invoice to a client's WhatsApp in seconds.

## ✨ Key Features

- **Real-Time Preview:** As you type the client's name or add items, the invoice updates instantly on the screen (DOM Manipulation).
- **🇳🇬 Nigerian Currency:** Automatically formats prices to Naira (₦) using the JavaScript `Intl` API.
- **WhatsApp Integration:** With one click, it generates a pre-written message with the total amount and opens WhatsApp to send it to the client.
- **Print-Ready:** I used specific `@media print` CSS so that when you click "Download PDF," it removes all the buttons and prints a clean, professional document.
- **Mobile Responsive:** Works perfectly on Android and iPhone screens.

## 🛠️ Built With

- **HTML5**
- **SCSS (Sass):** I used SCSS to organize my CSS into modules (`_base.scss`, variables, etc.) and used the **BEM** naming convention to keep my code clean.
- **JavaScript (ES6):** Heavy use of Event Listeners, DOM manipulation, and Arrays to manage the invoice items.

## 💻 How I Built It

The core logic relies on **Event Listeners**.

1. **Live input:** When a user types in the form, an `input` event triggers a function that updates the text on the invoice preview immediately.
2. **Array-based state:** I store the invoice items (Description, Price, Qty) in a JavaScript array. When a user adds an item, it gets pushed to the array, and the UI re-renders the list.
3. **Math:** The "Grand Total" is calculated dynamically every time the array changes.

## 🚀 How to Run It

1. **Clone the repo:**

```bash
git clone https://github.com/AdaezeAnigbata/quick-bill.git

```

2. **Install the tools:**
   (I used `live-server` and `sass` for this project)

```bash
npm install

```

3. **Start the app:**

```bash
npm run start

```

---

**Built by Adaeze Anigbata**
Frontend Developer
www.linkedin.com/in/adaezeanigbata
