/* =========================================
   BRAZIL–UK APPLICATION SUPPORT
   Main website functionality
========================================= */

/* AGENT CONTACT EMAIL
   Confirm you are authorised to use this address
   for your service before publishing the website.
*/
const CONTACT_EMAIL = "theembassyofbrazilinuk@gmail.com";

const TOTAL_FEE = 1839;

const PAYMENT_PLANS = {
  1: {
    count: 1,
    amount: 1839
  },
  2: {
    count: 2,
    amount: 919.50
  },
  3: {
    count: 3,
    amount: 613.00
  },
  4: {
    count: 4,
    amount: 459.75
  }
};

let currentReference = "";

/* =========================================
   LANGUAGE TRANSLATIONS
========================================= */

const translations = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navAbout: "About",
    navApply: "Application",
    navContact: "Contact",

    heroEyebrow: "PROFESSIONAL APPLICATION GUIDANCE",
    heroTitle: "Your Journey. Your Application. Your Next Chapter.",
    heroText: "Practical application assistance and guidance for individuals navigating UK citizenship application processes.",
    heroButton: "Start Application",
    learnMore: "Learn More",

    panelTop: "APPLICATION SUPPORT",
    panelTitle: "A clearer application journey.",
    panelText: "Organised guidance, application preparation and agent assistance.",
    panelBottom: "BRAZIL • UNITED KINGDOM",

    trustOne: "Guided process",
    trustTwo: "Application review",
    trustThree: "Flexible payment plans",
    trustFour: "Agent assistance",

    servicesEyebrow: "WHAT WE OFFER",
    servicesTitle: "Application support services",
    servicesText: "Practical assistance to help applicants understand and organise their application journey.",

    serviceOneTitle: "Application guidance",
    serviceOneText: "Guidance on application routes, information and preparation.",
    serviceTwoTitle: "Document preparation",
    serviceTwoText: "Help organising the information and documents relevant to your case.",
    serviceThreeTitle: "Application review",
    serviceThreeText: "Review your completed details before proceeding to the next stage.",
    serviceFourTitle: "Agent assistance",
    serviceFourText: "Contact the support team to discuss your application and payment.",

    aboutEyebrow: "ABOUT OUR SERVICE",
    aboutTitle: "Guidance built around your journey.",
    aboutText: "We provide application support and practical guidance to help individuals prepare and organise information for relevant UK citizenship application routes.",
    aboutTextTwo: "Our service fees are separate from official government application fees. Eligibility and citizenship decisions are determined by the relevant UK authorities.",
    aboutButton: "Begin your application →",

    applicationEyebrow: "GET STARTED",
    applicationTitle: "Application form",
    applicationText: "Complete the form carefully. You will be able to review your answers before proceeding to payment options.",

    stepApplication: "Application",
    stepReview: "Review",
    stepPayment: "Payment",

    stageOne: "STAGE 01",
    personalDetails: "Personal information",
    requiredNote: "* Required fields",
    identityDetails: "Applicant details",
    fullName: "Full legal name *",
    dob: "Date of birth *",
    placeOfBirth: "Place of birth *",
    nationality: "Current nationality *",
    email: "Email address *",
    phone: "Telephone number *",
    address: "Current residential address *",

    immigrationDetails: "Immigration information",
    immigrationStatus: "Current UK immigration status *",
    arrivalDate: "Date of arrival in the UK",
    passportNumber: "Passport number",
    passportExpiry: "Passport expiry date",

    routeDetails: "Application route",
    applicationRoute: "Which application route are you enquiring about? *",
    selectOption: "Select an option",
    additionalNotes: "Additional information",

    documentChecklist: "Document preparation checklist",
    checklistText: "Tick the documents you currently have available.",
    docPassport: "Valid passport",
    docAddress: "Proof of address",
    docResidence: "Residence documents",
    docBirth: "Birth certificate",
    docTravel: "Travel history",
    docOther: "Other supporting documents",
    formPrivacy: "Please provide accurate information. Do not send original documents or sensitive identity documents through ordinary email.",
    previewButton: "Review my application →",

    stageTwo: "STAGE 02",
    reviewTitle: "Review your application",
    reviewStatus: "Awaiting confirmation",
    reviewInstructions: "Carefully check the details below. If anything is incorrect, return to the form and edit it.",
    confirmationText: "I confirm that the information I have provided is accurate and complete to the best of my knowledge.",
    editButton: "← Edit application",
    continuePayment: "Confirm and continue →",

    stageThree: "STAGE 03",
    paymentTitle: "Payment options",
    paymentLabel: "GBP (£)",
    paymentIntro: "Choose how you would like to arrange the service fee. Your selected plan will be included in your enquiry to the agent.",
    serviceFee: "Total service fee",
    feeNote: "This is the service fee shown here. Official government fees, if applicable, are separate.",
    choosePlan: "Choose your payment plan",
    fullPayment: "Full payment",
    onePayment: "One payment",
    twoPayments: "2 instalments",
    threePayments: "3 instalments",
    fourPayments: "4 instalments",
    eachPayment: "Each instalment",
    breakdownTitle: "Your payment breakdown",

    calculatorEyebrow: "CURRENCY CONVERTER",
    calculatorTitle: "GBP to Brazilian Real",
    calculatorText: "Estimate the value of your service fee in Brazilian reais.",
    exchangeRate: "Exchange rate (1 GBP = BRL)",
    rateNotice: "Illustrative starting rate only. Update this field with a current verified exchange rate.",
    totalGBP: "Total service fee",
    estimatedBRL: "Estimated Brazilian reais",
    installmentGBP: "Selected instalment",
    installmentBRL: "Estimated instalment in BRL",
    calculatorDisclaimer: "Currency values are estimates, not a live exchange-rate quotation. Your bank or payment provider may apply different rates and charges.",

    importantPayment: "Important payment information",
    paymentNoticeText: "Selecting a plan does not make a payment. Your email application will open with an enquiry for the agent. The agent must provide payment instructions separately.",
    backReview: "← Back to review",
    contactAgentButton: "Submit and contact agent →",

    contactEyebrow: "GET IN TOUCH",
    contactTitle: "Speak with our support team.",
    contactText: "Contact the application support team for enquiries about the service and the application process.",
    emailLabel: "Email",
    phoneLabel: "Telephone",

    privacyTitle: "Privacy and personal information",
    privacyText: "Information entered into this demonstration website is processed in your browser. This version does not send applications to a secure database. Do not use it to submit real sensitive information until secure hosting, access controls, data protection measures and an approved privacy policy have been implemented.",
    termsTitle: "Service terms",
    termsText: "The displayed price is a service fee, not an official UK government fee. Application support does not guarantee eligibility, approval or a citizenship decision. Decisions are made by the relevant UK authorities. Confirm all service terms and payment arrangements with the provider before making any payment.",

    footerText: "Application guidance and support services.",

    labelName: "Full legal name",
    labelDOB: "Date of birth",
    labelBirthplace: "Place of birth",
    labelNationality: "Nationality",
    labelEmail: "Email",
    labelPhone: "Telephone",
    labelAddress: "Residential address",
    labelStatus: "Immigration status",
    labelArrival: "UK arrival date",
    labelPassport: "Passport number",
    labelPassportExpiry: "Passport expiry",
    labelRoute: "Application route",
    labelNotes: "Additional information",
    labelDocuments: "Available documents",

    notProvided: "Not provided",
    noDocuments: "No documents selected",
    noNotes: "No additional information",

    confirmationError: "Please confirm that your application details are accurate before continuing.",
    referenceLabel: "Application reference",
    emailSubject: "Application support enquiry",
    emailGreeting: "Hello,",
    emailIntro: "I have completed my application support form. Please find my enquiry details below.",
    emailReference: "Application reference",
    emailPlan: "Selected payment plan",
    emailAmount: "Amount per payment",
    emailTotal: "Total service fee",
    emailRate: "Currency calculator rate used",
    emailOutro: "Please contact me with the next steps and payment instructions. I understand that this email is an enquiry and does not itself make a payment.",
    emailApplicant: "Applicant name",
    emailReply: "Applicant email",
    emailPhone: "Applicant telephone",
    emailSendReminder: "Please review this email and press Send in your email application.",
    emailError: "Your device could not open an email application. Please contact the support team directly.",
    rateError: "Please enter a valid exchange rate greater than zero.",
    planTotal: "Total",
    planCount: "Number of payments",
    planEach: "Each payment",
    paymentPlanName: "Payment plan",
    referenceCopied: "Reference"
  },

  pt: {
    navHome: "Início",
    navServices: "Serviços",
    navAbout: "Sobre",
    navApply: "Candidatura",
    navContact: "Contacto",

    heroEyebrow: "ORIENTAÇÃO PROFISSIONAL",
    heroTitle: "A sua jornada. A sua candidatura. O seu próximo capítulo.",
    heroText: "Assistência prática e orientação para pessoas que estão a tratar de processos de candidatura à cidadania britânica.",
    heroButton: "Iniciar candidatura",
    learnMore: "Saiba mais",

    panelTop: "APOIO À CANDIDATURA",
    panelTitle: "Uma jornada de candidatura mais clara.",
    panelText: "Orientação organizada, preparação da candidatura e assistência de um agente.",
    panelBottom: "BRASIL • REINO UNIDO",

    trustOne: "Processo orientado",
    trustTwo: "Revisão da candidatura",
    trustThree: "Planos de pagamento flexíveis",
    trustFour: "Assistência de agente",

    servicesEyebrow: "O QUE OFERECEMOS",
    servicesTitle: "Serviços de apoio à candidatura",
    servicesText: "Assistência prática para ajudar os candidatos a compreender e organizar o seu processo.",

    serviceOneTitle: "Orientação sobre candidaturas",
    serviceOneText: "Orientação sobre opções de candidatura, informações e preparação.",
    serviceTwoTitle: "Preparação de documentos",
    serviceTwoText: "Ajuda na organização das informações e dos documentos relevantes.",
    serviceThreeTitle: "Revisão da candidatura",
    serviceThreeText: "Revisão dos dados antes de avançar para a etapa seguinte.",
    serviceFourTitle: "Assistência de agente",
    serviceFourText: "Contacte a equipa de apoio para falar sobre a candidatura e o pagamento.",

    aboutEyebrow: "SOBRE O NOSSO SERVIÇO",
    aboutTitle: "Orientação centrada na sua jornada.",
    aboutText: "Prestamos apoio e orientação prática para ajudar as pessoas a preparar e organizar informações para as vias de candidatura à cidadania britânica.",
    aboutTextTwo: "Os nossos honorários de serviço são separados das taxas oficiais do governo. A elegibilidade e as decisões de cidadania são determinadas pelas autoridades britânicas competentes.",
    aboutButton: "Iniciar candidatura →",

    applicationEyebrow: "COMECE AGORA",
    applicationTitle: "Formulário de candidatura",
    applicationText: "Preencha o formulário cuidadosamente. Poderá rever as suas respostas antes de avançar para as opções de pagamento.",

    stepApplication: "Candidatura",
    stepReview: "Revisão",
    stepPayment: "Pagamento",

    stageOne: "ETAPA 01",
    personalDetails: "Informações pessoais",
    requiredNote: "* Campos obrigatórios",
    identityDetails: "Dados do candidato",
    fullName: "Nome completo legal *",
    dob: "Data de nascimento *",
    placeOfBirth: "Local de nascimento *",
    nationality: "Nacionalidade atual *",
    email: "Endereço de email *",
    phone: "Número de telefone *",
    address: "Morada residencial atual *",

    immigrationDetails: "Informações de imigração",
    immigrationStatus: "Situação migratória atual no Reino Unido *",
    arrivalDate: "Data de chegada ao Reino Unido",
    passportNumber: "Número do passaporte",
    passportExpiry: "Validade do passaporte",

    routeDetails: "Via de candidatura",
    applicationRoute: "Sobre qual via de candidatura deseja obter informações? *",
    selectOption: "Selecione uma opção",
    additionalNotes: "Informações adicionais",

    documentChecklist: "Lista de preparação de documentos",
    checklistText: "Selecione os documentos que já tem disponíveis.",
    docPassport: "Passaporte válido",
    docAddress: "Comprovativo de morada",
    docResidence: "Documentos de residência",
    docBirth: "Certidão de nascimento",
    docTravel: "Histórico de viagens",
    docOther: "Outros documentos comprovativos",
    formPrivacy: "Forneça informações corretas. Não envie documentos originais ou documentos de identidade sensíveis por email comum.",
    previewButton: "Rever candidatura →",

    stageTwo: "ETAPA 02",
    reviewTitle: "Rever a sua candidatura",
    reviewStatus: "A aguardar confirmação",
    reviewInstructions: "Verifique cuidadosamente os dados abaixo. Se algo estiver incorreto, volte ao formulário para editar.",
    confirmationText: "Confirmo que as informações fornecidas são corretas e completas, tanto quanto é do meu conhecimento.",
    editButton: "← Editar candidatura",
    continuePayment: "Confirmar e continuar →",

    stageThree: "ETAPA 03",
    paymentTitle: "Opções de pagamento",
    paymentLabel: "GBP (£)",
    paymentIntro: "Escolha como pretende organizar o pagamento do serviço. O plano escolhido será incluído no seu email para o agente.",
    serviceFee: "Honorário total do serviço",
    feeNote: "Este é o honorário do serviço apresentado. As taxas oficiais do governo, se aplicáveis, são separadas.",
    choosePlan: "Escolha o seu plano de pagamento",
    fullPayment: "Pagamento integral",
    onePayment: "Um pagamento",
    twoPayments: "2 prestações",
    threePayments: "3 prestações",
    fourPayments: "4 prestações",
    eachPayment: "Cada prestação",
    breakdownTitle: "Resumo do seu pagamento",

    calculatorEyebrow: "CONVERSOR DE MOEDA",
    calculatorTitle: "Libra esterlina para real brasileiro",
    calculatorText: "Estime o valor do serviço em reais brasileiros.",
    exchangeRate: "Taxa de câmbio (1 GBP = BRL)",
    rateNotice: "Taxa inicial meramente ilustrativa. Atualize este campo com uma taxa de câmbio atual e verificada.",
    totalGBP: "Honorário total do serviço",
    estimatedBRL: "Estimativa em reais brasileiros",
    installmentGBP: "Prestação selecionada",
    installmentBRL: "Prestação estimada em BRL",
    calculatorDisclaimer: "Os valores são estimativas, não uma cotação de câmbio em tempo real. O seu banco ou prestador de pagamento poderá aplicar outras taxas e encargos.",

    importantPayment: "Informações importantes sobre o pagamento",
    paymentNoticeText: "A seleção de um plano não efetua qualquer pagamento. A sua aplicação de email será aberta com uma mensagem para o agente. O agente deverá fornecer as instruções de pagamento separadamente.",
    backReview: "← Voltar à revisão",
    contactAgentButton: "Enviar e contactar o agente →",

    contactEyebrow: "FALE CONNOSCO",
    contactTitle: "Fale com a nossa equipa de apoio.",
    contactText: "Contacte a equipa para esclarecer dúvidas sobre o serviço e o processo de candidatura.",
    emailLabel: "Email",
    phoneLabel: "Telefone",

    privacyTitle: "Privacidade e informações pessoais",
    privacyText: "As informações introduzidas neste website de demonstração são processadas no seu navegador. Esta versão não envia candidaturas para uma base de dados segura. Não a utilize para enviar informações pessoais sensíveis reais até que sejam implementados alojamento seguro, controlos de acesso, medidas de proteção de dados e uma política de privacidade aprovada.",
    termsTitle: "Condições do serviço",
    termsText: "O preço apresentado é um honorário de serviço, não uma taxa oficial do governo britânico. O apoio à candidatura não garante elegibilidade, aprovação ou uma decisão de cidadania. As decisões são tomadas pelas autoridades britânicas competentes. Confirme todas as condições do serviço e os acordos de pagamento antes de efetuar qualquer pagamento.",

    footerText: "Orientação e serviços de apoio à candidatura.",

    labelName: "Nome completo legal",
    labelDOB: "Data de nascimento",
    labelBirthplace: "Local de nascimento",
    labelNationality: "Nacionalidade",
    labelEmail: "Email",
    labelPhone: "Telefone",
    labelAddress: "Morada residencial",
    labelStatus: "Situação migratória",
    labelArrival: "Data de chegada ao Reino Unido",
    labelPassport: "Número do passaporte",
    labelPassportExpiry: "Validade do passaporte",
    labelRoute: "Via de candidatura",
    labelNotes: "Informações adicionais",
    labelDocuments: "Documentos disponíveis",

    notProvided: "Não indicado",
    noDocuments: "Nenhum documento selecionado",
    noNotes: "Sem informações adicionais",

    confirmationError: "Confirme que os dados da candidatura estão corretos antes de continuar.",
    referenceLabel: "Referência da candidatura",
    emailSubject: "Pedido de apoio à candidatura",
    emailGreeting: "Olá,",
    emailIntro: "Preenchi o formulário de apoio à candidatura. Seguem abaixo os detalhes do meu pedido.",
    emailReference: "Referência da candidatura",
    emailPlan: "Plano de pagamento selecionado",
    emailAmount: "Valor de cada pagamento",
    emailTotal: "Honorário total do serviço",
    emailRate: "Taxa usada no conversor",
    emailOutro: "Por favor, contacte-me com os próximos passos e as instruções de pagamento. Compreendo que este email é um pedido de informação e não constitui, por si só, um pagamento.",
    emailApplicant: "Nome do candidato",
    emailReply: "Email do candidato",
    emailPhone: "Telefone do candidato",
    emailSendReminder: "Reveja este email e prima Enviar na sua aplicação de email.",
    emailError: "O seu dispositivo não conseguiu abrir uma aplicação de email. Contacte diretamente a equipa de apoio.",
    rateError: "Introduza uma taxa de câmbio válida superior a zero.",
    planTotal: "Total",
    planCount: "Número de pagamentos",
    planEach: "Cada pagamento",
    paymentPlanName: "Plano de pagamento",
    referenceCopied: "Referência"
  }
};

/* =========================================
   GENERAL HELPERS
========================================= */

const $ = (id) => document.getElementById(id);

function currentLanguage() {
  return $("languageSwitcher").value || "en";
}

function getText(key) {
  return translations[currentLanguage()][key] ||
    translations.en[key] ||
    key;
}

function formatGBP(value) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP"
  }).format(value);
}

function formatBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

function getFieldValue(id) {
  const field = $(id);
  if (!field) return "";
  return field.value.trim();
}

function displayValue(value) {
  return value || getText("notProvided");
}

function makeReference() {
  const date = new Date();
  const datePart =
    date.getFullYear().toString() +
    String(date.getMonth() + 1).padStart(2, "0") +
    String(date.getDate()).padStart(2, "0");

  const randomPart = Math.floor(100000 + Math.random() * 900000);

  return "BRUK-" + datePart + "-" + randomPart;
}

/* =========================================
   LANGUAGE SWITCHER
========================================= */

function setLanguage(language) {
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const translation = translations[language][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  updatePaymentBreakdown();
  updateCurrencyCalculator();
  renderPreview();
}

$("languageSwitcher").addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

/* =========================================
   MOBILE NAVIGATION
========================================= */

$("menuToggle").addEventListener("click", () => {
  $("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => {
    $("mainNav").classList.remove("open");
  });
});

/* =========================================
   PROGRESS INDICATOR
========================================= */

function setProgress(stage) {
  const steps = [
    $("stepOne"),
    $("stepTwo"),
    $("stepThree")
  ];

  steps.forEach((step, index) => {
    step.classList.remove("active", "completed");

    if (index + 1 < stage) {
      step.classList.add("completed");
    } else if (index + 1 === stage) {
      step.classList.add("active");
    }
  });
}

/* =========================================
   FORM DATA AND PREVIEW
========================================= */

function getApplicationData() {
  return {
    fullName: getFieldValue("fullName"),
    dateOfBirth: getFieldValue("dateOfBirth"),
    placeOfBirth: getFieldValue("placeOfBirth"),
    nationality: getFieldValue("nationality"),
    email: getFieldValue("email"),
    phone: getFieldValue("phone"),
    address: getFieldValue("address"),
    immigrationStatus: getFieldValue("immigrationStatus"),
    arrivalDate: getFieldValue("arrivalDate"),
    passportNumber: getFieldValue("passportNumber"),
    passportExpiry: getFieldValue("passportExpiry"),
    applicationRoute: getFieldValue("applicationRoute"),
    notes: getFieldValue("notes"),
    documents: Array.from(
      document.querySelectorAll('input[name="documents"]:checked')
    ).map((checkbox) => checkbox.value)
  };
}

const previewFields = [
  ["fullName", "labelName"],
  ["dateOfBirth", "labelDOB"],
  ["placeOfBirth", "labelBirthplace"],
  ["nationality", "labelNationality"],
  ["email", "labelEmail"],
  ["phone", "labelPhone"],
  ["address", "labelAddress"],
  ["immigrationStatus", "labelStatus"],
  ["arrivalDate", "labelArrival"],
  ["passportNumber", "labelPassport"],
  ["passportExpiry", "labelPassportExpiry"],
  ["applicationRoute", "labelRoute"],
  ["notes", "labelNotes"],
  ["documents", "labelDocuments"]
];

function renderPreview() {
  const preview = $("applicationPreview");
  if (!preview) return;

  const data = getApplicationData();

  preview.innerHTML = "";

  previewFields.forEach(([field, labelKey]) => {
    let value = data[field];

    if (field === "documents") {
      value = value.length
        ? value.join(", ")
        : getText("noDocuments");
    } else if (field === "notes" && !value) {
      value = getText("noNotes");
    } else {
      value = displayValue(value);
    }

    const item = document.createElement("div");
    item.className = "preview-item";

    if (field === "address" || field === "notes" || field === "documents") {
      item.classList.add("full");
    }

    const label = document.createElement("span");
    label.textContent = getText(labelKey);

    const content = document.createElement("strong");
    content.textContent = value;

    item.appendChild(label);
    item.appendChild(content);
    preview.appendChild(item);
  });
}

/* =========================================
   STAGE 1 -> STAGE 2
========================================= */

$("applicationForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = $("applicationForm");

  if (!form.reportValidity()) {
    return;
  }

  if (!currentReference) {
    currentReference = makeReference();
  }

  renderPreview();

  $("applicationStage").classList.add("hidden");
  $("reviewSection").classList.remove("hidden");
  $("paymentSection").classList.add("hidden");

  $("confirmAccuracy").checked = false;

  setProgress(2);

  $("reviewSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   EDIT APPLICATION
========================================= */

$("editApplication").addEventListener("click", () => {
  $("reviewSection").classList.add("hidden");
  $("paymentSection").classList.add("hidden");
  $("applicationStage").classList.remove("hidden");

  setProgress(1);

  $("applicationStage").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   STAGE 2 -> STAGE 3
========================================= */

$("continueToPayment").addEventListener("click", () => {
  if (!$("confirmAccuracy").checked) {
    alert(getText("confirmationError"));
    return;
  }

  $("applicationStage").classList.add("hidden");
  $("reviewSection").classList.add("hidden");
  $("paymentSection").classList.remove("hidden");

  updatePaymentBreakdown();
  updateCurrencyCalculator();

  setProgress(3);

  $("paymentSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   PAYMENT PLAN
========================================= */

function getSelectedPlanNumber() {
  const selected = document.querySelector(
    'input[name="paymentPlan"]:checked'
  );

  return selected ? Number(selected.value) : 1;
}

function getSelectedPlan() {
  return PAYMENT_PLANS[getSelectedPlanNumber()];
}

function updatePaymentBreakdown() {
  const plan = getSelectedPlan();
  const breakdown = $("paymentBreakdown");

  if (!breakdown) return;

  const rows = [];

  rows.push(`
    <div class="breakdown-row">
      <span>${getText("planTotal")}</span>
      <strong>${formatGBP(TOTAL_FEE)}</strong>
    </div>
  `);

  rows.push(`
    <div class="breakdown-row">
      <span>${getText("planCount")}</span>
      <strong>${plan.count}</strong>
    </div>
  `);

  rows.push(`
    <div class="breakdown-row">
      <span>${getText("planEach")}</span>
      <strong>${formatGBP(plan.amount)}</strong>
    </div>
  `);

  breakdown.innerHTML = rows.join("");

  updateCurrencyCalculator();
}

document.querySelectorAll('input[name="paymentPlan"]').forEach((radio) => {
  radio.addEventListener("change", updatePaymentBreakdown);
});

/* =========================================
   GBP -> BRL CALCULATOR
========================================= */

function updateCurrencyCalculator() {
  const rateInput = $("exchangeRate");

  if (!rateInput) return;

  const rate = Number(rateInput.value);

  if (!Number.isFinite(rate) || rate <= 0) {
    $("totalBRL").textContent = "—";
    $("installmentBRL").textContent = "—";
    return;
  }

  const plan = getSelectedPlan();

  const totalInBRL = TOTAL_FEE * rate;
  const instalmentInBRL = plan.amount * rate;

  $("totalGBP").textContent = formatGBP(TOTAL_FEE);
  $("installmentGBP").textContent = formatGBP(plan.amount);

  $("totalBRL").textContent = formatBRL(totalInBRL);
  $("installmentBRL").textContent = formatBRL(instalmentInBRL);
}

$("exchangeRate").addEventListener("input", updateCurrencyCalculator);

/* =========================================
   BACK TO REVIEW
========================================= */

$("backToReview").addEventListener("click", () => {
  $("paymentSection").classList.add("hidden");
  $("reviewSection").classList.remove("hidden");
  $("applicationStage").classList.add("hidden");

  setProgress(2);

  $("reviewSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   CONTACT AGENT
========================================= */

function buildAgentEmail() {
  const data = getApplicationData();
  const plan = getSelectedPlan();
  const rate = Number($("exchangeRate").value);

  const subject =
    getText("emailSubject") + " - " + currentReference;

  const body = [
    getText("emailGreeting"),
    "",
    getText("emailIntro"),
    "",
    getText("emailReference") + ": " + currentReference,
    getText("emailApplicant") + ": " + data.fullName,
    getText("emailReply") + ": " + data.email,
    getText("emailPhone") + ": " + data.phone,
    "",
    getText("emailPlan") + ": " + plan.count,
    getText("emailAmount") + ": " + formatGBP(plan.amount),
    getText("emailTotal") + ": " + formatGBP(TOTAL_FEE),
    getText("emailRate") + ": 1 GBP = " + rate + " BRL",
    "",
    getText("emailOutro"),
    "",
    getText("emailSendReminder")
  ];

  return {
    subject,
    body: body.join("\n")
  };
}

$("contactAgent").addEventListener("click", () => {
  const rate = Number($("exchangeRate").value);

  if (!Number.isFinite(rate) || rate <= 0) {
    alert(getText("rateError"));
    $("exchangeRate").focus();
    return;
  }

  if (!currentReference) {
    currentReference = makeReference();
  }

  const email = buildAgentEmail();

  const mailto =
    "mailto:" + encodeURIComponent(CONTACT_EMAIL) +
    "?subject=" + encodeURIComponent(email.subject) +
    "&body=" + encodeURIComponent(email.body);

  /*
    The mailto link opens the applicant's email application.
    The applicant must press Send themselves.
    This website does not send the email automatically.
  */

  try {
    window.location.href = mailto;
  } catch (error) {
    alert(getText("emailError"));
  }
});

/* =========================================
   INITIAL PAGE STATE
========================================= */

function initialiseWebsite() {
  // Keep later stages hidden when the page first loads.
  $("applicationStage").classList.remove("hidden");
  $("reviewSection").classList.add("hidden");
  $("paymentSection").classList.add("hidden");

  $("currentYear").textContent = new Date().getFullYear();

  setProgress(1);

  updatePaymentBreakdown();
  updateCurrencyCalculator();

  setLanguage("en");
}

initialiseWebsite();