import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { FiLogOut, FiPlus } from "react-icons/fi";
import { Toaster } from "react-hot-toast";
import { getLoggedInUser } from "../api/userApi";
import Profile from "../components/Profile";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import UserProfileCard from "../components/UserProfileCard";
import QuickLinks from "../components/QuickLinks";
import TrendingTopics from "../components/TrendingTopics";
import SuggestedFriends from "../components/SuggestedFriends";
import Achievements from "../components/Achievements";
import FooterLinks from "../components/FooterLinks";
import UpcomingEvents from "../components/UpcomingEvents";
export default function Newsfeed() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (localUser) {
      setUser(localUser);
    } else {
      getLoggedInUser()
        .then(setUser)
        .catch(() => navigate("/"));
    }
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://127.0.0.1:3000/api/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setPosts(data.data);
        //sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="bg-gray-200 min-h-screen font-sans text-gray-900">
      <Toaster />

      <nav className="bg-white border-b sticky top-0 z-50 px-8 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">
            O
          </div>
          <h1 className="text-xl font-extrabold tracking-tight">Obsidian</h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right leading-none">
            <span className="text-[10px] uppercase font-bold text-gray-400">
              Logged in as
            </span>
            <span className="text-sm font-bold">{user.username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 border-2 border-gray-100 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto mt-8 px-6 pb-12 flex gap-8">
        <div className="w-1/4 space-y-6">
          <UserProfileCard
            user={user}
            setUser={setUser}
            loadPosts={loadPosts}
          />
          <QuickLinks />
          <TrendingTopics />
        </div>

        <div className="flex-1 space-y-6">
          {!showForm ? (
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex gap-4 items-center">
              <Profile user={user} size={44} />

              <button
                className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl py-3 px-6 text-left text-gray-400 text-sm font-medium hover:bg-gray-100 transition"
                onClick={() => setShowForm(true)}
              >
                What's on your mind, {user.username}?
              </button>

              <button
                onClick={() => setShowForm(true)}
                className="bg-black text-white p-3 rounded-2xl shadow-lg hover:scale-105 transition"
              >
                <FiPlus size={20} />
              </button>
            </div>
          ) : (
            <CreatePost setShowForm={setShowForm} onPostCreated={loadPosts} />
          )}

          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                setUser={setUser}
                loadPosts={loadPosts}
              />
            ))}
          </div>
        </div>

        <div className="w-1/4 space-y-6">
          <SuggestedFriends />
          <UpcomingEvents />
          <Achievements />
          <FooterLinks />
        </div>
      </div>
    </div>
  );
}
