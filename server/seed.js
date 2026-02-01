const mongoose = require('mongoose');
require('dotenv').config();

const Scheme = require('./models/Scheme');

const schemes = [
  {
    schemeId: 'pm-kisan',
    name: 'PM-KISAN Samman Nidhi',
    nameHi: 'पीएम-किसान सम्मान निधि',
    nameTa: 'பிஎம்-கிசான் சம்மான் நிதி',
    category: 'Agriculture',
    department: 'Ministry of Agriculture & Farmers Welfare',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय',
    departmentTa: 'விவசாயம் மற்றும் விவசாயிகள் நலத்துறை அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Income support of Rs. 6,000 per year to all landholding farmer families in the country in three equal installments.',
    descriptionHi: 'देश के सभी भूमिधारक किसान परिवारों को तीन समान किस्तों में प्रति वर्ष 6,000 रुपये की आय सहायता।',
    descriptionTa: 'நாட்டில் உள்ள அனைத்து நிலம் வைத்திருக்கும் விவசாயிகளுக்கு ஆண்டுக்கு ரூ.6,000 வருமான உதவி மூன்று சம தவணைகளில்.',
    benefits: 'Rs. 6,000 per year in three installments of Rs. 2,000 each, directly transferred to bank account.',
    benefitsHi: 'प्रत्येक 2,000 रुपये की तीन किस्तों में प्रति वर्ष 6,000 रुपये, सीधे बैंक खाते में हस्तांतरित।',
    benefitsTa: 'ஆண்டுக்கு ரூ.6,000, ரூ.2,000 வீதம் மூன்று தவணைகளில், நேரடியாக வங்கிக் கணக்கில் செலுத்தப்படும்.',
    iconType: 'agriculture',
    benefitScore: 80,
    monetaryBenefit: 6000,
    incomeThreshold: 0,
    eligibilityRules: [
      { field: 'occupation', operator: 'eq', value: 'farmer', description: 'Must be a farmer', descriptionHi: 'किसान होना चाहिए', descriptionTa: 'விவசாயியாக இருக்க வேண்டும்' },
      { field: 'incomeSlab', operator: 'lte', value: 'above-8l', description: 'No strict income limit', descriptionHi: 'कोई सख्त आय सीमा नहीं', descriptionTa: 'கடுமையான வருமான வரம்பு இல்லை' }
    ],
    requiredDocuments: [
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் अட்டை', description: 'For identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center', timeRequired: '15 days' },
      { name: 'Land Records', nameHi: 'भूमि रिकॉर्ड', nameTa: 'நில பதிவுகள்', description: 'To verify land ownership', issuingAuthority: 'Revenue Department', howToObtain: 'Apply at tehsil office or online land records portal', timeRequired: '30 days' },
      { name: 'Bank Passbook', nameHi: 'बैंक पासबुक', nameTa: 'வங்கி பாஸ்புக்', description: 'For direct benefit transfer', issuingAuthority: 'Your Bank', howToObtain: 'Open account at any nationalized bank', timeRequired: '7 days' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit the PM-KISAN portal', instructionHi: 'पीएम-किसान पोर्टल पर जाएं', instructionTa: 'பிஎம்-கிசான் போர்ட்டலுக்குச் செல்லவும்', hint: 'Click on "New Farmer Registration"' },
      { stepNumber: 2, instruction: 'Enter Aadhaar number and State', instructionHi: 'आधार नंबर और राज्य दर्ज करें', instructionTa: 'ஆதார் எண் மற்றும் மாநிலத்தை உள்ளிடவும்', hint: 'Fill the registration form carefully' },
      { stepNumber: 3, instruction: 'Fill land details and bank account', instructionHi: 'भूमि विवरण और बैंक खाता भरें', instructionTa: 'நில விவரங்கள் மற்றும் வங்கி கணக்கை நிரப்பவும்', hint: 'Ensure bank account is linked to Aadhaar' },
      { stepNumber: 4, instruction: 'Submit and note registration number', instructionHi: 'जमा करें और पंजीकरण संख्या नोट करें', instructionTa: 'சமர்ப்பித்து பதிவு எண்ணை குறிக்கவும்', hint: 'Save the registration number for tracking' }
    ],
    officialPortalLink: 'https://pmkisan.gov.in/'
  },
  {
    schemeId: 'pmay-urban',
    name: 'Pradhan Mantri Awas Yojana (Urban)',
    nameHi: 'प्रधानमंत्री आवास योजना (शहरी)',
    nameTa: 'பிரதான் மந்திரி ஆவாஸ் யோஜனா (நகர்ப்புற)',
    category: 'Housing',
    department: 'Ministry of Housing and Urban Affairs',
    departmentHi: 'आवास और शहरी कार्य मंत्रालय',
    departmentTa: 'வீட்டுவசதி மற்றும் நகர்ப்புற விவகாரங்கள் அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Housing for All mission providing affordable housing to urban poor with interest subsidy on home loans.',
    descriptionHi: 'शहरी गरीबों को गृह ऋण पर ब्याज सब्सिडी के साथ किफायती आवास प्रदान करने वाला सबके लिए आवास मिशन।',
    descriptionTa: 'வீட்டுக் கடன்களுக்கு வட்டி மானியத்துடன் நகர்ப்புற ஏழைகளுக்கு மலிவு விலை வீடுகளை வழங்கும் அனைவருக்கும் வீடு திட்டம்.',
    benefits: 'Interest subsidy up to Rs. 2.67 lakh on home loans. Subsidy ranges from 3% to 6.5% based on income category.',
    benefitsHi: 'गृह ऋण पर 2.67 लाख रुपये तक की ब्याज सब्सिडी। आय श्रेणी के आधार पर 3% से 6.5% तक सब्सिडी।',
    benefitsTa: 'வீட்டுக் கடன்களில் ரூ.2.67 லட்சம் வரை வட்டி மானியம். வருமான வகையின் அடிப்படையில் 3% முதல் 6.5% வரை மானியம்.',
    iconType: 'housing',
    eligibilityRules: [
      { field: 'incomeSlab', operator: 'lte', value: '5l-8l', description: 'Annual income should be up to Rs. 8 lakh', descriptionHi: 'वार्षिक आय 8 लाख रुपये तक होनी चाहिए', descriptionTa: 'ஆண்டு வருமானம் ரூ.8 லட்சத்திற்குள் இருக்க வேண்டும்' },
      { field: 'category', operator: 'in', value: ['General', 'SC', 'ST', 'OBC', 'EWS'], description: 'Open to all categories', descriptionHi: 'सभी श्रेणियों के लिए खुला', descriptionTa: 'அனைத்து பிரிவினருக்கும் திறந்தது' }
    ],
    requiredDocuments: [
      { name: 'Income Certificate', nameHi: 'आय प्रमाण पत्र', nameTa: 'வருமானச் சான்றிதழ்', description: 'To verify annual household income', issuingAuthority: 'Tehsildar/Revenue Department', howToObtain: 'Apply at tehsil office with proof of income' },
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center' },
      { name: 'Property Documents', nameHi: 'संपत्ति दस्तावेज', nameTa: 'சொத்து ஆவணங்கள்', description: 'If applying for enhancement/construction', issuingAuthority: 'Sub-Registrar Office', howToObtain: 'Get property registered at local sub-registrar' },
      { name: 'Bank Statement', nameHi: 'बैंक स्टेटमेंट', nameTa: 'வங்கி அறிக்கை', description: 'Last 6 months for loan eligibility', issuingAuthority: 'Your Bank', howToObtain: 'Request from your bank branch or download from net banking' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit PMAY Urban portal or nearest CSC', instructionHi: 'PMAY शहरी पोर्टल या निकटतम CSC पर जाएं', instructionTa: 'PMAY நகர்ப்புற போர்ட்டல் அல்லது அருகிலுள்ள CSC-க்குச் செல்லவும்', hint: 'Click on "Citizen Assessment" option' },
      { stepNumber: 2, instruction: 'Select applicable component (CLSS/AHP/BLC/ISSR)', instructionHi: 'लागू घटक चुनें', instructionTa: 'பொருந்தும் கூறுகளைத் தேர்ந்தெடுக்கவும்', hint: 'CLSS for home loan subsidy' },
      { stepNumber: 3, instruction: 'Enter Aadhaar and family details', instructionHi: 'आधार और परिवार विवरण दर्ज करें', instructionTa: 'ஆதார் மற்றும் குடும்ப விவரங்களை உள்ளிடவும்', hint: 'Ensure no family member owns a pucca house' },
      { stepNumber: 4, instruction: 'Submit application and track status', instructionHi: 'आवेदन जमा करें और स्थिति ट्रैक करें', instructionTa: 'விண்ணப்பத்தை சமர்ப்பித்து நிலையைக் கண்காணிக்கவும்', hint: 'Note down application ID for future reference' }
    ],
    officialPortalLink: 'https://pmaymis.gov.in/'
  },
  {
    schemeId: 'nsp-scholarship',
    name: 'National Scholarship Portal - Post Matric',
    nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल - पोस्ट मैट्रिक',
    nameTa: 'தேசிய உதவித்தொகை போர்ட்டல் - பிந்தைய மெட்ரிக்',
    category: 'Education',
    department: 'Ministry of Social Justice and Empowerment',
    departmentHi: 'सामाजिक न्याय और अधिकारिता मंत्रालय',
    departmentTa: 'சமூக நீதி மற்றும் அதிகாரமளிப்பு அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Scholarship for SC/ST/OBC/Minority students pursuing post-matriculation studies to meet educational expenses.',
    descriptionHi: 'शैक्षिक खर्चों को पूरा करने के लिए मैट्रिक के बाद की पढ़ाई करने वाले SC/ST/OBC/अल्पसंख्यक छात्रों के लिए छात्रवृत्ति।',
    descriptionTa: 'கல்விச் செலவுகளை சமாளிக்க மெட்ரிக் பிந்தைய படிப்பைத் தொடரும் SC/ST/OBC/சிறுபான்மை மாணவர்களுக்கான உதவித்தொகை.',
    benefits: 'Covers maintenance allowance, tuition fees, and other educational expenses. Amount varies by course and category.',
    benefitsHi: 'रखरखाव भत्ता, ट्यूशन फीस और अन्य शैक्षिक खर्चों को कवर करता है। राशि पाठ्यक्रम और श्रेणी के अनुसार भिन्न होती है।',
    benefitsTa: 'பராமரிப்பு படி, கல்விக் கட்டணம் மற்றும் பிற கல்விச் செலவுகளை உள்ளடக்கியது. படிப்பு மற்றும் பிரிவின் அடிப்படையில் தொகை மாறுபடும்.',
    iconType: 'education',
    eligibilityRules: [
      { field: 'occupation', operator: 'eq', value: 'student', description: 'Must be a student', descriptionHi: 'छात्र होना चाहिए', descriptionTa: 'மாணவராக இருக்க வேண்டும்' },
      { field: 'category', operator: 'in', value: ['SC', 'ST', 'OBC'], description: 'Must belong to SC/ST/OBC category', descriptionHi: 'SC/ST/OBC श्रेणी से होना चाहिए', descriptionTa: 'SC/ST/OBC பிரிவைச் சேர்ந்தவராக இருக்க வேண்டும்' },
      { field: 'incomeSlab', operator: 'lte', value: '2.5l-5l', description: 'Annual family income up to Rs. 2.5 lakh', descriptionHi: 'वार्षिक पारिवारिक आय 2.5 लाख रुपये तक', descriptionTa: 'ஆண்டு குடும்ப வருமானம் ரூ.2.5 லட்சத்திற்குள்' }
    ],
    requiredDocuments: [
      { name: 'Caste Certificate', nameHi: 'जाति प्रमाण पत्र', nameTa: 'சாதிச் சான்றிதழ்', description: 'To verify SC/ST/OBC category', issuingAuthority: 'Tehsildar/SDM', howToObtain: 'Apply at tehsil office with required proofs' },
      { name: 'Income Certificate', nameHi: 'आय प्रमाण पत्र', nameTa: 'வருமானச் சான்றிதழ்', description: 'To verify family income', issuingAuthority: 'Tehsildar', howToObtain: 'Apply at tehsil office with income proof' },
      { name: 'Previous Year Marksheet', nameHi: 'पिछले वर्ष की मार्कशीट', nameTa: 'முந்தைய ஆண்டு மதிப்பெண் பட்டியல்', description: 'To verify academic qualification', issuingAuthority: 'Previous School/College', howToObtain: 'Collect from your previous institution' },
      { name: 'Bank Account Details', nameHi: 'बैंक खाता विवरण', nameTa: 'வங்கி கணக்கு விவரங்கள்', description: 'For scholarship disbursement', issuingAuthority: 'Your Bank', howToObtain: 'Account should be in student\'s name, linked with Aadhaar' },
      { name: 'Bonafide Certificate', nameHi: 'बोनाफाइड प्रमाण पत्र', nameTa: 'போனாஃபைட் சான்றிதழ்', description: 'To verify current enrollment', issuingAuthority: 'Current Institution', howToObtain: 'Request from your college/university' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Register on National Scholarship Portal', instructionHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें', instructionTa: 'தேசிய உதவித்தொகை போர்ட்டலில் பதிவு செய்யவும்', hint: 'Click on "New Registration" and create account' },
      { stepNumber: 2, instruction: 'Login and fill application form', instructionHi: 'लॉगिन करें और आवेदन फॉर्म भरें', instructionTa: 'உள்நுழைந்து விண்ணப்பப் படிவத்தை நிரப்பவும்', hint: 'Fill personal, academic, and bank details' },
      { stepNumber: 3, instruction: 'Upload required documents', instructionHi: 'आवश्यक दस्तावेज अपलोड करें', instructionTa: 'தேவையான ஆவணங்களை பதிவேற்றவும்', hint: 'Ensure documents are clear and within size limit' },
      { stepNumber: 4, instruction: 'Submit and get verified by institute', instructionHi: 'जमा करें और संस्थान से सत्यापित कराएं', instructionTa: 'சமர்ப்பித்து நிறுவனத்தால் சரிபார்க்கப்படவும்', hint: 'Track application status regularly' }
    ],
    officialPortalLink: 'https://scholarships.gov.in/'
  },
  {
    schemeId: 'ayushman-bharat',
    name: 'Ayushman Bharat - PMJAY',
    nameHi: 'आयुष्मान भारत - पीएमजेएवाई',
    nameTa: 'ஆயுஷ்மான் பாரத் - பிஎம்ஜேஏஒய்',
    category: 'Healthcare',
    department: 'Ministry of Health and Family Welfare',
    departmentHi: 'स्वास्थ्य और परिवार कल्याण मंत्रालय',
    departmentTa: 'சுகாதாரம் மற்றும் குடும்ப நலத்துறை அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'World\'s largest health insurance scheme providing Rs. 5 lakh coverage per family per year for secondary and tertiary hospitalization.',
    descriptionHi: 'दुनिया की सबसे बड़ी स्वास्थ्य बीमा योजना जो द्वितीयक और तृतीयक अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष 5 लाख रुपये का कवरेज प्रदान करती है।',
    descriptionTa: 'இரண்டாம் நிலை மற்றும் மூன்றாம் நிலை மருத்துவமனை சேர்க்கைக்கு குடும்பத்திற்கு ஆண்டுக்கு ரூ.5 லட்சம் காப்பீடு வழங்கும் உலகின் மிகப்பெரிய சுகாதார காப்பீட்டுத் திட்டம்.',
    benefits: 'Rs. 5 lakh health coverage per family per year. Cashless treatment at empaneled hospitals. Covers pre and post hospitalization expenses.',
    benefitsHi: 'प्रति परिवार प्रति वर्ष 5 लाख रुपये का स्वास्थ्य कवरेज। पैनलबद्ध अस्पतालों में कैशलेस उपचार। अस्पताल में भर्ती से पहले और बाद के खर्चों को कवर करता है।',
    benefitsTa: 'குடும்பத்திற்கு ஆண்டுக்கு ரூ.5 லட்சம் சுகாதார காப்பீடு. பட்டியலிடப்பட்ட மருத்துவமனைகளில் பணமில்லா சிகிச்சை. மருத்துவமனை சேர்க்கைக்கு முன் மற்றும் பின் செலவுகளை உள்ளடக்கியது.',
    iconType: 'healthcare',
    benefitScore: 95,
    monetaryBenefit: 500000,
    incomeThreshold: 500000,
    eligibilityRules: [
      { field: 'incomeSlab', operator: 'lte', value: '2.5l-5l', description: 'Must belong to economically weaker section', descriptionHi: 'आर्थिक रूप से कमजोर वर्ग से होना चाहिए', descriptionTa: 'பொருளாதாரத்தில் பின்தங்கிய பிரிவைச் சேர்ந்தவராக இருக்க வேண்டும்' },
      { field: 'category', operator: 'in', value: ['General', 'SC', 'ST', 'OBC', 'EWS'], description: 'Open to all categories if income criteria met', descriptionHi: 'आय मानदंड पूरा होने पर सभी श्रेणियों के लिए खुला', descriptionTa: 'வருமான அளவுகோல் பூர்த்தியானால் அனைத்து பிரிவினருக்கும் திறந்தது' }
    ],
    requiredDocuments: [
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity verification and e-KYC', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center', timeRequired: '15 days' },
      { name: 'Ration Card', nameHi: 'राशन कार्ड', nameTa: 'ரேஷன் அட்டை', description: 'To verify SECC database inclusion', issuingAuthority: 'Food & Civil Supplies Dept', howToObtain: 'Apply at local ration office or online', timeRequired: '30 days' },
      { name: 'PMJAY Card/E-Card', nameHi: 'पीएमजेएवाई कार्ड/ई-कार्ड', nameTa: 'பிஎம்ஜேஏஒய் அட்டை/இ-அட்டை', description: 'Golden card for availing benefits', issuingAuthority: 'PMJAY', howToObtain: 'Generate at Ayushman Mitra or CSC centers', timeRequired: '1 day' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Check eligibility on PMJAY website or app', instructionHi: 'PMJAY वेबसाइट या ऐप पर पात्रता जांचें', instructionTa: 'PMJAY இணையதளம் அல்லது ஆப்பில் தகுதியை சரிபார்க்கவும்', hint: 'Enter mobile number or ration card number' },
      { stepNumber: 2, instruction: 'Visit nearest CSC or Ayushman Mitra', instructionHi: 'निकटतम CSC या आयुष्मान मित्र पर जाएं', instructionTa: 'அருகிலுள்ள CSC அல்லது ஆயுஷ்மான் மித்ரா-வை அணுகவும்', hint: 'Carry Aadhaar and ration card' },
      { stepNumber: 3, instruction: 'Complete e-KYC verification', instructionHi: 'ई-केवाईसी सत्यापन पूरा करें', instructionTa: 'இ-கேஒய்சி சரிபார்ப்பை முடிக்கவும்', hint: 'Biometric or OTP verification' },
      { stepNumber: 4, instruction: 'Collect Ayushman Card', instructionHi: 'आयुष्मान कार्ड प्राप्त करें', instructionTa: 'ஆயுஷ்மான் அட்டையை பெறவும்', hint: 'Card is generated instantly if eligible' }
    ],
    officialPortalLink: 'https://pmjay.gov.in/'
  },
  {
    schemeId: 'pmsby',
    name: 'Pradhan Mantri Suraksha Bima Yojana',
    nameHi: 'प्रधानमंत्री सुरक्षा बीमा योजना',
    nameTa: 'பிரதான் மந்திரி சுரக்ஷா பீமா யோஜனா',
    category: 'Insurance',
    department: 'Ministry of Finance',
    departmentHi: 'वित्त मंत्रालय',
    departmentTa: 'நிதி அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Accidental death and disability insurance cover of Rs. 2 lakh at a premium of just Rs. 20 per annum.',
    descriptionHi: 'केवल 20 रुपये प्रति वर्ष के प्रीमियम पर 2 लाख रुपये का दुर्घटना मृत्यु और विकलांगता बीमा कवर।',
    descriptionTa: 'ஆண்டுக்கு வெறும் ரூ.20 பிரீமியத்தில் ரூ.2 லட்சம் விபத்து மரணம் மற்றும் ஊனமுற்றோர் காப்பீடு.',
    benefits: 'Rs. 2 lakh for accidental death or total disability. Rs. 1 lakh for partial disability. Auto-debit from bank account.',
    benefitsHi: 'आकस्मिक मृत्यु या पूर्ण विकलांगता के लिए 2 लाख रुपये। आंशिक विकलांगता के लिए 1 लाख रुपये। बैंक खाते से ऑटो-डेबिट।',
    benefitsTa: 'விபத்து மரணம் அல்லது முழு ஊனத்திற்கு ரூ.2 லட்சம். பகுதி ஊனத்திற்கு ரூ.1 லட்சம். வங்கிக் கணக்கிலிருந்து தானியங்கி பற்று.',
    iconType: 'insurance',
    eligibilityRules: [
      { field: 'age', operator: 'gte', value: 18, description: 'Minimum age 18 years', descriptionHi: 'न्यूनतम आयु 18 वर्ष', descriptionTa: 'குறைந்தபட்ச வயது 18 ஆண்டுகள்' },
      { field: 'age', operator: 'lte', value: 70, description: 'Maximum age 70 years', descriptionHi: 'अधिकतम आयु 70 वर्ष', descriptionTa: 'அதிகபட்ச வயது 70 ஆண்டுகள்' }
    ],
    requiredDocuments: [
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity and address verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center' },
      { name: 'Savings Bank Account', nameHi: 'बचत बैंक खाता', nameTa: 'சேமிப்பு வங்கி கணக்கு', description: 'For premium auto-debit', issuingAuthority: 'Any Participating Bank', howToObtain: 'Open account at any nationalized or participating bank' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit your bank branch', instructionHi: 'अपनी बैंक शाखा पर जाएं', instructionTa: 'உங்கள் வங்கி கிளைக்குச் செல்லவும்', hint: 'Or use net banking/mobile banking' },
      { stepNumber: 2, instruction: 'Fill PMSBY enrollment form', instructionHi: 'PMSBY नामांकन फॉर्म भरें', instructionTa: 'PMSBY சேர்க்கை படிவத்தை நிரப்பவும்', hint: 'Provide nominee details' },
      { stepNumber: 3, instruction: 'Give auto-debit consent', instructionHi: 'ऑटो-डेबिट सहमति दें', instructionTa: 'தானியங்கி பற்று ஒப்புதல் அளிக்கவும்', hint: 'Premium deducted annually on 1st June' },
      { stepNumber: 4, instruction: 'Receive confirmation SMS', instructionHi: 'पुष्टि एसएमएस प्राप्त करें', instructionTa: 'உறுதி எஸ்எம்எஸ் பெறவும்', hint: 'Coverage starts from enrollment date' }
    ],
    officialPortalLink: 'https://www.jansuraksha.gov.in/'
  },
  {
    schemeId: 'pmuy',
    name: 'Pradhan Mantri Ujjwala Yojana',
    nameHi: 'प्रधानमंत्री उज्ज्वला योजना',
    nameTa: 'பிரதான் மந்திரி உஜ்வலா யோஜனா',
    category: 'Welfare',
    department: 'Ministry of Petroleum and Natural Gas',
    departmentHi: 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    departmentTa: 'பெட்ரோலியம் மற்றும் இயற்கை எரிவாயு அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Free LPG connections to women from BPL households to ensure clean cooking fuel access.',
    descriptionHi: 'स्वच्छ खाना पकाने के ईंधन की पहुंच सुनिश्चित करने के लिए बीपीएल परिवारों की महिलाओं को मुफ्त एलपीजी कनेक्शन।',
    descriptionTa: 'சுத்தமான சமையல் எரிபொருள் அணுகலை உறுதி செய்ய BPL குடும்பங்களைச் சேர்ந்த பெண்களுக்கு இலவச LPG இணைப்புகள்.',
    benefits: 'Free LPG connection with cylinder, regulator, and hose. Subsidy on refills. EMI option for first refill.',
    benefitsHi: 'सिलेंडर, रेगुलेटर और होज़ के साथ मुफ्त एलपीजी कनेक्शन। रिफिल पर सब्सिडी। पहली रिफिल के लिए ईएमआई विकल्प।',
    benefitsTa: 'சிலிண்டர், ரெகுலேட்டர் மற்றும் ஹோஸ் உடன் இலவச LPG இணைப்பு. ரீஃபில்களில் மானியம். முதல் ரீஃபில்லுக்கு EMI விருப்பம்.',
    iconType: 'welfare',
    eligibilityRules: [
      { field: 'gender', operator: 'eq', value: 'female', description: 'Applicant must be female', descriptionHi: 'आवेदक महिला होनी चाहिए', descriptionTa: 'விண்ணப்பதாரர் பெண்ணாக இருக்க வேண்டும்' },
      { field: 'incomeSlab', operator: 'lte', value: '1l-2.5l', description: 'Must belong to BPL household', descriptionHi: 'बीपीएल परिवार से होना चाहिए', descriptionTa: 'BPL குடும்பத்தைச் சேர்ந்தவராக இருக்க வேண்டும்' },
      { field: 'age', operator: 'gte', value: 18, description: 'Minimum age 18 years', descriptionHi: 'न्यूनतम आयु 18 वर्ष', descriptionTa: 'குறைந்தபட்ச வயது 18 ஆண்டுகள்' }
    ],
    requiredDocuments: [
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center' },
      { name: 'BPL Ration Card', nameHi: 'बीपीएल राशन कार्ड', nameTa: 'BPL ரேஷன் அட்டை', description: 'To verify BPL status', issuingAuthority: 'Food & Civil Supplies Dept', howToObtain: 'Apply at local ration office' },
      { name: 'Bank Account Passbook', nameHi: 'बैंक पासबुक', nameTa: 'வங்கி பாஸ்புக்', description: 'For subsidy transfer', issuingAuthority: 'Your Bank', howToObtain: 'Jan Dhan account preferred' },
      { name: 'Passport Size Photo', nameHi: 'पासपोर्ट साइज फोटो', nameTa: 'பாஸ்போர்ட் அளவு புகைப்படம்', description: 'Recent photograph for application', issuingAuthority: 'Any Photo Studio', howToObtain: 'Get recent photos clicked' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit nearest LPG distributor', instructionHi: 'निकटतम एलपीजी वितरक पर जाएं', instructionTa: 'அருகிலுள்ள LPG விநியோகஸ்தரை அணுகவும்', hint: 'Find distributors on Ujjwala website' },
      { stepNumber: 2, instruction: 'Submit application form with documents', instructionHi: 'दस्तावेजों के साथ आवेदन फॉर्म जमा करें', instructionTa: 'ஆவணங்களுடன் விண்ணப்பப் படிவத்தை சமர்ப்பிக்கவும்', hint: 'KYC form available at distributor' },
      { stepNumber: 3, instruction: 'Verification by distributor', instructionHi: 'वितरक द्वारा सत्यापन', instructionTa: 'விநியோகஸ்தரால் சரிபார்ப்பு', hint: 'Physical verification may be done' },
      { stepNumber: 4, instruction: 'Receive LPG connection', instructionHi: 'एलपीजी कनेक्शन प्राप्त करें', instructionTa: 'LPG இணைப்பைப் பெறவும்', hint: 'Installation done at your home' }
    ],
    officialPortalLink: 'https://www.pmuy.gov.in/'
  },
  {
    schemeId: 'pmkvy',
    name: 'Pradhan Mantri Kaushal Vikas Yojana',
    nameHi: 'प्रधानमंत्री कौशल विकास योजना',
    nameTa: 'பிரதான் மந்திரி கௌஷல் விகாஸ் யோஜனா',
    category: 'Skill Development',
    department: 'Ministry of Skill Development and Entrepreneurship',
    departmentHi: 'कौशल विकास और उद्यमिता मंत्रालय',
    departmentTa: 'திறன் மேம்பாடு மற்றும் தொழில் முனைவு அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Free skill development training and certification to enhance employability of youth.',
    descriptionHi: 'युवाओं की रोजगार क्षमता बढ़ाने के लिए मुफ्त कौशल विकास प्रशिक्षण और प्रमाणन।',
    descriptionTa: 'இளைஞர்களின் வேலைவாய்ப்பை மேம்படுத்த இலவச திறன் மேம்பாட்டு பயிற்சி மற்றும் சான்றிதழ்.',
    benefits: 'Free training in various skills. Government certification. Placement assistance. Rs. 500 reward on successful certification.',
    benefitsHi: 'विभिन्न कौशलों में मुफ्त प्रशिक्षण। सरकारी प्रमाणन। प्लेसमेंट सहायता। सफल प्रमाणन पर 500 रुपये का इनाम।',
    benefitsTa: 'பல்வேறு திறன்களில் இலவச பயிற்சி. அரசு சான்றிதழ். வேலை வாய்ப்பு உதவி. வெற்றிகரமான சான்றிதழுக்கு ரூ.500 வெகுமதி.',
    iconType: 'skill',
    eligibilityRules: [
      { field: 'age', operator: 'gte', value: 15, description: 'Minimum age 15 years', descriptionHi: 'न्यूनतम आयु 15 वर्ष', descriptionTa: 'குறைந்தபட்ச வயது 15 ஆண்டுகள்' },
      { field: 'age', operator: 'lte', value: 45, description: 'Maximum age 45 years', descriptionHi: 'अधिकतम आयु 45 वर्ष', descriptionTa: 'அதிகபட்ச வயது 45 ஆண்டுகள்' },
      { field: 'occupation', operator: 'in', value: ['student', 'unemployed'], description: 'Should be a student or unemployed youth', descriptionHi: 'छात्र या बेरोजगार युवा होना चाहिए', descriptionTa: 'மாணவர் அல்லது வேலையில்லா இளைஞராக இருக்க வேண்டும்' }
    ],
    requiredDocuments: [
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit nearest Aadhaar enrollment center' },
      { name: 'Educational Certificate', nameHi: 'शैक्षिक प्रमाण पत्र', nameTa: 'கல்விச் சான்றிதழ்', description: 'Highest qualification proof', issuingAuthority: 'School/College', howToObtain: 'Collect from your educational institution' },
      { name: 'Bank Account Details', nameHi: 'बैंक खाता विवरण', nameTa: 'வங்கி கணக்கு விவரங்கள்', description: 'For reward disbursement', issuingAuthority: 'Your Bank', howToObtain: 'Open account linked with Aadhaar' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit PMKVY portal or Skill India website', instructionHi: 'PMKVY पोर्टल या स्किल इंडिया वेबसाइट पर जाएं', instructionTa: 'PMKVY போர்ட்டல் அல்லது ஸ்கில் இந்தியா இணையதளத்திற்குச் செல்லவும்', hint: 'Search for training centers near you' },
      { stepNumber: 2, instruction: 'Select desired skill course', instructionHi: 'इच्छित कौशल पाठ्यक्रम चुनें', instructionTa: 'விரும்பிய திறன் பாடத்தைத் தேர்ந்தெடுக்கவும்', hint: 'Choose from 300+ job roles' },
      { stepNumber: 3, instruction: 'Enroll at nearest training center', instructionHi: 'निकटतम प्रशिक्षण केंद्र में नामांकन करें', instructionTa: 'அருகிலுள்ள பயிற்சி மையத்தில் சேரவும்', hint: 'Carry documents for enrollment' },
      { stepNumber: 4, instruction: 'Complete training and assessment', instructionHi: 'प्रशिक्षण और मूल्यांकन पूरा करें', instructionTa: 'பயிற்சி மற்றும் மதிப்பீட்டை முடிக்கவும்', hint: 'Receive certificate on passing assessment' }
    ],
    officialPortalLink: 'https://www.pmkvyofficial.org/'
  },
  {
    schemeId: 'sukanya-samriddhi',
    name: 'Sukanya Samriddhi Yojana',
    nameHi: 'सुकन्या समृद्धि योजना',
    nameTa: 'சுகன்யா சம்ரிதி யோஜனா',
    category: 'Savings',
    department: 'Ministry of Finance',
    departmentHi: 'वित्त मंत्रालय',
    departmentTa: 'நிதி அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Savings scheme for girl child offering high interest rate with tax benefits under Beti Bachao Beti Padhao.',
    descriptionHi: 'बेटी बचाओ बेटी पढ़ाओ के तहत कर लाभ के साथ उच्च ब्याज दर प्रदान करने वाली बालिका के लिए बचत योजना।',
    descriptionTa: 'பெட்டி பச்சாவோ பெட்டி படாவோ திட்டத்தின் கீழ் வரி சலுகைகளுடன் அதிக வட்டி விகிதம் வழங்கும் பெண் குழந்தைகளுக்கான சேமிப்புத் திட்டம்.',
    benefits: 'Interest rate of 8.2% p.a. (highest among small savings). Tax deduction under 80C. Maturity amount tax-free.',
    benefitsHi: '8.2% प्रति वर्ष की ब्याज दर (लघु बचत में सबसे अधिक)। 80C के तहत कर कटौती। परिपक्वता राशि कर-मुक्त।',
    benefitsTa: 'ஆண்டுக்கு 8.2% வட்டி விகிதம் (சிறு சேமிப்பில் அதிகபட்சம்). 80C கீழ் வரி விலக்கு. முதிர்வு தொகை வரி இல்லாதது.',
    iconType: 'savings',
    eligibilityRules: [
      { field: 'gender', operator: 'eq', value: 'female', description: 'Account is for girl child only', descriptionHi: 'खाता केवल बालिका के लिए है', descriptionTa: 'கணக்கு பெண் குழந்தைக்கு மட்டுமே' },
      { field: 'age', operator: 'lte', value: 10, description: 'Girl child must be below 10 years', descriptionHi: 'बालिका की आयु 10 वर्ष से कम होनी चाहिए', descriptionTa: 'பெண் குழந்தையின் வயது 10 ஆண்டுகளுக்கு குறைவாக இருக்க வேண்டும்' }
    ],
    requiredDocuments: [
      { name: 'Birth Certificate of Girl Child', nameHi: 'बालिका का जन्म प्रमाण पत्र', nameTa: 'பெண் குழந்தையின் பிறப்புச் சான்றிதழ்', description: 'To verify age of girl child', issuingAuthority: 'Municipal Corporation/Gram Panchayat', howToObtain: 'Apply at birth registration office' },
      { name: 'Parent/Guardian ID Proof', nameHi: 'माता-पिता/अभिभावक पहचान प्रमाण', nameTa: 'பெற்றோர்/பாதுகாவலர் அடையாள ஆதாரம்', description: 'Aadhaar/Voter ID/Passport of parent', issuingAuthority: 'UIDAI/ECI/Passport Office', howToObtain: 'Use existing ID documents' },
      { name: 'Address Proof', nameHi: 'पता प्रमाण', nameTa: 'முகவரி ஆதாரம்', description: 'Current residential address proof', issuingAuthority: 'Various', howToObtain: 'Aadhaar/utility bills/bank statement' },
      { name: 'Passport Size Photos', nameHi: 'पासपोर्ट साइज फोटो', nameTa: 'பாஸ்போர்ட் அளவு புகைப்படங்கள்', description: 'Photos of girl child and parent', issuingAuthority: 'Any Photo Studio', howToObtain: 'Get recent photos' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit Post Office or authorized bank', instructionHi: 'डाकघर या अधिकृत बैंक जाएं', instructionTa: 'தபால் நிலையம் அல்லது அங்கீகரிக்கப்பட்ட வங்கிக்குச் செல்லவும்', hint: 'Public sector banks also offer this' },
      { stepNumber: 2, instruction: 'Fill account opening form', instructionHi: 'खाता खोलने का फॉर्म भरें', instructionTa: 'கணக்கு திறக்கும் படிவத்தை நிரப்பவும்', hint: 'Form available at counter' },
      { stepNumber: 3, instruction: 'Submit documents and initial deposit', instructionHi: 'दस्तावेज और प्रारंभिक जमा राशि जमा करें', instructionTa: 'ஆவணங்களையும் ஆரம்ப வைப்புத்தொகையையும் சமர்ப்பிக்கவும்', hint: 'Minimum Rs. 250 deposit required' },
      { stepNumber: 4, instruction: 'Receive passbook', instructionHi: 'पासबुक प्राप्त करें', instructionTa: 'பாஸ்புக் பெறவும்', hint: 'Keep passbook safe for future transactions' }
    ],
    officialPortalLink: 'https://www.indiapost.gov.in/'
  },
  {
    schemeId: 'mudra-loan',
    name: 'Pradhan Mantri MUDRA Yojana',
    nameHi: 'प्रधानमंत्री मुद्रा योजना',
    nameTa: 'பிரதான் மந்திரி முத்ரா யோஜனா',
    category: 'Business',
    department: 'Ministry of Finance',
    departmentHi: 'वित्त मंत्रालय',
    departmentTa: 'நிதி அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Collateral-free loans up to Rs. 10 lakh to micro and small enterprises for business expansion.',
    descriptionHi: 'व्यापार विस्तार के लिए सूक्ष्म और लघु उद्यमों को 10 लाख रुपये तक का संपार्श्विक-मुक्त ऋण।',
    descriptionTa: 'வணிக விரிவாக்கத்திற்காக நுண் மற்றும் சிறு நிறுவனங்களுக்கு ரூ.10 லட்சம் வரை பிணையமில்லா கடன்.',
    benefits: 'Shishu: Up to Rs. 50,000. Kishore: Rs. 50,000 to Rs. 5 lakh. Tarun: Rs. 5 lakh to Rs. 10 lakh. No collateral required.',
    benefitsHi: 'शिशु: 50,000 रुपये तक। किशोर: 50,000 से 5 लाख रुपये। तरुण: 5 लाख से 10 लाख रुपये। कोई संपार्श्विक आवश्यक नहीं।',
    benefitsTa: 'சிசு: ரூ.50,000 வரை. கிஷோர்: ரூ.50,000 முதல் ரூ.5 லட்சம். தருண்: ரூ.5 லட்சம் முதல் ரூ.10 லட்சம். பிணை தேவையில்லை.',
    iconType: 'business',
    eligibilityRules: [
      { field: 'occupation', operator: 'eq', value: 'self-employed', description: 'Must be self-employed or want to start business', descriptionHi: 'स्व-रोजगार या व्यवसाय शुरू करना चाहते हों', descriptionTa: 'சுயதொழில் செய்பவராக இருக்க வேண்டும் அல்லது தொழில் தொடங்க விரும்ப வேண்டும்' },
      { field: 'age', operator: 'gte', value: 18, description: 'Minimum age 18 years', descriptionHi: 'न्यूनतम आयु 18 वर्ष', descriptionTa: 'குறைந்தபட்ச வயது 18 ஆண்டுகள்' }
    ],
    requiredDocuments: [
      { name: 'Identity Proof', nameHi: 'पहचान प्रमाण', nameTa: 'அடையாள ஆதாரம்', description: 'Aadhaar/Voter ID/PAN Card', issuingAuthority: 'UIDAI/ECI/Income Tax Dept', howToObtain: 'Use existing documents' },
      { name: 'Address Proof', nameHi: 'पता प्रमाण', nameTa: 'முகவரி ஆதாரம்', description: 'Utility bills/Aadhaar/Passport', issuingAuthority: 'Various', howToObtain: 'Recent utility bill or Aadhaar' },
      { name: 'Business Plan/Project Report', nameHi: 'व्यापार योजना/परियोजना रिपोर्ट', nameTa: 'வணிகத் திட்டம்/திட்ட அறிக்கை', description: 'For Kishore and Tarun categories', issuingAuthority: 'Self-prepared', howToObtain: 'Prepare detailed business plan' },
      { name: 'Proof of Business', nameHi: 'व्यवसाय का प्रमाण', nameTa: 'வணிக ஆதாரம்', description: 'Registration/License if existing business', issuingAuthority: 'Municipal/State Authorities', howToObtain: 'Get business registered if applicable' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit any bank/MFI/NBFC', instructionHi: 'किसी भी बैंक/MFI/NBFC पर जाएं', instructionTa: 'எந்த வங்கி/MFI/NBFC-க்கும் செல்லவும்', hint: 'Public sector banks preferred' },
      { stepNumber: 2, instruction: 'Fill MUDRA loan application', instructionHi: 'मुद्रा ऋण आवेदन भरें', instructionTa: 'முத்ரா கடன் விண்ணப்பத்தை நிரப்பவும்', hint: 'Select appropriate category' },
      { stepNumber: 3, instruction: 'Submit documents and business plan', instructionHi: 'दस्तावेज और व्यापार योजना जमा करें', instructionTa: 'ஆவணங்களையும் வணிகத் திட்டத்தையும் சமர்ப்பிக்கவும்', hint: 'Clear plan increases approval chances' },
      { stepNumber: 4, instruction: 'Loan sanctioned after verification', instructionHi: 'सत्यापन के बाद ऋण स्वीकृत', instructionTa: 'சரிபார்ப்புக்குப் பிறகு கடன் அனுமதிக்கப்படும்', hint: 'Processing time varies by bank' }
    ],
    officialPortalLink: 'https://www.mudra.org.in/'
  },
  {
    schemeId: 'disability-pension',
    name: 'Indira Gandhi National Disability Pension',
    nameHi: 'इंदिरा गांधी राष्ट्रीय विकलांगता पेंशन',
    nameTa: 'இந்திரா காந்தி தேசிய ஊனமுற்றோர் ஓய்வூதியம்',
    category: 'Social Security',
    department: 'Ministry of Rural Development',
    departmentHi: 'ग्रामीण विकास मंत्रालय',
    departmentTa: 'ஊரக வளர்ச்சி அமைச்சகம்',
    schemeLevel: 'Central',
    applicableStates: ['All'],
    description: 'Monthly pension for persons with severe or multiple disabilities from BPL families.',
    descriptionHi: 'बीपीएल परिवारों से गंभीर या बहु-विकलांग व्यक्तियों के लिए मासिक पेंशन।',
    descriptionTa: 'BPL குடும்பங்களைச் சேர்ந்த கடுமையான அல்லது பல ஊனமுள்ளவர்களுக்கு மாதாந்திர ஓய்வூதியம்.',
    benefits: 'Monthly pension of Rs. 300 from Central Government. States may add their contribution. Total can range Rs. 500-1500/month.',
    benefitsHi: 'केंद्र सरकार से 300 रुपये मासिक पेंशन। राज्य अपना योगदान जोड़ सकते हैं। कुल 500-1500 रुपये/माह हो सकता है।',
    benefitsTa: 'மத்திய அரசிடமிருந்து மாதாந்திர ரூ.300 ஓய்வூதியம். மாநிலங்கள் தங்கள் பங்களிப்பைச் சேர்க்கலாம். மொத்தம் ரூ.500-1500/மாதம் இருக்கலாம்.',
    iconType: 'disability',
    eligibilityRules: [
      { field: 'disability', operator: 'eq', value: true, description: 'Must have 80%+ disability', descriptionHi: '80%+ विकलांगता होनी चाहिए', descriptionTa: '80%+ ஊனம் இருக்க வேண்டும்' },
      { field: 'age', operator: 'gte', value: 18, description: 'Minimum age 18 years', descriptionHi: 'न्यूनतम आयु 18 वर्ष', descriptionTa: 'குறைந்தபட்ச வயது 18 ஆண்டுகள்' },
      { field: 'incomeSlab', operator: 'lte', value: '1l-2.5l', description: 'Must belong to BPL family', descriptionHi: 'बीपीएल परिवार से होना चाहिए', descriptionTa: 'BPL குடும்பத்தைச் சேர்ந்தவராக இருக்க வேண்டும்' }
    ],
    requiredDocuments: [
      { name: 'Disability Certificate', nameHi: 'विकलांगता प्रमाण पत्र', nameTa: 'ஊனமுற்றோர் சான்றிதழ்', description: 'Showing 80%+ disability', issuingAuthority: 'District Medical Board', howToObtain: 'Apply at government hospital' },
      { name: 'BPL Certificate/Ration Card', nameHi: 'बीपीएल प्रमाण पत्र/राशन कार्ड', nameTa: 'BPL சான்றிதழ்/ரேஷன் அட்டை', description: 'To verify BPL status', issuingAuthority: 'Block/Tehsil Office', howToObtain: 'Apply at block development office' },
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'For identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit Aadhaar enrollment center' },
      { name: 'Bank Account Details', nameHi: 'बैंक खाता विवरण', nameTa: 'வங்கி கணக்கு விவரங்கள்', description: 'For pension disbursement', issuingAuthority: 'Your Bank', howToObtain: 'Open account if not available' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit Block/Tehsil office or NSAP portal', instructionHi: 'ब्लॉक/तहसील कार्यालय या NSAP पोर्टल जाएं', instructionTa: 'பிளாக்/தாலுகா அலுவலகம் அல்லது NSAP போர்ட்டலுக்குச் செல்லவும்', hint: 'Some states have online application' },
      { stepNumber: 2, instruction: 'Fill pension application form', instructionHi: 'पेंशन आवेदन फॉर्म भरें', instructionTa: 'ஓய்வூதிய விண்ணப்பப் படிவத்தை நிரப்பவும்', hint: 'Get form from office or download' },
      { stepNumber: 3, instruction: 'Attach disability certificate and BPL proof', instructionHi: 'विकलांगता प्रमाण पत्र और BPL प्रमाण संलग्न करें', instructionTa: 'ஊனமுற்றோர் சான்றிதழ் மற்றும் BPL ஆதாரத்தை இணைக்கவும்', hint: 'Self-attested copies accepted' },
      { stepNumber: 4, instruction: 'Submit and collect acknowledgment', instructionHi: 'जमा करें और पावती प्राप्त करें', instructionTa: 'சமர்ப்பித்து ஒப்புகைச் சீட்டு பெறவும்', hint: 'Keep acknowledgment for tracking' }
    ],
    officialPortalLink: 'https://nsap.nic.in/'
  },
  {
    schemeId: 'tn-marriage-assistance',
    name: 'Tamil Nadu Marriage Assistance Scheme',
    nameHi: 'तमिलनाडु विवाह सहायता योजना',
    nameTa: 'தமிழ்நாடு திருமண உதவி திட்டம்',
    category: 'Welfare',
    department: 'Social Welfare Department, Tamil Nadu',
    departmentHi: 'समाज कल्याण विभाग, तमिलनाडु',
    departmentTa: 'சமூக நலத்துறை, தமிழ்நாடு',
    schemeLevel: 'State',
    applicableStates: ['Tamil Nadu'],
    description: 'Financial assistance for marriage of women from economically weaker sections in Tamil Nadu.',
    descriptionHi: 'तमिलनाडु में आर्थिक रूप से कमजोर वर्गों की महिलाओं के विवाह के लिए वित्तीय सहायता।',
    descriptionTa: 'தமிழ்நாட்டில் பொருளாதாரத்தில் பின்தங்கிய பிரிவைச் சேர்ந்த பெண்களின் திருமணத்திற்கு நிதி உதவி.',
    benefits: 'Rs. 25,000 cash + 8 gram gold for marriage. Additional benefits for differently-abled and destitute women.',
    benefitsHi: 'विवाह के लिए 25,000 रुपये नकद + 8 ग्राम सोना। विकलांग और निराश्रित महिलाओं के लिए अतिरिक्त लाभ।',
    benefitsTa: 'திருமணத்திற்கு ரூ.25,000 பணம் + 8 கிராம் தங்கம். மாற்றுத்திறனாளிகள் மற்றும் ஆதரவற்ற பெண்களுக்கு கூடுதல் சலுகைகள்.',
    iconType: 'welfare',
    eligibilityRules: [
      { field: 'state', operator: 'eq', value: 'Tamil Nadu', description: 'Must be resident of Tamil Nadu', descriptionHi: 'तमिलनाडु का निवासी होना चाहिए', descriptionTa: 'தமிழ்நாடு குடியிருப்பாளராக இருக்க வேண்டும்' },
      { field: 'gender', operator: 'eq', value: 'female', description: 'Applicant must be female', descriptionHi: 'आवेदक महिला होनी चाहिए', descriptionTa: 'விண்ணப்பதாரர் பெண்ணாக இருக்க வேண்டும்' },
      { field: 'incomeSlab', operator: 'lte', value: '2.5l-5l', description: 'Annual family income up to Rs. 72,000', descriptionHi: 'वार्षिक पारिवारिक आय 72,000 रुपये तक', descriptionTa: 'ஆண்டு குடும்ப வருமானம் ரூ.72,000 வரை' },
      { field: 'age', operator: 'gte', value: 18, description: 'Bride must be 18+ years', descriptionHi: 'दुल्हन की आयु 18+ वर्ष होनी चाहिए', descriptionTa: 'மணமகள் வயது 18+ ஆண்டுகள் இருக்க வேண்டும்' }
    ],
    requiredDocuments: [
      { name: 'Community Certificate', nameHi: 'समुदाय प्रमाण पत्र', nameTa: 'சமூகச் சான்றிதழ்', description: 'To verify community status', issuingAuthority: 'Tahsildar', howToObtain: 'Apply at taluk office' },
      { name: 'Income Certificate', nameHi: 'आय प्रमाण पत्र', nameTa: 'வருமானச் சான்றிதழ்', description: 'Family income proof', issuingAuthority: 'Tahsildar', howToObtain: 'Apply at taluk office with income proof' },
      { name: 'Educational Certificate', nameHi: 'शैक्षिक प्रमाण पत्र', nameTa: 'கல்விச் சான்றிதழ்', description: 'Proof of education', issuingAuthority: 'School/College', howToObtain: 'Collect from institution' },
      { name: 'Aadhaar Card', nameHi: 'आधार कार्ड', nameTa: 'ஆதார் அட்டை', description: 'Identity verification', issuingAuthority: 'UIDAI', howToObtain: 'Visit Aadhaar center' },
      { name: 'Bank Account Details', nameHi: 'बैंक खाता विवरण', nameTa: 'வங்கி கணக்கு விவரங்கள்', description: 'For benefit transfer', issuingAuthority: 'Your Bank', howToObtain: 'Account in bride\'s name' }
    ],
    applicationSteps: [
      { stepNumber: 1, instruction: 'Visit District Social Welfare Office', instructionHi: 'जिला समाज कल्याण कार्यालय जाएं', instructionTa: 'மாவட்ட சமூக நலன் அலுவலகத்திற்குச் செல்லவும்', hint: 'Or apply online via TN e-Sevai' },
      { stepNumber: 2, instruction: 'Fill application form', instructionHi: 'आवेदन फॉर्म भरें', instructionTa: 'விண்ணப்பப் படிவத்தை நிரப்பவும்', hint: 'Apply at least 40 days before marriage' },
      { stepNumber: 3, instruction: 'Submit documents for verification', instructionHi: 'सत्यापन के लिए दस्तावेज जमा करें', instructionTa: 'சரிபார்ப்புக்கு ஆவணங்களை சமர்ப்பிக்கவும்', hint: 'Original and copies required' },
      { stepNumber: 4, instruction: 'Collect gold and cash after approval', instructionHi: 'अनुमोदन के बाद सोना और नकद प्राप्त करें', instructionTa: 'அனுமதிக்குப் பிறகு தங்கம் மற்றும் பணத்தைப் பெறவும்', hint: 'Disbursement before marriage date' }
    ],
    officialPortalLink: 'https://www.tnsocialwelfare.tn.gov.in/'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/soochna-setu');
    console.log('Connected to MongoDB');

    await Scheme.deleteMany({});
    console.log('Cleared existing schemes');

    await Scheme.insertMany(schemes);
    console.log(`Inserted ${schemes.length} schemes`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
