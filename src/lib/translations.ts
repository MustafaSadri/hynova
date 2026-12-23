// English and Russian copy for the whole site. Russian strings are sourced
// from WEBSITE-CONTENT-RU.txt wherever that file covers the section; a few
// short UI-only strings (form placeholders, button micro-copy) have no
// counterpart in that file and were composed using only vocabulary already
// used elsewhere in it — see the project notes for exactly which.

export const translations = {
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      about: "About Us",
      quality: "Quality & Compliance",
      contact: "Contact",
    },
    hero: {
      tagline: "Pure · Proven · Precise",
      exploreButton: "Explore Portfolio",
      verifyButton: "Verify Product",
    },
    whyUs: {
      eyebrow: "Why Cynapept",
      headingPlain: "Precision Built on ",
      headingHighlight: "Global Standards.",
      items: [
        {
          title: "UAE Strategic Hub",
          body: "Headquartered at the crossroads of global trade and logistics.",
        },
        {
          title: "Swiss Expertise",
          body: "Precision engineering rooted in Swiss pharmaceutical heritage.",
        },
        {
          title: "GMP Quality Standards",
          body: "Every batch manufactured under strict international compliance.",
        },
        {
          title: "Scientific Innovation",
          body: "Advancing metabolic medicine through rigorous, ongoing research.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Our Portfolio",
      headingPlain: "Discover ",
      headingHighlight: "What's Possible.",
      subtitle:
        "Our full range of formulations, manufactured and verified to the same rigorous standard — across pens, vials, and oral tablets.",
      strengthsLabel: "Strengths",
      packsLabel: "Packs",
      buyNow: "Buy now",
      fromPrice: "from {price}",
      products: {
        retatrutidePen: {
          title: "Retatrutide",
          subtitle: "Injectable Pen",
          alt: "Retatrutide injectable pen packaging",
          category: "Triple Receptor Agonist · Injectable",
          description:
            "The world's most powerful triple-agonist peptide targeting GLP-1, GIP, and Glucagon receptors simultaneously for superior metabolic regulation.",
          highlights: [
            "Proven up to 24% body weight reduction in clinical trials",
            "Strongest efficacy in class with direct fat-burning pathways",
            "GMP-certified, cold-chain maintained, batch-tested ≥99.9% purity",
          ],
        },
        retatrutideVial: {
          title: "Retatrutide",
          subtitle: "Lyophilized Vial",
          alt: "Retatrutide lyophilized vial packaging",
          category: "Triple Receptor Agonist · Lyophilized",
          description:
            "High-purity lyophilized Retatrutide formulation for extended stability — ideal for research facilities and clinical applications.",
          highlights: [
            "Verified ≥99.9% purity via HPLC certificate of analysis",
            "Freeze-dried to maintain peak stability and long shelf life",
            "Zero additives, stabilizers, or fillers — pharmaceutical grade",
          ],
        },
        orforglipron: {
          title: "Orforglipron",
          subtitle: "Oral Tablets",
          alt: "Orforglipron oral tablets packaging",
          category: "Oral GLP-1 Receptor Agonist · Non-peptide",
          description:
            "Next-generation oral non-peptide GLP-1 receptor agonist — effective metabolic therapy without injections.",
          highlights: [
            "No needles — simple once-daily tablet administration",
            "Directly stimulates GLP-1 receptors for appetite regulation",
            "Room-temperature stable — easy to store and travel with",
          ],
        },
        epitalon: {
          title: "Epitalon",
          subtitle: "Peptide",
          alt: "Epitalon Peptide packaging",
          category: "Tetrapeptide · Lyophilized",
          description:
            "Synthetic tetrapeptide associated with cellular ageing and telomere biology.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        ghkCu: {
          title: "GHK-Cu",
          subtitle: "Copper Tripeptide-1",
          alt: "GHK-Cu Copper Tripeptide-1 packaging",
          category: "Copper Peptide · Lyophilized",
          description:
            "Copper-binding tripeptide known for its role in skin and tissue regeneration.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        klow: {
          title: "KLOW",
          subtitle: "Peptide Complex",
          alt: "KLOW Peptide Complex packaging",
          category: "Peptide Complex · Lyophilized",
          description:
            "Multi-peptide complex supplied in a single lyophilized vial.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        kpv: {
          title: "KPV",
          subtitle: "Tripeptide",
          alt: "KPV Tripeptide packaging",
          category: "Tripeptide · Lyophilized",
          description:
            "Tripeptide fragment of α-MSH known for its anti-inflammatory activity.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        motsC: {
          title: "MOTS-c",
          subtitle: "Peptide",
          alt: "MOTS-c Peptide packaging",
          category: "Mitochondrial Peptide · Lyophilized",
          description:
            "Mitochondria-derived peptide involved in metabolic regulation.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        selank: {
          title: "Selank",
          subtitle: "Peptide",
          alt: "Selank Peptide packaging",
          category: "Heptapeptide · Lyophilized",
          description:
            "Synthetic heptapeptide, an analogue of the natural peptide tuftsin.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        semax: {
          title: "Semax",
          subtitle: "Peptide",
          alt: "Semax Peptide packaging",
          category: "Heptapeptide · Lyophilized",
          description:
            "Synthetic peptide analogue of ACTH(4–10).",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        sermorelin: {
          title: "Sermorelin",
          subtitle: "Peptide",
          alt: "Sermorelin Peptide packaging",
          category: "GHRH Analogue · Lyophilized",
          description:
            "GHRH(1–29) analogue that supports natural growth hormone release.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        tb500: {
          title: "TB-500",
          subtitle: "Thymosin Beta-4",
          alt: "TB-500 Thymosin Beta-4 packaging",
          category: "Thymosin Beta-4 Fragment · Lyophilized",
          description:
            "Synthetic fragment of thymosin beta-4, associated with tissue repair.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
        tesamorelin: {
          title: "Tesamorelin",
          subtitle: "Peptide",
          alt: "Tesamorelin Peptide packaging",
          category: "GHRH Analogue · Lyophilized",
          description:
            "Stabilised GHRH analogue that supports growth hormone release.",
          highlights: [
            "≥99% purity verified by HPLC",
            "Lyophilized for long-term stability",
            "Cold-chain storage at 2–8 °C",
          ],
        },
      },
      strengths: {
        retatrutidePen: "2.5 · 5 · 10 mg",
        retatrutideVial: "10 · 20 · 40 · 60 mg",
        orforglipron: "0.8 · 2.5 · 5.5 · 9 · 14.5 mg",
        epitalon: "10 · 20 · 30 doses",
        ghkCu: "10 · 20 · 30 doses",
        klow: "10 · 20 · 30 doses",
        kpv: "10 · 20 · 30 doses",
        motsC: "10 · 20 · 30 doses",
        selank: "10 · 20 · 30 doses",
        semax: "10 · 20 · 30 doses",
        sermorelin: "10 · 20 · 30 doses",
        tb500: "10 · 20 · 30 doses",
        tesamorelin: "10 · 20 · 30 doses",
      },
    },
    comparison: {
      eyebrow: "Compare Formulations",
      title: "Product Comparison",
      subtitle:
        "Evaluate mechanisms, administration methods, and patient profile targets across our formulations.",
      headers: [
        "Feature",
        "Mechanism",
        "Administration",
        "Primary Target",
        "Patient Profile",
      ],
      rows: [
        {
          name: "Retatrutide",
          mechanism: "Triple Agonist (GLP-1 / GIP / GCG)",
          administration: "Weekly Injection",
          primaryTarget: "Maximum Weight Reduction",
          patientProfile: "Treatment Resistant Cases",
        },
        {
          name: "Tirzepatide",
          mechanism: "Dual Agonist (GLP-1 / GIP)",
          administration: "Weekly Injection",
          primaryTarget: "Obesity & T2D Control",
          patientProfile: "Mainline Clinical Patients",
        },
        {
          name: "Orforglipron",
          mechanism: "Oral Agonist (GLP-1)",
          administration: "Daily Tablet",
          primaryTarget: "Convenient Weight Mgmt",
          patientProfile: "Preference for Oral Therapy",
        },
      ],
    },
    contact: {
      headingPlain: "Get ",
      headingHighlight: "Product Updates",
      subtitle:
        "Leave your email and let us know what you're interested in, or send us a message with any questions — we'll get back to you.",
      emailPlaceholder: "you@example.com",
      emailLabel: "Email address",
      interestPlaceholder: "I'm interested in…",
      interestLabel: "I'm interested in",
      interests: [
        "General Updates",
        "Injectable Pens",
        "Lyophilized Vials",
        "Oral Tablets",
        "Partnership & Distribution",
      ],
      messagePlaceholder: "Your message (optional)",
      messageLabel: "Your message",
      submit: "Send",
      submitting: "Sending…",
      errorMessage:
        "Something went wrong sending your message. Please try again, or email us directly at info@cynapept.com.",
      confirmationPrefix: "Thank you — we'll keep",
      confirmationMiddle: "updated on",
    },
    footer: {
      tagline:
        "Precision peptide therapeutics, manufactured and verified to the same rigorous standard.",
      resourcesHeading: "Resources",
      companyHeading: "Company",
      verifyProduct: "Verify Product",
      helpCenter: "Help Center",
      contactSupport: "Contact Support",
      aboutUs: "About Us",
      qualityCompliance: "Quality & Compliance",
      rightsReserved: "All rights reserved",
    },
    verify: {
      headingPlain: "Verify Your ",
      headingHighlight: "Product.",
      subtitle:
        "Enter the batch code printed on your box, or scan / upload a photo of the label to confirm it's a genuine Cynapept product.",
      tabCode: "Enter Code",
      tabPhoto: "Scan or Upload",
      codeLabel: "Batch Code",
      codePlaceholder: "e.g. CYN-4F9K-QX7M-2WYT",
      codeHelper: "Found on the box, near the batch number.",
      scanPhoto: "Scan Photo",
      uploadPhoto: "Upload Photo",
      removePhoto: "Remove photo",
      photoHelper: "Include the label showing the batch code and QR code.",
      scanningHint: "Point your camera at the QR code on the label.",
      scanCancel: "Cancel scan",
      submit: "Verify Product",
      submitting: "Verifying…",
      autoVerifying: "Verifying your product…",
      resultAuthenticTitle: "Authentic Product",
      resultAuthenticBody:
        "This code matches a product registered in our authentication system.",
      resultAlreadyScannedTitle: "Code Already Scanned",
      resultAlreadyScannedBody:
        "This code is genuine, but it has already been verified before. If you're the first person to open this product, please contact our support team.",
      resultInvalidTitle: "Invalid Product",
      resultInvalidBody:
        "This code doesn't match any product in our authentication system. It may be counterfeit — please avoid using the product and contact our support team.",
      resultErrorTitle: "Verification unavailable",
      resultErrorBody:
        "We couldn't reach the verification service right now. Please try again in a moment, or contact support if this keeps happening.",
      resultDecodeErrorTitle: "No code found in that photo",
      resultDecodeErrorBody:
        "We couldn't read a QR code in that image. Try a clearer, well-lit photo of the label, or enter the code manually instead.",
      alreadyScannedCountWarning: "This code has already been scanned {n} times.",
      productNameLabel: "Product",
      dosageLabel: "Dosage",
      manufactureDateLabel: "Manufactured",
      expiryDateLabel: "Valid until",
      batchLabel: "Batch",
      resultReset: "Verify another product",
      trust: [
        {
          title: "Unique per unit",
          body: "Every box ships with its own batch code, logged at manufacture.",
        },
        {
          title: "Cold-chain verified",
          body: "Storage and shipping conditions are tracked for every batch.",
        },
        {
          title: "Report a concern",
          body: "Think you've received a suspicious product? Let us know.",
        },
      ],
    },
    about: {
      eyebrow: "Who We Are",
      headingPlain: "UAE-Based Pharmaceutical Innovator, ",
      headingHighlight: "Redefining Global Standards.",
      paragraph1:
        "Cynapept is a UAE-based pharmaceutical leader that unites Swiss precision engineering with cutting-edge American technology to deliver next-generation metabolic health solutions.",
      paragraph2:
        "Our objective is clear: to become one of the world's most trusted innovators in obesity medicine — setting the benchmark for efficacy, safety, and patient outcomes across the globe.",
      stats: [
        { value: "UAE", label: "Headquarters & Strategic Hub" },
        { value: "3+", label: "Premium Products Available" },
        { value: "99.9%", label: "Purity Guarantee Per Batch" },
        { value: "GMP", label: "Certified Manufacturing" },
      ],
      visionHeading: "Our Vision",
      visionText:
        "To become one of the world's most trusted pharmaceutical innovators in metabolic health, setting the benchmark for efficacy and safety.",
      missionHeading: "Our Mission",
      mission: [
        {
          title: "Scientific Innovation",
          body: "Pushing the boundaries of metabolic medicine with cutting-edge research.",
        },
        {
          title: "Premium Quality Standards",
          body: "Rigorous quality controls and GMP certified production.",
        },
        {
          title: "Global Manufacturing Excellence",
          body: "Advanced facilities designed for scale and temperature-sensitive integrity.",
        },
        {
          title: "Patient-Centric Approach",
          body: "Delivering therapies optimized for compliance and premium patient experiences.",
        },
      ],
      advantagesEyebrow: "Why Choose Cynapept",
      advantagesHeading: "The Cynapept Advantage",
      advantages: [
        {
          title: "UAE Strategic Hub",
          body: "Headquartered in the UAE — at the crossroads of global trade routes, providing unparalleled access to international markets.",
        },
        {
          title: "Swiss Expertise",
          body: "Precision engineering and pharmaceutical heritage from Swiss manufacturing standards applied to every product we produce.",
        },
        {
          title: "American Technology",
          body: "Cutting-edge US research and development — from advanced synthesis to state-of-the-art quality control systems.",
        },
        {
          title: "GMP Quality Standards",
          body: "Full adherence to international Good Manufacturing Practice standards, ensuring product safety and regulatory compliance.",
        },
        {
          title: "Premium Approach",
          body: "Modern pharmaceutical design focused on patient convenience, compliance, and optimal therapeutic outcomes.",
        },
        {
          title: "Global Partnerships",
          body: "An expansive and growing network of international medical partners, distributors, and research institutions.",
        },
      ],
      locationNote:
        "Dubai, United Arab Emirates — expanding across the Middle East, Europe, and Asia.",
      learnMoreLabel: "Learn More About Us",
    },
    quality: {
      eyebrow: "Manufacturing Excellence",
      headingPlain: "Built on Precision, ",
      headingHighlight: "Delivered with Integrity.",
      subtitle:
        "Every formulation we ship is manufactured and verified to the same rigorous standard, from raw material to final delivery.",
      steps: [
        {
          title: "GMP-Certified Manufacturing",
          body: "Every Cynapept product is manufactured in GMP-certified facilities, adhering to the strictest international pharmaceutical standards across all production stages.",
        },
        {
          title: "Cold Chain Integrity",
          body: "Our dedicated cold-chain logistics ensure temperature-sensitive peptides maintain full potency and stability from production through final delivery.",
        },
        {
          title: "Multi-Stage Quality Assurance",
          body: "Each batch undergoes comprehensive HPLC analysis, sterility testing, and independent third-party verification to guarantee ≥99.9% purity.",
        },
        {
          title: "Scalable Production Capacity",
          body: "Our infrastructure is engineered for global-scale output, ensuring consistent availability and rapid response to growing international demand.",
        },
      ],
      ctaTitle: "Every batch is uniquely coded and verifiable.",
      ctaBody: "Confirm the authenticity of your product in seconds.",
      ctaButton: "Verify Product",
      exploreLabel: "Explore Quality & Compliance",
    },
    checkout: {
      demoBanner:
        "Demo checkout — no real payment is taken and card details never leave this page.",
      back: "Back to portfolio",
      headingPlain: "Secure ",
      headingHighlight: "Checkout.",
      subtitle: "Confirm your order, delivery address and payment method.",
      fillSample: "Fill sample data",
      contactTitle: "Contact details",
      deliveryTitle: "Delivery address",
      deliveryMethodTitle: "Delivery method",
      paymentTitle: "Payment method",
      summaryTitle: "Your order",
      fullName: "Full name",
      phone: "Phone",
      email: "Email",
      city: "City",
      street: "Street, house",
      apartment: "Apartment / office",
      postalCode: "Postal code",
      comment: "Comment for the courier (optional)",
      optional: "optional",
      deliveryStandard: "Courier delivery",
      deliveryStandardEta: "3–5 business days · cold-chain packaging",
      deliveryExpress: "Express courier",
      deliveryExpressEta: "1–2 business days · cold-chain packaging",
      codTitle: "Cash on delivery",
      codBody: "Pay the courier in cash or by card when your order arrives.",
      cardTitle: "Bank card",
      cardBody: "МИР, Visa or Mastercard issued by a Russian bank.",
      cardNumber: "Card number",
      expiry: "Valid thru",
      cvc: "CVC",
      cardholder: "Cardholder name",
      cardSecureNote: "Protected by 3-D Secure. Payment is processed by a licensed payment provider.",
      strength: "Strength",
      pack: "Pack",
      quantity: "Quantity",
      subtotal: "Subtotal",
      delivery: "Delivery",
      free: "Free",
      total: "Total",
      placeOrder: "Place order",
      pay: "Pay {amount}",
      processing: "Processing…",
      threeDsBank: "Your bank",
      threeDsTitle: "Confirm payment",
      threeDsBody: "Enter the one-time code sent to {phone}.",
      threeDsHint: "Demo: enter any 4 digits.",
      threeDsCode: "SMS code",
      threeDsMerchant: "Merchant",
      threeDsAmount: "Amount",
      threeDsConfirm: "Confirm",
      threeDsCancel: "Cancel",
      errRequired: "Required",
      errEmail: "Enter a valid email",
      errPhone: "Enter a valid phone number",
      errCard: "Enter a valid card number",
      errExpiry: "Enter a valid date",
      errCvc: "3 digits",
      errCode: "Enter the 4-digit code",
      successTitle: "Thank you, your order is placed.",
      successBodyCod:
        "Our manager will call you to confirm the order. You'll pay the courier on delivery.",
      successBodyCard:
        "Your payment was successful. Our manager will call you to confirm delivery.",
      orderNumber: "Order number",
      paymentStatus: "Payment",
      paidCard: "Paid · card •••• {last4}",
      payOnDelivery: "Cash on delivery",
      deliverTo: "Deliver to",
      backHome: "Back to home",
      continueShopping: "Continue shopping",
      productNotFound: "Choose a product to start your order.",
      goToPortfolio: "Go to portfolio",
    },
  },

  ru: {
    nav: {
      home: "Главная",
      portfolio: "Портфолио",
      about: "О нас",
      quality: "Контроль качества",
      contact: "Контакты",
    },
    hero: {
      // Kept as a stylized brand motto rather than translated — flagged
      // separately since it isn't sourced from the content file.
      tagline: "Pure · Proven · Precise",
      exploreButton: "Изучить портфолио",
      verifyButton: "Проверить продукт",
    },
    whyUs: {
      eyebrow: "Почему CYNAPEPT",
      headingPlain: "Точность на основе ",
      headingHighlight: "мировых стандартов.",
      items: [
        {
          title: "Штаб-квартира в ОАЭ",
          body: "Расположены на пересечении мировых торговых путей.",
        },
        {
          title: "Швейцарский опыт",
          body: "Точное инженерное решение и фармацевтическое наследие.",
        },
        {
          title: "Стандарты GMP",
          body: "Каждая партия производится в строгом соответствии GMP.",
        },
        {
          title: "Научные инновации",
          body: "Развитие метаболической медицины через передовые исследования.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Портфолио",
      headingPlain: "Наш продуктовый ",
      headingHighlight: "портфолио",
      subtitle:
        "Терапии метаболического здоровья нового поколения — точно разработанные для максимальной эффективности, безопасности и удобства пациентов.",
      strengthsLabel: "Дозировки",
      packsLabel: "Упаковки",
      buyNow: "Купить",
      fromPrice: "от {price}",
      products: {
        retatrutidePen: {
          title: "Ретатрутид",
          subtitle: "Инъекционная ручка",
          alt: "Упаковка инъекционной ручки Ретатрутид",
          category: "Тройной агонист рецепторов · Инъекционный",
          description:
            "Ретатрутид (Retatrutide) — пептидная терапия следующего поколения, представляющая собой тройной агонист для максимальной эффективности.",
          highlights: [
            "Доказано снижение веса до 24% в клинических исследованиях",
            "Наивысшая эффективность в классе с прямыми путями жиросжигания",
            "GMP-сертифицирован, чистота ≥99,9% в каждой партии",
          ],
        },
        retatrutideVial: {
          title: "Ретатрутид",
          subtitle: "Лиофилизированный флакон",
          alt: "Упаковка лиофилизированного флакона Ретатрутид",
          category: "Тройной агонист рецепторов · Лиофилизированный",
          description:
            "Ретатрутид (Retatrutide) — пептидная терапия следующего поколения, представляющая собой тройной агонист для максимальной эффективности.",
          highlights: [
            "Подтверждённая чистота ≥99,9% по ВЭЖХ-сертификату",
            "Сублимационная сушка для максимальной стабильности и срока хранения",
            "Без добавок, стабилизаторов и наполнителей — фармацевтическое качество",
          ],
        },
        orforglipron: {
          title: "Орфорглипрон",
          subtitle: "Пероральные таблетки",
          alt: "Упаковка пероральных таблеток Орфорглипрон",
          category: "Пероральный агонист GLP-1 · Непептид",
          description:
            "Орфорглипрон (Orforglipron) — инновационная пероральная непептидная терапия для удобства пациентов.",
          highlights: [
            "Без иглы — простое ежедневное применение в таблетированной форме",
            "Непосредственно стимулирует рецепторы GLP-1 для регуляции аппетита",
            "Стабилен при комнатной температуре — удобно хранить и брать с собой",
          ],
        },
        epitalon: {
          title: "Epitalon",
          subtitle: "Пептид",
          alt: "Epitalon Пептид упаковка",
          category: "Тетрапептид · Лиофилизированный",
          description:
            "Синтетический тетрапептид, связанный с процессами клеточного старения и биологией теломер.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        ghkCu: {
          title: "GHK-Cu",
          subtitle: "Медный трипептид-1",
          alt: "GHK-Cu Медный трипептид-1 упаковка",
          category: "Медный пептид · Лиофилизированный",
          description:
            "Медьсвязывающий трипептид, известный своей ролью в регенерации кожи и тканей.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        klow: {
          title: "KLOW",
          subtitle: "Пептидный комплекс",
          alt: "KLOW Пептидный комплекс упаковка",
          category: "Пептидный комплекс · Лиофилизированный",
          description:
            "Многокомпонентный пептидный комплекс в одном лиофилизированном флаконе.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        kpv: {
          title: "KPV",
          subtitle: "Трипептид",
          alt: "KPV Трипептид упаковка",
          category: "Трипептид · Лиофилизированный",
          description:
            "Трипептидный фрагмент α-МСГ, известный своим противовоспалительным действием.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        motsC: {
          title: "MOTS-c",
          subtitle: "Пептид",
          alt: "MOTS-c Пептид упаковка",
          category: "Митохондриальный пептид · Лиофилизированный",
          description:
            "Пептид митохондриального происхождения, участвующий в регуляции метаболизма.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        selank: {
          title: "Selank",
          subtitle: "Пептид",
          alt: "Selank Пептид упаковка",
          category: "Гептапептид · Лиофилизированный",
          description:
            "Синтетический гептапептид — аналог природного пептида туфтсина.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        semax: {
          title: "Semax",
          subtitle: "Пептид",
          alt: "Semax Пептид упаковка",
          category: "Гептапептид · Лиофилизированный",
          description:
            "Синтетический пептидный аналог АКТГ(4–10).",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        sermorelin: {
          title: "Sermorelin",
          subtitle: "Пептид",
          alt: "Sermorelin Пептид упаковка",
          category: "Аналог ГРГ · Лиофилизированный",
          description:
            "Аналог ГРГ(1–29), поддерживающий естественную выработку гормона роста.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        tb500: {
          title: "TB-500",
          subtitle: "Тимозин бета-4",
          alt: "TB-500 Тимозин бета-4 упаковка",
          category: "Фрагмент тимозина бета-4 · Лиофилизированный",
          description:
            "Синтетический фрагмент тимозина бета-4, связанный с восстановлением тканей.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
        tesamorelin: {
          title: "Tesamorelin",
          subtitle: "Пептид",
          alt: "Tesamorelin Пептид упаковка",
          category: "Аналог ГРГ · Лиофилизированный",
          description:
            "Стабилизированный аналог ГРГ, поддерживающий выработку гормона роста.",
          highlights: [
            "Чистота ≥99%, подтверждённая ВЭЖХ",
            "Лиофилизирован для длительной стабильности",
            "Хранение при 2–8 °C с соблюдением холодовой цепи",
          ],
        },
      },
      strengths: {
        retatrutidePen: "2,5 · 5 · 10 мг",
        retatrutideVial: "10 · 20 · 40 · 60 мг",
        orforglipron: "0,8 · 2,5 · 5,5 · 9 · 14,5 мг",
        epitalon: "10 · 20 · 30 доз",
        ghkCu: "10 · 20 · 30 доз",
        klow: "10 · 20 · 30 доз",
        kpv: "10 · 20 · 30 доз",
        motsC: "10 · 20 · 30 доз",
        selank: "10 · 20 · 30 доз",
        semax: "10 · 20 · 30 доз",
        sermorelin: "10 · 20 · 30 доз",
        tb500: "10 · 20 · 30 доз",
        tesamorelin: "10 · 20 · 30 доз",
      },
    },
    comparison: {
      eyebrow: "Сравнение форм выпуска",
      title: "Сравнение продуктов",
      subtitle:
        "Оцените механизмы действия, способы введения и целевые группы пациентов для наших препаратов.",
      headers: [
        "Характеристика",
        "Механизм действия",
        "Способ применения",
        "Основная цель",
        "Профиль пациента",
      ],
      rows: [
        {
          name: "Ретатрутид",
          mechanism: "Тройной агонист (GLP-1/GIP/GCG)",
          administration: "Еженедельная инъекция",
          primaryTarget: "Максимальное снижение веса",
          patientProfile: "Случаи, устойчивые к лечению",
        },
        {
          name: "Тирзепатид",
          mechanism: "Двойной агонист (GLP1/GIP)",
          administration: "Еженедельная инъекция",
          primaryTarget: "Контроль ожирения и диабета 2 типа",
          patientProfile: "Основные клинические пациенты",
        },
        {
          name: "Орфорглипрон",
          mechanism: "Пероральный агонист (GLP-1)",
          administration: "Ежедневная таблетка",
          primaryTarget: "Удобное управление весом",
          patientProfile: "Пациенты, предпочитающие пероральную терапию",
        },
      ],
    },
    contact: {
      headingPlain: "Давайте развивать здоровье ",
      headingHighlight: "вместе",
      subtitle:
        "Независимо от того, являетесь ли вы медицинским специалистом, дистрибьютором или институциональным партнёром — наша команда готова помочь вам.",
      emailPlaceholder: "you@example.com",
      emailLabel: "Электронная почта",
      interestPlaceholder: "Меня интересует…",
      interestLabel: "Меня интересует",
      interests: [
        "Общие обновления",
        "Инъекционные ручки",
        "Лиофилизированные флаконы",
        "Пероральные таблетки",
        "Партнёрство и дистрибуция",
      ],
      messagePlaceholder: "Ваше сообщение (необязательно)",
      messageLabel: "Ваше сообщение",
      submit: "Отправить",
      submitting: "Отправка…",
      errorMessage:
        "Не удалось отправить сообщение. Попробуйте ещё раз или напишите нам напрямую на info@cynapept.com.",
      confirmationPrefix: "Спасибо — мы будем держать",
      confirmationMiddle: "в курсе по теме",
    },
    footer: {
      tagline:
        "Точность ОАЭ. Швейцарская экспертиза. Американские технологии. Переопределяем будущее метаболического здоровья.",
      resourcesHeading: "Ресурсы",
      companyHeading: "Компания",
      verifyProduct: "Проверить продукт",
      helpCenter: "Поддержка",
      contactSupport: "Связаться с нами",
      aboutUs: "О нас",
      qualityCompliance: "Контроль качества",
      rightsReserved: "Все права защищены",
    },
    verify: {
      headingPlain: "Проверка ",
      headingHighlight: "подлинности.",
      subtitle:
        "Введите код аутентификации с наклейки на продукте или отсканируйте / загрузите фото QR-кода для подтверждения подлинности.",
      tabCode: "Ввести код",
      tabPhoto: "Сканировать или загрузить",
      codeLabel: "Номер партии",
      codePlaceholder: "напр. CYN-4F9K-QX7M-2WYT",
      codeHelper: "Указан на упаковке, рядом с номером партии.",
      scanPhoto: "Сканировать фото",
      uploadPhoto: "Загрузить фото",
      removePhoto: "Удалить фото",
      photoHelper: "Включите этикетку с номером партии и QR-кодом.",
      scanningHint: "Наведите камеру на QR-код на этикетке.",
      scanCancel: "Отменить сканирование",
      submit: "Проверить продукт",
      submitting: "Проверка…",
      autoVerifying: "Проверяем ваш продукт…",
      resultAuthenticTitle: "Подлинный продукт",
      resultAuthenticBody:
        "Этот код соответствует продукту, зарегистрированному в нашей системе аутентификации.",
      resultAlreadyScannedTitle: "Код уже проверялся",
      resultAlreadyScannedBody:
        "Этот код подлинный, но он уже был проверен ранее. Если вы первый, кто открыл этот продукт, свяжитесь с нашей службой поддержки.",
      resultInvalidTitle: "Недействительный продукт",
      resultInvalidBody:
        "Этот код не соответствует ни одному продукту в нашей системе аутентификации. Возможно, это подделка — не используйте продукт и свяжитесь с нашей службой поддержки.",
      resultErrorTitle: "Проверка временно недоступна",
      resultErrorBody:
        "Не удалось связаться со службой проверки. Попробуйте ещё раз через некоторое время или свяжитесь с поддержкой, если проблема повторяется.",
      resultDecodeErrorTitle: "На фото не найден код",
      resultDecodeErrorBody:
        "Не удалось распознать QR-код на этом изображении. Попробуйте сделать более чёткое, хорошо освещённое фото этикетки или введите код вручную.",
      alreadyScannedCountWarning: "Этот код уже был отсканирован {n} раз.",
      productNameLabel: "Продукт",
      dosageLabel: "Дозировка",
      manufactureDateLabel: "Дата производства",
      expiryDateLabel: "Срок годности до",
      batchLabel: "Партия",
      resultReset: "Проверить ещё один продукт",
      trust: [
        {
          title: "Уникальный код на партию",
          body: "Каждая упаковка имеет собственный номер партии, зарегистрированный на производстве.",
        },
        {
          title: "Температурный контроль",
          body: "Условия хранения и доставки отслеживаются для каждой партии.",
        },
        {
          title: "Сообщить о проблеме",
          body: "Получили подозрительный продукт? Сообщите нам.",
        },
      ],
    },
    about: {
      eyebrow: "Кто мы",
      headingPlain: "Фармацевтический инноватор из ОАЭ, ",
      headingHighlight: "переопределяем мировые стандарты.",
      paragraph1:
        "CYNAPEPT — фармацевтический лидер с головным офисом в ОАЭ, специализирующийся на инновационных методах лечения метаболических нарушений и терапии контроля веса.",
      paragraph2:
        "Опираясь на швейцарский опыт и американские технологии, мы разрабатываем решения следующего поколения, сочетающие научный подход с высоким уровнем комфорта и удобства для пациента. Наша цель — переопределить мировые стандарты в лечении ожирения с помощью передовых пептидных и пероральных технологий.",
      stats: [
        { value: "ОАЭ", label: "Штаб-квартира и стратегический хаб" },
        { value: "3+", label: "Премиальных продукта доступно" },
        { value: "99,9%", label: "Гарантия чистоты каждой партии" },
        { value: "GMP", label: "Сертифицированное производство" },
      ],
      visionHeading: "Наше видение",
      visionText:
        "Стать одним из самых надежных инноваторов в области метаболического здоровья в мире, задавая стандарты эффективности и безопасности.",
      missionHeading: "Наша миссия",
      mission: [
        {
          title: "Научные инновации",
          body: "Расширение границ метаболической медицины с помощью передовых исследований.",
        },
        {
          title: "Высокое качество продукции",
          body: "Строгий контроль качества и GMP-сертифицированное производство.",
        },
        {
          title: "Производственное совершенство на глобальном уровне",
          body: "Передовые комплексы, спроектированные для масштабирования и поддержания температурной цепочки.",
        },
        {
          title: "Пациентоориентированный подход",
          body: "Предоставление терапии, оптимизированной для удобства пациентов и премиального опыта лечения.",
        },
      ],
      advantagesEyebrow: "Почему CYNAPEPT",
      advantagesHeading: "Преимущества CYNAPEPT",
      advantages: [
        {
          title: "Штаб-квартира в ОАЭ",
          body: "Стратегическое расположение в центре глобальной торговли и инноваций.",
        },
        {
          title: "Швейцарский опыт",
          body: "Точное инженерное решение и фармацевтическое наследие.",
        },
        {
          title: "Американские технологии",
          body: "Передовые научно-исследовательские разработки.",
        },
        {
          title: "Качество",
          body: "Соблюдение высочайших международных стандартов GMP.",
        },
        {
          title: "Премиальный подход",
          body: "Современный фармацевтический дизайн и ориентация на пациента.",
        },
        {
          title: "Партнерство",
          body: "Широкая сеть медицинских партнеров по всему миру.",
        },
      ],
      locationNote:
        "Дубай, Объединённые Арабские Эмираты — расширение на Ближнем Востоке, в Европе и Азии.",
      learnMoreLabel: "Узнать больше о нас",
    },
    quality: {
      eyebrow: "Производственное превосходство",
      headingPlain: "Построено на точности, ",
      headingHighlight: "доставляется с целостностью.",
      subtitle:
        "Каждая партия производится и проверяется по единому строгому стандарту — от сырья до финальной доставки.",
      steps: [
        {
          title: "GMP-производство",
          body: "Передовые производственные мощности с полной сертификацией.",
        },
        {
          title: "Соблюдение температурного режима",
          body: "Логистика с контролем температуры.",
        },
        {
          title: "Контроль качества",
          body: "Многоступенчатое тестирование и соответствие международным стандартам.",
        },
        {
          title: "Масштабируемое производство",
          body: "Удовлетворение растущего глобального спроса.",
        },
      ],
      ctaTitle: "Каждая партия имеет уникальный код и может быть проверена.",
      ctaBody: "Подтвердите подлинность продукта за несколько секунд.",
      ctaButton: "Проверить продукт",
      exploreLabel: "Изучить контроль качества",
    },
    checkout: {
      demoBanner:
        "Демо-оформление — оплата не списывается, данные карты не покидают эту страницу.",
      back: "Назад к портфолио",
      headingPlain: "Оформление ",
      headingHighlight: "заказа.",
      subtitle: "Подтвердите заказ, адрес доставки и способ оплаты.",
      fillSample: "Заполнить пример",
      contactTitle: "Контактные данные",
      deliveryTitle: "Адрес доставки",
      deliveryMethodTitle: "Способ доставки",
      paymentTitle: "Способ оплаты",
      summaryTitle: "Ваш заказ",
      fullName: "ФИО",
      phone: "Телефон",
      email: "Эл. почта",
      city: "Город",
      street: "Улица, дом",
      apartment: "Квартира / офис",
      postalCode: "Индекс",
      comment: "Комментарий для курьера (необязательно)",
      optional: "необязательно",
      deliveryStandard: "Курьерская доставка",
      deliveryStandardEta: "3–5 рабочих дней · упаковка с холодовой цепью",
      deliveryExpress: "Экспресс-доставка",
      deliveryExpressEta: "1–2 рабочих дня · упаковка с холодовой цепью",
      codTitle: "Оплата при получении",
      codBody: "Оплатите курьеру наличными или картой при получении заказа.",
      cardTitle: "Банковская карта",
      cardBody: "МИР, Visa или Mastercard российского банка.",
      cardNumber: "Номер карты",
      expiry: "Срок действия",
      cvc: "CVC",
      cardholder: "Имя владельца",
      cardSecureNote: "Защищено 3-D Secure. Платёж обрабатывается лицензированным платёжным провайдером.",
      strength: "Дозировка",
      pack: "Упаковка",
      quantity: "Количество",
      subtotal: "Товары",
      delivery: "Доставка",
      free: "Бесплатно",
      total: "Итого",
      placeOrder: "Оформить заказ",
      pay: "Оплатить {amount}",
      processing: "Обработка…",
      threeDsBank: "Ваш банк",
      threeDsTitle: "Подтверждение платежа",
      threeDsBody: "Введите одноразовый код, отправленный на {phone}.",
      threeDsHint: "Демо: введите любые 4 цифры.",
      threeDsCode: "Код из СМС",
      threeDsMerchant: "Магазин",
      threeDsAmount: "Сумма",
      threeDsConfirm: "Подтвердить",
      threeDsCancel: "Отмена",
      errRequired: "Обязательное поле",
      errEmail: "Введите корректный адрес",
      errPhone: "Введите корректный номер",
      errCard: "Введите корректный номер карты",
      errExpiry: "Введите корректную дату",
      errCvc: "3 цифры",
      errCode: "Введите 4-значный код",
      successTitle: "Спасибо, ваш заказ оформлен.",
      successBodyCod:
        "Менеджер позвонит вам для подтверждения заказа. Оплата — курьеру при получении.",
      successBodyCard:
        "Оплата прошла успешно. Менеджер позвонит вам для подтверждения доставки.",
      orderNumber: "Номер заказа",
      paymentStatus: "Оплата",
      paidCard: "Оплачено · карта •••• {last4}",
      payOnDelivery: "При получении",
      deliverTo: "Адрес доставки",
      backHome: "На главную",
      continueShopping: "Продолжить покупки",
      productNotFound: "Выберите продукт, чтобы оформить заказ.",
      goToPortfolio: "Перейти в портфолио",
    },
  },
} as const;

export type Translations = typeof translations.en;
