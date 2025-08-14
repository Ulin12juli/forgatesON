import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import PageBackground3D from "@/components/PageBackground3D";
import SectionBackground3D from "@/components/SectionBackground3D";
import { useNavigate } from "react-router-dom";
import tentangImg from '../components/assets/tentang.png';
import Globe3D from '../components/Globe3D';

export default function Index() {
  const navigate = useNavigate();

  // Data untuk feature cards
  const features = [
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      ),
      title: "Cepat & Tepat Waktu",
      description: "Proyek digital kami selalu diselesaikan sesuai jadwal, dan les privat disesuaikan dengan waktu anak Anda agar fleksibel dan efektif.",
      bgColor: "bg-brand-accent/10",
      hoverBgColor: "group-hover:bg-brand-accent/20",
      iconColor: "text-brand-accent",
      delay: ""
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
      ),
      title: "Solusi Kustom & Fleksibel",
      description: "Kami menawarkan solusi website, aplikasi, dan program yang disesuaikan dengan kebutuhan bisnis dan pendidikan Anda.",
      bgColor: "bg-brand-navy/10",
      hoverBgColor: "group-hover:bg-brand-navy/20",
      iconColor: "text-brand-navy",
      delay: "animation-delay-200"
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      ),
      title: "Tim Ahli Berpengalaman",
      description: "Tim developer, desainer, dan pengajar profesional yang siap membantu Anda mencapai tujuan digital dan akademik.",
      bgColor: "bg-blue-500/10",
      hoverBgColor: "group-hover:bg-blue-500/20",
      iconColor: "text-blue-500",
      delay: "animation-delay-400"
    },
    {
      icon: (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6l4 2"
          />
        </>
      ),
      title: "Dukungan Penuh 24/7",
      description: "Layanan kami aktif sepanjang waktu dan siap memberikan konsultasi serta bantuan kapan saja Anda butuhkan.",
      bgColor: "bg-green-500/10",
      hoverBgColor: "group-hover:bg-green-500/20",
      iconColor: "text-green-500",
      delay: "animation-delay-600"
    }
  ];

  // Data untuk highlights
  const highlights = [
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
      title: "Kolaborasi Solid",
      description: "Sinergi antara teknologi dan edukasi untuk hasil maksimal",
      gradient: "from-brand-navy to-brand-accent"
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      ),
      title: "Teknologi & Metode Terkini",
      description: "Menggunakan tools modern di dunia digital dan metode belajar yang efektif",
      gradient: "from-brand-accent to-blue-500"
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      ),
      title: "Fokus Pada Nilai",
      description: "Solusi yang membawa keuntungan bisnis dan peningkatan prestasi belajar",
      gradient: "from-blue-500 to-purple-600"
    }
  ];

  // Data untuk projects
  const projects = [
    {
      id: 1,
      title: "Toko Online Modern",
      description: "Platform e-commerce lengkap dengan sistem pembayaran terintegrasi dan dashboard admin yang responsif.",
      image: "https://images.pexels.com/photos/6214474/pexels-photo-6214474.jpeg",
      category: "Website",
      categoryColor: "bg-blue-500",
      icon: (
        <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z" />
      )
    },
    {
      id: 2,
      title: "Corporate Landing Page",
      description: "Website perusahaan yang profesional dengan desain modern, optimasi SEO, dan integrasi konten CMS.",
      image: "https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg",
      category: "Corporate",
      categoryColor: "bg-slate-500",
      icon: (
        <path d="M4 4H20C20.55 4 21 4.45 21 5V19C21 19.55 20.55 20 20 20H4C3.45 20 3 19.55 3 19V5C3 4.45 3.45 4 4 4ZM5 6V18H19V6H5Z" />
      )
    },
    {
      id: 3,
      title: "Portfolio Kreatif",
      description: "Website portfolio untuk creative agency dengan animasi interaktif dan showcase project yang menarik.",
      image: "https://images.pexels.com/photos/7792404/pexels-photo-7792404.jpeg",
      category: "Portfolio",
      categoryColor: "bg-pink-500",
      icon: (
        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
      <PageBackground3D />
      <Navigation />
      <HeroSection />

      {/* Why Choose For Gates Section */}
      <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
        <SectionBackground3D variant="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16">
            {/* Image Section */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img 
                  src={tentangImg} 
                  alt="Deskripsi gambar" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/20 via-transparent to-brand-accent/20 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-accent/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-navy/20 rounded-full blur-xl"></div>
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-1/2">
              {/* Section Header */}
              <div className="text-center lg:text-left mb-12 animate-fade-in-up">
                <div className="inline-block p-2 bg-brand-accent/10 rounded-xl mb-4">
                  <span className="text-brand-accent font-semibold text-sm uppercase tracking-wider">Keunggulan Kami</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-brand-navy mb-6 leading-tight">
                  Kenapa Memilih 
                  <span className="text-brand-accent"> For Gates?</span>
                </h2>
                <p className="text-lg text-gray-600 max-w-xl leading-relaxed mx-auto lg:mx-0">
                  Kami memahami kebutuhan Anda dalam dunia digital dan pendidikan. For Gates menghadirkan solusi teknologi modern dan layanan les privat yang terpercaya semua dalam satu tempat.
                </p>
              </div>

              {/* Feature Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {features.map((feature, index) => (
                  <div key={index} className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group animate-fade-in-up ${feature.delay} transform hover:-translate-y-2`}>
                    <div className={`w-14 h-14 ${feature.bgColor} ${feature.hoverBgColor} rounded-xl flex items-center justify-center mb-4 transition-colors duration-300`}>
                      <svg className={`w-7 h-7 ${feature.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {feature.icon}
                      </svg>
                    </div>
                    <h3 className="text-lg font-display font-bold text-brand-navy mb-3 group-hover:text-brand-accent transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="text-center lg:text-left">
                <button
                  onClick={() => navigate('/layanan')}
                  className="group relative bg-gradient-to-r from-brand-navy to-brand-accent hover:from-brand-accent hover:to-brand-navy text-white font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex items-center">
                    Lihat Layanan Lengkap
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About For Gates Section */}
      <section id="services" className="relative min-h-[900px] bg-black overflow-hidden">
        <div className="absolute inset-0">
          <Globe3D />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-200 relative overflow-hidden">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-block p-3 bg-gradient-to-r from-brand-accent/10 to-blue-500/10 rounded-2xl mb-6">
                <span className="text-brand-accent font-semibold text-sm uppercase tracking-wider">Tentang Kami</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 bg-gradient-to-r from-brand-navy to-brand-accent bg-clip-text text-transparent">
                Tentang For Gates
              </h2>
              <div className="w-32 h-1.5 bg-gradient-to-r from-brand-accent to-blue-500 mx-auto rounded-full"></div>
            </div>

            {/* Introduction Content */}
            <div className="max-w-4xl mx-auto mb-16">
              <div className="space-y-8">
                <p className="text-xl md:text-2xl text-white leading-relaxed text-center font-medium">
                  For Gates adalah tim profesional yang menghadirkan dua layanan unggulan: 
                  <span className="text-brand-accent font-bold"> solusi digital modern</span> dan 
                  <span className="text-blue-600 font-bold"> edukasi akademis berkualitas</span>.
                </p>

                <div className="grid md:grid-cols-2 gap-8 text-lg text-white/75 leading-relaxed">
                  <div className="space-y-4">
                    <p>
                      Kami mengembangkan website responsif, aplikasi mobile, desain UI/UX yang intuitif, 
                      hingga sistem berbasis AI yang inovatif.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <p>
                      Di sisi edukasi, kami menyediakan layanan les privat untuk siswa SD hingga SMA 
                      dengan pengajar berpengalaman.
                    </p>
                  </div>
                </div>

                <p className="text-xl text-white/75 leading-relaxed text-center">
                  Dengan kombinasi keahlian di bidang teknologi dan pendidikan, For Gates berkomitmen 
                  memberikan solusi yang tidak hanya canggih, tetapi juga 
                  <span className="text-orange-600 font-bold"> bermanfaat nyata</span> bagi 
                  perkembangan bisnis dan prestasi belajar Anda.
                </p>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {highlights.map((highlight, index) => (
                <div key={index} className="group text-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-white hover:to-gray-50 rounded-3xl border border-gray-200 hover:border-brand-accent/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                  <div className={`w-20 h-20 bg-gradient-to-br ${highlight.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {highlight.icon}
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-4 group-hover:text-brand-accent transition-colors duration-300">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <button
                onClick={() => navigate('/tentang')}
                className="group relative bg-gradient-to-r from-brand-navy to-brand-accent hover:from-brand-accent hover:to-blue-600 text-white font-bold px-12 py-5 rounded-2xl shadow-2xl hover:shadow-brand-accent/25 transition-all duration-500 transform hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative flex items-center text-lg">
                  Pelajari Lebih Lanjut
                  <svg className="ml-3 w-6 h-6 group-hover:translate-x-3 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-brand-accent/10 to-transparent rounded-full -translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full translate-x-24 translate-y-24"></div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 relative overflow-hidden">
       
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block p-3 bg-brand-navy/10 rounded-2xl mb-6">
              <span className="text-brand-navy font-semibold text-sm uppercase tracking-wider">Portfolio Kami</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-navy mb-6">
              Proyek <span className="text-brand-accent">Terbaru</span> Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Berikut adalah beberapa karya digital terbaru yang telah kami kembangkan. Setiap proyek menunjukkan dedikasi kami dalam menghadirkan solusi teknologi yang inovatif dan berdampak.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => (
              <div key={project.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-4">
                <div className="relative overflow-hidden">
                  <div className="relative h-56">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3">
                          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                            {project.icon}
                          </svg>
                        </div>
                        <span className="text-sm font-medium drop-shadow-lg">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`${project.categoryColor} text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-display font-bold text-brand-navy mb-3 group-hover:text-brand-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <button
                    onClick={() => navigate('/portofolio')}
                    className="w-full bg-gradient-to-r from-brand-navy/5 to-brand-accent/5 hover:from-brand-navy hover:to-brand-accent hover:text-white text-brand-navy font-semibold py-3 px-6 rounded-xl transition-all duration-300 group-hover:shadow-lg"
                  >
                    Lihat Detail
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <button
              onClick={() => navigate('/portofolio')}
              className="group bg-gradient-to-r from-brand-accent to-orange-400 hover:from-orange-400 hover:to-brand-accent text-brand-navy font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center">
                Lihat Semua Portofolio
                <svg className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}