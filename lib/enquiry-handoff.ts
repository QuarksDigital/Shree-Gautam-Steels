/**
 * sessionStorage key used to carry a product selection from a product page
 * across the navigation to the homepage enquiry form.
 */
export const ENQUIRY_HANDOFF_KEY = "sge:enquiry-product";

export type EnquiryHandoff = { name: string; category: string };

/** Read and clear the pending handoff, if any. Safe in every browser mode. */
export function takeEnquiryHandoff(): EnquiryHandoff | null {
  try {
    const raw = sessionStorage.getItem(ENQUIRY_HANDOFF_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(ENQUIRY_HANDOFF_KEY);
    const parsed = JSON.parse(raw) as Partial<EnquiryHandoff>;
    if (!parsed?.name || !parsed?.category) return null;
    return { name: parsed.name, category: parsed.category };
  } catch {
    return null;
  }
}
