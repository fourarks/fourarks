/** Sends an enquiry to the Google Sheet webhook. Used by LeadForm and the assistant. */
export const isPhone = (v: string) => /^[+\d][\d\s-]{8,15}$/.test(v.trim());

/** true only when the sheet confirms the enquiry was saved. */
export async function submitLead(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK || '', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return res.ok && data.result === 'success';
  } catch {
    return false;
  }
}
