# Posts CRUD with Redux Toolkit Query

A small React + TypeScript app that creates, reads, updates and deletes posts using
[RTK Query](https://redux-toolkit.js.org/rtk-query/overview). Data comes from a
[json-server](https://github.com/typicode/json-server) fake REST API.

## Stack

- React 19 and TypeScript (Vite)
- Redux Toolkit and RTK Query
- json-server 0.17.4 for the API

## Install and run

You need Node.js 18 or newer.

```bash
npm install
npm run api   # terminal 1: API on http://localhost:3001
npm run dev   # terminal 2: app on http://localhost:5173
```

## How it works

- `src/features/posts/postsApi.ts` defines one RTK Query API slice. It has one query
  (`getPosts`) and three mutations (`addPost`, `updatePost`, `deletePost`).
- Cache tags keep the list in sync. `getPosts` provides a tag per post plus a `LIST` tag.
  Mutations invalidate the matching tags, so the list refetches automatically and there
  is no manual state code.
- `src/app/store.ts` registers the API reducer and middleware.
- `PostForm` is a single form component used both to add and to edit.
- `PostList` shows loading, error (with retry) and empty states, and asks for
  confirmation before deleting.

## Project structure

```
src/
  app/store.ts
  features/posts/
    postsApi.ts
    PostForm.tsx
    PostList.tsx
  App.tsx
  main.tsx
db.json
```

## Design choices

- Types are shared between the API slice and the components, so there is no `any`.
- Tag based invalidation instead of manually updating the cache keeps the code short
  and avoids stale data.
- Styling is plain CSS because the task is about the React and data logic.
