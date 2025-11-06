import React from "react";
import { NavLink } from "react-router-dom";
import { ShowIcon, ArtistIcon, StaffIcon } from "./icons";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const linkClasses =
    "flex items-center px-4 py-3 text-text-secondary hover:bg-accent hover:text-text-primary rounded-lg transition-colors";
  const activeLinkClasses = "bg-highlight text-white";

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 p-4 bg-secondary shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <ShowIcon className="w-8 h-8 text-highlight" />
                <h1 className="text-xl font-bold text-text-primary">
                  Admin Panel
                </h1>
              </div>
              <button
                onClick={onClose}
                className="px-2 py-1 text-sm rounded-md bg-accent"
              >
                Đóng
              </button>
            </div>
            <nav className="flex-1">
              <ul className="space-y-2">
                <li>
                  <NavLink
                    to="/shows"
                    className={({ isActive }) =>
                      `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                    }
                    onClick={onClose}
                  >
                    <ShowIcon className="w-5 h-5 mr-3" />
                    Quản lý Show diễn
                  </NavLink>
                </li>
                <li>
                  <h2 className="px-4 mt-6 mb-2 text-xs font-semibold tracking-wider uppercase text-text-secondary">
                    Quản lý người dùng
                  </h2>
                  <ul className="space-y-2">
                    <li>
                      <NavLink
                        to="/artists"
                        className={({ isActive }) =>
                          `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                        }
                        onClick={onClose}
                      >
                        <ArtistIcon className="w-5 h-5 mr-3" />
                        Tài khoản Nghệ sĩ
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/staff"
                        className={({ isActive }) =>
                          `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                        }
                        onClick={onClose}
                      >
                        <StaffIcon className="w-5 h-5 mr-3" />
                        Tài khoản Nhân viên
                      </NavLink>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-64 p-4 space-y-6 bg-secondary md:flex md:flex-col">
        <div className="flex items-center space-x-2">
          <ShowIcon className="w-8 h-8 text-highlight" />
          <h1 className="text-xl font-bold text-text-primary">Admin Panel</h1>
        </div>
        <nav className="flex-1">
          <ul className="space-y-2">
            <li>
              <NavLink
                to="/shows"
                className={({ isActive }) =>
                  `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                }
              >
                <ShowIcon className="w-5 h-5 mr-3" />
                Quản lý Show diễn
              </NavLink>
            </li>
            <li>
              <h2 className="px-4 mt-6 mb-2 text-xs font-semibold tracking-wider uppercase text-text-secondary">
                Quản lý người dùng
              </h2>
              <ul className="space-y-2">
                <li>
                  <NavLink
                    to="/artists"
                    className={({ isActive }) =>
                      `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                    }
                  >
                    <ArtistIcon className="w-5 h-5 mr-3" />
                    Tài khoản Nghệ sĩ
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/staff"
                    className={({ isActive }) =>
                      `${linkClasses} ${isActive ? activeLinkClasses : ""}`
                    }
                  >
                    <StaffIcon className="w-5 h-5 mr-3" />
                    Tài khoản Nhân viên
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
