"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, AlertTriangle } from "lucide-react";

export default function SecurityTips() {
    const tips = [
        {
            icon: Shield,
            title: "Kiểm tra kỹ domain",
            description: "Luôn kiểm tra chính tả và domain trước khi nhập thông tin",
        },
        {
            icon: Lock,
            title: "Sử dụng HTTPS",
            description: "Chỉ truy cập các trang web có biểu tượng ổ khóa (HTTPS)",
        },
        {
            icon: Eye,
            title: "Cảnh giác với link lạ",
            description: "Không click vào link từ nguồn không rõ ràng",
        },
        {
            icon: AlertTriangle,
            title: "Bảo vệ thông tin",
            description: "Không chia sẻ mật khẩu hoặc OTP với bất kỳ ai",
        },
    ];

    return (
        <div className="w-full max-w-6xl mx-auto mt-16 mb-8">
            <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
                💡 Mẹo bảo mật tài khoản
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tips.map((tip, index) => {
                    const Icon = tip.icon;
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mb-4">
                                <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                {tip.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {tip.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
