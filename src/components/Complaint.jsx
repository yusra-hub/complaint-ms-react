import React from "react"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addComplaint } from "./complaintsStore";

function Complaint() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !category || !description.trim()) {
      alert("Please fill all required fields.");
      return;
    }
const handleSubmit = (e) => {
  e.preventDefault();

  // Validate form
  if (!title.trim() || !category || !description.trim()) {
    alert("Please fill all required fields.");
    return;
  }

  try {
    const complaintData = {
      studentId: localStorage.getItem("studentId"),
      student: localStorage.getItem("studentName"),
      title: title.trim(),
      category,
      priority,
      description: description.trim()
    };

    // Save complaint using existing store function
    const newComplaint = addComplaint(complaintData);

    if (!newComplaint) {
      alert("Complaint could not be submitted. Please try again.");
      return;
    }

    alert("Complaint submitted successfully!");

  
    setTitle("");
    setCategory("");
    setPriority("Medium");
    setDescription("");
    navigate("/dashboard");

  } catch (error) {
    console.error("Complaint submission error:", error);
    alert("Something went wrong while submitting your complaint.");
  }
};
    addComplaint({
      studentId: localStorage.getItem("studentId"),
      student: localStorage.getItem("studentName"),
      title: title.trim(),
      category,
      priority,
      description: description.trim()
    });

    alert("Complaint submitted successfully!");

    setTitle("");
    setCategory("");
    setPriority("Medium");
    setDescription("");

    navigate("/dashboard");
  };

  const inputStyle =
    "w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 outline-none transition focus:border-green-800 focus:bg-white focus:ring-4 focus:ring-green-900/10";

  return (
    <div className="min-h-screen bg-[#f7f8f3] px-5 py-8 md:px-10 lg:px-16">


      <div className="flex items-center justify-between mb-12">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-sm font-semibold text-[#14532d] hover:text-[#ca8a04] transition"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <path
              d="M19 12H5M12 19l-7-7 7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to Dashboard
        </Link>

        <span className="rounded-full bg-green-100 px-4 py-2 text-[11px] font-bold tracking-widest text-green-900">
          STUDENT PORTAL
        </span>
      </div>

     
      <div className="mb-9 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#14532d] text-white shadow-lg shadow-green-900/15">
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
            <path
              d="M12 8v4m0 4h.01M10.3 3.8L1.9 18.2a2 2 0 001.7 3h16.8a2 2 0 001.7-3L13.7 3.8a2 2 0 00-3.4 0z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div>
          <p className="mb-1 text-[11px] font-extrabold tracking-[2px] text-[#ca8a04]">
            WE'RE HERE TO HELP
          </p>
          <h1 className="text-2xl font-extrabold text-[#14532d] md:text-3xl">
            Submit a Complaint
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            Share your concern with us. Our team is here to listen
            and help you find a solution.
          </p>
        </div>
      </div>

      
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">

      
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(24,55,34,0.05)] md:p-9">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-5">
            <div>
              <h2 className="text-xl font-bold text-[#14532d]">
                Complaint Details
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Please provide the information below.
              </p>
            </div>

            <span className="text-[11px] text-gray-400">
              * Required fields
            </span>
          </div>

          <form onSubmit={handleSubmit}>

        
            <div className="mb-6">
              <label
                htmlFor="complaint-title"
                className="mb-2 block text-sm font-bold text-gray-700"
              >
                Complaint Title <span className="text-[#ca8a04]">*</span>
              </label>

              <input
                id="complaint-title"
                type="text"
                placeholder="Enter a short title for your complaint"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputStyle}
                required
              />
            </div>

            
            <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label
                  htmlFor="complaint-category"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Category <span className="text-[#ca8a04]">*</span>
                </label>

                <select
                  id="complaint-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputStyle}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Academic">Academic</option>
                  <option value="Administration">Administration</option>
                  <option value="Facilities">Facilities</option>
                  <option value="Technical">Technical</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Priority Level
                </label>

                <div className="flex h-12 gap-2">
                  {["Low", "Medium", "High"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setPriority(level)}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                        priority === level
                          ? level === "Low"
                            ? "border-green-500 bg-green-50 text-green-800"
                            : level === "Medium"
                            ? "border-[#ca8a04] bg-yellow-50 text-yellow-800"
                            : "border-red-400 bg-red-50 text-red-700"
                          : "border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          level === "Low"
                            ? "bg-green-500"
                            : level === "Medium"
                            ? "bg-[#ca8a04]"
                            : "bg-red-500"
                        }`}
                      />
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            
            <div className="mb-7">
              <label
                htmlFor="complaint-description"
                className="mb-2 block text-sm font-bold text-gray-700"
              >
                Describe Your Concern{" "}
                <span className="text-[#ca8a04]">*</span>
              </label>

              <textarea
                id="complaint-description"
                rows="6"
                placeholder="Explain your complaint in detail. Include relevant information that can help us understand your concern..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`${inputStyle} h-auto min-h-36 resize-y py-4 leading-6`}
                required
              />

              <p className="mt-2 text-[11px] text-gray-400">
                Please provide enough details to help us resolve your issue.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">

              <Link
                to="/dashboard"
                className="rounded-xl bg-gray-100 px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-200"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="flex items-center justify-center gap-3 rounded-xl bg-[#14532d] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-0.5 hover:bg-[#0f4022]"
              >
                Submit Complaint

                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M5 12h14m-7-7l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

          </form>
        </div>

        
        <aside className="relative overflow-hidden rounded-2xl bg-[#14532d] p-7 text-white shadow-xl shadow-green-900/10">

          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10 shadow-[0_0_0_20px_rgba(255,255,255,0.02),0_0_0_40px_rgba(255,255,255,0.02)]" />

          <div className="relative">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#f5d16a]">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path
                  d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3 className="text-xl font-extrabold">
              Your Voice Matters
            </h3>

            <p className="mt-3 text-xs leading-7 text-green-100">
              Every complaint is important. We are committed to
              providing a safe and supportive learning environment.
            </p>

            <div className="my-7 h-px bg-white/15" />

            <h4 className="mb-5 text-sm font-bold text-[#f5d16a]">
              Before submitting
            </h4>

            {[
              "Write a clear and meaningful complaint title.",
              "Select the category that best describes your issue.",
              "Explain your concern with relevant details."
            ].map((item, index) => (
              <div key={index} className="mb-5 flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[10px] font-bold text-[#f5d16a]">
                  0{index + 1}
                </span>

                <p className="pt-1 text-xs leading-6 text-green-50">
                  {item}
                </p>
              </div>
            ))}

            <div className="mt-7 flex items-start gap-2 rounded-xl bg-white/10 p-4 text-xs leading-5 text-green-50">
              <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-5 w-5 shrink-0 text-[#f5d16a]">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M12 11v5m0-8h.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              Your complaint will be submitted for review.
            </div>
          </div>
        </aside>

      </div>

      
      <footer className="py-9 text-center text-[11px] text-gray-400">
        © 2026 Educare Student Portal. All rights reserved.
      </footer>

    </div>
  );
}

export default Complaint;
