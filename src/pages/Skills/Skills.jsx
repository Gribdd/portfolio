import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaGitAlt, FaDocker } from "react-icons/fa";
import {
  SiDotnet,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiGraphql,
  SiApollographql,
  SiRedux,
  SiTailwindcss,
  SiVite,
  SiPostgresql,
  SiRedis,
  SiApachekafka,
  SiKubernetes,
  SiHelm,
  SiGitlab,
  SiOpentelemetry,
  SiClaude,
  SiPostman,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { Share2, Network, Workflow, TestTube2, Briefcase } from "lucide-react";

// ---------------- SkillCard ----------------
const SkillCard = ({ icon: Icon, title, skills, color }) => (
  <Card className="group relative overflow-hidden bg-gray-900/80 border-gray-700 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(100,100,255,0.1)] to-transparent group-hover:via-[rgba(100,100,255,0.2)] animate-shimmer"></div>
    <CardContent className="p-6 relative z-10">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`p-3 rounded-xl bg-gray-800/50 ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-15 h-15" />
        </div>
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className="group/badge relative bg-gray-800/50 hover:bg-gray-700/80 text-gray-100 border-gray-600 flex items-center gap-2 py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span className="transform group-hover/badge:scale-110 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

// ---------------- ExperienceCard ----------------
const ExperienceCard = ({
  title,
  company,
  period,
  description,
  icon: Icon,
}) => (
  <div className="group relative overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
    <div className="absolute inset-0 backdrop-blur-lg bg-white/5 rounded-lg" />
    <div className="absolute -inset-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg opacity-0 group-hover:opacity-100 animate-gradient-xy transition-all duration-500" />
    <div className="relative bg-gray-900/90 rounded-lg p-8 h-full border border-gray-800/50 shadow-xl backdrop-blur-xl">
      <div className="relative mb-6">
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-25 rounded-full blur-xl group-hover:opacity-75 animate-pulse transition-all duration-500" />
        <Icon className="w-12 h-12 text-cyan-400 relative z-10 transform group-hover:rotate-12 transition-transform duration-300" />
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          {title}
        </h3>
        <div className="flex justify-between items-center text-gray-300">
          <span className="font-semibold text-blue-400">{company}</span>
          <span className="text-sm font-mono bg-blue-500/10 px-3 py-1 rounded-full">
            {period}
          </span>
        </div>
        <p className="text-gray-300 border-l-4 border-blue-500/50 pl-4 mt-4 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </div>
);

// ---------------- Main Section ----------------
const SkillsAndExperienceSection = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "C#", icon: <TbBrandCSharp className="w-4 h-4 text-[#8b449c]" /> },
        { name: "TypeScript", icon: <SiTypescript className="w-4 h-4 text-[#3178C6]" /> },
        { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: ".NET 10 / ASP.NET Core", icon: <SiDotnet className="w-4 h-4 text-[#512BD4]" /> },
        { name: "GraphQL (HotChocolate)", icon: <SiGraphql className="w-4 h-4 text-[#E10098]" /> },
        { name: "gRPC", icon: <Network className="w-4 h-4 text-[#4DB6AC]" /> },
        { name: "Hangfire Jobs", icon: <Workflow className="w-4 h-4 text-[#60A5FA]" /> },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <SiReact className="w-4 h-4 text-[#61DAFB]" /> },
        { name: "Apollo Client", icon: <SiApollographql className="w-4 h-4 text-white" /> },
        { name: "Redux Toolkit", icon: <SiRedux className="w-4 h-4 text-[#764ABC]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" /> },
        { name: "Vite", icon: <SiVite className="w-4 h-4 text-[#BD34FE]" /> },
      ],
    },
    {
      title: "Data",
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-[#4169E1]" /> },
        { name: "Neo4j", icon: <Share2 className="w-4 h-4 text-[#4581C3]" /> },
        { name: "Redis", icon: <SiRedis className="w-4 h-4 text-[#DC382D]" /> },
        { name: "Kafka", icon: <SiApachekafka className="w-4 h-4 text-white" /> },
        { name: "SQL Server", icon: <DiMsqlServer className="w-4 h-4 text-[#F24E1E]" /> },
      ],
    },
    {
      title: "DevOps",
      skills: [
        { name: "Docker", icon: <FaDocker className="w-4 h-4 text-[#2496ED]" /> },
        { name: "Kubernetes", icon: <SiKubernetes className="w-4 h-4 text-[#326CE5]" /> },
        { name: "Helm", icon: <SiHelm className="w-4 h-4 text-[#0F1689]" /> },
        { name: "GitLab CI/CD", icon: <SiGitlab className="w-4 h-4 text-[#FC6D26]" /> },
        { name: "OpenTelemetry", icon: <SiOpentelemetry className="w-4 h-4 text-[#F5A800]" /> },
        { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
      ],
    },
    {
      title: "Testing & AI",
      skills: [
        { name: "Playwright", icon: <TestTube2 className="w-4 h-4 text-[#2EAD33]" /> },
        { name: "Postman", icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" /> },
        { name: "Claude Code / MCP", icon: <SiClaude className="w-4 h-4 text-[#D97757]" /> },
      ],
    },
  ];

  const experiences = [
    {
      icon: Briefcase,
      title: "Technical Lead",
      company: "First Code Solution",
      period: "Sep 2025 - Present",
      description: `Lead engineer on three client platforms: a property-management SaaS,
      a B2B e-commerce platform and an accounting system. I own the .NET GraphQL services,
      React frontends, third-party integrations and Kubernetes releases from QA to production.`,
    },
    {
      icon: Network,
      title: "Software Developer Intern",
      company: "Arsene Software Solutions",
      period: "Feb 2025 - May 2025",
      description: `Developed Ebisx, a point-of-sale (POS) application built with .NET MAUI,
      ASP.NET Core Web API, MySQL, and SQLite.`,
    },
  ];

  return (
    <main className="pt-20 text-white bg-[rgb(4,8,26)] relative">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

      <section className="w-full max-w-8xl m-auto p-10 px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-0 relative z-10">
        <div className="grid grid-cols-1 py-5 lg:grid-cols-3 gap-8 ">
          {/* Left column: Skills */}
          <div className="lg:col-span-2 flex flex-col h-full  ">
            <h2 className="text-3xl font-bold mb-6">Current Technologies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 flex-1">
              {skillCategories.flatMap((category) =>
                category.skills.map((skill, index) => (
                  <div
                    key={skill.name + index}
                    className="flex items-center gap-2 bg-gray-900/80 border border-gray-700 
                            rounded-lg px-3 py-2 hover:bg-gray-800 transition-all 
                            hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    {skill.icon}
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right column: Experience */}
          <div className="lg:col-span-1 flex flex-col">
            <h2 className="text-3xl font-bold mb-6">Experience</h2>
            <div className="flex flex-col gap-6">
              {experiences.map((exp) => (
                <ExperienceCard key={exp.company} {...exp} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 30px 30px;
        }
      `}</style>
    </main>
  );
};

export default SkillsAndExperienceSection;
