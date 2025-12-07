"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { History, Trash2, Shield, ShieldAlert, ShieldX } from "lucide-react";
import { CheckResult } from "@/utils/checkLink";
import { getHistory, clearHistory } from "@/utils/localStorage";

export default function HistoryList() {
    const [history, setHistory] = useState<CheckResult[]>([]);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        setHistory(getHistory());
    };

    const handleClear = () => {
        if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử?")) {
            clearHistory();
            setHistory([]);
        }
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return "Vừa xong";
        if (diffMins < 60) return `${diffMins} phút trước`;
        if (diffHours < 24) return `${diffHours} giờ trước`;
        if (diffDays < 7) return `${diffDays} ngày trước`;

        return date.toLocaleDateString("vi-VN");
    };

    const getVerdictIcon = (verdict: string) => {
        switch (verdict) {
            case "trusted":
                return <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />;
            case "suspicious":
                return <ShieldAlert className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
            case "fake":
                return <ShieldX className="w-5 h-5 text-red-600 dark:text-red-400" />;
            default:
                return null;
        }
    };

    if (history.length === 0) {
        return null;
    }

    const displayHistory = isExpanded ? history : history.slice(0, 5);

    return (
        <div className="w-full max-w-3xl mx-auto mt-8">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <History className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                        Lịch sử kiểm tra
                    </h2>
                    <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full">
                        {history.length}
                    </span>
                </div>
                <button
                    onClick={handleClear}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                    Xóa tất cả
                </button>
            </div>

            <div className="space-y-2">
                <AnimatePresence>
                    {displayHistory.map((item, index) => (
                        <motion.div
                            key={item.timestamp}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start gap-3">
                                <div className="mt-1">{getVerdictIcon(item.verdict)}</div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-gray-900 dark:text-gray-100 font-medium truncate">
                                        {item.inputUrl}
                                    </p>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            {formatDate(item.timestamp)}
                                        </span>
                                        {item.network !== "unknown" && (
                                            <>
                                                <span className="text-gray-400">•</span>
                                                <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                                                    {item.network}
                                                </span>
                                            </>
                                        )}
                                        <span className="text-gray-400">•</span>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            {item.confidence}% tin cậy
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {history.length > 5 && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full mt-3 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-lg transition-colors font-medium"
                >
                    {isExpanded ? "Thu gọn" : `Xem thêm ${history.length - 5} mục`}
                </button>
            )}
        </div>
    );
}
