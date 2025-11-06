import React, { useState, useEffect, useMemo } from "react";
import { initialShows, initialArtists } from "../data/mockData";
import { User, Show } from "../types";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const ArtistDashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!currentUser) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold">Giao diện Nghệ sĩ</h2>
        <p className="mt-4">
          Bạn chưa đăng nhập với tài khoản nghệ sĩ. Vui lòng đăng nhập.
        </p>
      </div>
    );
  }

  // find shows this artist participates in
  const myShows: Show[] = initialShows.filter((s) =>
    s.artistIds.includes(currentUser!.id)
  );
  // realtime now (updates every second)
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const upcomingShows = myShows
    .filter((s) => new Date(s.time) > now)
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
  const pastShows = myShows
    .filter((s) => new Date(s.time) <= now)
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  // sorting for artist lists
  const [sortBy, setSortBy] = useState<string>("date-asc");

  const sortedUpcomingShows = useMemo(() => {
    const arr = [...upcomingShows];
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
      default:
        return arr;
    }
  }, [upcomingShows, sortBy]);

  const sortedPastShows = useMemo(() => {
    const arr = [...pastShows];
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
      default:
        return arr;
    }
  }, [pastShows, sortBy]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Xin chào, {currentUser.name}</h2>
          <p className="text-sm text-text-secondary">
            Email: {currentUser.email}
          </p>
        </div>
        <div>
          <button
            onClick={handleLogout}
            className="px-3 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
          >
            Đăng xuất
          </button>
        </div>
      </div>

      <style>{`
        /* Custom scrollbar for .section lists to match site palette */
        .section { scrollbar-width: thin; scrollbar-color: #d4aa70 #2d3748; }
        .section::-webkit-scrollbar { width: 12px; }
        .section::-webkit-scrollbar-track { background-color: #2d3748; border-radius: 100px; }
        .section::-webkit-scrollbar-thumb { background-color: #d4aa70; border-radius: 100px; border: 3px solid #2d3748; }
      `}</style>

      <section className="mt-6">
        <div>
          Thời gian hiện tại:{" "}
          <span className="font-medium text-text-primary">
            {now.toLocaleString("vi-VN")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Show sắp diễn</h3>
          <div>
            <label className="text-sm text-text-secondary">
              <span className="sr-only">Sắp xếp</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ml-2 p-2 text-sm bg-secondary border border-accent rounded-md"
              >
                <option value="date-asc">Ngày (sớm → muộn)</option>
                <option value="date-desc">Ngày (muộn → sớm)</option>
                <option value="price-asc">Giá vé (thấp → cao)</option>
                <option value="price-desc">Giá vé (cao → thấp)</option>
                <option value="sold-asc">Vé đã bán (ít → nhiều)</option>
                <option value="sold-desc">Vé đã bán (nhiều → ít)</option>
              </select>
            </label>
          </div>
        </div>
        {upcomingShows.length === 0 ? (
          <p className="mt-2 text-text-secondary">Không có show sắp diễn.</p>
        ) : (
          <ul className="mt-2 space-y-3 section overflow-auto max-h-64">
            {sortedUpcomingShows.map((show) => (
              <li key={show.id} className="p-3 bg-secondary rounded-md">
                <div className="font-medium">{show.name}</div>
                <div className="text-sm text-text-secondary">
                  {new Date(show.time).toLocaleString("vi-VN")}
                </div>
                <div className="text-sm text-text-secondary">
                  Địa điểm: {show.location}
                </div>
                <div className="text-sm text-text-secondary">
                  Giá vé: {show.ticketPrice?.toLocaleString()} VND
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h3 className="text-lg font-semibold">Show đã diễn</h3>
        {sortedPastShows.length === 0 ? (
          <p className="mt-2 text-text-secondary">Chưa có show đã diễn.</p>
        ) : (
          <ul className="mt-2 space-y-3 section overflow-auto max-h-64">
            {sortedPastShows.map((show) => (
              <li key={show.id} className="p-3 bg-secondary rounded-md">
                <div className="font-medium">{show.name}</div>
                <div className="text-sm text-text-secondary">
                  {new Date(show.time).toLocaleString("vi-VN")}
                </div>
                <div className="text-sm text-text-secondary">
                  Địa điểm: {show.location}
                </div>
                <div className="text-sm text-text-secondary">
                  Giá vé: {show.ticketPrice?.toLocaleString()} VND
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h3 className="text-lg font-semibold">Thông tin khác</h3>
        <div className="mt-2 text-text-secondary space-y-2">
          <div>
            Tổng số show của bạn:{" "}
            <span className="font-medium">{myShows.length}</span>
          </div>
          <div>
            Số show sắp diễn:{" "}
            <span className="font-medium">{upcomingShows.length}</span> (trong
            đó có{" "}
            <span className="font-medium">
              {upcomingShows.filter((s) => s.artistIds.length > 1).length}
            </span>{" "}
            show nhiều ca sĩ)
          </div>
          <div>
            Số show đã diễn:{" "}
            <span className="font-medium">{pastShows.length}</span> (trong đó có{" "}
            <span className="font-medium">
              {pastShows.filter((s) => s.artistIds.length > 1).length}
            </span>{" "}
            show nhiều ca sĩ)
          </div>
          <div>
            Show tiếp theo:{" "}
            {upcomingShows.length > 0 ? (
              <span className="font-medium">
                {upcomingShows[0].name} —{" "}
                {new Date(upcomingShows[0].time).toLocaleString("vi-VN")}
              </span>
            ) : (
              <span className="text-text-secondary">Không có</span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArtistDashboard;
