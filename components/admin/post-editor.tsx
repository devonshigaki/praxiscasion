"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link,
  Image,
  Code,
  Undo,
  Redo,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Trash2,
  Plus,
  GripVertical,
} from "lucide-react";

// Block types for the editor
interface TextBlock {
  type: "paragraph" | "heading" | "quote";
  level?: number;
  children: Array<{ type: "text"; text: string; bold?: boolean; italic?: boolean; code?: boolean }>;
}

interface ListBlock {
  type: "list";
  format: "ordered" | "unordered";
  children: Array<{
    type: "list-item";
    children: Array<{ type: "text"; text: string; bold?: boolean; italic?: boolean }>;
  }>;
}

interface ImageBlock {
  type: "image";
  image: {
    url: string;
    alternativeText?: string;
  };
}

interface LinkBlock {
  type: "link";
  url: string;
  children: Array<{ type: "text"; text: string }>;
}

type ContentBlock = TextBlock | ListBlock | ImageBlock | LinkBlock;

interface PostEditorProps {
  content: unknown[];
  onChange: (content: unknown[]) => void;
  className?: string;
}

export function PostEditor({ content, onChange, className }: PostEditorProps) {
  const [selectedBlock, setSelectedBlock] = useState<number | null>(null);

  const blocks = (content as ContentBlock[]) || [];

  const updateBlocks = useCallback(
    (newBlocks: ContentBlock[]) => {
      onChange(newBlocks as unknown[]);
    },
    [onChange]
  );

  function addBlock(type: ContentBlock["type"], index?: number) {
    const newBlock: ContentBlock =
      type === "paragraph"
        ? {
            type: "paragraph",
            children: [{ type: "text", text: "" }],
          }
        : type === "heading"
        ? {
            type: "heading",
            level: 2,
            children: [{ type: "text", text: "" }],
          }
        : type === "list"
        ? {
            type: "list",
            format: "unordered",
            children: [
              {
                type: "list-item",
                children: [{ type: "text", text: "" }],
              },
            ],
          }
        : type === "quote"
        ? {
            type: "quote",
            children: [{ type: "text", text: "" }],
          }
        : {
            type: "paragraph",
            children: [{ type: "text", text: "" }],
          };

    const insertIndex = index !== undefined ? index + 1 : blocks.length;
    const newBlocks = [
      ...blocks.slice(0, insertIndex),
      newBlock,
      ...blocks.slice(insertIndex),
    ];
    updateBlocks(newBlocks);
    setSelectedBlock(insertIndex);
  }

  function removeBlock(index: number) {
    const newBlocks = blocks.filter((_, i) => i !== index);
    updateBlocks(newBlocks);
    setSelectedBlock(null);
  }

  function updateBlockText(
    blockIndex: number,
    text: string,
    formats?: { bold?: boolean; italic?: boolean; code?: boolean }
  ) {
    const newBlocks = [...blocks];
    const block = newBlocks[blockIndex];

    if (block.type === "paragraph" || block.type === "heading" || block.type === "quote") {
      block.children = [{ type: "text", text, ...formats }];
    }

    updateBlocks(newBlocks);
  }

  function toggleFormat(
    blockIndex: number,
    format: "bold" | "italic" | "code"
  ) {
    const newBlocks = [...blocks];
    const block = newBlocks[blockIndex];

    if (block.type === "paragraph" || block.type === "heading" || block.type === "quote") {
      const child = block.children[0];
      if (child) {
        child[format] = !child[format];
      }
    }

    updateBlocks(newBlocks);
  }

  return (
    <div className={cn("border border-border rounded-lg bg-card", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-3 border-b border-border bg-secondary/20">
        <ToolbarButton
          icon={Plus}
          label="Add paragraph"
          onClick={() => addBlock("paragraph")}
        />
        <ToolbarDivider />
        <ToolbarButton
          icon={Heading1}
          label="Add heading"
          onClick={() => addBlock("heading")}
        />
        <ToolbarButton
          icon={List}
          label="Add list"
          onClick={() => addBlock("list")}
        />
        <ToolbarButton
          icon={Quote}
          label="Add quote"
          onClick={() => addBlock("quote")}
        />
        <ToolbarDivider />
        <ToolbarButton
          icon={Bold}
          label="Bold"
          onClick={() => selectedBlock !== null && toggleFormat(selectedBlock, "bold")}
          active={
            selectedBlock !== null &&
            (blocks[selectedBlock] as TextBlock)?.children?.[0]?.bold
          }
        />
        <ToolbarButton
          icon={Italic}
          label="Italic"
          onClick={() => selectedBlock !== null && toggleFormat(selectedBlock, "italic")}
          active={
            selectedBlock !== null &&
            (blocks[selectedBlock] as TextBlock)?.children?.[0]?.italic
          }
        />
      </div>

      {/* Editor Content */}
      <div className="p-4 min-h-[300px] space-y-4">
        {blocks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-sm">Start writing by adding a block</p>
            <div className="flex items-center justify-center gap-2 mt-4">
              <button
                onClick={() => addBlock("paragraph")}
                className="px-3 py-2 bg-secondary hover:bg-secondary/80 rounded text-sm transition-colors"
              >
                + Paragraph
              </button>
              <button
                onClick={() => addBlock("heading")}
                className="px-3 py-2 bg-secondary hover:bg-secondary/80 rounded text-sm transition-colors"
              >
                + Heading
              </button>
            </div>
          </div>
        ) : (
          blocks.map((block, index) => (
            <BlockEditor
              key={index}
              block={block}
              index={index}
              isSelected={selectedBlock === index}
              onSelect={() => setSelectedBlock(index)}
              onUpdate={(text, formats) => updateBlockText(index, text, formats)}
              onRemove={() => removeBlock(index)}
              onAddAfter={(type) => addBlock(type, index)}
            />
          ))
        )}
      </div>

      {/* Bottom Add Button */}
      {blocks.length > 0 && (
        <div className="px-4 pb-4">
          <button
            onClick={() => addBlock("paragraph", blocks.length - 1)}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Plus className="w-3 h-3" />
            Add block
          </button>
        </div>
      )}
    </div>
  );
}

interface BlockEditorProps {
  block: ContentBlock;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (text: string, formats?: { bold?: boolean; italic?: boolean; code?: boolean }) => void;
  onRemove: () => void;
  onAddAfter: (type: ContentBlock["type"]) => void;
}

function BlockEditor({
  block,
  index,
  isSelected,
  onSelect,
  onUpdate,
  onRemove,
  onAddAfter,
}: BlockEditorProps) {
  const text =
    block.type === "paragraph" || block.type === "heading" || block.type === "quote"
      ? block.children?.[0]?.text || ""
      : "";

  const formats =
    block.type === "paragraph" || block.type === "heading" || block.type === "quote"
      ? {
          bold: block.children?.[0]?.bold,
          italic: block.children?.[0]?.italic,
          code: block.children?.[0]?.code,
        }
      : {};

  return (
    <div
      className={cn(
        "group relative flex items-start gap-2 p-2 -mx-2 rounded transition-colors",
        isSelected && "bg-secondary/30"
      )}
      onClick={onSelect}
    >
      {/* Block Handle */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1 text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>

      {/* Block Content */}
      <div className="flex-1 min-w-0">
        {block.type === "paragraph" && (
          <textarea
            value={text}
            onChange={(e) => onUpdate(e.target.value, formats)}
            placeholder="Write something..."
            rows={2}
            className={cn(
              "w-full bg-transparent resize-none focus:outline-none",
              formats.bold && "font-bold",
              formats.italic && "italic",
              formats.code && "font-mono bg-secondary/50 px-1 rounded"
            )}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onAddAfter("paragraph");
              }
            }}
          />
        )}

        {block.type === "heading" && (
          <input
            type="text"
            value={text}
            onChange={(e) => onUpdate(e.target.value, formats)}
            placeholder="Heading"
            className={cn(
              "w-full bg-transparent text-xl font-medium focus:outline-none",
              (block as TextBlock).level === 1 && "text-2xl",
              formats.bold && "font-bold",
              formats.italic && "italic"
            )}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onAddAfter("paragraph");
              }
            }}
          />
        )}

        {block.type === "quote" && (
          <div className="border-l-2 border-accent pl-4">
            <textarea
              value={text}
              onChange={(e) => onUpdate(e.target.value, formats)}
              placeholder="Quote..."
              rows={2}
              className={cn(
                "w-full bg-transparent resize-none focus:outline-none italic text-muted-foreground",
                formats.bold && "font-bold"
              )}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  onAddAfter("paragraph");
                }
              }}
            />
          </div>
        )}

        {block.type === "list" && (
          <div className="pl-4">
            {(block as ListBlock).children.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-start gap-2">
                <span className="text-muted-foreground mt-1">
                  {(block as ListBlock).format === "ordered"
                    ? `${itemIndex + 1}.`
                    : "•"}
                </span>
                <input
                  type="text"
                  value={item.children?.[0]?.text || ""}
                  onChange={(e) => {
                    // In a real implementation, this would update the specific list item
                  }}
                  placeholder="List item..."
                  className="flex-1 bg-transparent focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ToolbarButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  active?: boolean;
}

function ToolbarButton({ icon: Icon, label, onClick, active }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={cn(
        "p-2 rounded transition-colors",
        active
          ? "bg-accent/20 text-accent"
          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
      )}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}

function ToolbarDivider() {
  return <div className="w-px h-6 bg-border mx-1" />;
}
