import { FiUsers } from "react-icons/fi";

export default function SuggestedFriends() {
  const friends = [
    { name: "Sarah Chen", mutual: 12 },
    { name: "Alex Kumar", mutual: 15 },
  ];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h3 className="font-bold text-sm mb-4 flex items-center gap-2 uppercase text-gray-500">
        <FiUsers /> Suggested Friends
      </h3>

      <div className="space-y-5">
        {friends.map((f) => (
          <div key={f.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                {f.name[0]}
              </div>
              <div>
                <p className="text-sm font-bold">{f.name}</p>
                <p className="text-[10px] text-gray-400">
                  {f.mutual} mutual friends
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full text-center text-xs text-gray-400 font-bold mt-6 hover:text-black">
        See all suggestions
      </button>
    </div>
  );
}
