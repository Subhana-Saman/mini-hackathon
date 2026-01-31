// src/pages/ResumeForm.jsx
import React, { useState } from "react";
import { User, Mail, Phone, BookOpen, Briefcase, Award, Palette, Layout } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const TEMPLATES = [
  { id: "modern", name: "Modern", color: "from-blue-600 to-indigo-600", bgColor: "bg-gradient-to-r from-blue-600 to-indigo-600" },
  { id: "classic", name: "Classic", color: "from-emerald-600 to-teal-600", bgColor: "bg-gradient-to-r from-emerald-600 to-teal-600" },
  { id: "creative", name: "Creative", color: "from-purple-600 to-pink-600", bgColor: "bg-gradient-to-r from-purple-600 to-pink-600" },
  { id: "minimal", name: "Minimal", color: "from-gray-700 to-gray-900", bgColor: "bg-gradient-to-r from-gray-700 to-gray-900" },
];

export default function ResumeForm({ user, setData, selectedTemplate, setSelectedTemplate }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    education: "",
    experience: "",
    objective: "",
    linkedin: "",
    github: "",
  });

  const handleChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    setData && setData(updated);
  };

  // ✅ Save function using logged-in user
  const saveResume = async () => {
    if (!user) {
      alert("Please login first!");
      return;
    }

    try {
      await setDoc(doc(db, "resumes", user.uid), {
        ...form,
        createdAt: new Date(),
      });
      alert("Resume saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving resume!");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 border border-gray-100">
      {/* Template Selection */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Palette className="h-5 w-5 text-purple-600" />
              Choose Template
            </h3>
            <p className="text-gray-500 text-sm">Select a design for your resume</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Layout className="h-4 w-4" />
            <span>{TEMPLATES.find(t => t.id === selectedTemplate)?.name} Template</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                selectedTemplate === template.id
                  ? `border-blue-500 bg-gradient-to-r ${template.color} bg-opacity-10`
                  : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <div className={`h-20 rounded-lg mb-3 ${template.bgColor}`}></div>
              <div className="flex justify-between items-center">
                <span className={`font-medium ${
                  selectedTemplate === template.id ? "text-blue-600" : "text-gray-700"
                }`}>
                  {template.name}
                </span>
                {selectedTemplate === template.id && (
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Personal Info */}
      <div className="space-y-6">
        <div className="border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
            Personal Information
          </h2>
          <p className="text-gray-500 text-sm mt-1">Fill in your basic details</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <User className="h-4 w-4" />
                Full Name *
              </label>
              <input name="name" placeholder="John Doe" onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address *
              </label>
              <input name="email" placeholder="john@example.com" onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number
              </label>
              <input name="phone" placeholder="+1 (555) 123-4567" onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
              <input name="linkedin" placeholder="https://linkedin.com/in/johndoe" onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Profile</label>
              <input name="github" placeholder="https://github.com/johndoe" onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Education */}
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Award className="h-4 w-4" />
              Skills *
            </label>
            <textarea name="skills" placeholder="React.js, Node.js, MongoDB, Tailwind CSS..." onChange={handleChange} rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Education *
            </label>
            <textarea name="education" placeholder="Bachelor of Science in Computer Science, University of Technology, 2020-2024" onChange={handleChange} rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Career Objective</label>
          <textarea name="objective" placeholder="Experienced Frontend Developer seeking..." onChange={handleChange} rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Work Experience *
          </label>
          <textarea name="experience" placeholder="Frontend Developer at Tech Corp..." onChange={handleChange} rows="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-300"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end mt-6">
        <button onClick={saveResume} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
          Save Resume
        </button>
      </div>
    </div>
  );
}
