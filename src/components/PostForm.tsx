import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { addPost } from "../app/feature/blog/blogSlice";
import type { RootState } from "../app/feature/store/postStore";

export default function PostForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Get posts from Redux store
  const myPosts = useSelector((state: RootState) =>state.post.posts);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title && content) {
      dispatch(addPost({ id: Date.now(), title, content }));
      setTitle("");
      setContent("");
    }
  };

  return (
    <div>
      {/* Form Section */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="text-gray-800 bg-white border border-gray-300 focus:border-green-400 focus:outline-none placeholder-gray-400 rounded-lg p-3"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Post content"
          className="text-gray-800 bg-white border border-gray-300 focus:border-green-400 focus:outline-none placeholder-gray-400 rounded-lg min-h-[100px] p-3"
        />
        <button type="submit" className="rounded-lg text-white bg-green-700 p-4 hover:bg-green-400"  >Add Post</button>
      </form>
    </div>
  );
}
