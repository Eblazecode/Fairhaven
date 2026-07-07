"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";

export function RichTextEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const editor = useEditor({
    extensions: [StarterKit, Underline, Link, Placeholder.configure({ placeholder: "Write polished content..." })],
    content: value || "",
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: { attributes: { class: "min-h-[220px] rounded-b-md border border-t-0 border-slate-200 bg-white p-4 prose-fhmr focus:outline-none" } }
  });
  if (!editor) return null;
  const button = "rounded border border-slate-200 px-3 py-2 text-sm font-bold";
  return (
    <div>
      <div className="flex flex-wrap gap-2 rounded-t-md border border-slate-200 bg-slate-50 p-2">
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleBold().run()}>B</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleItalic().run()}>I</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleUnderline().run()}>U</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleBulletList().run()}>List</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().toggleBlockquote().run()}>Quote</button>
        <button type="button" className={button} onClick={() => editor.chain().focus().setHorizontalRule().run()}>Divider</button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

