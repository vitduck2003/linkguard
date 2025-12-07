import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "LinkGuard - Kiểm tra Link An toàn",
    description: "Công cụ kiểm tra link mạng xã hội, phát hiện phishing và giả mạo. Bảo vệ tài khoản của bạn khỏi các link lừa đảo.",
    keywords: ["link checker", "phishing detector", "url verification", "security", "social media safety"],
    authors: [{ name: "LinkGuard Team" }],
    openGraph: {
        title: "LinkGuard - Kiểm tra Link An toàn",
        description: "Công cụ kiểm tra link mạng xã hội, phát hiện phishing và giả mạo",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi" suppressHydrationWarning>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
