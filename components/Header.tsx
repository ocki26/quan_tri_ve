import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LogoutIcon } from "./icons";

interface HeaderProps {
  onToggleSidebar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getTitle = () => {
    switch (location.pathname) {
      case "/artists":
        return "Quản lý Tài khoản Nghệ sĩ";
      case "/staff":
        return "Quản lý Tài khoản Nhân viên";
      case "/shows":
        return "Quản lý Show diễn";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between p-4 bg-white/60 backdrop-blur-sm border-b border-accent">
      <div className="flex items-center min-w-0">
        {/* Hamburger for mobile */}
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-2 mr-3 text-text-secondary bg-transparent rounded-md md:hidden"
            aria-label="Open sidebar"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        )}
        <h1 className="text-xl font-semibold text-text-primary truncate">
          {getTitle()}
        </h1>
      </div>
      <div className="flex items-center">
        <div className="mr-4 text-sm text-text-secondary">
          {/* realtime clock */}
          <Clock />
        </div>
        <button
          onClick={handleLogout}
          className="btn-primary flex items-center"
        >
          <LogoutIcon className="w-5 h-5 mr-2" />
          Đăng xuất
        </button>
      </div>
    </header>
  );
};

export default Header;

const Clock: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span>{now.toLocaleString("vi-VN")}</span>;
};
