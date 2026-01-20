/*import { useState } from "react";
import { FiX } from "react-icons/fi";

function CreatePost({ onPostCreated, setShowForm }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login first!");

    const res = await fetch("http://127.0.0.1:3000/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    const data = await res.json();
    alert(JSON.stringify(data));
    if (res.ok) {
      setTitle("");
      setContent("");
      if (onPostCreated) onPostCreated();
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="bg-white p-7 rounded-xl shadow mb-5">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold mb-3">Create Post</h2>
        <button
          className="w-10 h-10 rounded-4xl bg-gray-200 text-gray-900 flex items-center justify-center"
          onClick={() => {
            setShowForm(false);
          }}
        >
          <FiX size={20} />
        </button>
      </div>
      <input
        placeholder="Title"
        className="w-full border border-gray-300 p-2 mb-3 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        className="w-full border border-gray-300 p-2 mb-3 rounded"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="flex gap-3">
        <button
          className="bg-gray-200 text-black px-4 py-1.5 rounded  hover:bg-gray-500"
          onClick={() => {
            setShowForm(false);
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleCreate}
          className="w-full bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition"
        >
          Publish Post
        </button>
      </div>
    </div>
  );
}

export default CreatePost;*/
import { useState, useEffect, useRef } from "react";
import { FiX, FiImage } from "react-icons/fi";

function CreatePost({ onPostCreated, setShowForm }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [file, setFile] = useState("");
  const [preview, setPreview] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setPreview(reader.result);
      };
    }
  }, [file]);

  const handleCreate = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login first!");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (file) {
      formData.append("image", file);
    }

    try {
      const res = await fetch("http://127.0.0.1:3000/api/posts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setTitle("");
        setContent("");
        setFile("");
        setPreview("");
        if (onPostCreated) onPostCreated();
        setShowForm(false);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div className="bg-white p-7 rounded-xl shadow mb-5">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold mb-3">Create Post</h2>
        <button
          onClick={() => setShowForm(false)}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
        >
          <FiX size={20} />
        </button>
      </div>

      <input
        placeholder="Title"
        className="w-full border border-gray-300 p-2 mb-3 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        className="w-full border border-gray-300 p-2 mb-3 rounded h-24"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {preview && (
        <div className="relative mb-4">
          <img
            src={preview}
            alt="preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            onClick={() => {
              setFile(null);
              setPreview("");
            }}
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
          >
            <FiX size={16} />
          </button>
        </div>
      )}

      <input
        type="file"
        ref={fileRef}
        className="hidden"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => fileRef.current.click()}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition"
        >
          <FiImage size={24} />
          <span className="text-sm">Add Photo</span>
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => setShowForm(false)}
            className="px-4 py-2 text-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreatePost;
