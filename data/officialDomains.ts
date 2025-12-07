/**
 * Official domains whitelist for major social media platforms
 * This is a comprehensive list of legitimate domains to verify against
 */
export const OFFICIAL_DOMAINS = {
    facebook: [
        "facebook.com",
        "m.facebook.com",
        "fb.com",
        "fb.me",
        "business.facebook.com",
        "developers.facebook.com",
        "www.facebook.com",
        "messenger.com",
        "m.me",
        "fbcdn.net",
    ],
    instagram: [
        "instagram.com",
        "www.instagram.com",
        "instagr.am",
        "cdninstagram.com",
    ],
    twitter: [
        "twitter.com",
        "www.twitter.com",
        "x.com",
        "www.x.com",
        "t.co",
        "mobile.twitter.com",
        "twimg.com",
    ],
    tiktok: [
        "tiktok.com",
        "www.tiktok.com",
        "vm.tiktok.com",
        "vt.tiktok.com",
        "m.tiktok.com",
    ],
    youtube: [
        "youtube.com",
        "www.youtube.com",
        "youtu.be",
        "m.youtube.com",
        "youtube-nocookie.com",
    ],
    linkedin: [
        "linkedin.com",
        "www.linkedin.com",
        "lnkd.in",
    ],
    telegram: [
        "t.me",
        "telegram.me",
        "telegram.org",
        "web.telegram.org",
    ],
    whatsapp: [
        "wa.me",
        "whatsapp.com",
        "www.whatsapp.com",
        "web.whatsapp.com",
        "api.whatsapp.com",
    ],
    snapchat: [
        "snapchat.com",
        "www.snapchat.com",
        "snap.com",
    ],
    reddit: [
        "reddit.com",
        "www.reddit.com",
        "redd.it",
        "old.reddit.com",
    ],
    zalo: [
        "zalo.me",
        "zalo.vn",
        "chat.zalo.me",
    ],
    viber: [
        "viber.com",
        "www.viber.com",
    ],
    discord: [
        "discord.com",
        "discord.gg",
        "discordapp.com",
    ],
    threads: [
        "threads.net",
        "www.threads.net",
    ],
    pinterest: [
        "pinterest.com",
        "www.pinterest.com",
        "pin.it",
    ],
    shopee: [
        "shopee.vn",
        "shopee.com",
        "shp.ee",
    ],
    lazada: [
        "lazada.vn",
        "lazada.com",
        "lzd.co",
    ],
    tiki: [
        "tiki.vn",
        "tka.vn",
    ],
    google: [
        "google.com",
        "gmail.com",
        "accounts.google.com",
        "myaccount.google.com",
        "goo.gl",
    ],
    microsoft: [
        "microsoft.com",
        "outlook.com",
        "live.com",
        "hotmail.com",
        "office.com",
        "aka.ms",
    ],
    apple: [
        "apple.com",
        "icloud.com",
        "me.com",
        "appleid.apple.com",
    ],
    paypal: [
        "paypal.com",
        "www.paypal.com",
    ],
    momo: [
        "momo.vn",
        "m.momo.vn",
    ],
    zalopay: [
        "zalopay.vn",
        "zlp.vn",
    ],
    vnpay: [
        "vnpay.vn",
        "vnpayment.vn",
    ],
} as const;

/**
 * Suspicious top-level domains commonly used in phishing
 */
export const SUSPICIOUS_TLDS = [
    "xyz",
    "top",
    "monster",
    "online",
    "shop",
    "vip",
    "icu",
    "cam",
    "buzz",
    "lol",
    "club",
    "work",
    "live",
    "site",
    "space",
    "win",
    "bid",
    "download",
    "stream",
    "racing",
    "review",
    "faith",
    "science",
    "party",
    "gq",
    "ml",
    "ga",
    "cf",
    "tk",
] as const;

/**
 * Common phishing keywords and typosquatting patterns
 */
export const PHISHING_KEYWORDS = [
    // Facebook variations
    "facebookk",
    "faceboook",
    "fb-login",
    "fbsecure",
    "facebook-secure",
    "fb-verify",
    "facebook-verify",
    "faceb00k",
    "facebok",
    "facebk",
    "facbook",
    "fecebook",

    // Instagram variations
    "insta-login",
    "instagram-secure",
    "instagr4m",
    "instagramm",
    "insta-verify",
    "instgram",
    "instagarm",
    "instagramn",

    // TikTok variations
    "tik-tokk",
    "tikt0k",
    "tiktokk",
    "tik-tok-secure",
    "tiktoк",
    "tiktoc",

    // Twitter/X variations
    "twiter",
    "twitterr",
    "twitter-verify",
    "twittter",

    // Zalo variations
    "zal0",
    "zalo-verify",
    "zalo-secure",

    // Shopee variations
    "shopee-verify",
    "shopee-secure",
    "sh0pee",
    "shoppe",

    // Banking/Payment phishing
    "vietcombank-verify",
    "vcb-verify",
    "techcombank-verify",
    "bidv-verify",
    "agribank-verify",
    "momo-verify",
    "zalopay-verify",
    "vnpay-verify",
    "banking-verify",
    "bank-verify",
    "payment-verify",

    // Generic phishing terms
    "payfast",
    "claimgift",
    "free-gift",
    "verify-account",
    "account-verify",
    "secure-login",
    "login-verify",
    "claim-prize",
    "winner",
    "urgent",
    "suspended",
    "limited",
    "unusual-activity",
    "confirm-identity",
    "update-payment",
    "billing-problem",
    "account-locked",
    "security-alert",
    "verify-now",
    "click-here",
    "act-now",
    "expire",
    "suspended-account",

    // Vietnamese specific
    "xac-minh",
    "xac-thuc",
    "cap-nhat",
    "bao-mat",
    "khoa-tai-khoan",
    "qua-tang",
    "trung-thuong",
    "nhan-qua",
    "mien-phi",
    "khuyen-mai",
] as const;

export type NetworkName = keyof typeof OFFICIAL_DOMAINS;
