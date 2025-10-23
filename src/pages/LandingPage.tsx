import React from "react";
import { Button } from "@/components/ui/button";
import LoginDialog from "@/components/LoginDialog";
import RegisterDialog from "@/components/RegisterDialog";
import { useState } from "react";
import { Film, Users, UploadCloud, Star, LogIn } from "lucide-react";

const LandingPage = () => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-primary/60 relative overflow-hidden">
      {/* Fondo cinematográfico */}
      <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center z-0" />
  <div className="relative z-10 max-w-xl w-full mx-auto px-6 py-12 rounded-xl bg-black/70 shadow-2xl flex flex-col items-center animate-fade-in">
        {/* ...existing code... */}
        <div className="flex flex-col items-center mb-8">
          <Film className="h-16 w-16 text-primary mb-4 animate-tilt-slow" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2 text-center drop-shadow-lg">Bienvenido a LumenArts</h1>
          <p className="text-base md:text-lg text-gray-200 text-center mb-4 max-w-md">
            La plataforma donde puedes <span className="text-primary font-semibold">subir tus cortometrajes</span>,
            participar en la <span className="text-primary font-semibold">comunidad</span>, competir en <span className="text-primary font-semibold">eventos</span>, ver <span className="text-primary font-semibold">rankings</span> y mucho más.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-8 w-full">
          <div className="flex flex-col items-center">
            <UploadCloud className="h-8 w-8 text-primary mb-1" />
            <span className="text-gray-100 text-sm">Sube cortos</span>
          </div>
          <div className="flex flex-col items-center">
            <Users className="h-8 w-8 text-primary mb-1" />
            <span className="text-gray-100 text-sm">Comunidad activa</span>
          </div>
          <div className="flex flex-col items-center">
            <Star className="h-8 w-8 text-primary mb-1" />
            <span className="text-gray-100 text-sm">Rankings y premios</span>
          </div>
          <div className="flex flex-col items-center">
            <Film className="h-8 w-8 text-primary mb-1" />
            <span className="text-gray-100 text-sm">Eventos y retos</span>
          </div>
        </div>
        <Button size="lg" className="w-full text-lg font-bold flex gap-2 items-center justify-center" onClick={() => setLoginOpen(true)}> 
          <LogIn className="h-5 w-5" /> Iniciar sesión
        </Button>
      </div>
      {/* Nueva sección informativa y de diseño, debajo del card principal */}
  <div className="relative z-10 max-w-2xl w-full mx-auto mt-8 px-6 py-8 rounded-xl bg-gradient-to-br from-primary/30 via-black/60 to-gray-900/80 shadow-glow animate-fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4 text-center">¿Por qué elegir LumenArts?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col items-center">
            <Film className="h-10 w-10 text-primary mb-2" />
            <span className="text-white font-semibold">Creatividad sin límites</span>
            <span className="text-gray-300 text-sm text-center">Expresa tu visión y comparte tus historias con el mundo.</span>
          </div>
          <div className="flex flex-col items-center">
            <Users className="h-10 w-10 text-primary mb-2" />
            <span className="text-white font-semibold">Comunidad colaborativa</span>
            <span className="text-gray-300 text-sm text-center">Conecta con otros cineastas, recibe feedback y haz amigos.</span>
          </div>
          <div className="flex flex-col items-center">
            <Star className="h-10 w-10 text-primary mb-2" />
            <span className="text-white font-semibold">Reconocimiento y premios</span>
            <span className="text-gray-300 text-sm text-center">Participa en eventos, gana premios y destaca en los rankings.</span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-4">
          <div className="flex flex-col items-center">
            <img src="https://www.gaceta.udg.mx/wp-content/uploads/2023/12/Cortometraje.jpg" alt="Cortometraje" className="rounded-lg shadow-lg w-32 h-20 object-cover mb-2" />
            <span className="text-gray-200 text-xs text-center">Comparte tus cortos favoritos</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://static.wixstatic.com/media/82954f_a20994cb09c5475a89838c55f487810e~mv2.jpg/v1/fill/w_640,h_644,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/82954f_a20994cb09c5475a89838c55f487810e~mv2.jpg" alt="Comunidad" className="rounded-lg shadow-lg w-32 h-20 object-cover mb-2" />
            <span className="text-gray-200 text-xs text-center">Conoce creadores de todo el mundo</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://cinemasaturno.com/wp-content/uploads/2023/05/Premios-mas-importantes-del-cine-1.png" alt="Premios" className="rounded-lg shadow-lg w-32 h-20 object-cover mb-2" />
            <span className="text-gray-200 text-xs text-center">Gana premios y reconocimientos</span>
          </div>
        </div>
        <div className="mt-8 text-center">
          <span className="text-gray-400 text-sm">¡Únete hoy y sé parte de la revolución del cine independiente!</span>
        </div>
      </div>

      {/* Elementos adicionales para destacar más la app */}
  <div className="relative z-10 max-w-3xl w-full mx-auto mt-8 px-6 py-10 rounded-2xl bg-black/70 shadow-2xl flex flex-col md:flex-row gap-8 items-center border border-primary/30 animate-fade-in">
        <div className="flex-1 flex flex-col gap-4 items-center">
          <h3 className="text-xl font-bold text-primary mb-2 text-center">Explora, Inspírate y Crea</h3>
          <ul className="text-gray-200 text-base space-y-2 list-disc list-inside">
            <li>Descubre cortometrajes de creadores emergentes y consagrados.</li>
            <li>Participa en retos mensuales y festivales temáticos.</li>
            <li>Recibe retroalimentación constructiva de la comunidad y expertos.</li>
            <li>Accede a recursos exclusivos para mejorar tus habilidades audiovisuales.</li>
            <li>Personaliza tu perfil y muestra tu portafolio al mundo.</li>
          </ul>
        </div>
        <div className="flex-1 flex flex-col gap-4 items-center">
          <img src="https://www.arteybohemia.com/wp-content/uploads/2020/01/3-Salas-Cine-Imagenes-3-bis-1.jpg" alt="Inspiración" className="rounded-xl shadow-lg w-full max-w-xs object-cover mb-2" />
          <div className="flex flex-row gap-4 mt-2">
            <div className="flex flex-col items-center">
              <span className="text-primary font-bold text-lg">+10K</span>
              <span className="text-gray-300 text-xs">Usuarios activos</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-primary font-bold text-lg">+2K</span>
              <span className="text-gray-300 text-xs">Cortometrajes subidos</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-primary font-bold text-lg">24/7</span>
              <span className="text-gray-300 text-xs">Soporte y comunidad</span>
            </div>
      </div>
      </div>
      </div>
      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onSwitchToRegister={() => { setLoginOpen(false); setRegisterOpen(true); }} />
      <RegisterDialog open={registerOpen} onOpenChange={setRegisterOpen} onSwitchToLogin={() => { setRegisterOpen(false); setLoginOpen(true); }} />
      <div className="absolute bottom-4 right-4 text-xs text-gray-400 z-10">© {new Date().getFullYear()} LumenArts</div>
    </div>
  );
};

export default LandingPage;
