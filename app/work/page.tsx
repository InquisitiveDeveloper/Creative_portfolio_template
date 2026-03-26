"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

const allCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function WorkPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight">Studio Noir</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-gray-400 hover:text-gray-900 transition"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-5xl font-black tracking-tight">Our Work</h1>
        </div>
        <p className="text-gray-500 mb-10">Selected projects from our portfolio</p>

        <div className="flex flex-wrap gap-2 mb-12">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                active === cat ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <div key={project.id} className={`group relative overflow-hidden rounded-3xl cursor-pointer ${project.size === "large" ? "md:col-span-2 aspect-[21/9]" : "aspect-square"}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-medium text-white/70">{project.category}</span>
                    <span className="text-sm text-white/40">{project.year}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{project.name}</h3>
                  <p className="text-white/60 text-sm mt-1">{project.description}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
