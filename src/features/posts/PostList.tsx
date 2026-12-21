import { useState } from 'react';
import {
  useGetPostsQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} from './postsApi';
import { PostForm } from './PostForm';

export function PostList() {
  const { data: posts, isLoading, isError, refetch } = useGetPostsQuery();
  const [addPost] = useAddPostMutation();
  const [updatePost] = useUpdatePostMutation();
  const [deletePost] = useDeletePostMutation();
  const [editingId, setEditingId] = useState<number | null>(null);

  if (isLoading) return <p>Loading...</p>;
  if (isError || !posts) {
    return (
      <p>
        Could not load posts. <button onClick={refetch}>Retry</button>
      </p>
    );
  }

  return (
    <div>
      <section className="card">
      <h2>New post</h2>
      <PostForm submitLabel="Add" onSubmit={async (v) => { await addPost(v).unwrap(); }} />
      </section>

      <h2>Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id}>
            {editingId === post.id ? (
              <PostForm
                initial={post}
                submitLabel="Save"
                onSubmit={async (v) => {
                  await updatePost({ id: post.id, ...v }).unwrap();
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <>
                <strong>{post.title}</strong>
                <p>{post.body}</p>
                <div className="actions">
                  <button onClick={() => setEditingId(post.id)}>Edit</button>
                  <button
                    className="danger"
                    onClick={() => {
                      if (window.confirm('Delete this post?')) deletePost(post.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
