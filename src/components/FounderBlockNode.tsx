import React, { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Edit2, Check, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export const FounderBlockNode = memo(({ data, selected }: NodeProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(data.content as string);

  const handleSave = () => {
    setIsEditing(false);
    if (typeof data.onContentChange === 'function') {
      (data.onContentChange as (content: string) => void)(content);
    }
  };

  return (
    <div className={`group transition-all duration-300 ${selected ? 'scale-[1.02]' : ''}`}>
      {/* Connection points */}
      <Handle 
        type="target" 
        position={Position.Top} 
        className={`w-3 h-3 border-2 border-white bg-blue-500 transition-opacity duration-300 ${selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} 
      />
      
      <Card 
        className={`w-[320px] min-h-[200px] border-2 rounded-2xl shadow-sm overflow-hidden transition-all duration-300 ${selected ? 'border-blue-500 shadow-xl ring-4 ring-blue-50' : 'border-gray-100 group-hover:border-gray-200 group-hover:shadow-md'}`}
        style={{ borderTopColor: data.color as string }}
      >
        <CardHeader className="pb-3 pt-4 px-5 flex flex-row items-center justify-between space-y-0 bg-gray-50/50 border-b border-gray-100/50">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                {data.title as string}
              </CardTitle>
              {data.description && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-3.5 h-3.5 text-gray-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-[200px] text-xs p-2 rounded-lg">
                      {data.description as string}
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
            {data.tag && (
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">
                {data.tag as string}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <Check className="w-4 h-4" onClick={handleSave} /> : <Edit2 className="w-4 h-4" />}
          </Button>
        </CardHeader>
        <CardContent className="p-5">
          {isEditing ? (
            <Textarea
              autoFocus
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[120px] text-sm leading-relaxed border-none focus-visible:ring-0 p-0 resize-none bg-transparent"
              placeholder="Enter details..."
            />
          ) : (
            <div className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap min-h-[120px]">
              {content || <span className="text-gray-300 italic">No content yet...</span>}
            </div>
          )}
        </CardContent>
      </Card>
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className={`w-3 h-3 border-2 border-white bg-blue-500 transition-opacity duration-300 ${selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} 
      />
    </div>
  );
});

FounderBlockNode.displayName = 'FounderBlockNode';
