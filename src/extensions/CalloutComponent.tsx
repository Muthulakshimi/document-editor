import React from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import { Info, AlertTriangle } from 'lucide-react';

export const CalloutComponent = ({ node, updateAttributes, extension }: any) => {
  const { type } = node.attrs;

  const getIcon = () => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getClassName = () => {
    switch (type) {
      case 'warning':
        return 'callout callout-warning';
      case 'info':
      default:
        return 'callout callout-info';
    }
  };

  return (
    <NodeViewWrapper className={getClassName()}>
      <div className="flex items-start gap-2">
        {getIcon()}
        <div className="flex-1 min-w-0">
          <div 
            contentEditable 
            suppressContentEditableWarning 
            className="outline-none"
          >
            {node.content.content?.[0]?.text || 'Enter your callout text here...'}
          </div>
        </div>
        <select
          value={type}
          onChange={(e) => updateAttributes({ type: e.target.value })}
          className="text-xs border rounded px-1 py-0.5 bg-white"
        >
          <option value="info">Info</option>
          <option value="warning">Warning</option>
        </select>
      </div>
    </NodeViewWrapper>
  );
};
