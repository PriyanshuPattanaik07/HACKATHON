import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Home, Users, TrendingUp, Bot, Settings } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Home, page: 'Home' },
  { name: 'Children', icon: Users, page: 'Children' },
  { name: 'Growth', icon: TrendingUp, page: 'GrowthTracker' },
  { name: 'AI Advisor', icon: Bot, page: 'HealthAdvisor' },
  { name: 'Settings', icon: Settings, page: 'Settings' },
];

export default function Layout({ children, currentPageName }) {
  // Hide bottom nav on specific pages
  const hideNav = ['AddChild', 'RecordGrowth', 'ChildProfile', 'EditChild', 'GrowthHistory'].includes(currentPageName);

  return (
    <div className="min-h-screen bg-gray-900">
      <style>{`
        :root {
          --background: 17 24 39;
          --foreground: 248 250 252;
          --card: 31 41 55;
          --card-foreground: 248 250 252;
          --popover: 31 41 55;
          --popover-foreground: 248 250 252;
          --primary: 16 185 129;
          --primary-foreground: 255 255 255;
          --secondary: 55 65 81;
          --secondary-foreground: 248 250 252;
          --muted: 55 65 81;
          --muted-foreground: 156 163 175;
          --accent: 55 65 81;
          --accent-foreground: 248 250 252;
          --border: 75 85 99;
          --input: 55 65 81;
          --ring: 16 185 129;
        }
      `}</style>
      <main className={hideNav ? '' : 'pb-20'}>
        {children}
      </main>

      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 shadow-lg z-50">
          <div className="max-w-lg mx-auto px-2">
            <div className="flex items-center justify-around">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPageName === item.page;
                
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.page)}
                    className={`flex flex-col items-center py-3 px-3 transition-colors ${
                      isActive 
                        ? 'text-emerald-400' 
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    <Icon className={`h-6 w-6 ${isActive ? 'scale-110' : ''} transition-transform`} />
                    <span className={`text-xs mt-1 ${isActive ? 'font-medium' : ''}`}>
                      {item.name}
                    </span>
                    {isActive && (
                      <div className="absolute -top-0.5 w-8 h-1 bg-emerald-400 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}