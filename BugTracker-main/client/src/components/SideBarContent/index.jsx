import React from "react";
import { Link, useLocation } from "react-router-dom";
import { RiDashboardLine, RiBugFill, RiCheckboxCircleLine, RiCheckboxBlankCircleLine } from "react-icons/ri";
import { AiOutlineForm } from "react-icons/ai";

const SidebarContent = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', icon: RiDashboardLine, label: 'Dashboard' },
    { path: '/bugs', icon: RiBugFill, label: 'All Issues' },
    { path: '/mybugs', icon: RiCheckboxBlankCircleLine, label: 'My Issues' },
    { path: '/report', icon: AiOutlineForm, label: 'Report Issue' },
  ];

  return (
    <div className="space-y-1">
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium relative overflow-hidden group ${
                active
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {!active && (
                <div className='absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-200'></div>
              )}
              <Icon size={20} className='relative z-10' />
              <span className='relative z-10'>{item.label}</span>
              {active && (
                <div className='ml-auto w-1 h-6 bg-white rounded-full'></div>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default SidebarContent;
