import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LockIcon, UserIcon } from "../components/icons";
import { initialArtists } from "../data/mockData";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded admin credentials
    if (username === "admin" && password === "password") {
      const adminUser = {
        id: "admin",
        name: "Admin",
        email: "",
        role: "admin",
      } as any;
      login(adminUser);
      navigate("/");
      return;
    }

    // Quick artist-login: accept artist email, id or name with password 'artist'
    const artist = initialArtists.find(
      (a) => a.email === username || a.id === username || a.name === username
    );

    if (artist && password === "artist") {
      login(artist);
      navigate("/artist");
      return;
    }

    setError("Tên đăng nhập hoặc mật khẩu không đúng");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-primary">
      <div className="w-full max-w-md p-8 space-y-8 bg-secondary rounded-lg shadow-lg">
        <div>
          <h2 className="text-3xl font-extrabold text-center text-text-primary">
            Đăng nhập trang Quản trị
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="username" className="sr-only">
                Tên đăng nhập
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <UserIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  className="w-full py-3 pl-10 pr-3 text-white placeholder-gray-400 bg-accent border border-gray-600 rounded-md focus:outline-none focus:ring-highlight focus:border-highlight"
                  placeholder="Tên đăng nhập (admin)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <LockIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full py-3 pl-10 pr-3 text-white placeholder-gray-400 bg-accent border border-gray-600 rounded-md focus:outline-none focus:ring-highlight focus:border-highlight"
                  placeholder="Mật khẩu (password)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 text-center text-red-400 bg-red-900/50 rounded-md">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-highlight border border-transparent rounded-md group hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-highlight transition-colors"
            >
              Đăng nhập
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
