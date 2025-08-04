# Java OOP Learning Lab

An interactive web application for learning Java Object-Oriented Programming concepts. Students can write Java code in a browser-based editor, compile and run it in real-time, and get instant feedback on their progress.

## Features

- 🎯 Interactive code editor with syntax highlighting
- ⚡ Real-time Java compilation and execution
- 📊 Progress tracking and step-by-step guidance
- 📥 Code download functionality
- 🎨 Modern, responsive UI with Tailwind CSS
- 🔄 Automatic code validation and feedback

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Node.js, Express
- **UI Components**: Radix UI, Tailwind CSS
- **Code Editor**: Monaco Editor
- **Build Tool**: Vite
- **Deployment**: GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/java-learning-lab.git
cd java-learning-lab
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type check with TypeScript

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Backend Node.js application
│   ├── services/           # Business logic services
│   └── routes.ts           # API routes
├── shared/                 # Shared TypeScript schemas
└── .github/workflows/      # GitHub Actions CI/CD
```

## Deployment

This application is configured for automatic deployment to GitHub Pages using GitHub Actions. Every push to the main branch will trigger a build and deployment.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.