import React, { useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Callout } from '../extensions/Callout';
import { Toolbar } from '../components/Toolbar';
import { Sidebar } from '../components/Sidebar';
import { supabase } from '../lib/supabase';
import { Document } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const DocumentEditor: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [title, setTitle] = useState('Untitled Document');

  const editor = useEditor({
    extensions: [
      StarterKit,
      Callout,
    ],
    content: '<p>Start writing your document...</p>',
    onUpdate: () => {
      // Auto-save could be implemented here
    },
  });

  // Load documents from localStorage (fallback if Supabase is not configured)
  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      // Try Supabase first
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setDocuments(data || []);
    } catch (error) {
      console.log('Supabase not configured, using localStorage');
      // Fallback to localStorage
      const savedDocs = localStorage.getItem('documents');
      if (savedDocs) {
        setDocuments(JSON.parse(savedDocs));
      }
    }
  };

  const saveDocument = async () => {
    if (!editor) return;

    setIsSaving(true);
    const content = editor.getJSON();
    
    const documentData: Document = {
      id: currentDocument?.id || uuidv4(),
      title,
      content,
      created_at: currentDocument?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      // Try Supabase first
      if (currentDocument) {
        const { error } = await supabase
          .from('documents')
          .update({
            title: documentData.title,
            content: documentData.content,
            updated_at: documentData.updated_at,
          })
          .eq('id', documentData.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('documents')
          .insert([documentData]);

        if (error) throw error;
      }

      // Update local state
      if (currentDocument) {
        setDocuments(docs => docs.map(doc => 
          doc.id === documentData.id ? documentData : doc
        ));
      } else {
        setDocuments(docs => [documentData, ...docs]);
      }

      setCurrentDocument(documentData);
    } catch (error) {
      console.log('Supabase save failed, using localStorage');
      // Fallback to localStorage
      let updatedDocs;
      if (currentDocument) {
        updatedDocs = documents.map(doc => 
          doc.id === documentData.id ? documentData : doc
        );
      } else {
        updatedDocs = [documentData, ...documents];
      }
      
      setDocuments(updatedDocs);
      localStorage.setItem('documents', JSON.stringify(updatedDocs));
      setCurrentDocument(documentData);
    }

    setIsSaving(false);
  };

  const createNewDocument = () => {
    setCurrentDocument(null);
    setTitle('Untitled Document');
    editor?.commands.setContent('<p>Start writing your document...</p>');
  };

  const selectDocument = (document: Document) => {
    setCurrentDocument(document);
    setTitle(document.title);
    editor?.commands.setContent(document.content);
  };

  const deleteDocument = async (id: string) => {
    try {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.log('Supabase delete failed, using localStorage');
    }

    const updatedDocs = documents.filter(doc => doc.id !== id);
    setDocuments(updatedDocs);
    localStorage.setItem('documents', JSON.stringify(updatedDocs));

    if (currentDocument?.id === id) {
      createNewDocument();
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar
        documents={documents}
        currentDocumentId={currentDocument?.id || null}
        onDocumentSelect={selectDocument}
        onDeleteDocument={deleteDocument}
      />
      
      <div className="flex-1 flex flex-col">
        <div className="border-b border-gray-200 p-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold w-full border-none outline-none bg-transparent"
            placeholder="Document title"
          />
        </div>

        <Toolbar
          editor={editor}
          onSave={saveDocument}
          onNewDocument={createNewDocument}
          isSaving={isSaving}
        />

        <div className="flex-1 overflow-auto">
          <EditorContent 
            editor={editor} 
            className="h-full w-full max-w-4xl mx-auto px-8 py-6"
          />
        </div>
      </div>
    </div>
  );
};
