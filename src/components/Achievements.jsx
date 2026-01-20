import { FiAward } from "react-icons/fi";

export default function Achievements() {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h3 className="font-bold text-sm mb-5 flex items-center gap-2 uppercase text-gray-500">
        <FiAward /> Achievements
      </h3>

      <div className="space-y-3">
        <Achievement
          icon="🏆"
          title="First Post"
          status="Unlocked"
          color="yellow"
        />
        <Achievement
          icon="🦋"
          title="Social Butterfly"
          status="Unlocked"
          color="green"
        />
        <Achievement icon="⭐" title="Trending Creator" status="Locked" />
      </div>
    </div>
  );
}

function Achievement({ icon, title, status, color }) {
  const colors = {
    yellow: "bg-yellow-50/50 border-yellow-100 text-yellow-700",
    green: "bg-green-50/50 border-green-100 text-green-700",
    default: "border-gray-100 text-gray-500 opacity-60",
  };

  const style = colors[color] || colors.default;

  return (
    <div className={`flex items-center gap-3 p-3 rounded-2xl border ${style}`}>
      <div className="text-xl">{icon}</div>
      <div>
        <p className="text-xs font-extrabold">{title}</p>
        <p className="text-[9px] font-bold uppercase">{status}</p>
      </div>
    </div>
  );
}
