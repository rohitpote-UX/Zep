import { ASSET_MANIFEST } from "@/data/asset-manifest";
import { ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import type { MediaAsset } from "@/lib/api/types";

export type ZepLocale = "en" | "mr";

export interface BilingualText {
  readonly en: string;
  readonly mr: string;
  readonly isSample?: boolean;
}

export interface ZepPhoneContact {
  readonly label: string;
  readonly display: string;
  readonly tel: string;
  readonly whatsapp: string;
  readonly whatsappDigits: string;
}

// Verified primary and secondary ZEP Construction contact numbers.
export const zepContact = {
  phones: [
    {
      label: "Primary",
      display: "7057897434",
      tel: "+917057897434",
      whatsapp: "https://wa.me/917057897434",
      whatsappDigits: "917057897434",
    },
    {
      label: "Secondary",
      display: "9763799777",
      tel: "+919763799777",
      whatsapp: "https://wa.me/919763799777",
      whatsappDigits: "919763799777",
    },
  ] as const satisfies readonly ZepPhoneContact[],
  city: "[CITY, MAHARASHTRA]",
  country: "India",
  address: "[FULL_COMPANY_ADDRESS]",
  email: "[OFFICIAL_EMAIL]",
} as const;

// Exact bilingual mission statements (do not alter wording).
export const zepMission = {
  headingEn: "Our Mission",
  headingMr: "आमचे ध्येय",
  mr: "दर्जेदार साहित्य, कुशल मनुष्यबळ आणि आधुनिक बांधकाम पद्धतींचा वापर करून ग्राहकांना मजबूत, सुरक्षित आणि टिकाऊ बांधकाम उपलब्ध करून देणे.",
  en: "To deliver strong, safe and durable construction to clients using quality materials, skilled manpower and modern construction methods.",
} as const;

export interface ZepServiceRecord {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly titleMr: string;
  readonly titleEn: string;
  // [SAMPLE] Replace with company-approved service descriptions.
  readonly descriptionMr: string;
  // [SAMPLE] Replace with company-approved service descriptions.
  readonly descriptionEn: string;
  // [SAMPLE] Replace with company-approved extended overview.
  readonly overviewEn: string;
  // [SAMPLE] Replace with company-approved extended overview.
  readonly overviewMr: string;
  readonly eyebrowEn: string;
  readonly eyebrowMr: string;
  readonly deliverablesEn: readonly string[];
  readonly deliverablesMr: readonly string[];
  readonly faqId: string;
  readonly faqQuestionEn: string;
  readonly faqQuestionMr: string;
  // [SAMPLE] Replace with company-approved FAQ answers.
  readonly faqAnswerEn: string;
  // [SAMPLE] Replace with company-approved FAQ answers.
  readonly faqAnswerMr: string;
  readonly image: MediaAsset;
  readonly sortOrder: number;
  readonly isSampleDescription: true;
}

export const zepServices: readonly ZepServiceRecord[] = [
  {
    id: "zep-srv-01",
    slug: "residential-construction",
    code: "01",
    titleMr: "निवासी बांधकाम",
    titleEn: "Residential Construction",
    eyebrowEn: "Residential",
    eyebrowMr: "निवासी",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Construction solutions for homes, planned with attention to structural quality, functionality and lasting comfort.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "मजबुती, उपयोगिता आणि दीर्घकालीन टिकाऊपणाचा विचार करून घरांचे बांधकाम.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Planned residential building works focused on structural integrity, practical layout coordination, quality material selection, and reliable site execution.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "मजबूत संरचना, सुयोग्य नियोजन, दर्जेदार साहित्य आणि विश्वासार्ह कामावर आधारित निवासी बांधकाम सेवा.",
    deliverablesEn: [
      "Planned residential structural execution",
      "Coordinated material selection and site supervision",
      "Finishing works as per agreed project scope",
    ],
    deliverablesMr: [
      "नियोजनबद्ध निवासी बांधकाम अंमलबजावणी",
      "साहित्य समन्वय आणि कामाची नियमित देखरेख",
      "ठरलेल्या व्याप्तीनुसार फिनिशिंग कामे",
    ],
    faqId: "zep-faq-01",
    faqQuestionEn: "Do you undertake residential construction projects?",
    faqQuestionMr: "तुम्ही निवासी बांधकामाची कामे स्वीकारता का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "ZEP Construction offers residential construction services. Contact our team to discuss your requirements and project scope.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "ZEP Construction कडून निवासी बांधकाम सेवा उपलब्ध आहेत. तुमच्या गरजा आणि प्रोजेक्टबद्दल अधिक माहितीसाठी आमच्याशी संपर्क साधा.",
    image: ZEP_MEDIA_SLOTS.serviceResidential,
    sortOrder: 1,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-02",
    slug: "commercial-construction",
    code: "02",
    titleMr: "व्यावसायिक बांधकाम",
    titleEn: "Commercial Construction",
    eyebrowEn: "Commercial",
    eyebrowMr: "व्यावसायिक",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Construction solutions for commercial spaces with a focus on practical planning, quality and reliable execution.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "योग्य नियोजन, गुणवत्ता आणि विश्वासार्ह अंमलबजावणीवर आधारित व्यावसायिक बांधकाम.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Commercial building execution tailored to operational practicality, planned workflows, and consistent site supervision across structural and finishing stages.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "व्यावसायिक उपयोगाच्या गरजांनुसार नियोजनबद्ध बांधकाम, दर्जेदार साहित्य आणि कामाच्या प्रत्येक टप्प्यावर विश्वासार्ह अंमलबजावणी.",
    deliverablesEn: [
      "Commercial space structure and civil execution",
      "Coordinated trade scheduling and resource management",
      "Planned handover readiness per approved brief",
    ],
    deliverablesMr: [
      "व्यावसायिक वास्तूचे स्ट्रक्चर आणि स्थापत्य कामे",
      "नियोजित वेळापत्रकानुसार कामांचा समन्वय",
      "ठरलेल्या आराखड्यानुसार प्रोजेक्ट पूर्णत्व",
    ],
    faqId: "zep-faq-02",
    faqQuestionEn: "Do you provide commercial construction services?",
    faqQuestionMr: "तुम्ही व्यावसायिक बांधकाम सेवा देता का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes, ZEP Construction undertakes commercial construction works. Connect with our team over phone or WhatsApp to share your project outline.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय, ZEP Construction मार्फत व्यावसायिक बांधकाम सेवा दिल्या जातात. तुमच्या प्रोजेक्टची रूपरेषा सांगण्यासाठी फोन किंवा WhatsApp द्वारे संपर्क साधा.",
    image: ASSET_MANIFEST.atriumHeadquarters,
    sortOrder: 2,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-03",
    slug: "turnkey-projects",
    code: "03",
    titleMr: "टर्नकी प्रोजेक्ट",
    titleEn: "Turnkey Projects",
    eyebrowEn: "End-to-End Delivery",
    eyebrowMr: "संपूर्ण प्रोजेक्ट",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Coordinated project solutions from initial planning through execution and final handover.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "प्रारंभिक नियोजनापासून बांधकामाची अंमलबजावणी आणि अंतिम हस्तांतरणापर्यंत एकत्रित प्रोजेक्ट सेवा.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Integrated project execution handling planning coordination, material sourcing, skilled workforce deployment, and step-by-step delivery under clear communication.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "प्रारंभिक नियोजन, साहित्य व्यवस्था, कुशल मनुष्यबळ आणि बांधकाम पूर्णत्वापर्यंत संपूर्ण जबाबदारी एकाच ठिकाणी एकत्रितपणे पार पाडली जाते.",
    deliverablesEn: [
      "Single-point coordination from planning to completion",
      "Scheduled execution across all building stages",
      "Final project readiness and client handover",
    ],
    deliverablesMr: [
      "नियोजनापासून पूर्णत्वापर्यंत एकाच ठिकाणी समन्वय",
      "सर्व टप्प्यांवरील बांधकामाची नियोजित अंमलबजावणी",
      "काम पूर्ण करून प्रोजेक्ट हस्तांतरण",
    ],
    faqId: "zep-faq-03",
    faqQuestionEn: "Can I discuss a complete turnkey project?",
    faqQuestionMr: "मी संपूर्ण टर्नकी प्रोजेक्टबद्दल चर्चा करू शकतो का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes. We discuss end-to-end turnkey project requirements covering planning coordination, execution, and handover based on your site and goals.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय. तुमच्या जागेनुसार आणि गरजेनुसार नियोजनापासून हस्तांतरणापर्यंत संपूर्ण टर्नकी प्रोजेक्टबद्दल आमच्याशी चर्चा करता येते.",
    image: ZEP_MEDIA_SLOTS.serviceTurnkey,
    sortOrder: 3,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-04",
    slug: "home-renovation",
    code: "04",
    titleMr: "घराचे नूतनीकरण",
    titleEn: "Home Renovation",
    eyebrowEn: "Renovation",
    eyebrowMr: "नूतनीकरण",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Renovation solutions to improve the functionality, appearance and usability of existing homes.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "जुन्या घरांची उपयुक्तता, देखावा आणि वापर सुलभता सुधारण्यासाठी नूतनीकरण सेवा.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Thoughtful upgrades and remodelling for existing residential properties to enhance daily comfort, layout flow, and long-term durability.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "अस्तित्वातील घरांची मजबुती, रचना आणि दैनंदिन वापर अधिक सोयीस्कर व आकर्षक करण्यासाठी नियोजित नूतनीकरण सेवा.",
    deliverablesEn: [
      "Site condition assessment and scope definition",
      "Layout modifications and civil upgrades",
      "Surface renewal and practical finishing improvements",
    ],
    deliverablesMr: [
      "विद्यमान घराची पाहणी आणि कामाची रूपरेषा",
      "अंतर्गत बदल आणि आवश्यक स्थापत्य सुधारणा",
      "टिकाऊ आणि नीटनेटके फिनिशिंग काम",
    ],
    faqId: "zep-faq-04",
    faqQuestionEn: "Do you undertake home renovation work?",
    faqQuestionMr: "तुम्ही घराच्या नूतनीकरणाची कामे करता का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes, we undertake residential renovation works tailored to improve the usability, appearance, and upkeep of existing homes.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय, घराची उपयुक्तता, रचना आणि देखावा सुधारण्यासाठी आम्ही घराच्या नूतनीकरणाची कामे करतो.",
    image: ASSET_MANIFEST.interiorLimestone,
    sortOrder: 4,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-05",
    slug: "structural-construction",
    code: "05",
    titleMr: "स्ट्रक्चरल बांधकाम",
    titleEn: "Structural Construction",
    eyebrowEn: "Core Structure",
    eyebrowMr: "स्ट्रक्चरल काम",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Structural construction work carried out with attention to planning, material quality and execution requirements.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "नियोजन, साहित्याची गुणवत्ता आणि अंमलबजावणीच्या आवश्यक बाबी लक्षात घेऊन स्ट्रक्चरल बांधकाम.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Disciplined foundation, RCC framing, and masonry execution aligned with structural drawings, material standards, and safety practices.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "पायाभरणी, आरसीसी काम आणि बांधकामाची मुख्य संरचना योग्य आराखड्यानुसार आणि दर्जेदार साहित्यासह पूर्ण केली जाते.",
    deliverablesEn: [
      "Substructure and RCC framework execution",
      "Skilled reinforcement, shuttering, and concrete placement",
      "Masonry and core structural completion",
    ],
    deliverablesMr: [
      "पायाभरणी आणि आरसीसी स्ट्रक्चर काम",
      "कुशल मनुष्यबळाद्वारे शटरिंग आणि काँक्रिटिंग",
      "मजबूत मुख्य बांधकाम सांगाडा पूर्ण करणे",
    ],
    faqId: "zep-faq-05",
    faqQuestionEn: "Can I enquire about structural construction?",
    faqQuestionMr: "मी स्ट्रक्चरल बांधकामाबद्दल चौकशी करू शकतो का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes, you can reach out to discuss standalone structural construction works as well as complete building requirements.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय, स्वतंत्र स्ट्रक्चरल कामासाठी तसेच संपूर्ण बांधकामासाठी तुम्ही आमच्याशी संपर्क साधून चौकशी करू शकता.",
    image: ZEP_MEDIA_SLOTS.serviceStructural,
    sortOrder: 5,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-06",
    slug: "construction-supervision-management",
    code: "06",
    titleMr: "बांधकाम देखरेख व व्यवस्थापन",
    titleEn: "Construction Supervision & Project Management",
    eyebrowEn: "Supervision",
    eyebrowMr: "देखरेख व व्यवस्थापन",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Construction coordination and supervision to support planned execution and project management.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "नियोजित अंमलबजावणी आणि योग्य प्रोजेक्ट व्यवस्थापनासाठी बांधकामाची देखरेख व समन्वय.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Dedicated on-site coordination, work sequence planning, workmanship reviews, and transparent client reporting across active construction milestones.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "बांधकामाच्या दैनंदिन कामाचे नियोजन, टप्प्याटप्प्याने गुणवत्ता तपासणी आणि कामाच्या प्रगतीची पारदर्शक माहिती देणारी देखरेख सेवा.",
    deliverablesEn: [
      "Site work coordination and stage tracking",
      "Ongoing workmanship and material checks",
      "Clear communication with clients and project teams",
    ],
    deliverablesMr: [
      "कामाच्या टप्प्यांचे नियोजन आणि समन्वय",
      "साहित्य व कामाच्या गुणवत्तेची नियमित तपासणी",
      "प्रगतीची पारदर्शक माहिती व अहवाल",
    ],
    faqId: "zep-faq-06",
    faqQuestionEn: "Do you provide construction supervision and project management?",
    faqQuestionMr: "तुम्ही बांधकाम देखरेख आणि प्रोजेक्ट व्यवस्थापन सेवा देता का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes, ZEP Construction offers construction supervision and project management support to help keep execution organized and on track.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय, काम नियोजनबद्ध आणि व्यवस्थित पार पडावे यासाठी आम्ही बांधकाम देखरेख आणि प्रोजेक्ट व्यवस्थापन सेवा देतो.",
    image: ZEP_MEDIA_SLOTS.serviceSupervision,
    sortOrder: 6,
    isSampleDescription: true,
  },
  {
    id: "zep-srv-07",
    slug: "complete-construction-with-material",
    code: "07",
    titleMr: "मटेरियलसह संपूर्ण बांधकाम",
    titleEn: "Complete Construction with Material",
    eyebrowEn: "With Material",
    eyebrowMr: "मटेरियलसह सेवा",
    // [SAMPLE] Replace with company-approved service description.
    descriptionEn:
      "Construction solutions that include material and work as per the agreed project scope.",
    // [SAMPLE] Replace with company-approved service description.
    descriptionMr:
      "ठरलेल्या प्रोजेक्टच्या कामाच्या व्याप्तीनुसार साहित्य आणि बांधकामासह संपूर्ण सेवा.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewEn:
      "Complete building packages combining quality construction materials, skilled labour, and disciplined site execution matched to your agreed scope.",
    // [SAMPLE] Replace with company-approved service overview.
    overviewMr:
      "ठरलेल्या कामाच्या व्याप्तीनुसार दर्जेदार बांधकाम साहित्य, कुशल कामगार आणि संपूर्ण बांधकाम एकाच पॅकेजमध्ये उपलब्ध केले जाते.",
    deliverablesEn: [
      "Procurement and supply of agreed construction materials",
      "Skilled labour and end-to-end site execution",
      "Transparent scope clarity from start to handover",
    ],
    deliverablesMr: [
      "ठरलेल्या दर्जानुसार बांधकाम साहित्याचा पुरवठा",
      "कुशल मनुष्यबळ आणि संपूर्ण बांधकाम अंमलबजावणी",
      "सुरुवातीपासून पूर्णत्वापर्यंत स्पष्ट कामाची व्याप्ती",
    ],
    faqId: "zep-faq-07",
    faqQuestionEn: "Can I discuss construction with materials included?",
    faqQuestionMr: "मटेरियलसह संपूर्ण बांधकामाबद्दल मी चर्चा करू शकतो का?",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerEn:
      "Yes. Contact us to discuss construction packages with materials included based on your agreed project scope and preferences.",
    // [SAMPLE] Replace with company-approved FAQ answer.
    faqAnswerMr:
      "होय. तुमच्या प्रोजेक्टच्या व्याप्तीनुसार आणि गरजेनुसार मटेरियलसह संपूर्ण बांधकाम सेवेबद्दल तुम्ही आमच्याशी चर्चा करू शकता.",
    image: ZEP_MEDIA_SLOTS.serviceCompleteMaterial,
    sortOrder: 7,
    isSampleDescription: true,
  },
] as const;

export interface ZepStrengthRecord {
  readonly id: string;
  readonly code: string;
  readonly titleMr: string;
  readonly titleEn: string;
  // [SAMPLE] Replace with company-approved strength descriptions.
  readonly descriptionMr: string;
  // [SAMPLE] Replace with company-approved strength descriptions.
  readonly descriptionEn: string;
  readonly isSampleDescription: true;
}

// Five exact core strengths with preserved Marathi wording.
export const zepStrengths: readonly ZepStrengthRecord[] = [
  {
    id: "strength-01",
    code: "01",
    titleMr: "दर्जेदार कामाची हमी",
    titleEn: "Quality Work Guarantee",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionEn:
      "Focused attention on workmanship, material selection and dependable execution across every building stage.",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionMr:
      "प्रत्येक टप्प्यावर दर्जेदार साहित्य आणि अचूक कामाच्या गुणवत्तेवर विशेष लक्ष.",
    isSampleDescription: true,
  },
  {
    id: "strength-02",
    code: "02",
    titleMr: "वेळेचे योग्य नियोजन",
    titleEn: "Proper Time Planning",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionEn:
      "Structured scheduling and coordinated site milestones to support steady, organized construction progress.",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionMr:
      "कामाची सुयोग्य आखणी आणि टप्प्याटप्प्याने नियोजित वेळेत बांधकाम प्रगती.",
    isSampleDescription: true,
  },
  {
    id: "strength-03",
    code: "03",
    titleMr: "पारदर्शक व्यवहार",
    titleEn: "Transparent Dealings",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionEn:
      "Clear communication around project scope, material selection and execution expectations at every step.",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionMr:
      "कामाची व्याप्ती, साहित्य आणि प्रक्रियेबाबत स्पष्ट व पारदर्शक संवाद.",
    isSampleDescription: true,
  },
  {
    id: "strength-04",
    code: "04",
    titleMr: "उत्कृष्ट बांधकाम गुणवत्ता",
    titleEn: "Excellent Build Quality",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionEn:
      "Skilled execution and modern building practices combined to deliver strong, safe and durable structures.",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionMr:
      "कुशल मनुष्यबळ आणि आधुनिक पद्धतींच्या वापरातून मजबूत आणि टिकाऊ बांधकाम.",
    isSampleDescription: true,
  },
  {
    id: "strength-05",
    code: "05",
    titleMr: "ग्राहकांचा विश्वास आणि समाधान",
    titleEn: "Customer Trust & Satisfaction",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionEn:
      "A client-centered approach built around responsive communication and dependable project follow-through.",
    // [SAMPLE] Replace with company-approved strength description.
    descriptionMr:
      "ग्राहकांच्या गरजा समजून घेत विश्वासार्ह सेवा आणि समाधानाला सर्वोच्च प्राधान्य.",
    isSampleDescription: true,
  },
] as const;

export interface ZepProcessStage {
  readonly id: string;
  readonly step: string;
  readonly titleEn: string;
  readonly titleMr: string;
  // [SAMPLE] Replace with company-approved process stage descriptions.
  readonly descriptionEn: string;
  // [SAMPLE] Replace with company-approved process stage descriptions.
  readonly descriptionMr: string;
  // [SAMPLE] Replace with company-approved stage notes.
  readonly detailEn: string;
  readonly detailMr: string;
  readonly isSample: true;
}

// Five-stage construction process ([SAMPLE]).
export const zepProcessStages: readonly ZepProcessStage[] = [
  {
    id: "approach-01",
    step: "01",
    titleEn: "CONSULTATION",
    titleMr: "सल्लामसलत",
    // [SAMPLE] Replace with company-approved description.
    descriptionEn:
      "Understanding your requirements, project goals and expectations.",
    // [SAMPLE] Replace with company-approved description.
    descriptionMr: "तुमच्या गरजा, प्रोजेक्टचे उद्दिष्ट आणि अपेक्षा समजून घेणे.",
    // [SAMPLE] Replace with company-approved detail.
    detailEn:
      "Initial discussion on site requirements, scope preferences, and project direction.",
    detailMr:
      "जागा, कामाची गरज आणि प्रोजेक्टच्या स्वरूपाबाबत प्राथमिक चर्चा.",
    isSample: true,
  },
  {
    id: "approach-02",
    step: "02",
    titleEn: "PLANNING",
    titleMr: "नियोजन",
    // [SAMPLE] Replace with company-approved description.
    descriptionEn:
      "Planning the project scope, materials, resources and execution approach.",
    // [SAMPLE] Replace with company-approved description.
    descriptionMr:
      "प्रोजेक्टचे नियोजन, साहित्य, संसाधने आणि कामाची पद्धत निश्चित करणे.",
    // [SAMPLE] Replace with company-approved detail.
    detailEn:
      "Coordinating drawings, material choices, manpower, and staged work sequence.",
    detailMr:
      "आराखडे, साहित्य निवड, मनुष्यबळ आणि कामाच्या टप्प्यांची व्यवस्थित मांडणी.",
    isSample: true,
  },
  {
    id: "approach-03",
    step: "03",
    titleEn: "EXECUTION",
    titleMr: "अंमलबजावणी",
    // [SAMPLE] Replace with company-approved description.
    descriptionEn:
      "Carrying out construction activities according to the agreed plan.",
    // [SAMPLE] Replace with company-approved description.
    descriptionMr: "ठरलेल्या नियोजनानुसार बांधकामाच्या कामाची अंमलबजावणी करणे.",
    // [SAMPLE] Replace with company-approved detail.
    detailEn:
      "Coordinated civil, structural, and finishing work by skilled site teams.",
    detailMr:
      "कुशल संघाद्वारे स्ट्रक्चरल आणि बांधकाम कामांची नियोजित अंमलबजावणी.",
    isSample: true,
  },
  {
    id: "approach-04",
    step: "04",
    titleEn: "QUALITY CHECKS",
    titleMr: "गुणवत्ता तपासणी",
    // [SAMPLE] Replace with company-approved description.
    descriptionEn:
      "Reviewing workmanship and construction quality throughout the process.",
    // [SAMPLE] Replace with company-approved description.
    descriptionMr: "कामाच्या प्रत्येक टप्प्यावर बांधकामाची गुणवत्ता तपासणे.",
    // [SAMPLE] Replace with company-approved detail.
    detailEn:
      "Ongoing internal site reviews of materials, levels, and finishing consistency.",
    detailMr:
      "साहित्य, माप आणि बांधकाम दर्जाची कामादरम्यान सातत्यपूर्ण अंतर्गत पाहणी.",
    isSample: true,
  },
  {
    id: "approach-05",
    step: "05",
    titleEn: "HANDOVER",
    titleMr: "हस्तांतरण",
    // [SAMPLE] Replace with company-approved description.
    descriptionEn: "Completing the agreed work and handing over the project.",
    // [SAMPLE] Replace with company-approved description.
    descriptionMr: "ठरलेले काम पूर्ण करून प्रोजेक्ट हस्तांतरित करणे.",
    // [SAMPLE] Replace with company-approved detail.
    detailEn:
      "Final walkthrough and orderly completion of all agreed project deliverables.",
    detailMr:
      "काम पूर्ण झाल्यानंतर अंतिम पाहणी आणि नियोजित प्रोजेक्ट हस्तांतरण.",
    isSample: true,
  },
] as const;

// Safe [SAMPLE] copy and explicit unverified placeholders across the platform.
export const zepSampleContent = {
  hero: {
    // [SAMPLE] Replace with company-approved hero copy.
    eyebrowEn: "CONSTRUCTION | QUALITY | TRUST",
    eyebrowMr: "बांधकाम | गुणवत्ता | विश्वास",
    headlineEnLine1: "Building Strong Foundations.",
    headlineEnLine2: "Creating Lasting Spaces.",
    headlineMrLine1: "मजबूत पाया.",
    headlineMrLine2: "टिकाऊ बांधकाम.",
    descriptionEn:
      "From residential homes to commercial developments, we bring together quality materials, skilled manpower and modern construction practices to deliver strong, safe and durable spaces.",
    descriptionMr:
      "निवासी घरांपासून व्यावसायिक बांधकामापर्यंत, दर्जेदार साहित्य, कुशल मनुष्यबळ आणि आधुनिक बांधकाम पद्धतींच्या माध्यमातून मजबूत, सुरक्षित आणि टिकाऊ बांधकाम उपलब्ध करून देण्याचा आमचा प्रयत्न आहे.",
    primaryCtaEn: "Discuss Your Project",
    primaryCtaMr: "तुमच्या प्रोजेक्टबद्दल चर्चा करा",
    secondaryCtaEn: "Explore Our Services",
    secondaryCtaMr: "आमच्या सेवा पहा",
    captionEn: "ZEP Construction · Maharashtra, India",
    captionMr: "ZEP Construction · महाराष्ट्र, भारत",
    isSample: true as const,
  },
  about: {
    // [SAMPLE] Replace with company-approved About copy.
    eyebrowEn: "ABOUT ZEP",
    eyebrowMr: "ZEP बद्दल",
    headingEnLine1: "Building with Purpose.",
    headingEnLine2: "Delivering with Trust.",
    headingMrLine1: "उद्देशपूर्ण बांधकाम.",
    headingMrLine2: "विश्वासार्ह सेवा.",
    descriptionEn:
      "ZEP Construction focuses on delivering dependable construction solutions through quality materials, skilled manpower and modern building practices. Our approach is built around careful planning, transparent dealings and a commitment to customer satisfaction.",
    descriptionMr:
      "ZEP Construction मध्ये दर्जेदार साहित्य, कुशल मनुष्यबळ आणि आधुनिक बांधकाम पद्धतींच्या माध्यमातून विश्वासार्ह बांधकाम सेवा देण्यावर भर दिला जातो. योग्य नियोजन, पारदर्शक व्यवहार आणि ग्राहकांचे समाधान हे आमच्या कामाचे महत्त्वाचे आधार आहेत.",
    supportingEn:
      "We work closely with homeowners and business owners across residential, commercial, structural, renovation, and turnkey mandates.",
    supportingMr:
      "निवासी, व्यावसायिक, नूतनीकरण, स्ट्रक्चरल आणि टर्नकी कामांसाठी आम्ही ग्राहकांच्या गरजांनुसार नियोजनबद्ध सेवा देतो.",
    ctaEn: "About ZEP",
    ctaMr: "ZEP बद्दल",
    isSample: true as const,
  },
  servicesSection: {
    headingEn: "Our Services",
    headingMr: "आमच्या सेवा",
    // [SAMPLE] Replace with company-approved services introduction.
    introEn:
      "Comprehensive construction solutions designed to meet residential and commercial requirements.",
    introMr: "निवासी आणि व्यावसायिक बांधकामाच्या गरजांसाठी विविध प्रकारच्या बांधकाम सेवा.",
    isSample: true as const,
  },
  strengthsSection: {
    eyebrowEn: "OUR STRENGTHS",
    eyebrowMr: "आमची वैशिष्ट्ये",
    headingEn: "Why Choose ZEP?",
    headingMr: "आमची खासियत",
    // [SAMPLE] Replace with company-approved supporting line.
    descriptionEn:
      "Guided by quality materials, careful planning, and transparent client communication across every project stage.",
    descriptionMr:
      "दर्जेदार साहित्य, नियोजनबद्ध काम आणि पारदर्शक संवादाद्वारे विश्वासार्ह बांधकाम सेवा.",
    isSample: true as const,
  },
  processSection: {
    eyebrowEn: "OUR PROCESS",
    eyebrowMr: "कामाची पद्धत",
    headingEn: "How We Work",
    headingMr: "आमची कार्यपद्धती",
    // [SAMPLE] Replace with company-approved process intro.
    descriptionEn:
      "Five clear stages from initial consultation through quality checks and final handover.",
    descriptionMr:
      "सल्लामसलतीपासून गुणवत्ता तपासणी आणि अंतिम हस्तांतरणापर्यंत पाच स्पष्ट टप्पे.",
    isSample: true as const,
  },
  faqSection: {
    eyebrowEn: "SERVICE FAQ",
    eyebrowMr: "सेवांविषयी प्रश्न",
    headingEn: "Frequently Asked Questions",
    headingMr: "नेहमी विचारले जाणारे प्रश्न",
  },
  projectsEmptyState: {
    // [SAMPLE] Replace when live company project data is supplied.
    en: "Our project portfolio will be updated soon.",
    mr: "आमच्या प्रोजेक्टची माहिती लवकरच उपलब्ध होईल.",
    projectPlaceholderToken: "[ZEP_PROJECT_NAME]",
    isSample: true as const,
  },
  statisticsPlaceholders: [
    "[XX]+ Projects Completed",
    "[XX] Years of Experience",
    "[XX] Satisfied Clients",
    "[XX] Ongoing Projects",
  ] as const,
  ctaSection: {
    eyebrowEn: "START A CONVERSATION",
    eyebrowMr: "संपर्क साधा",
    // [SAMPLE] Replace with company-approved closing CTA copy.
    headingEn: "Planning Your Next Project?",
    headingMr: "तुमचा पुढील प्रोजेक्ट नियोजित करत आहात?",
    descriptionEn:
      "Let's discuss your construction requirements and explore the right approach for your project.",
    descriptionMr:
      "तुमच्या बांधकामाच्या गरजांबद्दल चर्चा करूया आणि तुमच्या प्रोजेक्टसाठी योग्य पर्याय समजून घेऊया.",
    buttonEn: "Contact Us",
    buttonMr: "संपर्क साधा",
    whatsappCtaEn: "WhatsApp Enquiry",
    whatsappCtaMr: "WhatsApp वर चौकशी करा",
    isSample: true as const,
  },
  seo: {
    // [SAMPLE] Replace with company-approved SEO metadata.
    defaultTitleEn:
      "ZEP Construction | Residential & Commercial Construction in Maharashtra",
    defaultTitleMr: "ZEP Construction | महाराष्ट्रातील बांधकाम सेवा",
    defaultDescriptionEn:
      "Explore ZEP Construction's residential construction, commercial projects, turnkey solutions, home renovation and construction management services in Maharashtra.",
    defaultDescriptionMr:
      "ZEP Construction कडून निवासी बांधकाम, व्यावसायिक बांधकाम, टर्नकी प्रोजेक्ट, घराचे नूतनीकरण आणि बांधकाम व्यवस्थापन सेवा.",
    pages: {
      home: {
        titleEn:
          "ZEP Construction | Residential & Commercial Construction in Maharashtra",
        titleMr: "ZEP Construction | महाराष्ट्रातील बांधकाम सेवा",
        descriptionEn:
          "Explore ZEP Construction's residential construction, commercial projects, turnkey solutions, home renovation and construction management services in Maharashtra.",
        descriptionMr:
          "ZEP Construction कडून निवासी बांधकाम, व्यावसायिक बांधकाम, टर्नकी प्रोजेक्ट, घराचे नूतनीकरण आणि बांधकाम व्यवस्थापन सेवा.",
      },
      about: {
        titleEn: "About ZEP Construction | Purpose, Mission & Principles",
        titleMr: "ZEP Construction बद्दल | आमचे ध्येय आणि कार्यपद्धती",
        descriptionEn:
          "Learn about ZEP Construction's mission, transparent dealings, skilled manpower and focus on strong, safe and durable construction.",
        descriptionMr:
          "दर्जेदार साहित्य, कुशल मनुष्यबळ आणि आधुनिक बांधकाम पद्धतींवर आधारित ZEP Construction चे ध्येय आणि माहिती.",
      },
      services: {
        titleEn: "Construction Services in Maharashtra | ZEP Construction",
        titleMr: "बांधकाम सेवा | ZEP Construction",
        descriptionEn:
          "Residential construction, commercial construction, turnkey projects, home renovation, structural construction, supervision and complete construction with material.",
        descriptionMr:
          "निवासी बांधकाम, व्यावसायिक बांधकाम, टर्नकी प्रोजेक्ट, घराचे नूतनीकरण, स्ट्रक्चरल बांधकाम, देखरेख व मटेरियलसह संपूर्ण बांधकाम सेवा.",
      },
      projects: {
        titleEn: "Projects Portfolio | ZEP Construction",
        titleMr: "प्रकल्प विभाग | ZEP Construction",
        descriptionEn:
          "View residential and commercial construction project updates shared by ZEP Construction.",
        descriptionMr:
          "ZEP Construction च्या निवासी आणि व्यावसायिक बांधकाम प्रकल्पांची माहिती पहा.",
      },
      gallery: {
        titleEn: "Construction Gallery & Visual References | ZEP Construction",
        titleMr: "बांधकाम गॅलरी | ZEP Construction",
        descriptionEn:
          "Architectural, interior, structural framing and finish study photography curated by ZEP Construction.",
        descriptionMr:
          "ZEP Construction मधील स्थापत्य, अंतर्गत रचना आणि बांधकाम कामाची दृश्य माहिती.",
      },
      blog: {
        titleEn: "Construction Journal & Updates | ZEP Construction",
        titleMr: "बांधकाम लेख आणि माहिती | ZEP Construction",
        descriptionEn:
          "Published articles and construction notes from ZEP Construction.",
        descriptionMr:
          "ZEP Construction कडून बांधकाम विषयक प्रसिद्ध केलेले लेख आणि माहिती.",
      },
      contact: {
        titleEn: "Contact ZEP Construction | 7057897434 & 9763799777",
        titleMr: "संपर्क साधा | ZEP Construction — 7057897434 / 9763799777",
        descriptionEn:
          "Connect with ZEP Construction via phone, WhatsApp or enquiry form to discuss residential or commercial construction requirements.",
        descriptionMr:
          "निवासी किंवा व्यावसायिक बांधकामासाठी फोन, WhatsApp किंवा चौकशी फॉर्मद्वारे ZEP Construction शी संपर्क साधा.",
      },
      careers: {
        titleEn: "Careers | ZEP Construction",
        titleMr: "करिअर | ZEP Construction",
        descriptionEn:
          "Construction, site supervision and engineering career opportunities with ZEP Construction.",
        descriptionMr:
          "ZEP Construction मधील बांधकाम, देखरेख आणि अभियांत्रिकी क्षेत्रातील संधी.",
      },
      privacyPolicy: {
        titleEn: "Privacy Policy | ZEP Construction",
        titleMr: "गोपनीयता धोरण | ZEP Construction",
        descriptionEn:
          "Privacy notice and enquiry data handling guidelines for ZEP Construction.",
        descriptionMr:
          "ZEP Construction च्या वेबसाइटवरील माहिती व गोपनीयता धोरण.",
      },
      terms: {
        titleEn: "Terms & Conditions | ZEP Construction",
        titleMr: "अटी व शर्ती | ZEP Construction",
        descriptionEn:
          "Website terms of use and informational notices for ZEP Construction.",
        descriptionMr:
          "ZEP Construction वेबसाइट वापरण्याच्या अटी व शर्ती.",
      },
    },
    isSample: true as const,
  },
} as const;

export function resolveZepLocale(langParam?: string | null): ZepLocale {
  return langParam === "mr" ? "mr" : "en";
}
