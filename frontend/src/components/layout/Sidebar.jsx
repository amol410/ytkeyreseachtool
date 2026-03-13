import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  HomeIcon,
  GlobeAltIcon,
  ChartBarIcon,
  LightBulbIcon,
  FireIcon,
  UserGroupIcon,
  RectangleGroupIcon,
  ChevronLeftIcon,
  BookmarkIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { to: '/', icon: HomeIcon, label: 'Dashboard' },
  { to: '/keyword-explorer', icon: MagnifyingGlassIcon, label: 'Keyword Explorer' },
  { to: '/serp-analysis', icon: GlobeAltIcon, label: 'SERP Analysis' },
  { to: '/content-ideas', icon: LightBulbIcon, label: 'Content Ideas' },
  { to: '/trending', icon: FireIcon, label: 'Trending' },
  { to: '/competitors', icon: UserGroupIcon, label: 'Competitors' },
  { to: '/clusters', icon: RectangleGroupIcon, label: 'Keyword Clusters' },
  { to: '/saved', icon: BookmarkIcon, label: 'Saved Keywords' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-700/50 z-30 transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-700/50">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
          <ChartBarIcon className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap">
            TubeKeywords
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`
                }
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm font-medium">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-12 border-t border-slate-700/50 text-slate-400 hover:text-slate-200 transition-colors"
      >
        <ChevronLeftIcon className={`w-5 h-5 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
      </button>
    </aside>
  );
}
