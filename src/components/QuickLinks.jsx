import { BsStars } from "react-icons/bs";
import { FiGrid, FiBookmark, FiSearch } from "react-icons/fi";

export default function QuickLinks() {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h3 className="font-bold text-sm mb-4 flex items-center gap-2 uppercase text-gray-500">
        <BsStars /> Quick Links
      </h3>

      <ul className="space-y-4 text-sm font-bold text-gray-600">
        <li className="flex items-center gap-2">
          <FiGrid /> My Groups
        </li>
        <li className="flex items-center gap-2">
          <FiBookmark /> Saved Posts
        </li>
        <li className="flex items-center gap-2">
          <FiSearch /> Discover
        </li>
      </ul>
    </div>
  );
}
