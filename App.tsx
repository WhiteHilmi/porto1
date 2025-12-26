
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, CheckCircle2, Award, GraduationCap, Briefcase, Code, Database, BarChart3, Smartphone } from 'lucide-react';
import { Experience, Education, SkillCategory } from './types';

const App: React.FC = () => {
  const experiences: Experience[] = [
    {
      company: "Transretail Indonesia",
      role: "Store Operation Staff & Content Creator",
      period: "Nov 2025 – Sekarang",
      descriptions: [
        "Bertindak sebagai kasir utama: melayani transaksi penjualan tunai dan non-tunai (EDC, QRIS, e-wallet) dengan akurasi 100%.",
        "Mengelola stok barang dan inventori: melakukan penerimaan barang, stock opname rutin, serta penginputan data stok ke sistem POS.",
        "Visual Merchandising: Merancang tata letak produk di etalase dan rak agar menarik perhatian pelanggan dan meningkatkan minat beli.",
        "Pembuatan Konten Sosmed: Memotret produk dan membuat Reels/TikTok untuk promosi digital, meningkatkan engagement toko secara organik.",
        "Mendukung strategi bundling produk dan live selling untuk mencapai target penjualan bulanan."
      ],
      type: 'Work',
      color: 'border-pink-500'
    },
    {
      company: "Rakamin Academy",
      role: "Bootcamp Data Science (Peserta Aktif)",
      period: "Nov 2025 – Sekarang",
      descriptions: [
        "Mendalami pengolahan data menggunakan bahasa pemrograman Python dan library Pandas.",
        "Mempelajari manipulasi database relasional menggunakan SQL (Join, Aggregations, Filtering).",
        "Berlatih teknik visualisasi data dan analisis statistik dasar untuk penemuan insight bisnis."
      ],
      type: 'Bootcamp',
      color: 'border-purple-600'
    },
    {
      company: "Dinas Pariwisata & Kebudayaan Kab. Lamongan",
      role: "Magang - Web & Digital Content",
      period: "Jan 2024 – Feb 2024",
      descriptions: [
        "Mengelola website resmi Lamongan Tourism, memastikan informasi wisata selalu mutakhir.",
        "Melakukan update basis data destinasi dan koordinasi konten media sosial instansi.",
        "Membantu strategi publikasi digital untuk meningkatkan traffic kunjungan wisata daerah."
      ],
      type: 'Work',
      color: 'border-blue-500'
    },
    {
      company: "Maxy Academy & VITA School (MBKM)",
      role: "Front-End Developer & UI/UX Designer",
      period: "Feb 2023 – Juli 2023",
      descriptions: [
        "Pengembangan frontend aplikasi E-learning MyVita menggunakan React dan Framework7.",
        "Mendesain antarmuka pengguna (UI/UX) yang responsif dan intuitif berdasarkan feedback user.",
        "Integrasi API untuk fitur manajemen materi dan monitoring tugas siswa."
      ],
      type: 'Work',
      color: 'border-teal-500'
    }
  ];

  const educations: Education[] = [
    {
      institution: "UPN Veteran Jawa Timur",
      major: "Sarjana Sistem Informasi",
      period: "2020 – 2025",
      details: "IPK 3,67/4,00. Fokus pada pengembangan sistem, manajemen basis data, dan UI/UX."
    },
    {
      institution: "SMA Darul Ulum 1 BPPT Jombang",
      major: "Jurusan IPA",
      period: "2017 – 2020",
      details: "Aktif dalam organisasi siswa dan kegiatan Karya Ilmiah Remaja (KIR)."
    }
  ];

  const skillCategories: SkillCategory[] = [
    {
      title: "Programming",
      icon: "fa-code",
      skills: ["Java", "PHP", "HTML/CSS", "JavaScript", "Python (Pandas)"]
    },
    {
      title: "Data & DB",
      icon: "fa-database",
      skills: ["MySQL", "SQL Query", "Excel (VLOOKUP, Pivot)", "Data Cleaning"]
    },
    {
      title: "Design & Ops",
      icon: "fa-layer-group",
      skills: ["UI/UX Design (Figma)", "Inventory Management", "Visual Merchandising", "Social Media Content"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header / Hero */}
      <header className="header-gradient text-white py-12 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-9xl font-bold rotate-12 select-none">DATA</div>
          <div className="absolute bottom-10 right-10 text-9xl font-bold -rotate-12 select-none">DEV</div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="mb-8 relative inline-block">
            <img 
              src="https://picsum.photos/seed/hilmi/300/300" 
              alt="Muhammad Hilmi Thabibi" 
              className="w-32 h-32 md:w-44 md:h-44 rounded-full border-4 border-white/20 shadow-2xl mx-auto object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-slate-900"></div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Muhammad Hilmi Thabibi</h1>
          <h2 className="text-xl md:text-3xl font-light tracking-[0.2em] uppercase text-blue-200 mb-6">Fresh Graduate Sistem Informasi</h2>
          <p className="max-w-2xl mx-auto text-lg text-blue-100 font-medium leading-relaxed italic opacity-90">
            "Siap berinovasi dalam operasional bisnis dan pengembangan IT dengan passion di bidang Data, Web, dan Desain."
          </p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://github.com/WhiteHilmi" target="_blank" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 px-6 py-2 rounded-full flex items-center gap-2 transition-all">
              <Github size={18} /> <span>github.com/WhiteHilmi</span>
            </a>
            <a href="mailto:muhammadhilmithabibi@gmail.com" className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg">
              <Mail size={18} /> <span>Hire Me</span>
            </a>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            {/* Contact Card */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">
                  <Mail size={16} />
                </span>
                Informasi Kontak
              </h3>
              <div className="space-y-5 text-slate-600">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Phone size={18} className="text-slate-400 group-hover:text-blue-500" />
                  </div>
                  <span className="text-sm font-medium">0851-4300-0876</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Mail size={18} className="text-slate-400 group-hover:text-blue-500" />
                  </div>
                  <a href="mailto:muhammadhilmithabibi@gmail.com" className="text-sm font-medium hover:text-blue-600 transition-colors break-all">muhammadhilmithabibi@gmail.com</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Linkedin size={18} className="text-slate-400 group-hover:text-blue-500" />
                  </div>
                  <a href="https://www.linkedin.com/in/muhammad-hilmi-thabibi-0647161b9" target="_blank" className="text-sm font-medium hover:text-blue-600 transition-colors">LinkedIn Profil</a>
                </div>
                {/* GitHub Entry Added Here */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Github size={18} className="text-slate-400 group-hover:text-blue-500" />
                  </div>
                  <a href="https://github.com/WhiteHilmi" target="_blank" className="text-sm font-medium hover:text-blue-600 transition-colors">github.com/WhiteHilmi</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <MapPin size={18} className="text-slate-400 group-hover:text-blue-500" />
                  </div>
                  <span className="text-sm font-medium">Lamongan, Jawa Timur</span>
                </div>
              </div>
            </section>

            {/* Skills Section */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                <span className="w-8 h-8 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center text-sm">
                  <Code size={16} />
                </span>
                Keahlian Teknis
              </h3>
              <div className="space-y-8">
                {skillCategories.map((cat, i) => (
                  <div key={i}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                       <i className={`fas ${cat.icon}`}></i> {cat.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, j) => (
                        <span key={j} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-semibold text-slate-600 hover:bg-white hover:border-blue-200 hover:text-blue-600 transition-all cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Professional Summary */}
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-2 bg-blue-600 rounded-full"></div>
                <h3 className="text-3xl font-extrabold text-slate-800">Ringkasan Profesional</h3>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-5">
                    <CheckCircle2 size={80} />
                 </div>
                 <p className="text-slate-600 leading-relaxed text-lg">
                   Lulusan <strong>Sistem Informasi</strong> dengan pengalaman praktis dalam operasional toko, manajemen inventori, dan pengembangan perangkat lunak. 
                   Memiliki keahlian teknis dalam <strong>SQL, Python, dan JavaScript</strong> serta pemahaman mendalam tentang <strong>UI/UX Design</strong>. 
                   Aktif meningkatkan kompetensi di bidang <strong>Data Science</strong> melalui bootcamp intensif. Terbiasa bekerja dalam tim, 
                   berorientasi pada detail, dan mampu mengintegrasikan solusi IT ke dalam kebutuhan bisnis nyata.
                 </p>
              </div>
            </section>

            {/* Experience Timeline */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-10 w-2 bg-blue-600 rounded-full"></div>
                <h3 className="text-3xl font-extrabold text-slate-800">Pengalaman & Karir</h3>
              </div>
              
              <div className="space-y-10">
                {experiences.map((exp, i) => (
                  <div key={i} className={`bg-white p-8 rounded-2xl shadow-sm border-l-8 ${exp.color} hover:shadow-md transition-shadow`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-slate-900">{exp.company}</h4>
                        <div className="text-lg font-semibold text-blue-600 mt-1">{exp.role}</div>
                      </div>
                      <div className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-sm font-bold flex items-center gap-2">
                        <BarChart3 size={14} /> {exp.period}
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {exp.descriptions.map((desc, j) => (
                        <li key={j} className="flex gap-4 text-slate-600 leading-relaxed text-sm">
                          <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects & Education Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Education */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-8 w-1.5 bg-blue-600 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-slate-800">Pendidikan</h3>
                </div>
                <div className="space-y-6">
                  {educations.map((edu, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm relative">
                      <div className="absolute top-4 right-4 text-slate-100">
                        <GraduationCap size={32} />
                      </div>
                      <h4 className="font-bold text-slate-900 text-lg leading-tight mb-1">{edu.major}</h4>
                      <p className="text-blue-600 font-semibold text-sm mb-3">{edu.institution}</p>
                      <div className="text-xs font-bold text-slate-400 mb-2">{edu.period}</div>
                      <p className="text-xs text-slate-500">{edu.details}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-8 w-1.5 bg-blue-600 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-slate-800">Sertifikasi</h3>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  {[
                    { name: "Junior Web Programming (BNSP)", year: "2024", icon: <Award size={18} className="text-green-500" /> },
                    { name: "Office Basic (BNSP)", year: "2025", icon: <CheckCircle2 size={18} className="text-blue-500" /> },
                    { name: "Bootcamp Front-End (Maxy)", year: "2023", icon: <Code size={18} className="text-purple-500" /> },
                    { name: "English Proficiency Test (477)", year: "2024", icon: <Smartphone size={18} className="text-orange-500" /> }
                  ].map((cert, i) => (
                    <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        {cert.icon}
                        <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{cert.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-300">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Final Project / Skripsi Highlights */}
            <section className="bg-slate-900 text-white p-8 md:p-12 rounded-[2rem] shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
               <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-blue-500 text-[10px] font-bold uppercase rounded-full tracking-wider">Project Unggulan</span>
                 </div>
                 <h3 className="text-3xl font-extrabold mb-4">E-Commerce BBHealthy (Skripsi)</h3>
                 <p className="text-blue-100/80 mb-8 leading-relaxed">
                   Merancang sistem E-Commerce lengkap dengan metode RAD. Menggunakan <strong>Node.js (Frontend) & Laravel (Backend)</strong>.
                   Fitur meliputi manajemen produk, transaksi terintegrasi ekspedisi, dan dashboard admin. 
                   Hasil UAT menunjukkan kepuasan pengguna sebesar <strong>84,6%</strong>.
                 </p>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                       <Database size={14} /> <span>MySQL</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                       <ExternalLink size={14} /> <span>UAT 84.6%</span>
                    </div>
                 </div>
               </div>
            </section>

          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-12 mt-20 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm opacity-50 mb-2">© 2025 Muhammad Hilmi Thabibi. Portofolio dibuat dengan React & Tailwind CSS.</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="https://github.com/WhiteHilmi" target="_blank" className="hover:text-blue-400 transition-colors"><Github size={20} /></a>
            <a href="mailto:muhammadhilmithabibi@gmail.com" className="hover:text-blue-400 transition-colors"><Mail size={20} /></a>
            <a href="https://www.linkedin.com/in/muhammad-hilmi-thabibi-0647161b9" target="_blank" className="hover:text-blue-400 transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
