# AI Computer Assistant - Beginner's Guide

A friendly, interactive web application designed to help computer beginners learn essential PC skills. This project provides step-by-step guides with visual aids, search functionality, and a supportive AI-like interface.

## 🌟 Features

- **Interactive Guides:** Over 27 topics covering basics (mouse, keyboard), internet (email, shopping), and advanced (security, settings).
- **Visual Aids:** High-quality illustrations for complex steps like creating folders.
- **Smart Search/Filter:** Quickly find topics by name or category.
- **Dark Mode:** Easy on the eyes with support for light and dark themes.
- **Beginner Focused:** Clear, simple language and highlighted keyboard shortcut keys.

## 📁 Project Structure

- `index.html`: Main structure and UI layout.
- `app.js`: Core logic, topic database, and interaction handling.
- `style.css`: Modern design system and dark theme support.
- `assets/`: Contains visual aids and illustrative images.

## 🚀 How to Run

You can run this project in several ways:

### 1. Direct Open
Double-click the `index.html` file or run this in your terminal:
```powershell
start index.html
```

### 2. Local Server (Recommended)
Running via a local server ensures all assets and scripts load correctly.

**Option A: Using Node.js**
If you have Node.js installed:
```powershell
npx http-server
```
Then visit: `http://localhost:8080`

**Option B: Using Python**
If you have Python installed:
```powershell
python -m http.server
```
Then visit: `http://localhost:8000`

## 🛠️ Customization

To add new topics:
1. Open `app.js`.
2. Locate the `topics` array.
3. Add a new object following this structure:
```javascript
{
    id: "your-id",
    category: "Basics|Internet|Advanced",
    title: "Your Title",
    content: "<h3>Heading</h3><p>Your content...</p>"
}
```

## ❤️ Credits
Designed for beginners to make learning technology fun and easy.
