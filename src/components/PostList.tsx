// src/components/PostList.tsx
import { useSelector, useDispatch } from "react-redux";
import type{ RootState } from "../app/feature/store/postStore";
import {deletePost} from "../app/feature/blog/blogSlice";

export default function PostList() {
  const myPosts = useSelector((state: RootState) => state.post.posts);
  const dispatch = useDispatch();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2 text-center">Posts</h2>
      {myPosts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        myPosts.map((post) => (
          <div key={post.id} className="border border-gray-500 rounded-lg p-4 mb-2 hover:bg-amber-50">
            <h3 className="font-bold">{post.title}</h3>
            <p>{post.content}</p>
            <button
              className="bg-red-500 text-white px-2 py-1 mt-4 rounded-md"
              onClick={() => dispatch(deletePost(post.id))}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
