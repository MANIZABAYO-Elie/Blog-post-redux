// src/App.tsx
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

export default function App() {
  return (
    <div className="max-w-xl mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Simple Blog</h1>
      <PostForm />
      <PostList />
    </div>
  );
}
