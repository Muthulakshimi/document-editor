import React from 'react';
import { Bold, Italic, Heading1, Heading2, Save, FileText, Info, AlertTriangle } from 'lucide-react';

interface ToolbarProps {
  editor: any;
  onSave: () => void;
  onNewDocument: () => void;
  isSaving?: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({ editor, onSave, onNewDocument, isSaving }) => {
  if (!editor) {
    return null;
  }

  const addCallout = (type: 'info' | 'warning') => {
    editor.chain().focus().setCallout({ type }).run();
  };

  return (
    <div className="border-b border-gray-200 p-3 flex items-center gap-2 flex-wrap">
      <button
        onClick={onNewDocument}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1"
      >
        <FileText className="w-4 h-4" />
        New Document
      </button>
      
      <button
        onClick={onSave}
        disabled={isSaving}
        className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 flex items-center gap-1"
      >
        <Save className="w-4 h-4" />
        {isSaving ? 'Saving...' : 'Save'}
      </button>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`p-1.5 rounded ${
          editor.isActive('bold') ? 'bg-gray-200' : 'hover:bg-gray-100'
        }`}
      >
        <Bold className="w-4 h-4" />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`p-1.5 rounded ${
          editor.isActive('italic') ? 'bg-gray-200' : 'hover:bg-gray-100'
        }`}
      >
        <Italic className="w-4 h-4" />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`p-1.5 rounded ${
          editor.isActive('heading', { level: 1 }) ? 'bg-gray-200' : 'hover:bg-gray-100'
        }`}
      >
        <Heading1 className="w-4 h-4" />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`p-1.5 rounded ${
          editor.isActive('heading', { level: 2 }) ? 'bg-gray-200' : 'hover:bg-gray-100'
        }`}
      >
        <Heading2 className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <button
        onClick={() => addCallout('info')}
        className="p-1.5 rounded hover:bg-gray-100 flex items-center gap-1"
        title="Insert Info Callout"
      >
        <Info className="w-4 h-4 text-blue-500" />
      </button>

      <button
        onClick={() => addCallout('warning')}
        className="p-1.5 rounded hover:bg-gray-100 flex items-center gap-1"
        title="Insert Warning Callout"
      >
        <AlertTriangle className="w-4 h-4 text-orange-500" />
      </button>
    </div>
  );
};
