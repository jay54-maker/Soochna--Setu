import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const INTENTS = {
  greeting: {
    patterns: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening', 'vanakkam'],
    responses: {
      en: "Hello! I'm your Scheme Assistant. I can help you with:\n\n- Finding schemes for you\n- Understanding eligibility\n- Required documents\n- Application process\n\nHow can I help you today?",
      hi: "नमस्ते! मैं आपका योजना सहायक हूं। मैं इनमें मदद कर सकता हूं:\n\n- आपके लिए योजनाएं खोजना\n- पात्रता समझना\n- आवश्यक दस्तावेज़\n- आवेदन प्रक्रिया\n\nआज मैं आपकी कैसे मदद कर सकता हूं?",
      ta: "வணக்கம்! நான் உங்கள் திட்ட உதவியாளர். நான் உதவ முடியும்:\n\n- உங்களுக்கான திட்டங்களைக் கண்டறிய\n- தகுதியைப் புரிந்துகொள்ள\n- தேவையான ஆவணங்கள்\n- விண்ணப்ப செயல்முறை\n\nஇன்று நான் எப்படி உதவ முடியும்?"
    }
  },
  eligibility: {
    patterns: ['eligibility', 'eligible', 'qualify', 'check eligibility', 'am i eligible', 'can i get', 'पात्रता', 'தகுதி'],
    responses: {
      en: "To check your eligibility for government schemes, please click on 'Check Eligibility' or go to the Eligibility page. You'll need to answer a few simple questions about:\n\n- Your state\n- Age and gender\n- Category (General/SC/ST/OBC/EWS)\n- Annual income\n- Occupation\n\nNo personal data is stored!",
      hi: "सरकारी योजनाओं के लिए अपनी पात्रता जांचने के लिए, कृपया 'पात्रता जांचें' पर क्लिक करें। आपको कुछ सरल प्रश्नों का उत्तर देना होगा:\n\n- आपका राज्य\n- आयु और लिंग\n- श्रेणी\n- वार्षिक आय\n- व्यवसाय\n\nकोई व्यक्तिगत डेटा संग्रहीत नहीं किया जाता!",
      ta: "அரசுத் திட்டங்களுக்கான உங்கள் தகுதியை சரிபார்க்க, 'தகுதியை சரிபார்' என்பதைக் கிளிக் செய்யவும். சில எளிய கேள்விகளுக்கு பதிலளிக்க வேண்டும்:\n\n- உங்கள் மாநிலம்\n- வயது மற்றும் பாலினம்\n- பிரிவு\n- ஆண்டு வருமானம்\n- தொழில்\n\nதனிப்பட்ட தரவு சேமிக்கப்படாது!"
    },
    action: 'eligibility'
  },
  documents: {
    patterns: ['document', 'documents', 'papers', 'what documents', 'required documents', 'दस्तावेज़', 'ஆவணங்கள்'],
    responses: {
      en: "Required documents vary by scheme, but commonly needed ones include:\n\n- Aadhaar Card (identity proof)\n- Income Certificate\n- Caste/Category Certificate\n- Bank Account Details\n- Address Proof\n- Passport Size Photos\n\nAfter checking eligibility, you can see scheme-specific documents needed.",
      hi: "आवश्यक दस्तावेज़ योजना के अनुसार भिन्न होते हैं, लेकिन आमतौर पर आवश्यक:\n\n- आधार कार्ड\n- आय प्रमाण पत्र\n- जाति प्रमाण पत्र\n- बैंक खाता विवरण\n- पता प्रमाण\n- पासपोर्ट साइज फोटो\n\nपात्रता जांचने के बाद, योजना-विशिष्ट दस्तावेज़ देख सकते हैं।",
      ta: "தேவையான ஆவணங்கள் திட்டத்தின் அடிப்படையில் மாறுபடும், ஆனால் பொதுவாக தேவை:\n\n- ஆதார் அட்டை\n- வருமானச் சான்றிதழ்\n- சாதிச் சான்றிதழ்\n- வங்கி கணக்கு விவரங்கள்\n- முகவரி ஆதாரம்\n- பாஸ்போர்ட் புகைப்படம்\n\nதகுதியை சரிபார்த்த பிறகு, திட்டத்திற்கான குறிப்பிட்ட ஆவணங்களைப் பார்க்கலாம்."
    }
  },
  howToApply: {
    patterns: ['how to apply', 'apply', 'application', 'process', 'कैसे आवेदन', 'आवेदन', 'விண்ணப்பிப்பது'],
    responses: {
      en: "General application steps:\n\n1. Check eligibility on our platform\n2. Note the schemes you're eligible for\n3. Gather required documents\n4. Visit the official portal (link provided)\n5. Fill the application form\n6. Upload documents\n7. Submit and track status\n\nEach scheme page has detailed step-by-step guidance!",
      hi: "सामान्य आवेदन चरण:\n\n1. हमारे प्लेटफॉर्म पर पात्रता जांचें\n2. पात्र योजनाएं नोट करें\n3. आवश्यक दस्तावेज़ इकट्ठा करें\n4. आधिकारिक पोर्टल पर जाएं\n5. आवेदन फॉर्म भरें\n6. दस्तावेज़ अपलोड करें\n7. सबमिट करें और ट्रैक करें\n\nप्रत्येक योजना पेज पर विस्तृत मार्गदर्शन है!",
      ta: "பொதுவான விண்ணப்ப படிகள்:\n\n1. எங்கள் தளத்தில் தகுதியை சரிபார்க்கவும்\n2. தகுதியான திட்டங்களை குறித்துக்கொள்ளுங்கள்\n3. தேவையான ஆவணங்களை சேகரிக்கவும்\n4. அதிகாரப்பூர்வ போர்ட்டலுக்குச் செல்லவும்\n5. விண்ணப்பப் படிவத்தை நிரப்பவும்\n6. ஆவணங்களை பதிவேற்றவும்\n7. சமர்ப்பித்து நிலையைக் கண்காணிக்கவும்\n\nஒவ்வொரு திட்ட பக்கத்திலும் விரிவான வழிகாட்டுதல் உள்ளது!"
    }
  },
  schemes: {
    patterns: ['schemes', 'scheme', 'yojana', 'योजना', 'திட்டம்', 'what schemes', 'available schemes', 'list'],
    responses: {
      en: "We cover various government schemes including:\n\n- PM-KISAN (farmers)\n- PMAY (housing)\n- Ayushman Bharat (healthcare)\n- NSP Scholarships (students)\n- PMSBY (insurance)\n- Ujjwala Yojana (LPG)\n- PMKVY (skill training)\n- Sukanya Samriddhi (girl child)\n- MUDRA Loans (business)\n- Disability Pension\n\nCheck eligibility to see which ones you qualify for!",
      hi: "हम विभिन्न सरकारी योजनाओं को कवर करते हैं:\n\n- पीएम-किसान\n- पीएमएवाई (आवास)\n- आयुष्मान भारत\n- छात्रवृत्ति\n- पीएमएसबीवाई (बीमा)\n- उज्ज्वला योजना\n- पीएमकेवीवाई\n- सुकन्या समृद्धि\n- मुद्रा लोन\n\nपात्रता जांचें!",
      ta: "பல்வேறு அரசுத் திட்டங்களை நாங்கள் உள்ளடக்குகிறோம்:\n\n- பிஎம்-கிசான்\n- பிஎம்ஏஒய் (வீட்டுவசதி)\n- ஆயுஷ்மான் பாரத்\n- உதவித்தொகைகள்\n- பிஎம்எஸ்பிஒய் (காப்பீடு)\n- உஜ்வலா யோஜனா\n- பிஎம்கேவிஒய்\n- சுகன்யா சம்ரிதி\n- முத்ரா கடன்\n\nதகுதியை சரிபார்க்கவும்!"
    }
  },
  login: {
    patterns: ['login', 'sign in', 'account', 'save', 'saved', 'लॉगिन', 'உள்நுழை'],
    responses: {
      en: "Login is completely optional! You can:\n\n- Check eligibility without login\n- View all schemes without login\n- Read scheme details without login\n\nLogin is only needed to save schemes for later. Click 'Login' in the top-right corner to create an account or sign in.",
      hi: "लॉगिन पूरी तरह से वैकल्पिक है! आप बिना लॉगिन के:\n\n- पात्रता जांच सकते हैं\n- सभी योजनाएं देख सकते हैं\n- योजना विवरण पढ़ सकते हैं\n\nलॉगिन केवल योजनाएं सहेजने के लिए आवश्यक है।",
      ta: "உள்நுழைவு முற்றிலும் விருப்பமானது! உள்நுழையாமல்:\n\n- தகுதியை சரிபார்க்கலாம்\n- அனைத்து திட்டங்களையும் காணலாம்\n- திட்ட விவரங்களைப் படிக்கலாம்\n\nதிட்டங்களை சேமிக்க மட்டுமே உள்நுழைவு தேவை."
    }
  },
  farmers: {
    patterns: ['farmer', 'farmers', 'agriculture', 'kisan', 'किसान', 'விவசாயி'],
    responses: {
      en: "Schemes for farmers include:\n\n- PM-KISAN: Rs. 6,000/year income support\n- Crop Insurance\n- Soil Health Card\n- Agricultural subsidies\n\nSelect 'Farmer' as occupation during eligibility check to see all farming schemes!",
      hi: "किसानों के लिए योजनाएं:\n\n- पीएम-किसान: 6,000 रुपये/वर्ष\n- फसल बीमा\n- मृदा स्वास्थ्य कार्ड\n- कृषि सब्सिडी\n\nपात्रता जांच में 'किसान' चुनें!",
      ta: "விவசாயிகளுக்கான திட்டங்கள்:\n\n- பிஎம்-கிசான்: ஆண்டுக்கு ரூ.6,000\n- பயிர் காப்பீடு\n- மண் ஆரோக்கிய அட்டை\n- விவசாய மானியங்கள்\n\nதகுதி சரிபார்ப்பில் 'விவசாயி' என்பதைத் தேர்ந்தெடுக்கவும்!"
    }
  },
  students: {
    patterns: ['student', 'students', 'scholarship', 'education', 'छात्र', 'மாணவர்'],
    responses: {
      en: "Schemes for students include:\n\n- Post-Matric Scholarships (SC/ST/OBC)\n- Pre-Matric Scholarships\n- Merit-based scholarships\n- Minority scholarships\n\nSelect 'Student' as occupation to see all education schemes!",
      hi: "छात्रों के लिए योजनाएं:\n\n- पोस्ट-मैट्रिक छात्रवृत्ति\n- प्री-मैट्रिक छात्रवृत्ति\n- मेरिट छात्रवृत्ति\n- अल्पसंख्यक छात्रवृत्ति\n\nपात्रता में 'छात्र' चुनें!",
      ta: "மாணவர்களுக்கான திட்டங்கள்:\n\n- பிந்தைய மெட்ரிக் உதவித்தொகை\n- முன் மெட்ரிக் உதவித்தொகை\n- தகுதி அடிப்படையிலான உதவித்தொகை\n- சிறுபான்மை உதவித்தொகை\n\nதகுதியில் 'மாணவர்' என்பதைத் தேர்ந்தெடுக்கவும்!"
    }
  },
  notEligible: {
    patterns: ['not eligible', 'why not', 'rejected', 'failed', 'didn\'t qualify', 'अपात्र', 'தகுதியற்ற'],
    responses: {
      en: "If you're not eligible for a scheme, we show exactly why:\n\n- Which criteria you didn't meet\n- What the requirement was\n- What your value was\n\nSome criteria can change (like income), so check again if your situation changes. You might also be eligible for other schemes!",
      hi: "यदि आप पात्र नहीं हैं, हम दिखाते हैं:\n\n- कौन सी शर्त पूरी नहीं हुई\n- क्या आवश्यकता थी\n- आपका मान क्या था\n\nकुछ शर्तें बदल सकती हैं, इसलिए बाद में फिर जांचें!",
      ta: "நீங்கள் தகுதியற்றவராக இருந்தால், நாங்கள் காட்டுகிறோம்:\n\n- எந்த அளவுகோல் பூர்த்தியாகவில்லை\n- என்ன தேவை\n- உங்கள் மதிப்பு என்ன\n\nசில அளவுகோல்கள் மாறலாம், பின்னர் மீண்டும் சரிபார்க்கவும்!"
    }
  },
  thanks: {
    patterns: ['thank', 'thanks', 'धन्यवाद', 'நன்றி'],
    responses: {
      en: "You're welcome! Feel free to ask if you have more questions. Good luck with your scheme applications!",
      hi: "आपका स्वागत है! अगर और प्रश्न हों तो पूछें। आपके आवेदनों के लिए शुभकामनाएं!",
      ta: "உங்களை வரவேற்கிறோம்! கேள்விகள் இருந்தால் கேளுங்கள். உங்கள் விண்ணப்பங்களுக்கு வாழ்த்துக்கள்!"
    }
  }
};

const DEFAULT_RESPONSE = {
  en: "I'm not sure I understood that. I can help you with:\n\n- Checking eligibility\n- Finding schemes\n- Required documents\n- Application process\n\nTry asking about one of these topics!",
  hi: "मुझे समझ नहीं आया। मैं इनमें मदद कर सकता हूं:\n\n- पात्रता जांच\n- योजनाएं खोजना\n- आवश्यक दस्तावेज़\n- आवेदन प्रक्रिया",
  ta: "புரியவில்லை. நான் உதவ முடியும்:\n\n- தகுதி சரிபார்ப்பு\n- திட்டங்களைக் கண்டறிதல்\n- தேவையான ஆவணங்கள்\n- விண்ணப்ப செயல்முறை"
};

const Chatbot = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const lang = i18n.language;

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        type: 'bot',
        text: INTENTS.greeting.responses[lang] || INTENTS.greeting.responses.en
      }]);
    }
  }, [isOpen, lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const findIntent = (text) => {
    const lowerText = text.toLowerCase();
    
    for (const [key, intent] of Object.entries(INTENTS)) {
      for (const pattern of intent.patterns) {
        if (lowerText.includes(pattern.toLowerCase())) {
          return intent;
        }
      }
    }
    return null;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setInput('');

    const intent = findIntent(userMessage);
    const response = intent 
      ? (intent.responses[lang] || intent.responses.en)
      : (DEFAULT_RESPONSE[lang] || DEFAULT_RESPONSE.en);

    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      
      if (intent?.action === 'eligibility') {
        setTimeout(() => {
          setMessages(prev => [...prev, { 
            type: 'bot', 
            text: lang === 'hi' ? 'क्या आप अभी पात्रता जांचना चाहेंगे?' : 
                  lang === 'ta' ? 'இப்போது தகுதியை சரிபார்க்க விரும்புகிறீர்களா?' :
                  'Would you like to check eligibility now?',
            showAction: true
          }]);
        }, 500);
      }
    }, 500);
  };

  const suggestions = [
    { key: 'eligibility', label: t('chatbot.suggestions.checkEligibility') },
    { key: 'documents', label: t('chatbot.suggestions.documents') },
    { key: 'howToApply', label: t('chatbot.suggestions.howToApply') }
  ];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-gov-blue text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gov-blue-dark transition-all z-50 ${isOpen ? 'hidden' : ''}`}
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-gov-blue text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center">
              <Bot size={24} className="mr-2" />
              <span className="font-semibold">{t('chatbot.title')}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.type === 'user' 
                    ? 'bg-gov-blue text-white rounded-br-none' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}>
                  <p className="text-sm whitespace-pre-line">{msg.text}</p>
                  {msg.showAction && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate('/eligibility');
                      }}
                      className="mt-2 bg-gov-orange text-white px-3 py-1 rounded text-sm hover:bg-gov-orange-dark"
                    >
                      {t('hero.cta')}
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 py-2 border-t flex flex-wrap gap-2">
            {suggestions.map(sug => (
              <button
                key={sug.key}
                onClick={() => {
                  setInput(sug.label);
                  setTimeout(() => {
                    const intent = INTENTS[sug.key];
                    if (intent) {
                      setMessages(prev => [...prev, { type: 'user', text: sug.label }]);
                      setTimeout(() => {
                        setMessages(prev => [...prev, { 
                          type: 'bot', 
                          text: intent.responses[lang] || intent.responses.en 
                        }]);
                      }, 300);
                    }
                    setInput('');
                  }, 100);
                }}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-700"
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chatbot.placeholder')}
                className="flex-1 input-field py-2 text-sm"
              />
              <button
                onClick={handleSend}
                className="bg-gov-blue text-white p-2 rounded-lg hover:bg-gov-blue-dark"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
