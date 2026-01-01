
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI, Type } from "@google/genai";

// --- SERVICIO DE INTELIGENCIA ARTIFICIAL ---
const getBusinessStrategy = async (businessType: string) => {
  const apiKey = (window as any).process?.env?.API_KEY || "";
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres Santi Bernabe, experto en webs para negocios locales. Genera un plan de digitalización para un "${businessType}" en Valencia. Responde en JSON con: businessType, recommendations (array de 3), keyFeatures (array de 3), estimatedBenefits (frase corta).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            businessType: { type: Type.STRING },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedBenefits: { type: Type.STRING }
          },
          required: ["businessType", "recommendations", "keyFeatures", "estimatedBenefits"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error AI:", error);
    return null;
  }
};

// --- COMPONENTES DE LA PÁGINA ---

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-orange-200">SB</div>
        <span className="font-bold text-2xl tracking-tight text-slate-800 hidden sm:block">Santi Bernabe</span>
      </div>
      <nav className="hidden md:flex items-center space-x-8 text-sm font-bold text-slate-600">
        <a href="#servicios" className="hover:text-orange-600 transition-colors">Servicios</a>
        <a href="#analizador" className="hover:text-orange-600 transition-colors">Digitalizador AI</a>
        <a href="#contacto" className="bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition-all shadow-xl shadow-slate-200">Empezar Proyecto</a>
      </nav>
      <a href="https://wa.me/34636233774" className="md:hidden text-orange-600 font-bold">WhatsApp</a>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative bg-white pt-16 pb-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
      <div className="animate-fade-in">
        <div className="inline-block px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6">Disponible en Valencia</div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
          Webs que hacen <br/>
          <span className="text-orange-600">crecer tu barrio</span>
        </h1>
        <p className="mt-8 text-xl text-slate-500 leading-relaxed max-w-xl">
          Diseño páginas web profesionales para pequeños negocios locales. Rápidas, atractivas y optimizadas para que tus vecinos te encuentren hoy mismo.
        </p>
        <div className="mt-12 flex flex-wrap gap-5">
          <a href="#analizador" className="px-10 py-5 bg-orange-600 text-white rounded-2xl font-bold shadow-2xl shadow-orange-200 hover:scale-105 transition-all">
            Prueba el Analizador AI
          </a>
          <a href="#servicios" className="px-10 py-5 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-all">
            Ver servicios
          </a>
        </div>
      </div>
      <div className="mt-16 lg:mt-0 relative">
        <img 
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80" 
          className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          alt="Negocio local"
        />
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="servicios" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Lo que puedo hacer por ti</h2>
        <p className="text-slate-500">Soluciones tecnológicas pensadas para el comercio local.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { t: 'Landing Pages', d: 'Tu carta de presentación en Google.', i: '🌐' },
          { t: 'Reservas Online', d: 'Tus clientes reservan mientras tú descansas.', i: '📅' },
          { t: 'SEO Local', d: 'Aparece el primero en el mapa de Valencia.', i: '📍' }
        ].map((s, i) => (
          <div key={i} className="bg-white p-10 rounded-3xl border border-slate-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-6">{s.i}</div>
            <h3 className="text-xl font-bold mb-3">{s.t}</h3>
            <p className="text-slate-500 text-sm">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AIAssistant = () => {
  const [input, setInput] = useState('');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async (e) => {
    e.preventDefault();
    if (!input) return;
    setLoading(true);
    const result = await getBusinessStrategy(input);
    setPlan(result);
    setLoading(false);
  };

  return (
    <section id="analizador" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Digitalizador AI</h2>
          <p className="text-slate-400 mb-10">Dime qué negocio tienes y crearé una estrategia digital en segundos.</p>
          
          <form onSubmit={analyze} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <input 
              className="flex-grow p-5 bg-white/10 border border-white/20 rounded-2xl text-white outline-none focus:bg-white/20"
              placeholder="Ej: Panadería, Taller..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="bg-orange-600 text-white px-8 py-5 rounded-2xl font-bold hover:bg-orange-700 transition-all">
              {loading ? "Analizando..." : "Generar Plan"}
            </button>
          </form>

          {plan && (
            <div className="mt-12 text-left animate-fade-in bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">{plan.businessType}</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-orange-500 font-bold mb-3 text-xs uppercase">Estrategia</h4>
                  <ul className="text-slate-300 text-sm space-y-2">
                    {plan.recommendations.map((r, i) => <li key={i}>• {r}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-orange-500 font-bold mb-3 text-xs uppercase">Web</h4>
                  <ul className="text-slate-300 text-sm space-y-2">
                    {plan.keyFeatures.map((f, i) => <li key={i}>★ {f}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contacto" className="py-24 bg-orange-600 text-white">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">¿Hablamos hoy?</h2>
      <div className="flex flex-wrap justify-center gap-6">
        <a href="https://wa.me/34636233774" className="bg-white text-orange-600 px-12 py-6 rounded-2xl font-bold text-xl hover:scale-105 transition-all">
          WhatsApp: 636 23 37 74
        </a>
        <a href="mailto:santibernabe@hotmail.com" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all">
          Email: santibernabe@hotmail.com
        </a>
      </div>
    </div>
  </section>
);

const App = () => (
  <div className="min-h-screen">
    <Header />
    <Hero />
    <Services />
    <AIAssistant />
    <Contact />
    <footer className="py-12 text-center text-slate-400 text-sm border-t border-slate-100">
      © 2025 Santi Bernabe - Hecho con ❤️ en Valencia.
    </footer>
  </div>
);

const root = createRoot(document.getElementById('root'));
root.render(<App />);
