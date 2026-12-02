// DRAFT legal text, not reviewed by a lawyer. Every [TODO ...] must be filled before launch.
// Sources: 전자상거래법 arts. 17–18 (law.go.kr, 시행 2026-07-21); section list modelled on
// privacy.go.kr public privacy policies (개인정보 보호법 art. 30).
import type { Lang } from "./content";

export type Page = "privacy" | "terms" | "refund";
type Section = { h: string; p: string[] };

export const legal: Record<Lang, Record<Page, Section[]>> = {
  ko: {
    privacy: [
      { h: "1. 처리 목적", p: ["튜닝 요청 접수와 모델 확인, 안내 및 회신, 튜닝 결과물 제공, 결제 확인과 환불 처리, 문의 대응."] },
      { h: "2. 처리하는 항목", p: [
        "요청 양식(필수): 이름, 이메일, 모델 이름, 모델 링크, 모델 크기, 사용 목적, 모델 공유 권리 확인, 개인정보 수집·이용 동의.",
        "요청 양식(선택): 메시지.",
        "결제 시 결제 플랫폼(그로블)에서 전달받는 항목: 구매자 이름, 이메일, 상품명, 결제 금액, 주문번호, 결제 시각.",
        "자동 처리: 과도한 요청을 막기 위해 접속 IP 주소를 서버 메모리에서 일시적으로 확인합니다. [TODO: 호스팅 서비스의 접속 로그 항목 확인]",
      ] },
      { h: "3. 처리 및 보유 기간", p: [
        "[TODO: 요청 정보 보유 기간, 예: 처리 완료 후 ○개월]",
        "전자상거래법에 따라 거래 기록은 일정 기간 보존해야 합니다. [TODO: 시행령 제6조의 보존 기간 확인 후 기재]",
      ] },
      { h: "4. 제3자 제공", p: ["법령에 근거가 있는 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다."] },
      { h: "5. 처리 위탁 및 국외 이전", p: [
        "Vercel Inc.: 웹사이트 호스팅.",
        "Resend: 요청 및 주문 알림 이메일 발송.",
        "그로블: 결제 및 주문 처리.",
        "[TODO: 운영자 이메일 서비스, 각 업체의 연락처, 이전 국가·시점·방법·항목·보유 기간 기재. 국외 이전 요건 법률 확인]",
      ] },
      { h: "6. 파기", p: ["보유 기간이 끝나거나 목적이 달성되면 지체 없이 파기합니다. 전자 파일은 복구할 수 없도록 삭제합니다."] },
      { h: "7. 정보주체의 권리", p: ["열람, 정정, 삭제, 처리정지, 동의 철회를 개인정보 보호책임자(10항)에게 요청할 수 있습니다. 본인 또는 정당한 대리인인지 확인할 수 있습니다."] },
      { h: "8. 쿠키", p: ["이 웹사이트는 자체적으로 쿠키나 분석 도구를 사용하지 않습니다."] },
      { h: "9. 안전성 확보 조치", p: ["전송 구간 암호화(HTTPS), 접근 권한 제한, 비밀키의 별도 환경변수 관리. [TODO: 실제 운영 조치 확인]"] },
      { h: "10. 개인정보 보호책임자", p: ["[TODO: 성명, 직책, 이메일, 연락처]"] },
      { h: "11. 권익침해 구제", p: ["개인정보분쟁조정위원회: 1833-6972", "개인정보침해신고센터: 118", "경찰청 사이버범죄 신고: 182"] },
      { h: "12. 시행일", p: ["[TODO: 시행일]. 내용이 바뀌면 이 페이지에 알립니다."] },
    ],
    terms: [
      { h: "제1조 (목적)", p: ["이 약관은 ThinkTrim 튜닝 서비스의 이용 조건과 운영자와 이용자의 권리·의무를 정합니다."] },
      { h: "제2조 (사업자 정보)", p: ["[TODO: 상호, 대표자, 사업자등록번호, 통신판매업 신고번호, 주소, 전화, 이메일]"] },
      { h: "제3조 (서비스)", p: [
        "ThinkTrim은 개발 중이며 측정된 성능 결과는 아직 없습니다.",
        "튜닝 서비스는 모델의 가중치를 바꾸지 않고 실행 중 활성값을 조정하기 위한 모델 팩과 성적표를 제공합니다. 튜닝은 클라우드 GPU에서 진행합니다.",
        "이미 튜닝된 모델 판매는 출시 예정입니다.",
      ] },
      { h: "제4조 (신청과 계약)", p: [
        "이용자는 요청 양식을 보내고, 운영자가 모델을 확인한 뒤 결제합니다.",
        "가격: ~27B 튜닝 29,000원, ~128B 튜닝 39,000원. 결제는 그로블에서 진행합니다.",
        "튜닝할 수 없는 모델에 대해 결제한 경우에는 전액 환불합니다.",
      ] },
      { h: "제5조 (제공 방법과 기간)", p: ["결과물은 이메일 등으로 전달합니다. [TODO: 전달 방법과 소요 기간]"] },
      { h: "제6조 (이용자의 의무)", p: ["이용자는 모델을 공유하고 튜닝을 맡길 권리가 있어야 하며, 모델의 라이선스를 지켜야 합니다. 사실과 다른 정보를 제공해서는 안 됩니다."] },
      { h: "제7조 (모델과 권리)", p: ["이용자의 모델에 대한 권리는 이용자에게 남습니다. 운영자는 요청한 튜닝에만 모델을 사용합니다. [TODO: 모델과 작업 파일의 삭제 시점, 모델 팩의 이용 범위]"] },
      { h: "제8조 (성능)", p: ["특정한 속도나 정확도 개선을 약속하지 않습니다. 이 조항은 제공 내용이 표시·광고나 계약과 다른 경우를 포함하여 법령상 이용자의 권리를 제한하지 않습니다."] },
      { h: "제9조 (청약철회와 환불)", p: ["환불 정책 페이지를 따릅니다."] },
      { h: "제10조 (책임과 분쟁)", p: ["대한민국 법률을 적용합니다. [TODO: 손해배상 범위, 분쟁 해결 절차, 관할]"] },
      { h: "제11조 (약관의 변경)", p: ["변경 시 적용일과 내용을 미리 이 페이지에 알립니다. 이미 체결된 계약에는 불리한 변경을 소급하지 않습니다. 시행일: [TODO]"] },
    ],
    refund: [
      { h: "환불 기준", p: ["튜닝 시작 전: 전액 환불.", "모델 팩 전달 후: 환불 불가.", "[TODO: 튜닝 시작 후 전달 전의 환불 기준]", "위 기준은 법령상 소비자의 권리를 제한하지 않습니다."] },
      { h: "청약철회 기간", p: ["계약내용에 관한 서면(전자문서)을 받은 날부터, 공급이 더 늦으면 공급받거나 공급이 시작된 날부터 7일 이내에 청약철회를 할 수 있습니다(제17조 제1항). 아래의 제한이 적용되는 경우는 제외합니다."] },
      { h: "청약철회 제한 안내", p: ["전자상거래법 제17조 제2항에 따라, 용역 또는 디지털콘텐츠의 제공이 시작되면 청약철회가 제한될 수 있습니다. 나눌 수 있는 계약에서는 제공이 시작되지 않은 부분에 제한이 적용되지 않습니다."] },
      { h: "표시·계약과 다른 경우", p: ["제공된 내용이 표시·광고 또는 계약 내용과 다르면, 공급받은 날부터 3개월 이내, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 청약철회를 할 수 있습니다(제17조 제3항)."] },
      { h: "환급 시기", p: ["청약철회를 받은 날부터 3영업일 이내에 환급합니다(제18조 제2항). 카드 결제는 결제업자를 통해 취소를 요청합니다."] },
      { h: "신청 방법", p: ["[TODO: 연락 이메일]로 주문번호와 함께 요청해 주세요."] },
    ],
  },
  en: {
    privacy: [
      { h: "1. Purposes", p: ["Receiving tuning requests, checking the model, replying, delivering the tune, confirming payment, handling refunds and questions."] },
      { h: "2. What we process", p: [
        "Request form (required): name, email, model name, model link, model size, use case, confirmation that you may share the model, consent to this processing.",
        "Request form (optional): message.",
        "Received from the payment platform (Groble) when you pay: buyer name, email, product, amount, order number, payment time.",
        "Automatic: your IP address is checked briefly in server memory to limit repeated requests. [TODO: confirm what the hosting provider logs]",
      ] },
      { h: "3. Retention", p: [
        "[TODO: how long request data is kept, e.g. N months after completion]",
        "Korean e-commerce law requires transaction records to be kept for set periods. [TODO: confirm the periods in Enforcement Decree art. 6]",
      ] },
      { h: "4. Sharing with third parties", p: ["We do not provide personal data to third parties unless the law requires it."] },
      { h: "5. Processors and transfers abroad", p: [
        "Vercel Inc.: website hosting.",
        "Resend: sending request and order notification emails.",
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
      { h: "1. Purpose", p: ["These terms set out the conditions of the ThinkTrim tuning service and the rights and duties of the operator and the customer."] },
      { h: "2. Operator", p: ["[TODO: business name, representative, business registration number, mail-order business report number, address, phone, email]"] },
      { h: "3. Service", p: [
        "ThinkTrim is in development. No performance results have been measured yet.",
        "The tuning service delivers a model pack and report card for adjusting activations at runtime without changing the model's weights. Tuning runs on a cloud GPU.",
        "Sale of an already tuned model is coming soon.",
      ] },
      { h: "4. Request and contract", p: [
        "You send the request form; we check the model; then you pay.",
        "Prices: ~27B tune ₩29,000; ~128B tune ₩39,000. Payment is made through Groble.",
        "If you paid for a model we cannot tune, we refund in full.",
      ] },
      { h: "5. Delivery", p: ["Results are delivered by email or similar. [TODO: delivery method and time]"] },
      { h: "6. Your duties", p: ["You must have the right to share the model and have it tuned, must follow its licence, and must give accurate information."] },
      { h: "7. Your model and rights", p: ["Rights in your model stay with you. We use it only for the tune you asked for. [TODO: when the model and working files are deleted; permitted use of the model pack]"] },
      { h: "8. Performance", p: ["No particular speed or accuracy improvement is promised. This does not limit your legal rights, including where what is delivered differs from its description or the contract."] },
      { h: "9. Withdrawal and refunds", p: ["See the refund policy page."] },
      { h: "10. Liability and disputes", p: ["Korean law applies. [TODO: liability limits, dispute process, jurisdiction]"] },
      { h: "11. Changes", p: ["Changes and their effective date are announced here in advance and do not apply retroactively to your disadvantage. Effective date: [TODO]"] },
    ],
    refund: [
      { h: "Rule", p: ["Before tuning starts: full refund.", "After the model pack is delivered: no refund.", "[TODO: rule for the time between start and delivery]", "This rule does not limit your rights under the law."] },
      { h: "Withdrawal period", p: ["You may withdraw within 7 days of receiving the written (electronic) contract details, or of supply or the start of supply if later (art. 17(1)), except where the limit below applies."] },
      { h: "Limit on withdrawal", p: ["Under article 17(2) of the Korean E-Commerce Consumer Protection Act, withdrawal may be restricted once provision of a service or digital content has started. For divisible contracts, the restriction does not cover parts not yet started."] },
      { h: "If it differs from the description", p: ["If what is delivered differs from its description or the contract, you may withdraw within 3 months of receiving it and within 30 days of when you learned or could have learned of the difference (art. 17(3))."] },
      { h: "Timing", p: ["Refunds are made within 3 business days of withdrawal (art. 18(2)). For card payments, cancellation is requested through the payment provider."] },
      { h: "How to ask", p: ["Email [TODO: contact email] with your order number."] },
    ],
  },
};
