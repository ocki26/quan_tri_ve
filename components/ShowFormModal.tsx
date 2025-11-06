import React, { useState } from "react";
import { Show, User } from "../types";
import Select from "react-select";

interface ShowFormModalProps {
  show: Show | null;
  artists: User[];
  onClose: () => void;
  onSave: (show: Show) => void;
}

interface ArtistOption {
  value: string;
  label: string;
}

const ShowFormModal: React.FC<ShowFormModalProps> = ({
  show,
  artists,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<Omit<Show, "id">>({
    name: show?.name || "",
    time: show?.time || "",
    location: show?.location || "",
    artistIds: show?.artistIds || [],
    totalTickets: show?.totalTickets || 0,
    ticketPrice: show?.ticketPrice || 0,
    soldTickets: show?.soldTickets || 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleArtistChange = (selectedOptions: readonly ArtistOption[]) => {
    const selectedIds = selectedOptions.map((option) => option.value);
    setFormData((prev) => ({ ...prev, artistIds: selectedIds }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: show?.id || "" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="w-full h-screen p-4 mx-0 overflow-y-auto bg-secondary md:mx-4 md:h-auto md:w-full md:max-w-2xl md:rounded-lg md:shadow-xl md:max-h-[90vh]">
        <h2 className="mb-4 text-xl font-bold">
          {show ? "Chỉnh sửa Show" : "Thêm Show mới"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-text-secondary"
              >
                Tên Show
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full input-style"
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block mb-2 text-sm font-medium text-text-secondary"
              >
                Thời gian
              </label>
              <input
                type="datetime-local"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full input-style"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="location"
              className="block mb-2 text-sm font-medium text-text-secondary"
            >
              Địa điểm
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full input-style"
            />
          </div>
          <div>
            <label
              htmlFor="artistIds"
              className="block mb-2 text-sm font-medium text-text-secondary"
            >
              Nghệ sĩ tham gia
            </label>
            <Select
              id="artistIds"
              name="artistIds"
              isMulti
              placeholder="Tìm kiếm nghệ sĩ..."
              value={artists
                .filter((artist) => formData.artistIds.includes(artist.id))
                .map((artist) => ({ value: artist.id, label: artist.name }))}
              onChange={handleArtistChange}
              options={artists.map((artist) => ({
                value: artist.id,
                label: artist.name,
              }))}
              className="basic-multi-select"
              classNamePrefix="select"
              theme={(theme) => ({
                ...theme,
                colors: {
                  ...theme.colors,
                  primary: "#2b6cb0",
                  primary75: "#3182ce",
                  primary50: "#4299e1",
                  primary25: "#63b3ed",
                  neutral0: "#2d3748",
                  neutral5: "#2d3748",
                  neutral10: "#2d3748",
                  neutral20: "#4a5568",
                  neutral30: "#4a5568",
                  neutral40: "#a0aec0",
                  neutral50: "#a0aec0",
                  neutral60: "#cbd5e0",
                  neutral70: "#e2e8f0",
                  neutral80: "#edf2f7",
                  neutral90: "#f7fafc",
                },
              })}
              styles={{
                valueContainer: (base) => ({
                  ...base,
                  flexDirection: "column", // xếp các item theo cột
                  alignItems: "stretch", // để tag rộng hết container (tuỳ ý)
                  padding: "4px",
                }),
                control: (base) => ({
                  ...base,
                  backgroundColor: "#2d3748",
                  borderColor: "#4a5568",
                }),
                menu: (base) => ({
                  ...base,
                  backgroundColor: "#2d3748",
                }),
                option: (base, state) => ({
                  ...base,
                  backgroundColor: state.isFocused ? "#4a5568" : "#2d3748",
                  color: "#edf2f7",
                }),
                multiValue: (base) => ({
                  ...base,
                  width: "100%",
                  backgroundColor: "#4a5568",
                  marginBottom: "6",
                }),
                multiValueLabel: (base) => ({
                  ...base,
                  color: "#edf2f7",
                  whiteSpace: "normal",
                }),
                multiValueRemove: (base) => ({
                  ...base,
                  color: "#edf2f7",
                  ":hover": {
                    backgroundColor: "#718096",
                    color: "#fff",
                  },
                }),
              }}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="totalTickets"
                className="block mb-2 text-sm font-medium text-text-secondary"
              >
                Tổng số vé
              </label>
              <input
                type="number"
                name="totalTickets"
                value={formData.totalTickets}
                onChange={handleChange}
                required
                className="w-full input-style"
                min="0"
              />
            </div>
            <div>
              <label
                htmlFor="soldTickets"
                className="block mb-2 text-sm font-medium text-text-secondary"
              >
                Số vé đã bán
              </label>
              <input
                type="number"
                name="soldTickets"
                value={formData.soldTickets}
                onChange={handleChange}
                required
                className="w-full input-style"
                min="0"
              />
            </div>
            <div>
              <label
                htmlFor="ticketPrice"
                className="block mb-2 text-sm font-medium text-text-secondary"
              >
                Giá vé (VND)
              </label>
              <input
                type="number"
                name="ticketPrice"
                value={formData.ticketPrice}
                onChange={handleChange}
                required
                className="w-full input-style"
                min="0"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-medium text-gray-300 transition-colors bg-gray-600 rounded-md hover:bg-gray-700"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 font-medium text-white transition-colors rounded-md bg-highlight hover:bg-blue-600"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
      <style>{`.input-style { background-color: #2d3748; color: #edf2f7; border: 1px solid #4a5568; border-radius: 0.375rem; padding: 0.5rem 0.75rem; width: 100%; } .input-style:focus { outline: none; box-shadow: 0 0 0 2px #2b6cb0; border-color: #2b6cb0; }`}</style>
    </div>
  );
};

export default ShowFormModal;
