"use client";
import { Bell, Search, Sun, Moon, Menu, Plus, Command } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import Link from "next/link";

interface TopbarProps {
  onMenuToggle?: () => void;
  title?: string;
}

export function Topbar({ onMenuToggle, title }: TopbarProps) {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center gap-4 px-6 sticky top-0 z-30">
      <button
        onClick={onMenuToggle}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 md:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>

      {title && (
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white hidden md:block">{title}</h1>
      )}

      <div className="flex-1 max-w-xl hidden md:block">
        <Input
          placeholder="Search documents, agreements, compliance..."
          icon={<Search className="w-4 h-4" />}
          className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 h-9"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button className="hidden md:flex items-center gap-2 px-3 h-9 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <Command className="w-3 h-3" />
          <span>K</span>
        </button>

        <Link href="/vault/upload">
          <Button size="sm" className="hidden md:flex">
            <Plus className="w-3.5 h-3.5" />
            Upload
          </Button>
        </Link>

        <button
          onClick={toggleDark}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <Avatar name="Rahul Sharma" size="sm" className="cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all" />
      </div>
    </header>
  );
}
