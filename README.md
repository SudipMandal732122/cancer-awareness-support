# 🎗 Cancer Awareness & Support – React + Vite

A responsive React web page to spread **Cancer Awareness & Support**, featuring an inspiring quotes section and a contact form.

## 🌟 Features

- **Landing Hero Section** with awareness message and banner
- **Live Motivational Quotes** fetched from API
- **Responsive Contact Form** (Frontend only)
- Fully **mobile-friendly UI**
- Built using **React + Vite**


---

## 🚀 Live Demo

*(Add your deployed link here after hosting, e.g. Vercel/Netlify)*

```
https://your-deployed-url.com
```

---

## 🛠 Tech Stack

- React.js
- Vite
- CSS (Fully Responsive)
- Axios (for API requests)

---

## 📦 Installation & Setup

```sh
# Clone the repository
git clone https://github.com/yourusername/cancer-awareness-support.git

# Go to project directory
cd cancer-awareness-support

# Install dependencies
npm install

# Run the development server
npm run dev
```

App will run on:
```
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
│── App.jsx
│── App.css
│── QuoteBox.jsx
│── main.jsx
public/
│── banner1.jpg
screenshots/
│── screenshot.png
│── screenshot2.png
```

---

## 🌐 API Used

```
https://dummyjson.com/quotes/random
```

---

## 🧩 Key Components

### QuoteBox.jsx
Fetches motivational quotes dynamically:
```js
let res = await axios.get("https://dummyjson.com/quotes/random");
setQuote(`${res.data.quote} — ${res.data.author}`);
```

---

## 🧠 Purpose

This project is built to raise awareness and bring motivation to cancer fighters, survivors, and supporters.

> **“Raising hope, increasing awareness, and supporting every fighter.”** 💛

---

## 🤝 Contribution

Feel free to fork this repository and add improvements!

---

## 📩 Contact

Created with ❤️ by **Sudip**

GitHub: https://github.com/SudipMandal732122 
Email: sudipmandal732122@gmail.com

---

## 🖼️ Screenshots

![screenshots1](screenshots/screenshot.png)

![screenshots2](screenshots/screenshot2.png)

