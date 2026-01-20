export const getLoggedInUser = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:3000/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  return res.json();
    
};