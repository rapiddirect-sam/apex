"use client";

import {
  useState,
  useRef,
  useEffect,
  CSSProperties,
  ElementType,
  KeyboardEvent,
  type ReactNode,
} from "react";
import { useCMS } from "@/contexts/CMSContext";

interface EditableTextProps {
  path: string;
  defaultValue: string;
  as?: ElementType;
  multiline?: boolean;
  className?: string;
  style?: CSSProperties;
  deletable?: boolean;
  onDelete?: () => void;
  linkText?: string;
  linkHref?: string;
  linkClassName?: string;
  inlineLinks?: readonly { text: string; href: string }[];
  linksDisabled?: boolean;
}

export function EditableText({
  path,
  defaultValue,
  as: Component = "span",
  multiline = false,
  className,
  style,
  deletable = true,
  onDelete,
  linkText,
  linkHref,
  linkClassName,
  inlineLinks,
  linksDisabled = false,
}: EditableTextProps) {
  const { isEditMode, getContentValue, updateContent } = useCMS();
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const currentValue = getContentValue(path, defaultValue);
  const isDeleted = currentValue === "" || currentValue === "__deleted__";

  const navigateParentLink = (target: EventTarget) => {
    const anchor = (target as HTMLElement).closest("a[href]");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href) return;

    if (anchor.getAttribute("target") === "_blank" || href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.assign(href);
  };
  const handleDelete = () => {
    updateContent(path, "__deleted__");
    onDelete?.();
  };

  const handleRestore = () => {
    updateContent(path, defaultValue);
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      // Select all text
      if (inputRef.current instanceof HTMLInputElement) {
        inputRef.current.select();
      } else if (inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.setSelectionRange(0, inputRef.current.value.length);
      }
    }
  }, [isEditing]);

  // Non-edit mode - render normally (hide deleted items)
  if (!isEditMode) {
    if (isDeleted) return null;

    const links = inlineLinks ?? (linkText && linkHref ? [{ text: linkText, href: linkHref }] : []);
    const parts: ReactNode[] = [];
    let offset = 0;
    for (const { text, href } of links) {
      const index = currentValue.indexOf(text, offset);
      if (index === -1) continue;
      parts.push(currentValue.slice(offset, index));
      parts.push(
        <a
          key={index}
          href={href}
          className={linkClassName}
          tabIndex={linksDisabled ? -1 : undefined}
          style={linksDisabled ? { pointerEvents: "none" } : undefined}
        >
          {text}
        </a>
      );
      offset = index + text.length;
    }

    return (
      <Component className={className} style={style}>
        {parts}
        {currentValue.slice(offset)}
      </Component>
    );
  }

  // Edit mode - show deleted state with restore button
  if (isDeleted && deletable) {
    return (
      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
        <span style={{ fontSize: "12px", color: "#6B7280", fontStyle: "italic", textDecoration: "line-through" }}>
          {defaultValue}
        </span>
        <button
          onClick={handleRestore}
          title="Restore"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", display: "inline-flex", alignItems: "center" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
          </svg>
        </button>
      </span>
    );
  }

  // Edit mode - actively editing
  if (isEditing) {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsEditing(false);
      }
      if (e.key === "Enter" && !multiline) {
        setIsEditing(false);
      }
    };

    const inputStyle: CSSProperties = {
      ...style,
      background: "rgba(208, 153, 71, 0.15)",
      border: "2px solid #D09947",
      borderRadius: "4px",
      outline: "none",
      padding: "4px 8px",
      width: "100%",
      minWidth: "100px",
      font: "inherit",
      color: "inherit",
      resize: multiline ? "vertical" : "none",
    };

    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={currentValue}
          onChange={(e) => updateContent(path, e.target.value)}
          onBlur={() => setIsEditing(false)}
          onKeyDown={handleKeyDown}
          className={className}
          style={{ ...inputStyle, minHeight: "80px" }}
          rows={3}
        />
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={currentValue}
        onChange={(e) => updateContent(path, e.target.value)}
        onBlur={() => setIsEditing(false)}
        onKeyDown={handleKeyDown}
        className={className}
        style={inputStyle}
      />
    );
  }

  // Edit mode - not actively editing, show clickable state
  const editableStyle: CSSProperties = {
    ...style,
    cursor: "text",
    outline: "2px dashed rgba(208, 153, 71, 0.4)",
    outlineOffset: "2px",
    borderRadius: "2px",
    transition: "outline-color 0.2s",
  };

  const handleEditClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleEditDoubleClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.currentTarget.closest("a[href]")) {
      navigateParentLink(e.currentTarget);
    }
  };

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
      <Component
        data-editable-text
        className={className}
        style={editableStyle}
        onClick={handleEditClick}
        onDoubleClick={handleEditDoubleClick}
        onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
          e.currentTarget.style.outlineColor = "#D09947";
        }}
        onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
          e.currentTarget.style.outlineColor = "rgba(208, 153, 71, 0.4)";
        }}
        title="Single-click to edit text. Double-click to open link."
      >
        {currentValue}
      </Component>
      {deletable && (
        <button
          onClick={(e) => { e.stopPropagation(); handleDelete(); }}
          title="Delete"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", display: "inline-flex", alignItems: "center", flexShrink: 0 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      )}
    </span>
  );
}
