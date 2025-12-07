"use client";

import { motion } from "framer-motion";
import {
    Shield,
    ShieldAlert,
    ShieldX,
    Copy,
    Flag,
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    Linkedin,
    MessageCircle,
    Send,
    Camera,
    Globe,
    ShoppingBag,
    CreditCard,
    Mail,
    HelpCircle,
} from "lucide-react";
import { CheckResult } from "@/utils/checkLink";
import { NetworkName } from "@/data/officialDomains";

interface ResultCardProps {
    result: CheckResult;
}

const networkIcons: Record<NetworkName, React.ReactNode> = {
    facebook: <Facebook className="w-8 h-8" />,
    instagram: <Instagram className="w-8 h-8" />,
    twitter: <Twitter className="w-8 h-8" />,
    tiktok: <Camera className="w-8 h-8" />,
    youtube: <Youtube className="w-8 h-8" />,
    linkedin: <Linkedin className="w-8 h-8" />,
    telegram: <Send className="w-8 h-8" />,
    whatsapp: <MessageCircle className="w-8 h-8" />,
    snapchat: <Globe className="w-8 h-8" />,
    reddit: <Globe className="w-8 h-8" />,
    zalo: <MessageCircle className="w-8 h-8" />,
    viber: <MessageCircle className="w-8 h-8" />,
    discord: <MessageCircle className="w-8 h-8" />,
    threads: <Globe className="w-8 h-8" />,
    pinterest: <Globe className="w-8 h-8" />,
    shopee: <ShoppingBag className="w-8 h-8" />,
    lazada: <ShoppingBag className="w-8 h-8" />,
    tiki: <ShoppingBag className="w-8 h-8" />,
    google: <Mail className="w-8 h-8" />,
    microsoft: <Mail className="w-8 h-8" />,
    apple: <Globe className="w-8 h-8" />,
    paypal: <CreditCard className="w-8 h-8" />,
    momo: <CreditCard className="w-8 h-8" />,
    zalopay: <CreditCard className="w-8 h-8" />,
    vnpay: <CreditCard className="w-8 h-8" />,
};

const verdictConfig = {
    trusted: {
        icon: Shield,
        color: "trusted",
        bgColor: "bg-white dark:bg-gray-900",
        borderColor: "border-green-200 dark:border-green-800",
        textColor: "text-green-700 dark:text-green-300",
        iconColor: "text-green-600 dark:text-green-400",
        badgeColor: "bg-green-100 dark:bg-green-900",
        badgeTextColor: "text-green-700 dark:text-green-300",
        title: "✅ An toàn",
        description: "Link này thuộc trang web chính thống",
    },
    suspicious: {
        icon: ShieldAlert,
        color: "suspicious",
        bgColor: "bg-white dark:bg-gray-900",
        borderColor: "border-yellow-200 dark:border-yellow-800",
        textColor: "text-yellow-700 dark:text-yellow-300",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        badgeColor: "bg-yellow-100 dark:bg-yellow-900",
        badgeTextColor: "text-yellow-700 dark:text-yellow-300",
        title: "⚠️ Đáng ngờ",
        description: "Hãy cẩn thận khi truy cập link này",
    },
    fake: {
        icon: ShieldX,
        color: "fake",
        bgColor: "bg-white dark:bg-gray-900",
        borderColor: "border-red-200 dark:border-red-800",
        textColor: "text-red-700 dark:text-red-300",
        iconColor: "text-red-600 dark:text-red-400",
        badgeColor: "bg-red-100 dark:bg-red-900",
        badgeTextColor: "text-red-700 dark:text-red-300",
        title: "🚫 Giả mạo",
        description: "KHÔNG truy cập link này!",
    },
    unsupported: {
        icon: HelpCircle,
        color: "unsupported",
        bgColor: "bg-white dark:bg-gray-900",
        borderColor: "border-gray-300 dark:border-gray-700",
        textColor: "text-gray-700 dark:text-gray-300",
        iconColor: "text-gray-600 dark:text-gray-400",
        badgeColor: "bg-gray-100 dark:bg-gray-800",
        badgeTextColor: "text-gray-700 dark:text-gray-300",
        title: "❓ Chưa hỗ trợ",
        description: "Link này chưa có trong hệ thống",
    },
};

export default function ResultCard({ result }: ResultCardProps) {
    const config = verdictConfig[result.verdict];
    const Icon = config.icon;

    const handleCopy = () => {
        const text = `
LinkGuard - Kết quả kiểm tra

URL: ${result.inputUrl}
Mạng xã hội: ${result.network === "unknown" ? "Không xác định" : result.network}
Kết luận: ${config.title}
Độ tin cậy: ${result.confidence}%

    Lý do:
${result.reasons.map((r, i) => `${i + 1}. ${r}`).join("\n")}
        `.trim();

        navigator.clipboard.writeText(text);
        alert("Đã sao chép kết quả!");
    };

    const handleReport = () => {
        const subject = encodeURIComponent("Báo cáo link lừa đảo - LinkGuard");
        const body = encodeURIComponent(`
Tôi muốn báo cáo link lừa đảo sau:

URL: ${result.inputUrl}
Phát hiện: ${config.title}
Độ tin cậy: ${result.confidence}%

    Lý do:
${result.reasons.map((r, i) => `${i + 1}. ${r}`).join("\n")}
        `.trim());

        window.location.href = `mailto:vietduc.job@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`w-full max-w-2xl mx-auto rounded-3xl border ${config.borderColor} ${config.bgColor} p-8 shadow-lg`}
        >
            {/* Minimalist Header */}
            <div className="flex items-start gap-4 mb-8 pb-6 border-b border-gray-100 dark:border-gray-800">
                <div className={`p - 3 rounded - 2xl ${config.badgeColor} `}>
                    <Icon className={`w - 6 h - 6 ${config.iconColor} `} />
                </div>
                <div className="flex-1">
                    <h2 className={`text - xl font - bold ${config.textColor} mb - 1`}>
                        {config.title}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {config.description}
                    </p>
                </div>
            </div>

            {/* Network Info */}
            {result.network !== "unknown" && (
                <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <div className={config.iconColor}>
                        {networkIcons[result.network]}
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Mạng xã hội</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 capitalize">
                            {result.network}
                        </p>
                    </div>
                </div>
            )}

            {/* URL */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">URL đã kiểm tra</p>
                <p className="text-gray-900 dark:text-gray-100 font-mono text-sm break-all">
                    {result.inputUrl}
                </p>
            </div>

            {/* Confidence Score */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Độ tin cậy
                    </span>
                    <span className={`text - lg font - bold ${config.textColor} `}>
                        {result.confidence}%
                    </span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}% ` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h - full bg - gradient - to - r ${result.verdict === "trusted"
                            ? "from-green-500 to-emerald-500"
                            : result.verdict === "suspicious"
                                ? "from-yellow-500 to-amber-500"
                                : "from-red-500 to-rose-500"
                            } `}
                    />
                </div>
            </div>

            {/* Reasons */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Lý do phân tích:
                </h3>
                <ul className="space-y-2">
                    {result.reasons.map((reason, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm"
                        >
                            <span className={`${config.textColor} font - bold mt - 0.5`}>•</span>
                            <span>{reason}</span>
                        </motion.li>
                    ))}
                </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-300 dark:border-gray-600">
                <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl transition-colors border border-gray-300 dark:border-gray-600"
                >
                    <Copy className="w-5 h-5" />
                    Sao chép kết quả
                </button>
                {(result.verdict === "fake" || result.verdict === "unsupported") && (
                    <button
                        onClick={handleReport}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors"
                    >
                        <Flag className="w-5 h-5" />
                        {result.verdict === "unsupported" ? "Gửi mail báo cáo" : "Báo cáo lừa đảo"}
                    </button>
                )}
            </div>
        </motion.div>
    );
}
