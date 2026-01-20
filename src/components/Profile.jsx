export default function Profile({ user, size = 40 }) {
  const imagePath = user?.avatarUrl;

  return (
    <div
      className="rounded-full overflow-hidden bg-gray-300 flex items-center justify-center font-bold text-gray-700"
      style={{ width: size, height: size }}
    >
      {imagePath ? (
        <img
          src={imagePath}
          alt="profile"
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{user?.username?.[0]?.toUpperCase()}</span>
      )}
    </div>
  );
}
