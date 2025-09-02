// src/components/Sidebar/Sidebar.jsx
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/useAuth";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth(); // 👈 usa o logout do provider

  const baseItem = "nav-item flex items-center px-6 py-4 text-gray-300 hover:text-white";
  const activeItem = "active";
  const linkClass = ({ isActive }) => `${baseItem} ${isActive ? activeItem : ""}`;

  return (
    <>
      {/* Botão Mobile (abre/fecha) */}
      <button
        onClick={() => setOpen((s) => !s)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-red-600 p-3 rounded-lg"
        aria-label="Abrir menu"
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Backdrop mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#0b0b0b] border-r border-[#222] z-50 transform transition-transform duration-200
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo / Header */}
        <div className="px-6 py-6 border-b border-[#222]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold leading-tight">Gestor TattoAli</p>
              <p className="text-gray-400 text-xs">Plataforma profissional</p>
            </div>
          </div>
        </div>

        {/* Navegação */}
        <nav className="py-6 space-y-1">
          <NavLink to="/perfil" className={linkClass} onClick={() => setOpen(false)}>
            <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="font-medium">Perfil</span>
          </NavLink>

          <NavLink to="/agenda" className={linkClass} onClick={() => setOpen(false)}>
            <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">Agenda</span>
          </NavLink>

          <NavLink to="/ia" className={linkClass} onClick={() => setOpen(false)}>
            <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="font-medium">Gerar Imagens IA</span>
          </NavLink>

          <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
            <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="font-medium">Dashboard</span>
          </NavLink>

          <NavLink to="/clientes" className={linkClass} onClick={() => setOpen(false)}>
            <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 009.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-medium">Clientes</span>
          </NavLink>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={() => { setOpen(false); logout(); }} // 👈 fecha o menu e desloga de verdade
            className="w-full flex items-center justify-center px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>
    </>
  );
}
