# 🃏 Jokastic - Joker Scoreboard

A digital scorekeeping application for the popular Georgian card game **"Joker"**. This app replaces pen and paper, automating complex point calculations, penalties ("Xishti"), and bonuses ("Premia") in real-time.

> **⚠️ Archive Note:** This repository is a restoration of an older project, uploaded here as a single commit for portfolio demonstration purposes.

### 🔴 **Live Demo:** [https://jokastic.netlify.app/](https://jokastic.netlify.app/)

---

## ✨ Features

- **📱 Mobile First Design**: Fully optimized for mobile screens to replace paper scorecards during real games.
- **Automated Scoring Logic**: Instantly calculates scores based on bets ("Drew") vs. actual tricks taken.
- **Complex Rules Handling**:
  - Automatically handles **Premia** (Bonus) calculations.
  - Calculates **Xishti** (Penalty) logic.
  - Standard progressive rounds (1 → 9 → 1).
- **Persistence**: Uses `LocalStorage` to save the game state, so you never lose the score if the page refreshes.
- **Material Design**: Utilizes MUI DataGrid for a clean, spreadsheet-like interface.

---

## 🛠 Tech Stack

- **Frontend**: React 19 (Vite)
- **UI Framework**: Material UI v6 (@mui/material)
- **Grid System**: MUI X DataGrid
- **State Management**: React Hooks (`useState`, `useEffect`)

---


---

## 👤 Author

**Dato Sebiskveradze**
Frontend Developer
