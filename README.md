
# 🧠 Smart AI Presentation Agent

## Create stunning AI-generated PowerPoint & PDF presentations in seconds.

This web app uses Google Gemini Flash API and React.js to automatically generate slide outlines and corresponding slide designs. Users can preview AI-designed slides, export them to PPTX or PDF, and watch a smooth progress stream while slides are being generated.


## 🚀 Features

### 🎨 AI-Powered Presentation Creation

- Automatically generates slide outlines based on your topic.

- Creates HTML + TailwindCSS-based slide designs using Gemini AI.

- Supports 4–6 slides per topic with customizable styles.



### 💾 Export Options

- Export your slides as:

  - PowerPoint (`.pptx`)

  - PDF (`.pdf`)

### 🌈 Modern & Interactive UI

- Built with TailwindCSS and Flowbite UI.

- Neon gradient loading overlay with glowing text animation.

- Smooth progress tracking for slide generation and rendering.

### ⚙️ Streaming & Progress Feedback

- Real-time progress updates during slide generation.

- Displays stages like:

  - “Generating Slides”

  - “Rendering Slides”

  - “Your Slides Are Ready!”

### 📸 HTML-to-Image Slide Rendering

- Renders each AI-generated slide as a canvas image for export.

- Ensures all slides maintain 16:9 aspect ratio.
&nbsp;


## Tech Stack

| Technology                     | Purpose                          |
| ------------------------------ | -------------------------------- |
| **React.js (Vite/CRA)**        | Frontend framework               |
| **Tailwind CSS**               | Styling & design                 |
| **Axios**                      | API calls to Google Gemini       |
| **PptxGenJS**                  | PPTX file generation             |
| **jsPDF**                      | PDF export                       |
| **html2canvas**                | Rendering slides to image format |
| **Flowbite UI**                | Prebuilt component styling       |
| **Lucide Icons / React Icons** | Iconography                      |

## 🧠 How It Works

1. User enters a topic in the text area.

2. App sends a prompt to Gemini API to generate a JSON-based slide outline.

3. For each slide:

  - Another API call generates HTML + TailwindCSS slide layout.

  - The rendered slides are converted to image canvases.

4. Finally, user can preview, download PPTX, or export as PDF.
## ⚡️ Project Setup

### 1️⃣ Clone the Repository
``` bash
git clone https://github.com/your-username/ai-presentation-agent.git
cd ai-presentation-agent
```
### 2️⃣ Install Dependencies

`npm install`

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory and add your Google Gemini API key:
``` bash
REACT_APP_API_KEY=your_google_gemini_api_key_here 
```

### 4️⃣ Start the Development Server

`npm start`

The app will be available at http://localhost:3000.

## 🖼️ Screenshots

| Preview           | Description                                  |
| ----------------- | -------------------------------------------- |
| 🧠 Topic Input    | Enter your topic for AI slide generation     |
| 🧩 Slide Outline  | AI-generated structured slide outline        |
| 🎨 Preview Slides | See all generated slides with custom styling |
| 📤 Export Options | Download as PPTX or PDF with one click       |

### 🧠 Topic Input

![Topic Input](./screenshots/TopicInput.png)

### 🧩 Slide Outline

![Slide Outline](./screenshots/SlideOutline.png)

### 🎨 Preview Slides

![Preview Slides](./screenshots/PreviewSlides.png)

### 📤 Export Options

![Export Options](./screenshots/ExportOptions.png)
## 🧩 Folder Structure
```bash
📁 ai-presentation-agent
├── 📂 public
├── 📂 screenshort
├── 📂 src
│   ├── App.js
│   ├── index.js
│   ├── 📂 component
│   │   ├── header.js
│   │   ├── sliderCard.js
│   │   └── LoadingScreen.js
│   └── 📜 index.css
├── 📜 package.json
├── 📜 .env
├── 📜 README.md
└── 📜 tailwind.config.js
```
## 🔑 Environment Variables

| Variable            | Description                           |
| ------------------- | ------------------------------------- |
| `REACT_APP_API_KEY` | Your Gemini API key from Google Cloud |

🧩 Make sure your API key has access to `gemini-2.0-flash` model.


## 🧰 Commands

| Command          | Description                                |
| ---------------- | ------------------------------------------ |
| `npm start`      | Start development server                   |
| `npm run build`  | Build for production                       |
| `npm run deploy` | (optional) Deploy to GitHub Pages / Vercel |

## 🌐 Deployment

You can easily deploy this project using:

- Vercel

- Netlify

- GitHub Pages

Example build command:

`npm run build`

Then deploy the `/build` folder.

## 💬 Future Enhancements 

- 🔁 Add real-time streaming using Server-Sent Events (SSE)

- 🎙️ Add voice-based input for topic generation

- 🎨 Theme customization (Dark/Light/Neon modes)

- 📊 Auto-generate charts & infographics

- 🤖 Chat-like “Slide Assistant” for guided creation
## 👨‍💻 Author

**Chandan Sendha (Chandan S.)**
- 🧑‍💻 Full Stack Developer | AI + React Enthusiast
- 📍 Infosys, Hyderabad
- 📚 Creator of Digital Web Enablement

> 💌 **“Turning prompts into pixels — one slide at a time.”**
## 🪪 License

This project is licensed under the MIT License – feel free to modify and use it with credit.

