<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Document Editor Project Instructions

This is a React TypeScript document editor built with:
- TipTap editor for rich text editing
- Tailwind CSS for styling
- Supabase for database integration (with localStorage fallback)
- Custom callout functionality

## Key Features
- Rich text editing with bold, italic, headings
- Custom callout boxes (Info and Warning types)
- Document management (save, load, delete)
- Sidebar for document navigation
- Database integration with Supabase

## Architecture
- `components/DocumentEditor.tsx` - Main editor component
- `components/Toolbar.tsx` - Editor toolbar with formatting controls
- `components/Sidebar.tsx` - Document list sidebar
- `extensions/Callout.ts` - Custom TipTap extension for callouts
- `extensions/CalloutComponent.tsx` - React component for callout rendering
- `lib/supabase.ts` - Database configuration and utilities
- `types/index.ts` - TypeScript type definitions

## Notes for AI Assistance
- Use TypeScript throughout
- Follow React functional component patterns with hooks
- Maintain consistent styling with Tailwind CSS
- Handle both Supabase and localStorage for data persistence
- Keep components modular and well-typed
