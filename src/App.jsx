// src/App.jsx
import React, { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ResumeForm from "./pages/ResumeForm";
import ResumePreview from "./pages/ResumePreview";
import jsPDF from "jspdf";
import { FileText, LayoutDashboard, LogOut, ArrowRight, Sparkles } from "lucide-react";

export default function App() {
  const [active, setActive] = useState("login");
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [resumeData, setResumeData] = useState({});
  const [showResumePage, setShowResumePage] = useState(false);

  const handleContinue = () => setShowResumePage(true);
  const handleLogout = () => {
    setLoggedIn(false);
    setUser(null);
    setShowResumePage(false);
  };

  const downloadPDF = () => {
    const pdf = new jsPDF();
    pdf.setFontSize(16);
    pdf.text(`Name: ${resumeData.name || "John Doe"}`, 10, 10);
    pdf.text(`Email: ${resumeData.email || "john@example.com"}`, 10, 20);
    pdf.text(`Phone: ${resumeData.phone || "+1 (555) 123-4567"}`, 10, 30);
    pdf.text(`Skills: ${resumeData.skills || "React.js, Node.js, MongoDB"}`, 10, 40);
    pdf.text(`Education: ${resumeData.education || "BS in Computer Science"}`, 10, 60);
    pdf.text(`Experience: ${resumeData.experience || "Frontend Developer"}`, 10, 80);
    pdf.save("resume.pdf");
  };

  if (showResumePage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
        <nav className="bg-white rounded-2xl shadow-lg p-4 mb-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-xl">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">ResumeBuilder Pro</h1>
              <p className="text-sm text-gray-500">Create professional resumes in minutes</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </nav>

        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Build Your Professional Resume
              <Sparkles className="inline-block h-8 w-8 text-yellow-500 ml-2" />
            </h1>
            <p className="text-gray-600 text-lg">
              Fill in your details on the left and see your resume update in real-time
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <ResumeForm setData={setResumeData} />
            <ResumePreview data={resumeData} onDownload={downloadPDF} />
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-4 bg-white rounded-2xl shadow-lg p-6">
              <div className="p-3 bg-green-100 rounded-xl">
                <LayoutDashboard className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-800">Ready to download?</h3>
                <p className="text-sm text-gray-600">Your resume will be saved as a professional PDF</p>
              </div>
              <button
                onClick={downloadPDF}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <FileText className="h-5 w-5" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl grid lg:grid-cols-2 overflow-hidden border border-gray-100">
        <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/10 opacity-10"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                <FileText className="h-8 w-8" />
              </div>
              <h1 className="text-2xl font-bold">ResumeBuilder Pro</h1>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Create Your Perfect Resume in Minutes
            </h2>
            <p className="text-blue-100 text-lg">
              Join thousands of professionals who have landed their dream jobs with our
              professional resume builder.
            </p>
          </div>

          <div className="relative space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <div className="h-2 w-2 bg-white rounded-full"></div>
              </div>
              <span>Professional Templates</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <div className="h-2 w-2 bg-white rounded-full"></div>
              </div>
              <span>Real-time Preview</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <div className="h-2 w-2 bg-white rounded-full"></div>
              </div>
              <span>One-click PDF Export</span>
            </div>
          </div>
        </div>

        <div className="p-10 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800">
              {active === "login" ? "Welcome Back" : "Get Started"}
            </h3>
            <p className="text-gray-500 mt-2">
              {active === "login"
                ? "Sign in to continue building your resume"
                : "Create an account to start building"}
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-2xl p-1 inline-flex">
              <button
                onClick={() => setActive("login")}
                className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                  active === "login"
                    ? "bg-white shadow-lg text-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActive("signup")}
                className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                  active === "signup"
                    ? "bg-white shadow-lg text-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {active === "login" ? (
            <Login setUser={setUser} setLoggedIn={setLoggedIn} />
          ) : (
            <Signup setUser={setUser} setLoggedIn={setLoggedIn} />
          )}

          {loggedIn && !showResumePage && (
            <div className="mt-8">
              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-xl font-medium hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                Continue to Resume Builder
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-100">
            <p className="text-center text-sm text-gray-500">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}