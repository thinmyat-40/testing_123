import { useState, useEffect } from "react";
import { FiHeart, FiMessageSquare, FiShare2 } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import moment from "moment";
import Profile from "./Profile";
export default function PostCard({ post, loadPosts }) {
  const [liked, setLiked] = useState(post.likedByUser || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);

  const handleLike = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login!");
    const res = await fetch(
      `http://localhost:3000/api/posts/${post._id}/like`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    if (res.ok) {
      setLiked(!liked);
      setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
    }
  };

  const handleComment = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/posts/${post._id}/comment-increment`,
        { method: "POST" },
      );

      if (res.ok) {
        if (typeof loadPosts === "function") {
          await loadPosts();
        }
      }
    } catch (error) {
      console.error("Comment error:", error);
    }
  };

  const handleShare = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/posts/${post._id}/share`,
        { method: "POST" },
      );

      if (res.ok) {
        if (typeof loadPosts === "function") {
          await loadPosts();
        }
      }
    } catch (error) {
      console.error("Share error:", error);
    }
  };
  const API_URL = "http://127.0.0.1:3000";

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm mb-6 border border-gray-50">
      <div className="flex items-center gap-3 mb-4">
        <Profile user={post.author} size={40} />
        <div>
          <h4 className="font-bold text-gray-800">
            {post.author?.username || "Unknown"}
          </h4>
          <p className="text-xs text-gray-500">
            {moment(post.createdAt).fromNow()}
          </p>
        </div>
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900 mb-1">{post.title}</h2>
        <p className="text-gray-600 text-sm mb-3">{post.content}</p>
        {post.image && (
          <div className="rounded-xl overflow-hidden border border-gray-100 mt-3">
            <img
              src={`${API_URL}/${post.image}`}
              alt="post"
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        )}
      </div>

      {(likesCount > 0 || post.commentsCount > 0 || post.sharesCount > 0) && (
        <div className="flex justify-between items-center text-sm text-gray-500 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-1">
            {likesCount > 0 && (
              <div className="flex items-center">
                <div className="bg-red-500 p-1 rounded-full mr-1.5 shadow-sm">
                  <FaHeart className="text-white text-[8px]" />
                </div>
                <span className="font-medium text-gray-600">{likesCount}</span>
              </div>
            )}
          </div>
          <div className="flex gap-4">
            {post.commentsCount > 0 && (
              <span>{post.commentsCount} comments</span>
            )}
            {post.sharesCount > 0 && <span>{post.sharesCount} shares</span>}
          </div>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <button
          onClick={handleLike}
          className="group flex-1 flex items-center justify-center gap-2 py-2 hover:text-red-400 rounded-xl transition"
        >
          {liked ? (
            <FaHeart className="text-xl text-red-500" />
          ) : (
            <FiHeart className="text-xl text-gray-400 group-hover:text-red-400" />
          )}
          <span
            className={
              liked
                ? "text-red-500 font-bold"
                : "text-gray-600 font-bold group-hover:text-red-400"
            }
          >
            Like
          </span>
        </button>

        <button
          onClick={handleComment}
          className="group flex-1 flex items-center justify-center gap-2 py-2 hover:text-blue-500 rounded-xl transition"
        >
          <FiMessageSquare className="text-xl text-gray-400 group-hover:text-blue-500" />
          <span className="text-gray-600 font-bold group-hover:text-blue-500">
            Comment
          </span>
        </button>
        <button
          onClick={handleShare}
          className=" group flex-1 flex items-center justify-center gap-2 py-2  hover:text-green-500 rounded-xl transition"
        >
          <FiShare2 className="text-xl group-hover:text-green-500 text-gray-400" />
          <span className=" font-bold group-hover:text-green-500 text-gray-600">
            Share
          </span>
        </button>
      </div>
    </div>
  );
}
