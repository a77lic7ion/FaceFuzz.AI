
# 🧞‍♂️ FuzzFace.AI - Organic AI Grooming

> **Transform your look instantly using the power of Google's Gemini AI.**

FuzzFace.AI is a React-based web application that allows users to superimpose realistic facial hair styles onto selfies, analyze their face shape for grooming advice, and generate high-fidelity style concepts from scratch.

It leverages the latest **Gemini 2.5 Flash** (Nano) for fast, interactive image editing and **Gemini 3 Pro** for deep reasoning and high-resolution image synthesis.

---

## ✨ Key Features

| Feature | Model Used | Description |
| :--- | :--- | :--- |
| **Instant Makeover** | `gemini-2.5-flash-image` | Apply 30+ beard styles to your photos with natural lighting and skin blending. |
| **Deep Customization** | `gemini-2.5-flash-image` | Adjust beard **Density** (Sparse to Thick) and **Color** (Match Hair, Salt & Pepper, etc.). |
| **Face Analysis** | `gemini-3-pro-preview` | Get personalized advice on face shape, age estimation, and recommended styles. |
| **Pro Generator** | `gemini-3-pro-image-preview` | Create 1K, 2K, or 4K photorealistic portraits from scratch. |

---

## 🚀 How It Works

### 1. The Makeover Loop (Nano/Flash)

This flow uses the fast multimodal capabilities of Gemini to edit images in near real-time.

```mermaid
graph LR
    A[📸 Selfie / Upload] --> B[🎨 Editor Interface]
    B --> C{Select Options}
    C -->|Style| D[🧔 Goatee / Full / Stubble...]
    C -->|Color| E[🎨 Black / Blonde / Match...]
    C -->|Density| F[🌑 Sparse / Thick]
    D & E & F --> G[⚡ Gemini 2.5 Flash]
    G --> H[✨ Result Image]
    H --> I[🔄 Undo / Compare]
```

### 2. The Analyst (Pro)

```text
[ 🧔 User Image ]
       ⬇️
[ 🧠 Gemini 3 Pro ] 
       ⬇️
"Face Shape: Square"
"Est. Age: 25-30"
"Suggestion: Try a Goatee to elongate the chin."
```

---

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS (Sage Garden Theme)
*   **AI Integration**: Google GenAI SDK (`@google/genai`)
*   **Icons**: Lucide React

---

## 🎮 Usage Guide

### 🤳 Capture & Edit
1.  **Start**: Open the app and choose **Take Selfie** or **Upload Photo**.
2.  **Edit**: 
    *   Tap the **Styles** tab to pick a preset (e.g., Van Dyke, Mutton Chops).
    *   Use the **Color** picker to match your hair or try a new dye.
    *   Adjust **Density** to go from 5 o'clock shadow to lumberjack.
3.  **Refine**:
    *   Hold the **Compare** button (Eye icon) to see the before/after.
    *   Use **Undo** to step back through your changes.

### 🧠 Analyze
1.  Switch to the **Analyze** tab.
2.  Tap **Analyze Face**.
3.  Read the AI's assessment of your face shape and grooming tips.

### 🎨 Generate (Pro)
1.  Go to the **Generator** mode from the home screen.
2.  Enter a prompt (e.g., "A cyberpunk viking with a neon beard").
3.  Select resolution (up to 4K).
4.  *Note: Requires a valid API key selection.*

---

## 📦 Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your API Key:
    *   The app expects `process.env.API_KEY` to be available.
4.  Run the development server:
    ```bash
    npm run dev
    ```

---

*Built with ❤️ using Google Gemini API*
