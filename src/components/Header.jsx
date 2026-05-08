import React, { useEffect, useState } from 'react';
import { Moon, Sun, Satellite } from 'lucide-react';

export default function Header() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    return (
        <header className="sticky top-0 z-50 w-full backdrop-blur transition-all border-b border-gray-200 dark:border-gray-800 bg-white/75 dark:bg-gray-900/75 shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-400">
                        <Satellite className="w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                        OrbitNews
                    </h1>
                </div>

                <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
                    <a href="#iss" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">ISS Live</a>
                    <a href="#news" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Global News</a>
                </nav>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </header>
    );
}
