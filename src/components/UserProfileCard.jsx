/*import { FiEdit3 } from "react-icons/fi";
import Profile from "./Profile";

export default function UserProfileCard({ user }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm text-center">
      <div className="flex justify-center mb-4 relative">
        <Profile user={user} size={80} />
        <div className="absolute bottom-0 right-1/3 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow">
          <FiEdit3 size={12} />
        </div>
      </div>

      <h2 className="font-bold text-lg">{user.name}</h2>
      <p className="text-gray-400 text-xs">@{user.email.split("@")[0]}</p>

      <div className="flex justify-between mt-6 pt-6 border-t">
        <Stat label="Posts" value="24" />
        <Stat label="Followers" value="1.2k" />
        <Stat label="Following" value="384" />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-bold">{value}</p>
      <p className="text-[10px] text-black uppercase">{label}</p>
    </div>
  );
}*/
/*//
import { FiEdit3, FiSettings } from "react-icons/fi";
import Profile from "./Profile";
import { useRef, useEffect, useState } from "react";
import { BiBorderRadius } from "react-icons/bi";
export default function UserProfileCard({ user }) {
  
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm text-center relative">
      <button className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
        <FiSettings size={18} />
      </button>

      <div className="flex justify-center mb-4 relative">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ display: "none" }}
        />
        <img
          src={preview}
          width={"80px"}
          height={"80px"}
          style={{ borderRadius: "50%" }}
        />
        
      </div>

      <h2 className="font-bold text-lg">{user.name}</h2>
      <p className="text-gray-400 text-xs">@{user.email.split("@")[0]}</p>

      <div className="flex justify-between mt-6 pt-6 border-t">
        <Stat label="Posts" value="24" />
        <Stat label="Followers" value="1.2k" />
        <Stat label="Following" value="384" />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-bold">{value}</p>
      <p className="text-[10px] text-black uppercase">{label}</p>
    </div>
  );
}
*/
/*
import React, { useRef, useState, useEffect } from "react";
import { FiSettings, FiUploadCloud, FiX } from "react-icons/fi";

// --- API Function (ဒီဖိုင်ထဲမှာပဲ တစ်ခါတည်း ရေးလိုက်ပါသည်) ---
const updateProfileAPI = async (base64Image, name) => {
  const token = localStorage.getItem("token");
  const res = await fetch("http://localhost:3000/api/users/profile/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      image: base64Image,
      username: name,
    }),
  });
  return res.json();
};

export default function UserProfileCard({ user }) {
  // States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState(user.name || "");
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  // ပုံရွေးလိုက်လျှင် Base64 သို့ ချက်ချင်းပြောင်းရန်
  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // ဤနေရာတွင် Base64 String ရပါပြီ
      };
      reader.readAsDataURL(file);
    }
  }, [file]);
  useEffect(() => {
    if (user?.avatarUrl) {
      setPreview(user.avatarUrl);
      localStorage.setItem("UserImage", user.avatarUrl); // ပုံအသစ်တင်ရင်လည်း တခါတည်း update လုပ်မယ်
    }
  }, [user]);
  // Database သို့ သိမ်းမည့် Function
  const handleSave = async () => {
    try {
      const result = await updateProfileAPI(preview, name);
      if (result.success) {
        alert("Profile Updated!");
        setIsModalOpen(false);
        // လိုအပ်ပါက Page ကို Refresh လုပ်ခြင်း သို့မဟုတ် State update လုပ်ခြင်း ပြုလုပ်နိုင်သည်
      }
    } catch (err) {
      alert("Update failed!");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      
      <div className="bg-white p-6 rounded-3xl shadow-lg text-center relative">
        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          <FiSettings size={20} />
        </button>

        <div className="flex justify-center mb-4">
          <img
            src={
              user.avatarUrl
                ? user.avatarUrl.startsWith("data:")
                  ? user.avatarUrl // Base64
                  : `http://localhost:3000/api/users/profile/update/${user.avatarUrl}` // file path
                : "/default-avatar.png" // fallback
            }
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-100"
            alt="profile"
          />
        </div>
        <h2 className="font-bold text-xl">{name}</h2>
        <p className="text-gray-400 text-sm">@{user.email?.split("@")[0]}</p>
      </div>

      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 relative shadow-2xl">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500"
            >
              <FiX size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

            
            <div className="flex flex-col items-center mb-6">
              <img
                src={preview}
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 mb-4"
                alt="preview"
              />
              <input
                type="file"
                ref={fileRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button
                onClick={() => fileRef.current.click()}
                className="flex items-center gap-2 border px-6 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50"
              >
                <FiUploadCloud /> Upload Photo
              </button>
            </div>

            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold block mb-1">Username</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 border py-3 rounded-2xl font-bold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-black text-white py-3 rounded-2xl font-bold hover:bg-gray-900"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}*/

/*//import React, { useRef, useState, useEffect } from "react";
import { FiSettings, FiUploadCloud, FiX } from "react-icons/fi";

// --- API Function (ဒီဖိုင်ထဲမှာပဲ တစ်ခါတည်း ရေးလိုက်ပါသည်) ---
const updateProfileAPI = async (base64Image, name) => {
  const token = localStorage.getItem("token");
  const res = await fetch("http://localhost:3000/api/users/profile/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      image: base64Image,
      username: name,
    }),
  });
  return res.json();
};

export default function UserProfileCard({ user, setUser }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ၁။ Preview ကို user.avatarUrl နဲ့ အစပျိုးထားပါ (ဒါမှ Modal ဖွင့်ရင် ပုံတန်းပေါ်မှာပါ)
  const [preview, setPreview] = useState(user?.avatarUrl || "");
  const [name, setName] = useState(user?.username || user?.name || "");
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  // ၂။ Login ပြန်ဝင်လာလို့ user data ပြောင်းသွားရင် preview ကိုပါ လိုက်ပြင်ပေးရန်
  useEffect(() => {
    if (user?.avatarUrl) {
      setPreview(user.avatarUrl);
    }
    if (user?.username || user?.name) {
      setName(user.username || user.name);
    }
  }, [user]);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, [file]);

  /
  const handleSave = async () => {
    try {
      const result = await updateProfileAPI(preview, name);
      if (result.success) {
        // ၁။ LocalStorage ထဲက user data ကို update လုပ်မယ်
        const currentUser = JSON.parse(localStorage.getItem("user"));
        const updatedUser = {
          ...currentUser,
          avatarUrl: preview,
          username: name,
        };
        localStorage.setItem("user", JSON.stringify(updatedUser));

        alert("Profile Updated!");
        setIsModalOpen(false);

        // ၂။ မျက်နှာပြင်မှာ ချက်ချင်းပြောင်းလဲသွားအောင် Page ကို Refresh လုပ်ခိုင်းလိုက်ပါ (အလွယ်ဆုံးနည်း)
        window.location.reload();
      }
    } catch (err) {
      alert("Update failed!");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <div className="bg-white p-6 rounded-3xl shadow-lg text-center relative">
        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          <FiSettings size={20} />
        </button>

        <div className="flex justify-center mb-4">
          <img
            // ၃။ Card မှာလည်း preview ကို အရင်ကြည့်ပါ၊ မရှိမှ user.avatarUrl ကို သုံးပါ
            src={preview || user?.avatarUrl || "/default-avatar.png"}
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-100"
            alt="profile"
            onError={(e) => {
              // ပုံဖတ်မရခဲ့ရင် fallback အနေနဲ့ placeholder ပြမယ်
              e.target.src = "https://via.placeholder.com/80";
            }}
          />
        </div>
        <h2 className="font-bold text-xl">{name}</h2>
        <p className="text-gray-400 text-sm">@{user?.email?.split("@")[0]}</p>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 relative shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500"
            >
              <FiX size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

            <div className="flex flex-col items-center mb-6">
              <img
                src={preview || "/default-avatar.png"} // ဒီမှာ အမြဲတမ်း ပုံရှိနေပါလိမ့်မယ်
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 mb-4"
                alt="preview"
              />
              <input
                type="file"
                ref={fileRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button
                onClick={() => fileRef.current.click()}
                className="mt-4 flex items-center gap-2 border px-6 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50"
              >
                <FiUploadCloud /> Upload Photo
              </button>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold block mb-1">Username</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 border py-3 rounded-2xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-black text-white py-3 rounded-2xl"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}*/
import React, { useRef, useState, useEffect } from "react";
import { FiSettings, FiUploadCloud, FiX } from "react-icons/fi";

// API Function
const updateProfileAPI = async (base64Image, name) => {
  const token = localStorage.getItem("token");
  const res = await fetch("http://localhost:3000/api/users/profile/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      image: base64Image,
      username: name,
    }),
  });
  return res.json();
};

export default function UserProfileCard({ user, setUser, loadPosts }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preview, setPreview] = useState(user?.avatarUrl || "");
  const [name, setName] = useState(user?.username || "");
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  useEffect(() => {
    setPreview(user?.avatarUrl || "");
    setName(user?.username || "");
  }, [user]);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  }, [file]);

  const handleSave = async () => {
    try {
      const result = await updateProfileAPI(preview, name);

      if (result) {
        const updatedUser = { ...user, avatarUrl: preview, username: name };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);

        console.log("loadPosts type:", typeof loadPosts);
        if (typeof loadPosts === "function") {
          await loadPosts();
        }

        setIsModalOpen(false);
      }
    } catch (err) {
      alert("Image size too large for Base64");
    }
  };
  useEffect(() => {
    setPreview(user?.avatarUrl || "");
    setName(user?.username || "");
  }, [user]);
  const handleRemovePhoto = () => {
    setPreview("");
    setFile(null);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <div className="bg-white p-6 rounded-3xl shadow-lg text-center relative border border-gray-100">
        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition"
        >
          <FiSettings size={20} />
        </button>

        <div className="flex justify-center mb-4">
          <img
            src={preview || "/default-avatar.png"}
            className="w-20 h-20 rounded-full object-cover border-4 border-gray-50 shadow-sm"
            alt="profile"
            onError={(e) => {
              e.target.src = "https://ui-avatars.com/api/?name=" + name;
            }}
          />
        </div>
        <h2 className="font-bold text-xl text-gray-800">{name}</h2>
        <p className="text-gray-400 text-sm">@{user?.email?.split("@")[0]}</p>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => {
                setPreview(user?.avatarUrl || "");
                setIsModalOpen(false);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-black"
            >
              <FiX size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

            <div className="flex flex-col items-center mb-6">
              <img
                src={preview || "/default-avatar.png"}
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-50 mb-4 shadow-md"
                alt="preview"
              />
              <input
                type="file"
                ref={fileRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => fileRef.current.click()}
                  className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-6 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 transition"
                >
                  <FiUploadCloud /> Change Photo
                </button>

                {preview && (
                  <button
                    onClick={handleRemovePhoto}
                    className="flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-100 transition"
                  >
                    <FiX /> Remove
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-gray-400 ml-1">
                  Username
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  setPreview(user?.avatarUrl || "");
                  setIsModalOpen(false);
                }}
                className="flex-1 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-black text-white py-3 rounded-2xl font-bold shadow-lg hover:bg-gray-800 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
