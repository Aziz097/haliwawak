'use client';

import { useState, useRef, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  ImagePlus,
  Upload,
  LinkIcon,
} from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
}

export default function RichTextEditor({ content, onChange }: RichTextEditorProps) {
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: false }),
      Image.configure({
        inline: true,
        HTMLAttributes: {
          class: 'max-w-[400px] h-auto rounded-[1rem]',
        },
      }),
      Link.configure({ openOnClick: false }),
    ],
    content,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[300px] px-4 py-3',
      },
    },
  });

  const insertImage = useCallback(
    (src: string) => {
      if (!editor || !src) return;
      editor.chain().focus().setImage({ src }).run();
      setShowImageModal(false);
      setImageUrl('');
    },
    [editor],
  );

  const handleFileUpload = useCallback(
    async (file: File) => {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        if (!res.ok) throw new Error('Upload failed');
        const data = await res.json();
        insertImage(data.url);
      } catch (err) {
        console.error('Image upload failed:', err);
      } finally {
        setUploading(false);
      }
    },
    [insertImage],
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFileUpload(file);
      e.target.value = '';
    },
    [handleFileUpload],
  );

  if (!editor) return null;

  const ToolButton = ({
    onClick,
    active,
    label,
    expanded,
    children,
  }: {
    onClick: () => void;
    active?: boolean;
    label: string;
    expanded?: boolean;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      {...(active !== undefined ? { 'aria-pressed': active } : {})}
      {...(expanded !== undefined ? { 'aria-expanded': expanded } : {})}
      className={`p-2 rounded-[1rem] transition-colors ${active ? 'bg-brand-orange-600 text-white' : 'text-brand-ink-muted hover:bg-brand-orange-50'}`}
    >
      {children}
    </button>
  );

  return (
    <div className="border border-brand-orange-100 rounded-[1.618rem] overflow-hidden bg-white">
      <div className="flex flex-wrap gap-1 p-2 border-b border-brand-orange-100 bg-brand-bg">
        <ToolButton
          label="Tebal"
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
        >
          <Bold aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton
          label="Miring"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
        >
          <Italic aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-6 bg-brand-orange-100 mx-1 self-center" />
        <ToolButton
          label="Judul 1"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive('heading', { level: 1 })}
        >
          <Heading1 aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton
          label="Judul 2"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive('heading', { level: 2 })}
        >
          <Heading2 aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton
          label="Judul 3"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive('heading', { level: 3 })}
        >
          <Heading3 aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-6 bg-brand-orange-100 mx-1 self-center" />
        <ToolButton
          label="Daftar poin"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
        >
          <List aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton
          label="Daftar bernomor"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
        >
          <ListOrdered aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton
          label="Kutipan"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive('blockquote')}
        >
          <Quote aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-6 bg-brand-orange-100 mx-1 self-center" />
        <div
          className="relative"
          onKeyDown={(e) => {
            if (e.key === 'Escape' && showImageModal) {
              setShowImageModal(false);
            }
          }}
        >
          <ToolButton
            label="Sisipkan gambar"
            expanded={showImageModal}
            onClick={() => setShowImageModal(!showImageModal)}
            active={showImageModal}
          >
            <ImagePlus aria-hidden="true" className="w-4 h-4" />
          </ToolButton>
          {showImageModal && (
            <div
              role="region"
              aria-label="Sisipkan gambar"
              className="absolute top-full left-0 mt-2 z-50 bg-white rounded-[1.618rem] border border-brand-orange-100 shadow-lg w-72 p-3"
            >
              <div className="flex gap-1 mb-3">
                <button
                  type="button"
                  aria-pressed={activeTab === 'upload'}
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm rounded-[1rem] transition-colors ${activeTab === 'upload' ? 'bg-brand-orange-600 text-white' : 'text-brand-ink-muted hover:bg-brand-orange-50'}`}
                >
                  <Upload aria-hidden="true" className="w-3.5 h-3.5" />
                  Upload File
                </button>
                <button
                  type="button"
                  aria-pressed={activeTab === 'url'}
                  onClick={() => setActiveTab('url')}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm rounded-[1rem] transition-colors ${activeTab === 'url' ? 'bg-brand-orange-600 text-white' : 'text-brand-ink-muted hover:bg-brand-orange-50'}`}
                >
                  <LinkIcon aria-hidden="true" className="w-3.5 h-3.5" />
                  Insert URL
                </button>
              </div>
              {activeTab === 'upload' ? (
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-3 py-2 text-sm border-2 border-dashed border-brand-orange-200 rounded-[1rem] text-brand-ink-muted hover:border-brand-orange-600 hover:text-brand-orange-600 hover:bg-brand-orange-50 transition-colors disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Click to select an image'}
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="url"
                    aria-label="URL gambar"
                    placeholder="https://example.com/image.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-sm bg-brand-bg border border-brand-orange-100 rounded-[1rem] text-brand-ink focus:outline-none focus:border-brand-orange-600 focus:ring-1 focus:ring-brand-orange-600 transition-all placeholder:text-brand-ink-muted"
                    onKeyDown={(e) => e.key === 'Enter' && insertImage(imageUrl)}
                  />
                  <button
                    type="button"
                    onClick={() => insertImage(imageUrl)}
                    disabled={!imageUrl}
                    className="px-3 py-1.5 text-sm bg-brand-orange-600 hover:bg-brand-orange-700 text-white rounded-[1rem] font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Insert
                  </button>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          )}
        </div>
        <span className="w-px h-6 bg-brand-orange-100 mx-1 self-center" />
        <ToolButton label="Urungkan" onClick={() => editor.chain().focus().undo().run()}>
          <Undo aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
        <ToolButton label="Ulangi" onClick={() => editor.chain().focus().redo().run()}>
          <Redo aria-hidden="true" className="w-4 h-4" />
        </ToolButton>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
