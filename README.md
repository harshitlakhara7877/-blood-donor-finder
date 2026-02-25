# BloodDonorFinder
React term III -project 1


# 🩸 Community Blood Donor Finder

A React (Vite) based web application that helps users search and request blood donors efficiently.

This project was built as part of a class assignment to demonstrate React fundamentals including state management, API integration, filtering, conditional rendering, and UI states.

---

## 🚀 Features

### ✅ Core Features
- Fetch donor data from mock API
- Map users → donors
- Display donor cards with:
  - Name
  - Blood Group
  - City
  - Availability
- "Request Help" button (changes to "Request Sent ✅")
- Show total available donors count

### 🎯 Filtering & Search
- Filter donors by blood group
- Search donors by city (Bonus Feature)

### 🔄 Sorting (Bonus Feature)
- Sort donors by availability
- Toggle button to show available donors first

### 🖥 UI States Implemented
- Loading spinner while fetching API data
- "No donors found" message when filter returns empty results

---

## 🛠 Tech Stack

- React (Vite)
- JavaScript (ES6)
- CSS
- JSONPlaceholder Mock API

---

## 🔗 API Used

Mock API:

https://jsonplaceholder.typicode.com/users

Users are mapped to donor objects and static blood groups are added locally.

---

## 📂 Project Structure
src/
├── main.jsx
├── App.jsx
├── components/
│ ├── DonorCard.jsx
│ └── FilterBar.jsx
└── index.css 

---

## 🧠 Concepts Used

- useState (UI + data state management)
- useEffect (API calls on mount)
- Derived state (filteredDonors)
- Conditional rendering
- Array map() for rendering lists
- Proper keys in list rendering
- Toggle interaction
- Sorting using JavaScript sort()
- Spread operator for immutability

---

## 🎓 Learning Outcomes

- Filtering and derived state
- Conditional rendering in React
- Managing multiple UI states
- Handling user interaction
- Working with mock APIs
- Component-based architecture

---

## ✨ Author
Built as part of React learning project.
By Harshit
