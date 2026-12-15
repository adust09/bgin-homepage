/** Shared Block 16 campaign links and copy (initial announce through Feb 2027). */

export const BLOCK16_PAGE = "/events/20270226-block16";
export const BLOCK16_PAGE_JP = "/events/20270226-block16/jp";

/** Eventbrite URL — set when registration opens. */
export const BLOCK16_REGISTER: string | null = null;

export const BLOCK16_META = {
  title: "BGIN Block 16",
  when: "26–27 Feb 2027",
  where: "Shibuya, Tokyo",
  venue: "Shibuya Parco DG Bldg. (18th Floor)",
  format: "Hybrid — remote participation available",
  why: "Multi-stakeholder standards work returning to Tokyo at the same Shibuya Parco venue as Block 12 and Block 14.",
};

/** Show Next Event callout on every listed project hub. */
export function showBlock16NextEvent(_slug: string): boolean {
  return true;
}
