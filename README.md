git# JavaGenius AI - Frontend

The frontend for JavaGenius AI, a comprehensive AI-powered development platform designed to accelerate Java and Spring Boot application development. Built with React, Vite, and tailwindCSS.

## 🚀 Features

- **Project Generator**: Create Spring Boot projects from natural language.
- **Code Analyzer**: Analyze Java files and projects for quality, security, and performance.
- **Error Resolver**: Get AI-powered solutions for stack traces and errors.
- **Modern UI**: Glassmorphism design with a responsive layout.

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Editor**: Monaco Editor (@monaco-editor/react)
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📋 Prerequisites

- **Node.js**: Version 18 or higher
- **npm**: Version 9 or higher

## 📦 Installation

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## 🏃‍♂️ Usage

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Build for Production

Build the application for production deployment:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 📂 Project Structure

```
frontend/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable UI components
│   ├── pages/       # Application pages (Generator, Analyzer, Resolver)
│   ├── store/       # Zustand state stores
│   ├── types/       # TypeScript type definitions
│   ├── utils/       # Helper functions
│   ├── App.tsx      # Main application component
│   └── main.tsx     # Entry point
├── index.html       # HTML entry point
├── package.json     # Project dependencies and scripts
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json    # TypeScript configuration
```

## 🤝 Contributing

1.  Fork the repository
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
