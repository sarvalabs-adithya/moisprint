/**
 * Derive a MOI address from a 12-word mnemonic.
 * Calls a server-side API route so the SDK runs in Node.js (not the browser).
 * The mnemonic is sent over localhost only and is never stored or logged.
 */
export async function deriveAddress(mnemonic: string): Promise<string> {
  const res = await fetch("/api/derive", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mnemonic: mnemonic.trim() }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to derive address");
  }

  const { address } = await res.json();
  return address;
}
