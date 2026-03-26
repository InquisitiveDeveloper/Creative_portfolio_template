import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone, MapPin, Palette, Twitter, Github } from "lucide-react";
import { projects, services } from "@/lib/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="text-xl font-black tracking-tight">Studio Noir</Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/work" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Work</Link>
              <Link href="/about" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">About</Link>
              <a href="#services" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Services</a>
              <Link href="/contact" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter leading-[0.85]">
                We<br />Create<br />
                <span className="bg-gradient-to-r from-brand-500 to-orange-500 bg-clip-text text-transparent">Digital</span>
                <br />Experiences
              </h1>
              <p className="mt-8 text-lg text-gray-500 max-w-md leading-relaxed">
                We are a creative agency crafting bold digital experiences that captivate audiences and drive growth.
              </p>
              <Link href="/work" className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-brand-600 transition group">
                View Our Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative hidden lg:block h-[500px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brand-400 to-orange-400 rounded-full blur-sm" />
              <div className="absolute bottom-16 right-24 w-48 h-48 bg-gradient-to-br from-violet-400 to-purple-400 rounded-full blur-sm" />
              <div className="absolute top-20 right-40 w-40 h-40 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">Portfolio</p>
          <h2 className="text-5xl font-black tracking-tight">Selected Work</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link key={project.id} href="/work"
              className={`group relative overflow-hidden rounded-3xl ${project.size === "large" ? "md:col-span-2 aspect-[21/9]" : "aspect-square"}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-white/70">{project.category}</span>
                      <span className="text-sm text-white/40">{project.year}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{project.name}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">What We Do</p>
          <h2 className="text-5xl font-black tracking-tight">Services</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {services.map((service) => (
            <div key={service.number} className="group p-8 first:pl-0 last:pr-0">
              <span className="text-7xl font-black text-gray-100 group-hover:text-brand-500 transition-colors duration-300">{service.number}</span>
              <h3 className="text-xl font-bold mt-4 mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              We&apos;re a team of 12 creatives based in{" "}
              <span className="bg-gradient-to-r from-brand-500 to-orange-500 bg-clip-text text-transparent">San Francisco</span>
            </h2>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-brand-600 transition group">
              Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "12", label: "Team Members" },
              { number: "150+", label: "Projects Completed" },
              { number: "8", label: "Years of Experience" },
              { number: "40+", label: "Design Awards" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-5xl font-black">{stat.number}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-y border-gray-100 py-16 overflow-hidden">
        <div className="flex items-center gap-8 justify-center flex-wrap">
          {["Acme", "Globex", "Initech", "Umbrella", "Stark", "Wayne"].map((name, i) => (
            <span key={name} className="text-5xl md:text-6xl font-black text-gray-200 tracking-tight flex items-center gap-8">
              {i > 0 && <span className="text-gray-200 text-2xl">•</span>}
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <span className="text-9xl font-serif text-gray-100 leading-none select-none">&ldquo;</span>
        <p className="text-2xl md:text-3xl font-medium text-gray-900 leading-relaxed -mt-16">
          Studio Noir transformed our brand completely. Their creative vision and execution exceeded all expectations.
        </p>
        <div className="mt-8">
          <p className="font-bold">Amanda Ross</p>
          <p className="text-gray-500 text-sm">CEO at Luminary</p>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Let&apos;s Start a Project<br />
            <span className="bg-gradient-to-r from-brand-500 to-orange-500 bg-clip-text text-transparent">Together</span>
          </h2>
          <div className="mt-10 flex flex-col items-center gap-4 text-lg text-gray-500">
            <a href="mailto:hello@studionoir.com" className="flex items-center gap-2 hover:text-gray-900 transition">
              <Mail className="w-5 h-5" /> hello@studionoir.com
            </a>
            <a href="tel:+14155550100" className="flex items-center gap-2 hover:text-gray-900 transition">
              <Phone className="w-5 h-5" /> +1 (415) 555-0100
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-5 h-5" /> San Francisco, CA
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <span className="text-sm font-black">Studio Noir</span>
          <p className="text-sm text-gray-400">&copy; 2024 All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-gray-900 transition"><Palette className="w-4 h-4" /></a>
            <a href="#" className="text-gray-400 hover:text-gray-900 transition"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="text-gray-400 hover:text-gray-900 transition"><Github className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
