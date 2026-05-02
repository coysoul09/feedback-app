# Feedback Collection App

A simple feedback form with analytics and IBM integration explanation.

## How to Run

### Step 1 — Install Node.js
Make sure Node.js is installed: https://nodejs.org

### Step 2 — Install dependencies
Open a terminal in this folder and run:
```
npm install
```

### Step 3 — Start the server
```
npm start
```

### Step 4 — Open in browser
Go to: http://localhost:3000

---

## Features
- Submit feedback (name, email, rating, text)
- Form validation with error messages
- Loading spinner on submit
- Analytics: total count, average rating, bar chart
- Sort feedback by newest / highest / lowest
- IBM Cognos, Watson Assistant, IBM Cloud integration explanation

## API Endpoints
- POST /submit-feedback — save a feedback entry
- GET  /feedbacks       — get all entries + analytics
