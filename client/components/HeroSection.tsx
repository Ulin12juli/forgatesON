import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logoImage from "./assets/programming-logos.png";

// Button component fallback
const Button = ({ children, className = "", onClick, variant = "default", size = "default", ...props }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input hover:bg-accent hover:text-accent-foreground",
  };
  const sizes = {
    default: "h-10 py-2 px-4",
    lg: "h-11 px-8 rounded-md",
  };
  
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const HeroSection = () => {
  const navigate = useNavigate();
  
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-12 lg:py-20">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up order-2 lg:order-1">
            {/* Floating Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-200/50 rounded-full backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <Sparkles className="w-4 h-4 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tim Inovator Digital Masa Kini
              </span>
            </div>

            {/* Hero Heading */}
            <div className="space-y-7">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.2] tracking-tight">
                <span className="block text-slate-900 animate-fade-in-up">
                  Teknologi Cerdas
                </span>
                <span 
                  className="block bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent animate-fade-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                 Pendidikan Hebat
                </span>
              </h1>

              <p 
                className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl animate-fade-in-up"
                style={{ animationDelay: "0.4s" }}
              >
                Tingkatkan bisnis Anda lewat teknologi modern dan bantu anak meraih prestasi lewat bimbingan privat. 
                <span className="font-semibold text-slate-700"> Semua bisa bersama ForGates.</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                size="lg"
                onClick={() => navigate('/layanan')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group hover:scale-105 transform"
              >
                <span className="text-base">Lihat Layanan</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/kontak')}
                className="border-2 border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300 group hover:scale-105 backdrop-blur-sm"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-base hidden sm:inline">Bangun Proyek Bersama</span>
                <span className="text-base sm:hidden">Mulai Proyek</span>
              </Button>
            </div>

            {/* Enhanced Stats */}
            <div 
              className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              {[
                { number: "50+", label: "Proyek Tuntas", delay: "0s" },
                { number: "90+", label: "Siswa Dibimbing", delay: "0.2s" },
                { number: "24/7", label: "Layanan Aktif", delay: "0.4s" }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className="text-center group cursor-pointer hover:transform hover:scale-110 transition-all duration-300"
                  style={{ animationDelay: stat.delay }}
                >
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-teal-600 transition-all duration-500">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-600 font-medium mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Enhanced Developer Workspace */}
          <div className="relative animate-slide-up order-1 lg:order-2">
            <div className="relative z-20 group">
              {/* Main Image Container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 shadow-2xl hover:shadow-3xl transition-all duration-700 group-hover:scale-[1.02] transform">
                <div className="aspect-[4/3] relative">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F608fba8bfd9e4f82811426f3b3da1202%2Fb466ae57d3984020b4e9f437d4e88418"
                    alt="Developer workspace showing programmers collaborating"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Floating Status Cards */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-xl border border-white/20 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                    <span className="text-sm font-semibold text-slate-700">Online & Ready</span>
                  </div>
                </div>

                <div 
                  className="absolute bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl px-4 py-3 shadow-xl animate-float"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-semibold">ForGates Team</span>
                  </div>
                </div>

                {/* Code Preview Card */}
                <div 
                  className="absolute top-1/2 -right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20 max-w-xs animate-float hidden lg:block"
                  style={{ animationDelay: "3s" }}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-xs text-slate-500 ml-2">app.js</span>
                    </div>
                    <div className="text-xs font-mono text-slate-600 space-y-1">
                      <div><span className="text-purple-600">const</span> <span className="text-blue-600">success</span> = <span className="text-green-600">"achieved"</span></div>
                      <div><span className="text-purple-600">return</span> <span className="text-blue-600">excellence</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Background Elements */}
            <div className="absolute inset-0 -z-10">
              {/* Large gradient blobs */}
              <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-10 left-10 w-40 h-40 bg-gradient-to-r from-purple-400/15 to-teal-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
              
              {/* Floating orbs */}
              <div className="absolute top-16 right-16 w-6 h-6 bg-blue-400/20 rounded-full blur-xl animate-float" style={{animationDelay: "0s", animationDuration: "4s"}}></div>
              <div className="absolute top-32 right-32 w-8 h-8 bg-purple-400/15 rounded-full blur-xl animate-float" style={{animationDelay: "0.8s", animationDuration: "5s"}}></div>
              <div className="absolute bottom-20 left-20 w-10 h-10 bg-teal-400/18 rounded-full blur-xl animate-float" style={{animationDelay: "1.6s", animationDuration: "6s"}}></div>
              <div className="absolute bottom-32 left-32 w-6 h-6 bg-blue-400/25 rounded-full blur-xl animate-float" style={{animationDelay: "2.4s", animationDuration: "4s"}}></div>
              <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-purple-400/20 rounded-full blur-xl animate-float" style={{animationDelay: "3.2s", animationDuration: "5s"}}></div>
              <div className="absolute bottom-1/2 left-1/4 w-10 h-10 bg-teal-400/15 rounded-full blur-xl animate-float" style={{animationDelay: "4s", animationDuration: "6s"}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Programming Logos Section */}
      <div className="relative z-10 bg-gradient-to-r from-slate-50/80 to-blue-50/80 backdrop-blur-sm py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-sm font-semibold text-slate-600 mb-8 tracking-wider uppercase">
            Teknologi Yang Kami Kuasai
          </h3>
          <div className="relative">
            <img
              src={logoImage}
              alt="Programming Languages and Technologies"
              className="w-full max-w-4xl mx-auto h-auto opacity-80 hover:opacity-100 transition-opacity duration-500 filter drop-shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
          </div>
        </div>
      </div>

      {/* Global Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }}></div>
        <div className="absolute top-1/2 right-0 w-48 h-48 bg-gradient-to-l from-purple-400/10 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-gradient-to-r from-teal-400/8 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      {/* Inline Styles for Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
            opacity: 0;
          }

          .animate-slide-up {
            animation: slideUp 1s ease-out 0.3s forwards;
            opacity: 0;
          }

          .animate-float {
            animation: float 4s ease-in-out infinite;
          }

          .animate-shimmer {
            animation: shimmer 3s ease-in-out infinite;
          }

          .shadow-3xl {
            box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
          }
        `
      }} />
    </section>
  );
};

export default HeroSection;