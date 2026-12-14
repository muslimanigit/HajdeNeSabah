const SHARE_TEXT =
  "Vlla, a po shkojmë bashkë nesër në sabah? Po ta dërgoj këtë nismë. Ishalla bëhemi prej atyre që e gjallërojnë xhaminë. Shihemi në saf!";

export function openWhatsAppInvite() {
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const message = `${SHARE_TEXT} ${pageUrl}`;
  window.open(
    `https://wa.me/?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
}
