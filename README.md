# AI UI Design Assistant

<center>


![1](/ss.png)

</center>


An advanced AI-powered assistant designed to help developers and designers brainstorm and visualize complete UI/UX and backend concepts. Move from a simple idea to a full-stack design in seconds.



## ✨ Features

*   **AI-Powered UI/UX Generation**: Describe a component and style, and let the AI generate a high-fidelity mockup and detailed design breakdown.
*   **Full-Stack Concepts**: Go beyond the UI. Get AI-generated database models, RESTful API routes, and backend implementation notes for your design.
*   **Accessibility Reports**: Automatically generate a list of key accessibility (a11y) considerations for your UI component to ensure inclusive design.
*   **Contextual Page Suggestions**: The AI suggests other relevant pages for your app, allowing you to build out entire user flows with a single click.
*   **Web vs. Mobile UI Modes**: Choose between generating a mobile app (portrait) or a web UI (landscape), with mockups framed in the appropriate device.
*   **Customizable & Intelligent Inputs**: Use the provided suggestions or type in your own unique component types and design styles. Your custom entries are saved for the session.
*   **Interactive Viewer**: Click any generated image to open a full-screen modal with zoom-in/zoom-out capabilities for detailed inspection.
*   **Multiple Export Options**:
    *   Download generated UI images as high-quality PNGs.
    *   Export all generated text info (design, backend, accessibility) as a `.txt` file.
    *   Capture a full screenshot of the entire results panel.
*   **Light & Dark Mode**: A sleek and responsive interface that looks great in any theme.
*   **Randomize for Inspiration**: Use the shuffle button to get a random combination of ideas to spark your creativity.

<center>

![3](/ss3.png)
![4](/ss4.png)

</center>

## 🚀 Tech Stack

*   **Frontend**: [React](https://reactjs.org/) & [TypeScript](https://www.typescriptlang.org/)
*   **AI Model**: [Google Gemini API](https://ai.google.dev/) (`@google/genai`)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Screenshots**: [html2canvas](https://html2canvas.hertzen.com/)
*   **Bundling/Dev Environment**: The project is set up to run directly in a modern browser using ES Modules and an `importmap`.

## 🛠️ Setup and Running Locally

This project is designed to be simple to run.


1.  **Clone the Repository**
    ```bash
    git clone https://github.com/ishanoshada/Ai-Ui-Design-Assistant.git
    cd Ai-Ui-Design-Assistant
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Get your API Key**
    You need a Google Gemini API key. You can get one from [Google AI Studio](https://makersuite.google.com/app/apikey).

4.  **Set Up Environment Variables**
    Create a `.env.local` file in the root directory:
    ```bash
    GEMINI_API_KEY=your_api_key_here
    ```
    Replace `your_api_key_here` with your actual Google Gemini API key.

    Note: The `.env.local` file is included in `.gitignore` to keep your API key private.

5.  **Run the Development Server**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` by default.

## 🔧 Development

- **Development Mode**: Run `npm run dev` for hot-reloading development environment
- **Production Build**: Run `npm run build` to create an optimized production build
- **Preview Production**: Run `npm run preview` to locally preview the production build


## 📁 Project Structure

```
Ai-Ui-Design-Assistant/
├── components/         # React components
│   ├── ComboBox.tsx
│   ├── Controls.tsx
│   ├── Display.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Icon.tsx
│   ├── ImageModal.tsx
│   ├── LoadingSpinner.tsx
│   └── ThemeToggle.tsx
├── services/          # API and business logic
│   └── geminiService.ts
├── App.tsx           # Main application component
├── index.tsx         # Application entry point
├── types.ts          # TypeScript type definitions
├── constants.ts      # Application constants
├── vite.config.ts    # Vite configuration
└── index.html        # HTML entry point
```

## 🔐 Environment Variables

The application uses the following environment variables:

- `GEMINI_API_KEY`: Your Google Gemini API key (required)

These can be set in a `.env.local` file for development. For production, ensure these are set in your deployment environment.

## 📖 How to Use

1.  **Choose a Platform**: Select "App UI" or "Web UI".
2.  **Select Component Type**: Pick a UI component from the list, or type your own.
3.  **Select Design Style**: Choose a style, or type your own.
4.  **Add Details**: Provide any extra context or requirements in the "Additional Details" box.
5.  **Generate**: Click "Generate Idea" and watch the AI work.
6.  **Explore**:
    *   View the generated design in the device mockup.
    *   Switch between the "Design", "Accessibility", and "Backend" tabs to see all the details.
    *   Generate suggested pages to build out the app concept.
    *   Click the image to zoom, or use the action buttons to download, export, or screenshot your results.

---

Built by [Ishan Oshadha](https://ishanoshada.com) | [GitHub](https://github.com/ishanoshada)
