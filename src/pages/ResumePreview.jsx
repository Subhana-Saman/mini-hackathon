// src/pages/ResumePreview.jsx (updated with templates)
import React from "react";
import { Mail, Phone, Award, BookOpen, Briefcase, Download, Linkedin, Github, Target, ExternalLink } from "lucide-react";

const TEMPLATE_STYLES = {
  modern: {
    container: "bg-gradient-to-br from-gray-900 to-gray-800 text-white",
    primary: "from-blue-400 to-purple-400",
    secondary: "bg-white/10",
    iconBg: "bg-white/10",
    textColor: "text-gray-300",
    headingColor: "text-white",
  },
  classic: {
    container: "bg-gradient-to-br from-gray-800 to-gray-700 text-white",
    primary: "from-emerald-400 to-teal-400",
    secondary: "bg-white/10",
    iconBg: "bg-white/10",
    textColor: "text-gray-300",
    headingColor: "text-white",
  },
  creative: {
    container: "bg-gradient-to-br from-gray-800 to-purple-900 text-white",
    primary: "from-purple-400 to-pink-400",
    secondary: "bg-white/10",
    iconBg: "bg-white/10",
    textColor: "text-gray-300",
    headingColor: "text-white",
  },
  minimal: {
    container: "bg-gradient-to-br from-white to-gray-100 text-gray-800",
    primary: "from-gray-800 to-gray-900",
    secondary: "bg-gray-100",
    iconBg: "bg-gray-100",
    textColor: "text-gray-600",
    headingColor: "text-gray-800",
  },
};

export default function ResumePreview({ data, onDownload, template = "modern" }) {
  const styles = TEMPLATE_STYLES[template];
  const isMinimal = template === "minimal";

  return (
    <div className={`${styles.container} rounded-2xl shadow-2xl p-8 space-y-6 transition-all duration-500`}>
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className={`text-3xl font-bold bg-gradient-to-r ${styles.primary} bg-clip-text ${isMinimal ? 'text-transparent' : ''}`}>
            {data.name || "John Doe"}
          </h1>
          <p className={`${styles.textColor} mt-2`}>Frontend Developer</p>
        </div>
        <button
          onClick={onDownload}
          className={`${styles.secondary} hover:opacity-90 backdrop-blur-sm border ${isMinimal ? 'border-gray-200' : 'border-white/20'} px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105`}
        >
          <Download className="h-4 w-4" />
          Download
        </button>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-t border-b border-opacity-10">
        <div className="flex items-center gap-3">
          <div className={`p-2 ${styles.iconBg} rounded-lg`}>
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm opacity-80">Email</p>
            <p className="font-medium">{data.email || "john@example.com"}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`p-2 ${styles.iconBg} rounded-lg`}>
            <Phone className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm opacity-80">Phone</p>
            <p className="font-medium">{data.phone || "+1 (555) 123-4567"}</p>
          </div>
        </div>
        {data.linkedin && (
          <div className="flex items-center gap-3">
            <div className={`p-2 ${styles.iconBg} rounded-lg`}>
              <Linkedin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm opacity-80">LinkedIn</p>
              <a href={data.linkedin} className="font-medium flex items-center gap-1 hover:underline">
                {data.linkedin.replace('https://', '').slice(0, 20)}...
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}
        {data.github && (
          <div className="flex items-center gap-3">
            <div className={`p-2 ${styles.iconBg} rounded-lg`}>
              <Github className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm opacity-80">GitHub</p>
              <a href={data.github} className="font-medium flex items-center gap-1 hover:underline">
                {data.github.replace('https://', '').slice(0, 20)}...
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Career Objective */}
      {data.objective && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className={`h-5 w-5 ${isMinimal ? 'text-gray-600' : 'text-blue-400'}`} />
            <h3 className={`text-lg font-semibold ${styles.headingColor}`}>Career Objective</h3>
          </div>
          <p className={`${styles.textColor} ${styles.secondary} p-4 rounded-xl`}>
            {data.objective}
          </p>
        </div>
      )}

      {/* Skills */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Award className={`h-5 w-5 ${isMinimal ? 'text-gray-600' : 'text-green-400'}`} />
          <h3 className={`text-lg font-semibold ${styles.headingColor}`}>Skills</h3>
        </div>
        <p className={`${styles.textColor} ${styles.secondary} p-4 rounded-xl`}>
          {data.skills || "React.js, Node.js, MongoDB, Tailwind CSS, Firebase"}
        </p>
      </div>

      {/* Education */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className={`h-5 w-5 ${isMinimal ? 'text-gray-600' : 'text-purple-400'}`} />
          <h3 className={`text-lg font-semibold ${styles.headingColor}`}>Education</h3>
        </div>
        <p className={`${styles.textColor} ${styles.secondary} p-4 rounded-xl`}>
          {data.education || "Bachelor of Science in Computer Science, University of Technology, 2020-2024"}
        </p>
      </div>

      {/* Experience */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Briefcase className={`h-5 w-5 ${isMinimal ? 'text-gray-600' : 'text-yellow-400'}`} />
          <h3 className={`text-lg font-semibold ${styles.headingColor}`}>Work Experience</h3>
        </div>
        <p className={`${styles.textColor} ${styles.secondary} p-4 rounded-xl whitespace-pre-line`}>
          {data.experience || "Frontend Developer at Tech Corp, 2022-Present\n• Developed responsive web applications\n• Collaborated with cross-functional teams\n• Improved application performance"}
        </p>
      </div>
    </div>
  );
}