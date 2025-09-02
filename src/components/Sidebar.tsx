import React from 'react';
import { Document } from '../types';

interface SidebarProps {
  documents: Document[];
  currentDocumentId: string | null;
  onDocumentSelect: (document: Document) => void;
  onDeleteDocument: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  documents, 
  currentDocumentId, 
  onDocumentSelect, 
  onDeleteDocument 
}) => {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Documents</h2>
      <div className="space-y-2">
        {documents.length === 0 ? (
          <p className="text-gray-500 text-sm">No documents yet</p>
        ) : (
          documents.map((doc) => (
            <div
              key={doc.id}
              className={`p-3 rounded cursor-pointer transition-colors ${
                currentDocumentId === doc.id
                  ? 'bg-blue-100 border border-blue-300'
                  : 'bg-white border border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => onDocumentSelect(doc)}
            >
              <h3 className="font-medium text-sm truncate">{doc.title}</h3>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(doc.created_at).toLocaleDateString()}
              </p>
              {currentDocumentId === doc.id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteDocument(doc.id);
                  }}
                  className="mt-2 text-xs text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
