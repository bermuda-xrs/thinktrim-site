// DRAFT legal text, not reviewed by a lawyer. Every [TODO ...] must be filled before launch.
// Sources: 전자상거래법 arts. 17–18 (law.go.kr, 시행 2026-07-21); section list modelled on
// privacy.go.kr public privacy policies (개인정보 보호법 art. 30).
import type { Lang } from "./content";

export type Page = "privacy" | "terms" | "refund";
type Section = { h: string; p: string[] };

export const legal: Record<Lang, Record<Page, Section[]>> = {
  en: {
    privacy: [
      { h: "1. Purposes", p: ["Selling and delivering the app, confirming payment, handling refunds and questions."] },
      { h: "2. What we process", p: [
        "Received from the payment platform (Groble) when you pay: buyer name, email, product, amount, order number, payment time.",
        "Automatic: [TODO: confirm what the hosting provider logs]",
        "The app: on your own computer your questions stay there. With a cloud GPU they are sent to the machine you rented. We do not receive them.",
      ] },
      { h: "3. Retention", p: [
        "[TODO: how long order notification emails are kept]",
        "Korean e-commerce law requires transaction records to be kept for set periods. [TODO: confirm the periods in Enforcement Decree art. 6]",
      ] },
      { h: "4. Sharing with third parties", p: ["We do not provide personal data to third parties unless the law requires it."] },
      { h: "5. Processors and transfers abroad", p: [
        "Vercel Inc.: website hosting.",
        "Resend: sending order notification emails.",
        "Groble: payment and orders.",
        "[TODO: operator's email provider; each processor's contact; destination country, timing, method, items and retention for transfers abroad; legal check]",
      ] },
      { h: "6. Deletion", p: ["Data is deleted without delay once its retention period ends or its purpose is met. Electronic files are deleted so they cannot be recovered."] },
      { h: "7. Your rights", p: ["You may ask to see, correct or delete your data, stop its processing, or withdraw consent, by contacting the privacy officer (section 10). We may verify your identity or your representative's authority."] },
      { h: "8. Cookies", p: ["This website sets no cookies of its own and uses no analytics tools."] },
      { h: "9. Security", p: ["Encrypted transfer (HTTPS), restricted access, secret keys kept in environment variables. [TODO: confirm actual practice]"] },
      { h: "10. Privacy officer", p: ["[TODO: name, role, email, phone]"] },
      { h: "11. Complaints (Korea)", p: ["Personal Information Dispute Mediation Committee: 1833-6972", "Privacy Infringement Report Center: 118", "Police cybercrime line: 182"] },
      { h: "12. Effective date", p: ["[TODO: date]. Changes are announced on this page."] },
    ],
    terms: [
      { h: "1. Purpose", p: ["These terms set out the conditions of buying and using the ThinkTrim app and the rights and duties of the operator and the customer."] },
      { h: "2. Operator", p: ["[TODO: business name, representative, business registration number, mail-order business report number, address, phone, email]"] },
      { h: "3. Product", p: [
        "ThinkTrim is an alpha release.",
        "The product is the ThinkTrim installer for Windows. The installer is not code-signed. No ready-made model packs are included.",
      ] },
      { h: "4. Purchase", p: ["Payment is made through Groble. Price: ₩31,500."] },
      { h: "5. Delivery", p: ["Delivered after payment as a download link (Google Drive) through Groble. [TODO: download period, which updates are included]"] },
      { h: "6. Requirements", p: ["Windows is required. Preparing editions needs further software and enough memory, or a cloud GPU that you rent and pay for."] },
      { h: "7. Licences", p: ["ThinkTrim source code is MIT-licensed. Qwen models are Apache 2.0 and llama.cpp is MIT. These terms do not limit your rights under those licences."] },
      { h: "8. Performance", p: ["No particular speed or accuracy improvement is promised. This does not limit your legal rights, including where what is delivered differs from its description or the contract."] },
      { h: "9. Withdrawal and refunds", p: ["See the refund policy page."] },
      { h: "10. Liability and disputes", p: ["Korean law applies. [TODO: liability limits, dispute process, jurisdiction]"] },
      { h: "11. Changes", p: ["Changes and their effective date are announced here in advance and do not apply retroactively to your disadvantage. Effective date: [TODO]"] },
    ],
    refund: [
      { h: "Rule", p: ["Before download: full refund.", "After download: no refund, except where the law gives you more.", "This rule does not limit your rights under the law."] },
      { h: "Withdrawal period", p: ["You may withdraw within 7 days of receiving the written (electronic) contract details, or of supply or the start of supply if later (art. 17(1)), except where the limit below applies."] },
      { h: "Limit on withdrawal", p: ["Under article 17(2) of the Korean E-Commerce Consumer Protection Act, withdrawal may be restricted once provision of digital content has started. For divisible contracts, the restriction does not cover parts not yet started."] },
      { h: "If it differs from the description", p: ["If what is delivered differs from its description or the contract, you may withdraw within 3 months of receiving it and within 30 days of when you learned or could have learned of the difference (art. 17(3))."] },
      { h: "Timing", p: ["Refunds are made within 3 business days of withdrawal (art. 18(2)). For card payments, cancellation is requested through the payment provider."] },
      { h: "How to ask", p: ["Email [TODO: contact email] with your order number."] },
    ],
  },
};
