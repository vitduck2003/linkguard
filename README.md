# LinkGuard 🛡️

**LinkGuard** là một ứng dụng web kiểm tra tính an toàn của các link mạng xã hội, giúp phát hiện phishing và các trang web giả mạo. Ứng dụng chạy 100% phía client, không cần backend.

![LinkGuard](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Tính năng

- 🔍 **Kiểm tra URL**: Phân tích và đánh giá độ an toàn của link
- 🎯 **Nhận diện mạng xã hội**: Tự động nhận diện platform (Facebook, Instagram, TikTok, v.v.)
- 🚨 **Phát hiện phishing**: Kiểm tra domain giả mạo và từ khóa đáng ngờ
- 📊 **Điểm tin cậy**: Đánh giá độ tin cậy từ 0-100%
- 📜 **Lịch sử kiểm tra**: Lưu trữ lịch sử trong localStorage
- 🌓 **Dark/Light Mode**: Hỗ trợ chế độ sáng/tối
- 📱 **Responsive**: Tối ưu cho mọi thiết bị
- ✨ **Animations**: Giao diện mượt mà với Framer Motion

## 🎯 Cách hoạt động

LinkGuard sử dụng một danh sách whitelist các domain chính thống của các nền tảng mạng xã hội phổ biến. Khi kiểm tra một URL:

1. **Chuẩn hóa URL**: Thêm protocol nếu thiếu
2. **Trích xuất domain**: Sử dụng URL API của JavaScript
3. **So khớp whitelist**: Kiểm tra với danh sách domain chính thống
4. **Phát hiện TLD đáng ngờ**: Kiểm tra các TLD như .xyz, .top, .monster
5. **Kiểm tra từ khóa phishing**: Tìm các pattern như "facebookk", "fb-login"
6. **Phát hiện giả mạo**: Nhận diện domain cố gắng mạo danh

## 🚀 Cài đặt và chạy local

### Yêu cầu

- Node.js 18+ 
- npm hoặc yarn

### Các bước cài đặt

1. **Clone repository**:
```bash
git clone <repository-url>
cd LinkGuard
```

2. **Cài đặt dependencies**:
```bash
npm install
```

3. **Chạy development server**:
```bash
npm run dev
```

4. **Mở trình duyệt**:
```
http://localhost:3000
```

## 📦 Build cho production

```bash
npm run build
npm start
```

## 🚀 Deploy lên Vercel

### Cách 1: Deploy qua Vercel CLI

1. **Cài đặt Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Deploy production**:
```bash
vercel --prod
```

### Cách 2: Deploy qua Vercel Dashboard

1. Đăng nhập vào [Vercel](https://vercel.com)
2. Click "New Project"
3. Import repository từ GitHub/GitLab/Bitbucket
4. Vercel sẽ tự động detect Next.js và configure
5. Click "Deploy"

### Cấu hình Vercel

Không cần cấu hình đặc biệt. Vercel sẽ tự động:
- Detect Next.js framework
- Build với `npm run build`
- Deploy với App Router support

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Storage**: localStorage (client-side)

## 📁 Cấu trúc thư mục

```
LinkGuard/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── InputBox.tsx        # URL input component
│   ├── ResultCard.tsx      # Result display
│   ├── HistoryList.tsx     # History list
│   ├── ThemeToggle.tsx     # Dark mode toggle
│   └── SecurityTips.tsx    # Security tips
├── data/
│   └── officialDomains.ts  # Domain whitelist
├── utils/
│   ├── checkLink.ts        # URL verification logic
│   └── localStorage.ts     # History management
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

## 🔒 Danh sách domain được hỗ trợ

- **Facebook**: facebook.com, fb.com, fb.me
- **Instagram**: instagram.com, instagr.am
- **Twitter/X**: twitter.com, x.com, t.co
- **TikTok**: tiktok.com, vm.tiktok.com
- **YouTube**: youtube.com, youtu.be
- **LinkedIn**: linkedin.com
- **Telegram**: t.me, telegram.me
- **WhatsApp**: wa.me, whatsapp.com
- **Snapchat**: snapchat.com
- **Reddit**: reddit.com, redd.it

## ⚠️ Lưu ý

- Công cụ này chỉ mang tính chất tham khảo
- Luôn cảnh giác khi truy cập link từ nguồn không rõ ràng
- Không chia sẻ thông tin cá nhân trên các trang web đáng ngờ

## 📝 License

MIT License - Tự do sử dụng cho mục đích cá nhân và thương mại.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 👨‍💻 Liên hệ

**Phát triển bởi: Đinh Việt Đức**

- 📞 Điện thoại: [0346938386](tel:0346938386)
- ✉️ Email: [vietduc.job@gmail.com](mailto:vietduc.job@gmail.com)
- 💬 Facebook: [facebook.com/dinhvietducisme](https://www.facebook.com/dinhvietducisme)

Cần hỗ trợ? Hãy liên hệ qua Facebook để được giúp đỡ nhanh nhất!

---

**Được xây dựng với ❤️ để bảo vệ cộng đồng khỏi lừa đảo trực tuyến**
