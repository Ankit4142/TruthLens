# TruthLens — AI Media Detector

TruthLens is an AI-powered media detection application that helps users identify AI-generated images and videos using the Sightengine GenAI API.

## Features

- Detect AI-generated images and videos.
- Analyze media using the Sightengine API.
- Display AI detection scores.
- Show analysis results in a user-friendly interface.
- Contact page for user queries.

## Tech Stack

**Frontend:**
- React.js
- Vite
- JavaScript
- CSS

**Backend:**
- Node.js
- Express.js
- Sightengine GenAI API

## Project Structure

```text
TruthLens/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── utils/
│   ├── components/
│   └── pages/
└── server/
    ├── package.json
    └── index.js
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ankit4142/TruthLens.git
cd TruthLens
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Start Backend

```bash
npm run dev
```

### 5. Start Frontend

Open another terminal in the project root folder and run:

```bash
npm run dev
```

The application will run locally at:

`http://localhost:5173`

## How It Works

1. User uploads an image or video.
2. Frontend sends the media to the Express backend.
3. Backend communicates with the Sightengine API.
4. API returns the detection result.
5. TruthLens displays the analysis to the user.

## Author

**Ankit Kumar**

GitHub: https://github.com/Ankit4142