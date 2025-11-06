import React, { useState, useMemo } from "react";
import { initialShows, initialArtists } from "../data/mockData";
import { Show, User } from "../types";
import ShowFormModal from "../components/ShowFormModal";
import ConfirmationModal from "../components/ConfirmationModal";
import { EditIcon, DeleteIcon, PlusIcon } from "../components/icons";

const ShowManagementPage: React.FC = () => {
  const [shows, setShows] = useState<Show[]>(initialShows);
  const [artists] = useState<User[]>(initialArtists);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [currentShow, setCurrentShow] = useState<Show | null>(null);
  const [showToDelete, setShowToDelete] = useState<Show | null>(null);

  const handleAdd = () => {
    setCurrentShow(null);
    setIsModalOpen(true);
  };

  const handleEdit = (show: Show) => {
    setCurrentShow(show);
    setIsModalOpen(true);
  };

  const handleDelete = (show: Show) => {
    setShowToDelete(show);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if (showToDelete) {
      setShows(shows.filter((s) => s.id !== showToDelete.id));
      setIsConfirmModalOpen(false);
      setShowToDelete(null);
    }
  };

  const handleSave = (show: Show) => {
    if (show.id) {
      setShows(shows.map((s) => (s.id === show.id ? show : s)));
    } else {
      setShows([...shows, { ...show, id: `show-${Date.now()}` }]);
    }
    setIsModalOpen(false);
  };

  const getArtistNames = (artistIds: string[]) => {
    return artistIds
      .map((id) => artists.find((a) => a.id === id)?.name || "N/A")
      .join(", ");
  };

  // Sorting state for admin shows table
  const [sortBy, setSortBy] = useState<string>("date-desc");

  const sortedShows = useMemo(() => {
    const arr = [...shows];
    switch (sortBy) {
      case "date-asc":
        return arr.sort(
          (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()
        );
      case "date-desc":
        return arr.sort(
          (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
        );
      case "price-asc":
        return arr.sort((a, b) => a.ticketPrice - b.ticketPrice);
      case "price-desc":
        return arr.sort((a, b) => b.ticketPrice - a.ticketPrice);
      case "sold-asc":
        return arr.sort((a, b) => a.soldTickets - b.soldTickets);
      case "sold-desc":
        return arr.sort((a, b) => b.soldTickets - a.soldTickets);
      case "artists-asc":
        return arr.sort((a, b) => a.artistIds.length - b.artistIds.length);
      case "artists-desc":
        return arr.sort((a, b) => b.artistIds.length - a.artistIds.length);
      default:
        return arr;
    }
  }, [shows, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Show diễn</h1>
          <label className="text-sm text-text-secondary">
            <span className="sr-only">Sắp xếp</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="ml-2 p-2 text-sm bg-secondary border border-accent rounded-md"
            >
              <option value="date-desc">Ngày (mới nhất)</option>
              <option value="date-asc">Ngày (cũ nhất)</option>
              <option value="price-desc">Giá vé (cao → thấp)</option>
              <option value="price-asc">Giá vé (thấp → cao)</option>
              <option value="sold-desc">Vé đã bán (cao → thấp)</option>
              <option value="sold-asc">Vé đã bán (thấp → cao)</option>
              <option value="artists-desc">Số nghệ sĩ (nhiều → ít)</option>
              <option value="artists-asc">Số nghệ sĩ (ít → nhiều)</option>
            </select>
          </label>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center px-4 py-2 font-medium text-white transition-colors rounded-lg bg-highlight hover:bg-blue-600"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Thêm Show diễn
        </button>
      </div>

      <div className="overflow-x-auto bg-secondary rounded-lg shadow">
        <table className="w-full text-sm text-left text-text-secondary">
          <thead className="text-xs uppercase bg-accent text-text-secondary">
            <tr>
              <th scope="col" className="px-4 py-2">
                Tên Show
              </th>
              <th scope="col" className="px-4 py-2">
                Thời gian
              </th>
              <th scope="col" className="px-4 py-2">
                Địa điểm
              </th>
              <th scope="col" className="px-4 py-2">
                Nghệ sĩ
              </th>
              <th scope="col" className="px-4 py-2">
                Vé đã bán
              </th>
              <th scope="col" className="px-4 py-2 text-right">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedShows.map((show) => (
              <tr
                key={show.id}
                className="border-b bg-secondary border-accent hover:bg-accent"
              >
                <td className="px-4 py-2 font-medium text-text-primary md:whitespace-nowrap">
                  {show.name}
                </td>
                <td className="px-4 py-2">
                  {new Date(show.time).toLocaleString("vi-VN")}
                </td>
                <td className="px-4 py-2">{show.location}</td>
                <td className="px-4 py-2">{getArtistNames(show.artistIds)}</td>
                <td className="px-4 py-2">
                  <span className="font-medium text-green-400">
                    {show.soldTickets}
                  </span>{" "}
                  / {show.totalTickets}
                </td>
                <td className="px-4 py-2 text-right space-x-2">
                  <button
                    onClick={() => handleEdit(show)}
                    className="p-2 text-blue-400 rounded-lg hover:bg-gray-700 hover:text-blue-300"
                  >
                    <EditIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(show)}
                    className="p-2 text-red-400 rounded-lg hover:bg-gray-700 hover:text-red-300"
                  >
                    <DeleteIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <ShowFormModal
          show={currentShow}
          artists={artists}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
      {isConfirmModalOpen && showToDelete && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          onConfirm={confirmDelete}
          title="Xác nhận Xóa"
          message={`Bạn có chắc chắn muốn xóa show diễn "${showToDelete.name}"?`}
        />
      )}
    </div>
  );
};

export default ShowManagementPage;
