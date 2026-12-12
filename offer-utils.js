"use strict";
/* Pure helpers for the welcome offer, coupons and e-mails.
   No Firebase in here, so everything can be unit-tested. */
const crypto = require("crypto");

const SITE_URL = "https://lovelybites.online";
const BRAND = {
    name: "Lovely Bites",
    legal: "K L ENTERPRISE",
    address: "Shiv Kala Bhawan, Maharshi Menhi Nagar, Madhepura, Bihar 852113",
    email: "support@lovelybites.online",
    phone: "+91 95467 73070"
};

const COUPON_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no O/0/I/1 (easy to read and type)

const DISPOSABLE_DOMAINS = new Set([
    "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com", "temp-mail.org", "yopmail.com",
    "trashmail.com", "sharklasers.com", "getnada.com", "dispostable.com", "maildrop.cc", "throwawaymail.com",
    "fakeinbox.com", "mailnesia.com", "mintemail.com", "tempinbox.com", "emailondeck.com", "mohmal.com"
]);

function round2(n) {
    const x = Number(n);
    if (!isFinite(x)) return 0;
    return Math.round((x + Number.EPSILON) * 100) / 100;
}

function escapeHtml(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
}

/* ---------- e-mail identity ---------- */
function isValidEmail(raw) {
    const e = String(raw || "").trim();
    if (e.length < 6 || e.length > 120) return false;
    return /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(e);
}

function isDisposableEmail(raw) {
    const domain = String(raw || "").trim().toLowerCase().split("@")[1] || "";
    return DISPOSABLE_DOMAINS.has(domain);
}

// One person = one key. gmail dots and "+tag" aliases collapse to the same key,
// so a@gmail.com, a.b+1@gmail.com and ab@gmail.com cannot each claim a code.
function emailKey(raw) {
    const e = String(raw || "").trim().toLowerCase();
    const at = e.lastIndexOf("@");
    if (at < 1) return "";
    let local = e.slice(0, at);
    let domain = e.slice(at + 1);
    if (domain === "googlemail.com") domain = "gmail.com";
    const plus = local.indexOf("+");
    if (plus > 0) local = local.slice(0, plus);
    if (domain === "gmail.com") local = local.replace(/\./g, "");
    if (!local || !domain) return "";
    return local + "@" + domain;
}

function maskEmail(raw) {
    const e = String(raw || "");
    const at = e.indexOf("@");
    if (at < 1) return "***";
    const local = e.slice(0, at);
    const masked = local.length <= 2 ? local.slice(0, 1) + "***" : local.slice(0, 1) + "***" + local.slice(-1);
    return masked + e.slice(at);
}

/* ---------- coupons ---------- */
function makeCouponCode() {
    let s = "";
    for (let i = 0; i < 6; i++) s += COUPON_ALPHABET[crypto.randomInt(0, COUPON_ALPHABET.length)];
    return "LB-" + s;
}

function normalizeCouponCode(raw) {
    let c = String(raw || "").toUpperCase().replace(/\s+/g, "");
    if (/^LB[A-Z0-9]{6}$/.test(c)) c = "LB-" + c.slice(2); // allow typing without the dash
    return /^LB-[A-Z0-9]{6}$/.test(c) ? c : "";
}

function computeDiscount(subtotal, percent, minOrder) {
    const sub = round2(subtotal);
    const pct = Number(percent);
    const min = Math.max(0, Number(minOrder) || 0);
    if (!(sub > 0)) return { ok: false, reason: "Your cart is empty." };
    if (!(pct > 0 && pct <= 50)) return { ok: false, reason: "This code is not valid." };
    if (sub < min) return { ok: false, reason: `This code needs a minimum order of ₹${min}. Add ₹${round2(min - sub)} more.` };
    const discount = round2(sub * pct / 100);
    const total = round2(sub - discount);
    if (total < 1) return { ok: false, reason: "Order total is too small for a discount." };
    return { ok: true, discount, total, subtotal: sub, percent: pct };
}

/* ---------- unsubscribe tokens ---------- */
function unsubscribeToken(key, secret) {
    return crypto.createHmac("sha256", String(secret)).update(String(key)).digest("hex").slice(0, 40);
}
function verifyUnsubscribeToken(key, token, secret) {
    const a = Buffer.from(unsubscribeToken(key, secret));
    const b = Buffer.from(String(token || ""));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/* ---------- e-mail text / html ---------- */
function formatDateIST(d) {
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
}

function renderTemplate(text, vars) {
    return String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars && vars[k] != null ? String(vars[k]) : ""));
}

function textToHtml(text) {
    const safe = escapeHtml(text).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#0054a6;">$1</a>');
    return safe.split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px;line-height:1.6;">${p.replace(/\n/g, "<br>")}</p>`).join("");
}

function emailShell({ preheader, heading, bodyHtml, ctaText, ctaUrl, unsubscribeUrl }) {
    const cta = ctaText && ctaUrl
        ? `<p style="text-align:center;margin:26px 0 8px;"><a href="${escapeHtml(ctaUrl)}" style="background:#e31e24;color:#ffffff;text-decoration:none;font-weight:700;padding:14px 32px;border-radius:30px;display:inline-block;">${escapeHtml(ctaText)}</a></p>`
        : "";
    const unsub = unsubscribeUrl
        ? `<p style="margin:10px 0 0;"><a href="${escapeHtml(unsubscribeUrl)}" style="color:#999;">Unsubscribe</a> from offer emails.</p>`
        : "";
    return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#fffdf5;font-family:Arial,Helvetica,sans-serif;color:#2d2926;">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader || "")}</span>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fffdf5;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #eee;">
<tr><td style="background:#e31e24;padding:18px 24px;color:#ffffff;font-size:20px;font-weight:800;letter-spacing:.5px;">${BRAND.name}</td></tr>
<tr><td style="padding:26px 24px 8px;">
${heading ? `<h2 style="margin:0 0 14px;color:#0054a6;font-size:22px;">${escapeHtml(heading)}</h2>` : ""}
${bodyHtml}
${cta}
</td></tr>
<tr><td style="padding:18px 24px 24px;font-size:12px;color:#999;border-top:1px solid #f0f0f0;">
<p style="margin:0;">${BRAND.legal} (${BRAND.name}), ${BRAND.address}<br>${BRAND.email} | ${BRAND.phone}</p>${unsub}
</td></tr></table></td></tr></table></body></html>`;
}

function buildWelcomeEmail({ code, percent, expiresAt, minOrder, unsubscribeUrl }) {
    const until = expiresAt ? `Valid until <strong>${escapeHtml(formatDateIST(expiresAt))}</strong>.` : "";
    const minLine = minOrder > 0 ? ` Minimum order ₹${minOrder}.` : "";
    const bodyHtml = `
<p style="margin:0 0 14px;line-height:1.6;">Thank you for joining ${BRAND.name}! Here is your personal discount code for <strong>${percent}% OFF</strong> your first order:</p>
<p style="text-align:center;margin:18px 0;"><span style="display:inline-block;background:#fff8d6;border:2px dashed #e31e24;color:#e31e24;font-size:28px;font-weight:800;letter-spacing:3px;padding:12px 26px;border-radius:10px;">${escapeHtml(code)}</span></p>
<p style="margin:0 0 8px;line-height:1.6;"><strong>How to use it</strong></p>
<ol style="margin:0 0 14px;padding-left:20px;line-height:1.7;">
<li>Add your favourite products to the cart.</li>
<li>Login with Google using <strong>this same email address</strong>.</li>
<li>Type the code in the "Have a discount code?" box at checkout.</li>
</ol>
<p style="margin:0 0 6px;font-size:13px;color:#666;line-height:1.6;">${until} One-time use, valid only for this email.${minLine}</p>`;
    const subject = `Your ${percent}% OFF code for Lovely Bites: ${code}`;
    const text = `Thank you for joining Lovely Bites!\n\nYour ${percent}% OFF code: ${code}\n\nHow to use it:\n1. Add products to your cart\n2. Login with Google using this same email address\n3. Enter the code at checkout\n\n${expiresAt ? "Valid until " + formatDateIST(expiresAt) + ". " : ""}One-time use, valid only for this email.${minLine}\n\nShop: ${SITE_URL}/plp.html\n\n${BRAND.legal}, ${BRAND.address}${unsubscribeUrl ? "\nUnsubscribe: " + unsubscribeUrl : ""}`;
    const html = emailShell({
        preheader: `Your ${percent}% OFF code is inside`, heading: "Your welcome gift 🎁", bodyHtml,
        ctaText: "Shop Now", ctaUrl: SITE_URL + "/plp.html", unsubscribeUrl
    });
    return { subject, html, text };
}

function buildCampaignEmail({ subject, body, ctaText, ctaUrl }, vars, unsubscribeUrl) {
    const text = renderTemplate(body, vars);
    const subj = renderTemplate(subject, vars);
    const safeCta = /^https:\/\//i.test(String(ctaUrl || "")) ? ctaUrl : "";
    return {
        subject: subj,
        html: emailShell({ preheader: subj, heading: "", bodyHtml: textToHtml(text), ctaText: safeCta ? ctaText : "", ctaUrl: safeCta, unsubscribeUrl }),
        text: text + (safeCta ? `\n\n${ctaText || "Open"}: ${safeCta}` : "") + `\n\n${BRAND.legal}, ${BRAND.address}` + (unsubscribeUrl ? `\nUnsubscribe: ${unsubscribeUrl}` : "")
    };
}

// Cashfree wants dates like 2026-12-11T18:30:00+05:30
function istIso(ms) {
    return new Date(ms + 5.5 * 3600 * 1000).toISOString().replace(/\.\d+Z$/, "+05:30");
}

module.exports = {
    SITE_URL, BRAND, round2, escapeHtml, isValidEmail, isDisposableEmail, emailKey, maskEmail,
    makeCouponCode, normalizeCouponCode, computeDiscount, unsubscribeToken, verifyUnsubscribeToken,
    formatDateIST, renderTemplate, textToHtml, emailShell, buildWelcomeEmail, buildCampaignEmail, istIso
};
