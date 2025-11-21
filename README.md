
# 🧞‍♂️ FuzzFace.AI - Organic AI Grooming

> **Transform your look instantly using the power of Google's Gemini AI.**

FuzzFace.AI is a React-based web application that allows users to superimpose realistic facial hair styles onto selfies with precision and creativity. 

It leverages **Gemini 2.5 Flash Image** (Nano Banana) for fast, context-aware image editing, allowing you to not just apply presets, but clone styles from other photos and refine edits with a masking brush.

---

## ✨ Key Features

| Feature | Model Used | Description |
| :--- | :--- | :--- |
| **Instant Makeover** | `gemini-2.5-flash-image` | Apply 30+ vector-illustrated beard styles (Verdi, Mutton Chops, etc.) with natural blending. |
| **Precision Masking** | **Canvas API** | Use a **Brush & Eraser** with adjustable **Size** and **Opacity** to target specific areas for editing. |
| **Clean Shaven** | `gemini-2.5-flash-image` | Digitally shave facial hair in masked areas for a smooth, clean look. |
| **Style Cloning** | `gemini-2.5-flash-image` | Upload a **Reference Photo** and the AI will transfer that specific beard style to your selfie. |
| **Deep Customization** | `gemini-2.5-flash-image` | Adjust beard **Density** (Sparse to Thick) and **Color** (Match Hair, Salt & Pepper, Neon, etc.). |
| **Face Analysis** | `gemini-3-pro-preview` | Get personalized advice on face shape, age estimation, and recommended styles. |

---

## 🚀 How It Works

### The Editing Pipeline

This flow combines canvas drawing with multimodal AI input to create precise edits.

```mermaid
graph LR
    A[📸 User Photo] --> B[🎨 Editor]
    B --> C{Input Method}
    C -->|Preset| D[Style + Color/Density]
    C -->|Custom| E[Reference Image + Text]
    C -->|Masking| F[🖌️ Brush (Opacity/Size)]
    D & E & F --> G[⚡ Gemini 2.5 Flash]
    G --> H[✨ Result Image]
```

---

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS (**Dark Sage Garden** Theme)
*   **AI Integration**: Google GenAI SDK (`@google/genai`)
*   **Icons**: Lucide React & Custom SVG Vectors

---

## 🎮 Usage Guide

### 🤳 1. Capture
*   **Take Selfie**: Use the built-in camera with auto-mirroring.
*   **Upload**: Select an existing photo from your gallery.

### ✂️ 2. Edit with Presets
*   Navigate to the **Styles** tab.
*   **Customize**: Select a **Color** (or use "Match Hair") and **Density**.
*   **Apply**: Tap a style icon (e.g., Stubble, Full, Handlebar).
*   **Clean Shaven**: Use the Clean Shaven preset to remove hair.

### 🖌️ 3. Precision Masking
*   Tap the **Paintbrush** icon in the toolbar.
*   **Draw**: Paint over the area of the face you want to modify.
*   **Adjust Controls**:
    *   **Size**: Control the brush diameter.
    *   **Opacity**: Adjust transparency. Lower opacity creates subtle guidance for the AI, while 100% forces strict editing in that region.
*   The AI will strictly limit changes to the masked area.

### 🪄 4. Custom & Style Copying
*   Navigate to the **Custom** tab.
*   **Style Transfer**: Upload a **Reference Image** (e.g., a photo of a celebrity beard).
*   **Prompt**: Optionally add text instructions (e.g., "Make it slightly longer").

### 🧠 5. Analyze
*   Switch to the **Analyze** tab and tap **Analyze Face**.
*   Receive a breakdown of your face shape and grooming suggestions.

---

## 📦 Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your API Key:
    *   The app expects `process.env.API_KEY` to be available via the build environment.
4.  Run the development server:
    ```bash
    npm run dev
    ```

---

*Built with ❤️ using Google Gemini API*
