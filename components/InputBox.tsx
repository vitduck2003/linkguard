"use client";

import { useState } from "react";
import { Search, Info } from "lucide-react";

interface InputBoxProps {
    onCheck: (url: string) => void;
    isLoading?: boolean;
}

export default function InputBox({ onCheck, isLoading = false }: InputBoxProps) {
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!url.trim()) {
            setError("Vui lòng nhập URL");
            return;
        }

        setError("");
        onCheck(url.trim());
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Helper text - minimalist */}
            <div className="mb-4 p-4 bg-purple-50/50 dark:bg-purple-950/20 rounded-2xl border border-purple-200/50 dark:border-purple-800/30">
                <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                        <p className="font-medium mb-1">💡 Hướng dẫn sử dụng:</p>
                        <p className="text-gray-600 dark:text-gray-400">Dán link bạn nhận được vào ô bên dưới, sau đó nhấn nút <strong className="text-purple-700 dark:text-purple-300">&ldquo;Kiểm tra ngay&rdquo;</strong> để xem link có an toàn không.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => {
                            setUrl(e.target.value);
                            setError("");
                        }}
                        placeholder="Dán link vào đây (ví dụ: facebook.com)"
                        className="w-full px-4 py-3.5 text-base rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900/30 transition-all"
                        disabled={isLoading}
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full px-6 py-3.5 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-base font-semibold rounded-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                    <Search className="w-5 h-5" />
                    {isLoading ? "Đang kiểm tra..." : "Kiểm tra ngay"}
                </button>

                {error && (
                    <p className="text-red-600 dark:text-red-400 text-sm ml-1 animate-fade-in flex items-center gap-2">
                        <span>⚠️</span>
                        {error}
                    </p>
                )}
            </form>
        </div>
    );
}
