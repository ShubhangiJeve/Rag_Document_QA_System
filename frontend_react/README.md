# RAG Document QA System - React Frontend

This is a modern React frontend for the RAG Document QA System, built with TypeScript, Tailwind CSS, and Vite.

## Project Structure

```
frontend_react/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components for each route
│   ├── assets/         # Static assets (images, icons)
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── styles/         # CSS and styling files
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Static files
├── index.html          # Main HTML file
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── postcss.config.js   # PostCSS configuration
```

## Features

1. **Modern UI/UX** - Clean, responsive design with Tailwind CSS
2. **5 Interactive Pages**:
   - Home: Overview and quick actions
   - Upload: Document upload and processing
   - QA: Question answering interface
   - Documents: Document management
   - Settings: Configuration options
3. **Interactive Components**:
   - File upload with drag and drop
   - Progress indicators
   - Responsive data tables
   - Form controls with validation
4. **TypeScript Support** - Type-safe codebase
5. **Fast Development** - Powered by Vite

## Setup Instructions

### Prerequisites

1. Node.js (version 14 or higher)
2. npm or yarn package manager

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd fastapi_rag/frontend_react
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   
   or with yarn:
   ```bash
   yarn install
   ```

### Development

1. Start the development server:
   ```bash
   npm run dev
   ```
   
   or with yarn:
   ```bash
   yarn dev
   ```

2. Open your browser to `http://localhost:3000`

### Building for Production

1. Build the application:
   ```bash
   npm run build
   ```
   
   or with yarn:
   ```bash
   yarn build
   ```

2. The built files will be in the `dist/` directory

### Preview Production Build

1. Preview the production build locally:
   ```bash
   npm run preview
   ```
   
   or with yarn:
   ```bash
   yarn preview
   ```

## API Integration

The frontend communicates with the FastAPI backend through the following endpoints:

- `/api/process-document/` - Upload and process documents
- `/api/ask-question/` - Ask questions about processed documents
- `/api/status/` - Check processing status

The API is proxied through Vite during development to avoid CORS issues.

## Customization

### Styling

The application uses Tailwind CSS for styling. You can customize the theme in `tailwind.config.js`.

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`

### Adding New Components

1. Create a new component in `src/components/`
2. Import and use it in your pages

## Dependencies

Key dependencies include:
- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- Vite

## Troubleshooting

1. **TypeScript errors**: Ensure all dependencies are installed correctly
2. **Styling issues**: Check that Tailwind CSS is properly configured
3. **API connection issues**: Verify the backend is running on `http://localhost:8000`

## Deployment

To deploy the frontend:

1. Build the application:
   ```bash
   npm run build
   ```

2. Serve the `dist/` folder using any static file server or integrate with your FastAPI backend.