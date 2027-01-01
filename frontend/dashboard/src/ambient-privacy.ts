/** Always-on TV privacy filters (zero banking/finance data, zero window-contact hints). */

const FINANCE_TOPICS = new Set([
  "finance",
  "banking",
  "bank",
  "money",
  "payment",
  "payments",
  "wallet",
  "crypto",
  "depot",
  "portfolio",
  "moneymanager",
  "trade_republic",
  "traderepublic",
  "finanz",
  "finanzen",
  "konto",
  "rechnung",
  "budget",
  "transaction",
  "transactions",
  "transaktion",
  "transaktionen",
  "steuer",
  "tax",
  "salary",
  "gehalt",
  "payday",
]);

const IBAN_RE = /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b/;
const FINANCE_TEXT_RE =
  /\b(?:iban|bic|swift|sepa|giro(?:konto)?|tagesgeld|festgeld|sparkasse|volksbank|raiffeisenbank|commerzbank|deutsche\s+bank|postbank|dkb|n26|revolut|ing-?diba|consorsbank|comdirect|trade\s?republic|scalable\s?capital|moneymanager|paypal|klarna|visa|mastercard|amex|kreditkarte|ec-?karte|debitkarte|bankkarte|kontostand|saldo|depotwert|depot|aktien?|etfs?|dividende|umsatz|umsätze|umsaetze|abbuchung|lastschrift|überweisung|ueberweisung|gutschrift|einzahlung|auszahlung|gehalt|lohnabrechnung|kontoauszug|bankdaten|bankverbindung|banktermin|bankkonto|bank\s+account|credit\s+card|bank\s+transfer|tan-?code|finanz\w*|bank(?:ing|en|s)?|payment|transaction|transaktion|wealth_portfolio_hub|finance_banking_hub|finance_hub)\b/i;
const CURRENCY_TX_RE =
  /(?:€|\beur\b|\busd\b|\$).{0,24}\b(?:abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance)\b|\b(?:abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance)\b.{0,24}(?:€|\beur\b|\busd\b|\$)/i;
const WINDOW_ALERT_RE =
  /\b(?:fenster\s+offen|window\s+open|fensterkontakt|window\s+contact|lüftung\s+aktiv|lueftung\s+aktiv|offenes?\s+fenster|open\s+window)\b/i;
const WINDOW_WORD_RE = /\b(?:window|fenster)\b/i;

export function isSensitiveFinanceText(
  text: string,
  meta?: { topic?: string; badge?: string; category?: string; source?: string },
): boolean {
  for (const m of [meta?.topic, meta?.badge, meta?.category, meta?.source]) {
    const low = String(m ?? "").trim().toLowerCase();
    if (!low) continue;
    if (FINANCE_TOPICS.has(low)) return true;
    for (const tok of FINANCE_TOPICS) {
      if (tok.length >= 4 && low.includes(tok)) return true;
    }
  }
  const raw = String(text ?? "").trim();
  if (!raw) return false;
  if (IBAN_RE.test(raw.toUpperCase())) return true;
  if (FINANCE_TEXT_RE.test(raw)) return true;
  return CURRENCY_TX_RE.test(raw);
}

export interface TvCardLike {
  id?: string;
  category?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  message?: string;
  source?: string;
  qr_url?: string;
}

export function isWindowContactCard(card: TvCardLike): boolean {
  const title = String(card.title ?? "").trim();
  if (title.length > 0 && WINDOW_WORD_RE.test(title.replace(/_/g, " "))) return true;
  const joined = `${title} ${card.subtitle ?? ""} ${card.message ?? ""}`.trim();
  return joined.length > 0 && WINDOW_ALERT_RE.test(joined);
}

export function isBlockedOnTv(card: TvCardLike): boolean {
  const joined = [card.id, card.title, card.subtitle, card.message, card.qr_url]
    .filter(Boolean)
    .join(" ");
  if (
    isSensitiveFinanceText(joined, {
      badge: card.badge,
      category: card.category,
      source: card.source,
    })
  ) {
    return true;
  }
  return isWindowContactCard(card);
}
