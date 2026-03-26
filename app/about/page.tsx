import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { team } from "@/lib/projects";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
          <Link href="/" className="text-xl font-black tracking-tight">Studio Noir</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/" className="text-gray-400 hover:text-gray-900 transition"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-5xl font-black tracking-tight">About Us</h1>
        </div>

        <div className="max-w-3xl">
          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            Founded in 2016, Studio Noir is a creative agency that believes in the power of bold ideas and meticulous execution. We help brands tell their stories through thoughtful design and innovative technology.
          </p>
          <p className="text-lg text-gray-500 leading-relaxed">
            Our team of 12 creatives brings together diverse backgrounds in design, development, strategy, and storytelling. We&apos;re united by a shared passion for creating work that moves people and drives results.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { title: "Bold Creativity", description: "We push boundaries and challenge conventions to create work that stands out." },
            { title: "Human-Centered", description: "Every design decision is rooted in understanding real people and their needs." },
            { title: "Craft & Detail", description: "We obsess over the details because that's where great work becomes exceptional." },
          ].map((value) => (
            <div key={value.title} className="border-t-2 border-gray-900 pt-6">
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-gray-500 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="mt-24">
          <h2 className="text-4xl font-black tracking-tight mb-12">The Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="aspect-square bg-gray-100 rounded-2xl mb-4 flex items-center justify-center text-4xl font-black text-gray-300 group-hover:bg-brand-50 group-hover:text-brand-300 transition-colors">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
                <p className="text-brand-500 text-xs mt-1">{member.funFact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
