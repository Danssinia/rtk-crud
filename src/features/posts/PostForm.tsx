import { useState, type FormEvent } from 'react';
import type { NewPost, Post } from './postsApi';

interface Props {
  initial?: Post;
  submitLabel: string;
  onSubmit: (values: NewPost) => Promise<void> | void;
  onCancel?: () => void;
}

export function PostForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [body, setBody] = useState(initial?.body ?? '');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onSubmit({ title: title.trim(), body: body.trim() });
    if (!initial) {
      setTitle('');
      setBody('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Body" />
      <button type="submit">{submitLabel}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
