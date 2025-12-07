import {
    OFFICIAL_DOMAINS,
    SUSPICIOUS_TLDS,
    PHISHING_KEYWORDS,
    NetworkName,
} from "@/data/officialDomains";

export type Verdict = "trusted" | "suspicious" | "fake" | "unsupported";

export interface CheckResult {
    inputUrl: string;
    network: NetworkName | "unknown";
    verdict: Verdict;
    confidence: number;
    reasons: string[];
    timestamp: number;
}

/**
 * Normalize URL by adding protocol if missing
 */
function normalizeUrl(url: string): string {
    let normalized = url.trim();
    if (!normalized.startsWith("http://") && !normalized.startsWith("https://")) {
        normalized = "https://" + normalized;
    }
    return normalized;
}

/**
 * Extract domain from URL
 */
function extractDomain(url: string): string | null {
    try {
        const urlObj = new URL(url);
        return urlObj.hostname.toLowerCase();
    } catch {
        return null;
    }
}

/**
 * Extract path from URL
 */
function extractPath(url: string): string {
    try {
        const urlObj = new URL(url);
        return urlObj.pathname;
    } catch {
        return "";
    }
}

/**
 * Get the base domain (removing subdomains like www, m, etc.)
 */
function getBaseDomain(domain: string): string {
    const parts = domain.split(".");
    if (parts.length >= 2) {
        return parts.slice(-2).join(".");
    }
    return domain;
}

/**
 * Check if path looks suspicious (random characters, phishing patterns)
 */
function hasSuspiciousPath(path: string, domain: string): {
    isSuspicious: boolean;
    reason?: string;
} {
    if (!path || path === "/") {
        return { isSuspicious: false };
    }

    // Remove leading slash
    const cleanPath = path.replace(/^\/+/, "");

    // Common legitimate paths for social media
    const legitimatePaths = [
        // Facebook
        /^[a-zA-Z0-9._-]{5,50}$/, // Username format
        /^profile\.php/,
        /^groups\//,
        /^pages\//,
        /^events\//,
        /^watch\//,
        /^marketplace\//,
        /^messages\//,
        /^notifications\//,
        /^settings\//,

        // General
        /^about/,
        /^help/,
        /^support/,
        /^privacy/,
        /^terms/,
        /^login/,
        /^signup/,
        /^register/,
    ];

    // Check if it matches legitimate patterns
    const isLegitimate = legitimatePaths.some(pattern => pattern.test(cleanPath));
    if (isLegitimate) {
        return { isSuspicious: false };
    }

    // Check for random character sequences (common in phishing)
    // Pattern: mostly consonants or random mix without vowels
    const pathParts = cleanPath.split("/")[0]; // Get first part

    // Too many consonants in a row (e.g., nhfssss, xyzklmn)
    if (/[bcdfghjklmnpqrstvwxyz]{4,}/i.test(pathParts)) {
        return {
            isSuspicious: true,
            reason: "Đường dẫn chứa chuỗi ký tự ngẫu nhiên đáng ngờ"
        };
    }

    // Repeated characters (e.g., aaaa, ssss, 1111)
    if (/(.)\1{3,}/.test(pathParts)) {
        return {
            isSuspicious: true,
            reason: "Đường dẫn chứa ký tự lặp lại bất thường"
        };
    }

    // Very short random-looking paths (less than 4 chars, not common usernames)
    if (pathParts.length < 4 && /^[a-z]{2,3}$/.test(pathParts)) {
        return {
            isSuspicious: true,
            reason: "Đường dẫn quá ngắn và không phổ biến"
        };
    }

    // Mixed case random patterns (e.g., NhFsSs)
    const upperCount = (pathParts.match(/[A-Z]/g) || []).length;
    const lowerCount = (pathParts.match(/[a-z]/g) || []).length;
    if (upperCount > 0 && lowerCount > 0 && pathParts.length < 10) {
        const ratio = upperCount / pathParts.length;
        if (ratio > 0.3 && ratio < 0.7) {
            return {
                isSuspicious: true,
                reason: "Đường dẫn có định dạng chữ hoa/thường bất thường"
            };
        }
    }

    return { isSuspicious: false };
}

/**
 * Check if domain matches official whitelist
 */
function checkAgainstWhitelist(domain: string): {
    network: NetworkName | "unknown";
    isOfficial: boolean;
} {
    for (const [network, domains] of Object.entries(OFFICIAL_DOMAINS)) {
        for (const officialDomain of domains) {
            // Exact match or subdomain match
            if (
                domain === officialDomain ||
                domain.endsWith("." + officialDomain)
            ) {
                return {
                    network: network as NetworkName,
                    isOfficial: true,
                };
            }
        }
    }
    return { network: "unknown", isOfficial: false };
}

/**
 * Check if domain uses suspicious TLD
 */
function hasSuspiciousTLD(domain: string): boolean {
    const tld = domain.split(".").pop()?.toLowerCase();
    return tld ? SUSPICIOUS_TLDS.includes(tld as any) : false;
}

/**
 * Check if domain contains phishing keywords
 */
function containsPhishingKeywords(domain: string): string[] {
    const found: string[] = [];
    const lowerDomain = domain.toLowerCase();

    for (const keyword of PHISHING_KEYWORDS) {
        if (lowerDomain.includes(keyword)) {
            found.push(keyword);
        }
    }

    return found;
}

/**
 * Check if domain is trying to impersonate a known platform
 */
function checkImpersonation(domain: string): {
    isImpersonating: boolean;
    platform?: NetworkName;
} {
    const baseDomain = getBaseDomain(domain);

    for (const [network, domains] of Object.entries(OFFICIAL_DOMAINS)) {
        const networkName = network.toLowerCase();

        // Check if domain contains the network name but isn't official
        if (
            (domain.includes(networkName) || baseDomain.includes(networkName)) &&
            !domains.some(
                (d) => domain === d || domain.endsWith("." + d)
            )
        ) {
            return {
                isImpersonating: true,
                platform: network as NetworkName,
            };
        }
    }

    return { isImpersonating: false };
}

/**
 * Main function to check URL safety
 */
export function checkLink(inputUrl: string): CheckResult {
    const reasons: string[] = [];
    let verdict: Verdict = "fake";
    let confidence = 0;
    let network: NetworkName | "unknown" = "unknown";

    // Normalize URL
    const normalizedUrl = normalizeUrl(inputUrl);

    // Extract domain and path
    const domain = extractDomain(normalizedUrl);
    const path = extractPath(normalizedUrl);

    if (!domain) {
        return {
            inputUrl,
            network: "unknown",
            verdict: "fake",
            confidence: 0,
            reasons: ["URL không hợp lệ hoặc không thể phân tích"],
            timestamp: Date.now(),
        };
    }

    // Check against whitelist
    const whitelistCheck = checkAgainstWhitelist(domain);

    if (whitelistCheck.isOfficial) {
        network = whitelistCheck.network;

        // Even if domain is official, check for suspicious path
        const pathCheck = hasSuspiciousPath(path, domain);

        if (pathCheck.isSuspicious) {
            verdict = "fake";
            confidence = 15;
            reasons.push(`Domain chính thống nhưng ${pathCheck.reason?.toLowerCase()}`);
            reasons.push("Link có thể là trang giả mạo hoặc spam");
        } else {
            verdict = "trusted";
            confidence = 100;
            reasons.push(`Domain chính thống của ${network}`);
            reasons.push("Nằm trong danh sách whitelist đã xác minh");
        }
    } else {
        // Check for phishing keywords
        const phishingKeywords = containsPhishingKeywords(domain);
        if (phishingKeywords.length > 0) {
            verdict = "fake";
            confidence = 10;
            reasons.push(
                `Chứa từ khóa đáng ngờ: ${phishingKeywords.join(", ")}`
            );
        }

        // Check for suspicious TLD
        if (hasSuspiciousTLD(domain)) {
            verdict = "fake";
            confidence = Math.min(confidence, 20);
            const tld = domain.split(".").pop();
            reasons.push(`Sử dụng TLD đáng ngờ (.${tld})`);
        }

        // Check for impersonation
        const impersonationCheck = checkImpersonation(domain);
        if (impersonationCheck.isImpersonating) {
            verdict = "fake";
            confidence = 5;
            network = impersonationCheck.platform!;
            reasons.push(
                `Có dấu hiệu giả mạo ${impersonationCheck.platform}`
            );
            reasons.push("Domain không nằm trong danh sách chính thống");
        }

        // If no red flags but not in whitelist - mark as unsupported
        if (verdict === "fake" && reasons.length === 0) {
            verdict = "unsupported";
            reasons.push("Link này chưa được hỗ trợ trong hệ thống");
            reasons.push("Vui lòng gửi mail báo cáo để chúng tôi kiểm tra và bổ sung");
            confidence = 0;
        } else if (verdict === "fake" && reasons.length > 0) {
            // Has red flags - definitely fake
            reasons.push("Link này có dấu hiệu lừa đảo rõ ràng");
        }
    }

    return {
        inputUrl,
        network,
        verdict,
        confidence,
        reasons,
        timestamp: Date.now(),
    };
}
