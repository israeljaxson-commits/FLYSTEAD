/** Travelpayouts tracked links. The codes come from the "Create link" tool in the Travelpayouts account. */
const ACCOUNT_ID = "758295";
const PROJECT_ID = "620310";

const programs = {
  klook: { campaign: "137", promo: "4110" },
  saily: { campaign: "629", promo: "8979" },
  welcome: { campaign: "627", promo: "8919" },
} as const;

/** `label` shows up as the SubID in Travelpayouts reports, so you can see which city earns. */
export function partnerLink(program: keyof typeof programs, url: string, label: string) {
  const { campaign, promo } = programs[program];
  const query = new URLSearchParams({ campaign_id: campaign, marker: ACCOUNT_ID, p: promo, sub_id: label, trs: PROJECT_ID, u: url });
  return `https://tp.media/r?${query}`;
}
