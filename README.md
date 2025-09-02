# Document Editor

A modern, feature-rich document editor built with React, TypeScript, TipTap, and Supabase. Features custom callout functionality and real-time document management.

## Features

- **Rich Text Editing**: Bold, italic, headings (H1, H2) with TipTap editor
- **Custom Callouts**: Info and Warning callout boxes with custom styling
- **Document Management**: Save, load, and delete documents with sidebar navigation
- **Database Integration**: Supabase backend with localStorage fallback
- **Modern UI**: Clean interface built with Tailwind CSS
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Editor**: TipTap (ProseMirror-based)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Icons**: Lucide React

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **Supabase account** (optional, uses localStorage fallback)

## Installation

1. **Install Node.js** if you haven't already:
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **Clone and setup the project**:
   ```bash
   # Navigate to the project directory
   cd react
   
   # Install dependencies
   npm install
   ```

3. **Environment Setup** (Optional - for Supabase):
   Create a `.env.local` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Database Setup (Optional)

If you want to use Supabase for persistence:

1. Create a new project at [supabase.com](https://supabase.com/)
2. Run this SQL in the Supabase SQL editor:
   ```sql
   CREATE TABLE documents (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     title TEXT NOT NULL,
     content JSONB NOT NULL,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );
   ```
3. Add your Supabase credentials to `.env.local`

## Running the Application

```bash
# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

1. **Creating Documents**: Click "New Document" to start a new document
2. **Formatting Text**: Use the toolbar buttons for bold, italic, and headings
3. **Adding Callouts**: 
   - Click the Info or Warning icons in the toolbar
   - Or type `/callout` in the editor (if slash commands are enabled)
4. **Saving**: Click "Save Document" to persist your work
5. **Loading Documents**: Click on any document in the sidebar to load it
6. **Deleting**: Select a document and click "Delete" to remove it

## Project Structure

```
src/
├── components/
│   ├── DocumentEditor.tsx    # Main editor component
│   ├── Toolbar.tsx          # Editor toolbar
│   └── Sidebar.tsx          # Document list sidebar
├── extensions/
│   ├── Callout.ts           # TipTap callout extension
│   └── CalloutComponent.tsx # Callout React component
├── lib/
│   └── supabase.ts          # Database configuration
├── types/
│   └── index.ts             # TypeScript definitions
├── App.tsx                  # Root component
├── main.tsx                # Application entry point
└── index.css               # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technical Implementation

### Editor Features
- **TipTap Integration**: Built on ProseMirror for extensible rich text editing
- **Custom Extensions**: Callout extension with React components
- **TypeScript**: Full type safety for editor state and document structure

### Data Persistence
- **Primary**: Supabase PostgreSQL database
- **Fallback**: Browser localStorage for offline functionality
- **Auto-fallback**: Gracefully handles Supabase connection issues

### UI/UX
- **Responsive Design**: Works on desktop and tablet devices
- **Clean Interface**: Minimal, distraction-free editing environment
- **Real-time Updates**: Immediate feedback for all user actions

## Development Notes

### AI Tool Usage
This project was developed with assistance from AI coding tools for:
- Initial project scaffolding and configuration
- TipTap extension implementation
- React component structure and TypeScript types
- Supabase integration patterns

### Custom Components
- **Callout Extension**: Custom TipTap node with React rendering
- **Toolbar**: Modular toolbar with extensible button system
- **Sidebar**: Document management with real-time updates

## Troubleshooting

### Common Issues

1. **Node.js not found**: Install Node.js from nodejs.org
2. **Dependencies not installing**: Try `npm install --force` or delete `node_modules` and reinstall
3. **Supabase connection issues**: Check your environment variables and internet connection
4. **Editor not loading**: Ensure all TipTap packages are properly installed

### Development Mode
If you encounter TypeScript errors during development, they should resolve once dependencies are installed and the development server is running.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Future Enhancements

- [ ] Collaborative editing
- [ ] Export to PDF/Word
- [ ] Advanced formatting options
- [ ] Plugin system for extensions
- [ ] Mobile app version
- [ ] Advanced search functionality
- [ ] Document versioning
- [ ] User authentication and sharing
