import React, { useState } from "react";
import { initialArtists } from "../data/mockData";
import { User } from "../types";
import UserFormModal from "../components/UserFormModal";
import ConfirmationModal from "../components/ConfirmationModal";
import { EditIcon, DeleteIcon, PlusIcon } from "../components/icons";

const ArtistManagementPage: React.FC = () => {
  const [artists, setArtists] = useState<User[]>(initialArtists);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const handleAdd = () => {
    setCurrentUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setCurrentUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (user: User) => {
    setUserToDelete(user);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      setArtists(artists.filter((a) => a.id !== userToDelete.id));
      setIsConfirmModalOpen(false);
      setUserToDelete(null);
    }
  };

  const handleSave = (user: User) => {
    if (user.id) {
      setArtists(artists.map((a) => (a.id === user.id ? user : a)));
    } else {
      setArtists([...artists, { ...user, id: `artist-${Date.now()}` }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Nghệ sĩ</h1>
        <button
          onClick={handleAdd}
          className="flex items-center justify-center px-4 py-2 font-medium text-white transition-colors rounded-lg bg-highlight hover:bg-blue-600"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Thêm Nghệ sĩ
        </button>
      </div>

      <div className="overflow-x-auto bg-secondary rounded-lg shadow">
        <table className="w-full text-sm text-left text-text-secondary">
          <thead className="text-xs uppercase bg-accent text-text-secondary">
            <tr>
              <th scope="col" className="px-4 py-2">
                Tên
              </th>
              <th scope="col" className="px-4 py-2">
                Email
              </th>
              <th scope="col" className="px-4 py-2 text-right">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            {artists.map((artist) => (
              <tr
                key={artist.id}
                className="border-b bg-secondary border-accent hover:bg-accent"
              >
                <td className="px-4 py-2 font-medium text-text-primary md:whitespace-nowrap">
                  {artist.name}
                </td>
                <td className="px-4 py-2">{artist.email}</td>
                <td className="px-4 py-2 text-right space-x-2">
                  <button
                    onClick={() => handleEdit(artist)}
                    className="p-2 text-blue-400 rounded-lg hover:bg-gray-700 hover:text-blue-300"
                  >
                    <EditIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(artist)}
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
        <UserFormModal
          user={currentUser}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          role="artist"
        />
      )}
      {isConfirmModalOpen && userToDelete && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          onConfirm={confirmDelete}
          title="Xác nhận Xóa"
          message={`Bạn có chắc chắn muốn xóa nghệ sĩ "${userToDelete.name}"?`}
        />
      )}
    </div>
  );
};

export default ArtistManagementPage;
