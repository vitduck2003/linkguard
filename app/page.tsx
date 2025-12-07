"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import InputBox from "@/components/InputBox";
import ResultCard from "@/components/ResultCard";
import HistoryList from "@/components/HistoryList";
import ThemeToggle from "@/components/ThemeToggle";
import SecurityTips from "@/components/SecurityTips";
import { checkLink, CheckResult } from "@/utils/checkLink";
import { saveToHistory } from "@/utils/localStorage";

export default function Home() {
    const [result, setResult] = useState<CheckResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [historyKey, setHistoryKey] = useState(0);

    const handleCheck = async (url: string) => {
        setIsLoading(true);

        // Simulate a small delay for better UX
        await new Promise((resolve) => setTimeout(resolve, 500));

        const checkResult = checkLink(url);
        setResult(checkResult);
        saveToHistory(checkResult);
        setHistoryKey((prev) => prev + 1); // Force history refresh
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-gray-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-gray-950 transition-colors">
            <ThemeToggle />

            <main className="container mx-auto px-4 py-8 md:py-12">
                {/* Minimalist Header */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <div className="p-2.5 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl shadow-md">
                            <Shield className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
                            LinkGuard
                        </h1>
                    </div>
                    <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        🛡️ Kiểm tra link có an toàn không?
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                        Bảo vệ bạn khỏi link lừa đảo và giả mạo
                    </p>
                </motion.div>

                {/* Input Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-12"
                >
                    <InputBox onCheck={handleCheck} isLoading={isLoading} />
                </motion.div>

                {/* Result Section */}
                {result && (
                    <motion.div
                        key={result.timestamp}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-12"
                    >
                        <ResultCard result={result} />
                    </motion.div>
                )}

                {/* History Section */}
                <HistoryList key={historyKey} />

                {/* Security Tips */}
                <SecurityTips />

                {/* Footer */}
                <footer className="mt-16 text-center text-gray-600 dark:text-gray-400 pb-8">
                    <p className="text-sm">
                        © 2024 LinkGuard. Được xây dựng để bảo vệ cộng đồng khỏi lừa đảo trực tuyến.
                    </p>
                    <p className="text-xs mt-2">
                        Lưu ý: Công cụ này chỉ mang tính chất tham khảo. Luôn cảnh giác khi truy cập link lạ.
                    </p>

                    {/* Developer Info */}
                    <div className="mt-6 pt-6 border-t border-gray-300 dark:border-gray-700">
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Phát triển bởi: Đinh Việt Đức
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
                            <a
                                href="tel:0346938386"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                📞 0346938386
                            </a>
                            <span className="hidden sm:inline text-gray-400">•</span>
                            <a
                                href="mailto:vietduc.job@gmail.com"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                ✉️ vietduc.job@gmail.com
                            </a>
                        </div>
                        <div className="mt-3">
                            <a
                                href="https://www.facebook.com/dinhvietducisme"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Cần hỗ trợ? Nhắn Facebook
                            </a>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
