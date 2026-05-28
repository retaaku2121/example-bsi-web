export default function BinaSainsIndonesiaProfile() {
  const services = [
    {
      title: 'Pelatihan & Edukasi',
      desc: 'Program pelatihan berbasis teknologi dan pengembangan kompetensi untuk siswa, mahasiswa, dan profesional.',
      icon: '🎓'
    },
    {
      title: 'Pengembangan Sistem',
      desc: 'Membangun solusi digital modern seperti website, sistem informasi, dan aplikasi bisnis.',
      icon: '💻'
    },
    {
      title: 'Konsultasi IT',
      desc: 'Pendampingan transformasi digital dan solusi teknologi untuk mendukung perkembangan bisnis.',
      icon: '🚀'
    },
  ];

  const portfolio = [
    'Sistem Informasi Akademik',
    'Website Company Profile',
    'Aplikasi Pengaduan Mahasiswa',
    'Dashboard Monitoring Data',
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">
            Bina Sains <span className="text-cyan-400">Indonesia</span>
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-slate-300">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#services" className="hover:text-cyan-400 transition">Services</a>
            <a href="#portfolio" className="hover:text-cyan-400 transition">Portfolio</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"
      >
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-400 uppercase tracking-[6px] mb-4 text-sm">
              Technology & Education
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Building Modern Digital Solutions
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Bina Sains Indonesia hadir sebagai perusahaan yang bergerak di bidang
              teknologi, pendidikan, dan pengembangan solusi digital modern untuk
              mendukung transformasi bisnis dan pendidikan di era digital.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-cyan-400 text-slate-900 font-semibold hover:scale-105 transition">
                Explore More
              </button>

              <button className="px-8 py-4 rounded-2xl border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition">
                Contact Us
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-[350px] h-[350px] rounded-[40px] bg-gradient-to-br from-cyan-400 to-blue-600 shadow-2xl shadow-cyan-500/20 flex items-center justify-center text-8xl font-black text-white">
              BSI
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="bg-slate-800 rounded-[30px] p-10 border border-slate-700 shadow-xl">
              <h2 className="text-4xl font-bold mb-6">
                About <span className="text-cyan-400">Company</span>
              </h2>

              <p className="text-slate-300 leading-relaxed mb-5">
                Bina Sains Indonesia merupakan perusahaan yang berfokus pada
                pengembangan teknologi informasi, pendidikan, serta solusi digital
                inovatif yang mampu membantu individu maupun perusahaan berkembang
                di era modern.
              </p>

              <p className="text-slate-300 leading-relaxed">
                Dengan semangat inovasi dan profesionalisme, kami berkomitmen
                menghadirkan layanan terbaik yang mengutamakan kualitas,
                efisiensi, dan kepuasan pelanggan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700">
              <h3 className="text-5xl font-black text-cyan-400 mb-2">5+</h3>
              <p className="text-slate-300">Years Experience</p>
            </div>

            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700">
              <h3 className="text-5xl font-black text-cyan-400 mb-2">100+</h3>
              <p className="text-slate-300">Projects Completed</p>
            </div>

            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700">
              <h3 className="text-5xl font-black text-cyan-400 mb-2">50+</h3>
              <p className="text-slate-300">Professional Clients</p>
            </div>

            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700">
              <h3 className="text-5xl font-black text-cyan-400 mb-2">24/7</h3>
              <p className="text-slate-300">Support System</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-3 text-sm">
            Our Services
          </p>

          <h2 className="text-5xl font-black mb-4">
            What We <span className="text-cyan-400">Provide</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan teknologi dan pendidikan untuk
            membantu perkembangan bisnis dan sumber daya manusia.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-[30px] p-10 hover:-translate-y-2 transition duration-300 shadow-xl"
            >
              <div className="text-6xl mb-6">{service.icon}</div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>

              <p className="text-slate-400 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-28 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 uppercase tracking-[5px] mb-3 text-sm">
              Portfolio
            </p>

            <h2 className="text-5xl font-black">
              Our Latest <span className="text-cyan-400">Projects</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolio.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 rounded-[28px] p-8 h-[250px] flex flex-col justify-between hover:scale-105 transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-cyan-400/20 flex items-center justify-center text-3xl">
                  💡
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3">{item}</h3>
                  <p className="text-slate-400 text-sm">
                    Solusi digital modern dengan desain responsif dan teknologi terkini.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-black mb-6">
            Ready to Build Your Digital Future?
          </h2>

          <p className="text-lg mb-8 text-slate-100">
            Mari bekerja sama untuk menghadirkan solusi digital yang modern,
            inovatif, dan berkualitas.
          </p>

          <button className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-bold hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-cyan-400 uppercase tracking-[5px] mb-3 text-sm">
              Contact
            </p>

            <h2 className="text-5xl font-black mb-6">
              Let’s Talk About Your Project
            </h2>

            <p className="text-slate-400 leading-relaxed mb-8">
              Hubungi kami untuk konsultasi dan pengembangan solusi digital sesuai kebutuhan Anda.
            </p>

            <div className="space-y-5 text-slate-300">
              <div>
                <strong>Email:</strong> info@binasainsindonesia.com
              </div>

              <div>
                <strong>Phone:</strong> +62 812 0000 0000
              </div>

              <div>
                <strong>Location:</strong> Pekanbaru, Indonesia
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-[30px] p-10">
            <div className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              ></textarea>

              <button className="w-full bg-cyan-400 text-slate-900 font-bold py-4 rounded-2xl hover:scale-[1.02] transition">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 bg-slate-950">
        © 2026 Bina Sains Indonesia. All Rights Reserved.
      </footer>
    </div>
  );
}
