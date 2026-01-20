import { FiCalendar } from "react-icons/fi";

export default function UpcomingEvents() {
  const events = [
    { title: "Tech Meetup", date: "Jan 15", count: 24 },
    { title: "Design Workshop", date: "Jan 18", count: 10 },
  ];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h3 className="font-bold text-sm mb-6 flex items-center gap-2 uppercase text-gray-500">
        <FiCalendar /> Upcoming Events
      </h3>

      <div className="space-y-6">
        {events.map((ev) => (
          <div
            key={ev.title}
            className="flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gray-50 rounded-xl group-hover:bg-gray-100">
                <FiCalendar className="text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{ev.title}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">
                  {ev.date}
                </p>
              </div>
            </div>

            <span className="text-[11px] font-extrabold text-gray-300">
              {ev.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
