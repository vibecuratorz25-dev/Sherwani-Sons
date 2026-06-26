# SHERWANI SONS — Website Guide
### Everything you need to run your website

---

## 📁 FILE STRUCTURE

```
riyasat/
│
├── index.html          ← The website (open this in a browser)
│
├── js/
│   ├── products.js     ← ✏️  YOUR FILE — Edit products & settings here
│   └── app.js          ← Don't touch (all the logic)
│
├── css/
│   └── style.css       ← Don't touch (all the design)
│
└── images/             ← Put all your product photos here
```

---

## ✏️ HOW TO ADD A PRODUCT

Open **`js/products.js`** — that's the only file you need.

Copy this block and paste it before the last `];`:

```js
{
  id: 11,                          ← Give it the next number
  name: "Your Sherwani Name",
  fabric: "Silk · Zari Work",
  description: "Describe your product here in 1–2 sentences.",
  price: 25000,                    ← Price in numbers only (no ₹)
  originalPrice: 30000,            ← Original price (0 = no discount)
  category: "sherwani",            ← sherwani / kurta / indo / achkan
  badge: "new",                    ← "new" | "hot" | ""
  colors: ["#C9A84C","#1A1714"],   ← Color hex codes for swatches
  sizes: ["38","40","42","44"],    ← Available sizes
  image: "images/photo.jpg",       ← Your product photo filename
  bgStyle: "linear-gradient(135deg,#1A1200,#3D2B00)"  ← Background (if no photo)
},
```

---

## 🖼️ HOW TO ADD PRODUCT PHOTOS

1. Put your photo (JPG or PNG) inside the **`images/`** folder
2. In `products.js`, set: `image: "images/yourfilename.jpg"`
3. Recommended size: **800×1067px** (3:4 ratio) for best results

---

## 📱 HOW WHATSAPP CHECKOUT WORKS

When a customer clicks **"Order via WhatsApp"**, they automatically get:
- A unique Order ID (e.g. `RYS-LK2M4XAB9`)
- Full item list with sizes and quantities
- Subtotal + GST + Shipping breakdown
- Total amount

The message is sent to **your WhatsApp number** automatically.

To change your WhatsApp number, open `js/products.js` and edit:
```js
whatsappNumber: "919509560919",   ← 91 = India code + your 10-digit number
```

---

## ⚙️ OTHER SETTINGS (in `js/products.js`)

| Setting | What it does |
|---|---|
| `storeName` | Your shop name |
| `gstPercent` | GST % shown at checkout (default: 5) |
| `freeShippingAbove` | Orders above this get free shipping |
| `shippingCharge` | Shipping fee for smaller orders |

---

## 🚀 HOW TO GO LIVE

**Free option (Netlify — recommended):**
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Drag your entire `riyasat/` folder onto the Netlify dashboard
3. Your site is live instantly with a free URL
4. You can connect your own domain later

**Or simply** open `index.html` in any browser to test locally.

---

## 💡 QUICK TIPS

- Always keep the `id` numbers unique (1, 2, 3, 4...)
- Don't add a comma after the **last** product in the list
- Use double quotes `"` everywhere — not single quotes `'`
- After editing `products.js`, just refresh the browser — changes appear instantly

---

*Built for Riyasat — 2025*
