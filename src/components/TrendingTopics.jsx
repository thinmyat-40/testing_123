import { FiTrendingUp, FiHash } from "react-icons/fi";

export default function TrendingTopics() {
  const topics = [
    { name: "WebDevelopment", posts: 234 },
    { name: "React", posts: 189 },
  ];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h3 className="font-bold text-sm mb-4 flex items-center gap-2 uppercase text-gray-500">
        <FiTrendingUp /> Trending Topics
      </h3>

      <div className="space-y-4">
        {topics.map((t, i) => (
          <div key={t.name} className="flex justify-between items-center">
            <div>
              <p className="text-sm font-bold flex items-center gap-1">
                <FiHash size={10} /> {t.name}
              </p>
              <p className="text-[10px] text-gray-400 ml-3">{t.posts} posts</p>
            </div>
            <span className="text-[10px] font-bold text-gray-300">
              #{i + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
