import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EligibilityProvider } from './context/EligibilityContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Eligibility from './pages/Eligibility';
import Results from './pages/Results';
import SchemeDetail from './pages/SchemeDetail';
import VerifyCertificate from './pages/VerifyCertificate';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import './i18n';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EligibilityProvider>
          <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/eligibility" element={<Eligibility />} />
                <Route path="/results" element={<Results />} />
                <Route path="/scheme/:schemeId" element={<SchemeDetail />} />
                <Route path="/verify/:refId" element={<VerifyCertificate />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </main>
            <Footer />
            <Chatbot />
          </div>
        </EligibilityProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
