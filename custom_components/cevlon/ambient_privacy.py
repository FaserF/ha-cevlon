"""Always-on TV privacy filters (zero bank/finance data, zero window-contact alerts)."""

from __future__ import annotations

import re
from typing import Any

_FINANCE_TOPICS = frozenset(
    {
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
    }
)

_FINANCE_ENTITY_TOKENS = (
    "finance_hub",
    "finance_banking_hub",
    "wealth_portfolio_hub",
    "moneymanager",
    "trade_republic",
    "traderepublic",
    "kundenkonto",
    "letzte_rechnung",
    "sparkasse",
    "volksbank",
    "raiffeisenbank",
    "commerzbank",
    "postbank",
    "dkb",
    "revolut",
    "n26",
    "ing_diba",
    "consorsbank",
    "comdirect",
    "scalable_capital",
    "paypal",
    "klarna",
    "kreditkarte",
    "girokonto",
    "giro",
    "visa",
    "mastercard",
    "amex",
)

_IBAN_RE = re.compile(r"\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b")
_FINANCE_TEXT_RE = re.compile(
    r"\b(?:"
    r"iban|bic|swift|sepa|giro(?:konto)?|tagesgeld|festgeld|"
    r"sparkasse|volksbank|raiffeisenbank|commerzbank|deutsche\s+bank|postbank|"
    r"dkb|n26|revolut|ing-?diba|consorsbank|comdirect|trade\s?republic|"
    r"scalable\s?capital|moneymanager|paypal|klarna|visa|mastercard|amex|"
    r"kreditkarte|ec-?karte|debitkarte|bankkarte|"
    r"kontostand|saldo|depotwert|depot|aktien?|etfs?|dividende|"
    r"umsatz|umsätze|umsaetze|abbuchung|lastschrift|"
    r"überweisung|ueberweisung|gutschrift|einzahlung|auszahlung|"
    r"gehalt|lohnabrechnung|kontoauszug|bankdaten|bankverbindung|"
    r"banktermin|bankkonto|bank\s+account|credit\s+card|bank\s+transfer|"
    r"tan-?code|finanz\w*|bank(?:ing|en|s)?|payment|transaction|transaktion"
    r")\b",
    re.IGNORECASE,
)
_CURRENCY_TX_RE = re.compile(
    r"(?:€|\beur\b|\busd\b|\$).{0,24}\b(?:"
    r"abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|"
    r"überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance"
    r")\b|"
    r"\b(?:"
    r"abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|"
    r"überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance"
    r")\b.{0,24}(?:€|\beur\b|\busd\b|\$)",
    re.IGNORECASE,
)

_WINDOW_ALERT_RE = re.compile(
    r"\b(?:fenster\s+offen|window\s+open|fensterkontakt|window\s+contact|"
    r"lüftung\s+aktiv|lueftung\s+aktiv|offenes?\s+fenster|open\s+window)\b",
    re.IGNORECASE,
)
_WINDOW_NAME_RE = re.compile(r"\b(?:window|fenster)\b", re.IGNORECASE)


def is_sensitive_finance_text(
    text: str,
    *,
    entity_id: str = "",
    topic: str = "",
    badge: str = "",
    source: str = "",
) -> bool:
    """Return True if text or metadata refers to banking, payments, cards, or wealth."""
    for meta in (topic, badge, source):
        low = str(meta or "").strip().lower()
        if not low:
            continue
        if low in _FINANCE_TOPICS or any(
            tok in low for tok in _FINANCE_TOPICS if len(tok) >= 4
        ):
            return True
    eid_low = str(entity_id or "").strip().lower()
    if eid_low and any(tok in eid_low for tok in _FINANCE_ENTITY_TOKENS):
        return True
    raw = str(text or "").strip()
    if not raw:
        return False
    if _IBAN_RE.search(raw.upper()):
        return True
    if _FINANCE_TEXT_RE.search(raw):
        return True
    return bool(_CURRENCY_TX_RE.search(raw))


def is_sensitive_finance_notice(item: dict[str, Any]) -> bool:
    """Return True if a notice/insight/alert dict contains banking or finance data."""
    if not isinstance(item, dict):
        return False
    topic = str(item.get("topic") or "")
    badge = str(item.get("badge") or item.get("category") or "")
    source = str(item.get("source") or "")
    eid = str(item.get("entity_id") or "")
    joined = " ".join(
        str(item.get(k) or "")
        for k in (
            "id",
            "replace_tag",
            "title",
            "message",
            "subtitle",
            "detail",
            "summary_1l",
            "privacy_redacted_summary",
            "url",
            "qr_url",
        )
    )
    return is_sensitive_finance_text(
        joined, entity_id=eid, topic=topic, badge=badge, source=source
    )


def is_window_contact_alert(
    title: str,
    detail: str = "",
    *,
    entity_id: str = "",
    device_class: str = "",
) -> bool:
    """Return True if an alert/notice represents a window contact hint (never shown on TV)."""
    if str(device_class or "").strip().lower() == "window":
        return True
    joined = f"{title or ''} {detail or ''}".strip()
    if joined and _WINDOW_ALERT_RE.search(joined):
        return True
    if title and _WINDOW_NAME_RE.search(str(title).replace("_", " ")):
        return True
    eid_low = str(entity_id or "").strip().lower()
    return bool(eid_low and _WINDOW_NAME_RE.search(eid_low.replace("_", " ")))


def is_blocked_on_tv(item: dict[str, Any]) -> bool:
    """Return True if a card/notice/alert must never be displayed on the TV."""
    if is_sensitive_finance_notice(item):
        return True
    title = str(item.get("title") or "")
    detail = str(
        item.get("detail") or item.get("subtitle") or item.get("message") or ""
    )
    return is_window_contact_alert(
        title,
        detail,
        entity_id=str(item.get("entity_id") or ""),
        device_class=str(item.get("device_class") or ""),
    )
