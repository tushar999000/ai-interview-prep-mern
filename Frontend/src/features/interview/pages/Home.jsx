import React, { useState, useRef } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()
    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d1117] px-6 text-[#e6edf3]">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-gray-800 bg-[#161b22] px-10 py-12 shadow-2xl">
        
       
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500"></div>

      
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Preparing Your Interview
          </h1>
          <p className="mt-2 max-w-md text-sm text-gray-400">
            We're analyzing your resume and job description to generate a
            personalized interview plan. This usually takes a few seconds.
          </p>
        </div>

       
        <div className="flex gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500"></span>
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-blue-500"
            style={{ animationDelay: "0.15s" }}
          ></span>
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-blue-500"
            style={{ animationDelay: "0.3s" }}
          ></span>
        </div>
      </div>
    </main>
  );
}

    return (
        <div className="w-full min-h-screen bg-[#0d1117] text-[#e6edf3] flex flex-col items-center justify-center px-6 py-12 gap-8 font-sans">

            {/* Page Header */}
            <header className="text-center">
                <h1 className="text-[2.25rem] font-bold mb-2 text-[#e6edf3]">
                    Create Your Custom <span className="text-[#ff2d78]">Interview Plan</span>
                </h1>
                <p className="text-[#7d8590] text-[0.95rem] max-w-[480px] mx-auto leading-relaxed">
                    Let our AI analyze the job requirements and your unique profile to build a winning strategy.
                </p>
            </header>

            {/* Main Card */}
            <div className="w-full max-w-[900px] bg-[#161b22] border border-[#2a3348] rounded-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row min-h-[520px]">

                    {/* Left Panel - Job Description */}
                    <div className="flex-1 flex flex-col gap-4 p-6 relative">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="flex items-center text-[#ff2d78]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2 className="text-ece text-base font-semibold flex-1">Target Job Description</h2>
                            <span className="text-[0.7rem] font-semibold px-2 py-0.5 rounded bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30 uppercase tracking-wide">
                                Required
                            </span>
                        </div>
                        <textarea
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className="flex-1 w-full bg-[#1e2535] border border-[#2a3348] rounded-lg px-4 py-3 text-sm resize-none outline-none focus:border-[#ff2d78] transition-colors duration-200 leading-normal placeholder-[#7d8590]"
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className="absolute bottom-9 right-8 text-[0.75rem] text-[#7d8590]">
                            {jobDescription.length} / 5000 chars
                        </div>
                    </div>

                    {/* Vertical Divider */}
                    <div className="w-full h-[1px] md:w-[1px] md:h-auto bg-[#2a3348] shrink-0" />

                    {/* Right Panel - Profile */}
                    <div className="flex-1 flex flex-col gap-3 p-6">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="flex items-center text-[#ff2d78]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2 className="text-base font-semibold flex-1">Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className="flex flex-col gap-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-[#e6edf3] mb-1">
                                Upload Resume
                                <span className="text-[0.7rem] font-semibold px-2 py-0.5 rounded bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30 uppercase tracking-wide">
                                    Best Results
                                </span>
                            </label>
                            <label className="flex flex-col items-center justify-center gap-1.5 px-4 py-6 bg-[#1e2535] border-2 border-dashed border-[#2a3348] rounded-xl cursor-pointer hover:border-[#ff2d78] hover:bg-[#ff2d78]/5 transition-all duration-200" htmlFor="resume">
                                <span className="text-[#ff2d78] mb-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className="text-sm font-medium text-[#e6edf3] m-0">Click to upload or drag &amp; drop</p>
                                <p className="text-[0.75rem] text-[#7d8590] m-0">PDF or DOCX (Max 5MB)</p>
                                <input ref={resumeInputRef} hidden type="file" id="resume" name="resume" accept=".pdf,.docx" />
                            </label>
                        </div>

                        {/* OR Divider */}
                        <div className="flex items-center gap-3 text-[#7d8590] text-[0.75rem] my-1 before:content-[''] before:flex-1 before:h-[1px] before:bg-[#2a3348] after:content-[''] after:flex-1 after:h-[1px] after:bg-[#2a3348]">
                            <span className="whitespace-nowrap">OR</span>
                        </div>

                        {/* Quick Self-Description */}
                        <div className="flex flex-col gap-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-[#e6edf3] mb-1" htmlFor="selfDescription">
                                Quick Self-Description
                            </label>
                            <textarea
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id="selfDescription"
                                name="selfDescription"
                                className="w-full h-24 bg-[#1e2535] border border-[#2a3348] rounded-lg px-4 py-3 text-sm resize-none outline-none focus:border-[#ff2d78] transition-colors duration-200 leading-normal placeholder-[#7d8590]"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className="flex items-start gap-2.5 px-4 py-3 bg-[#1b2a4a] border border-[#2d4a7a] rounded-lg mt-1">
                            <span className="shrink-0 text-[#4a90e2] mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" /></svg>
                            </span>
                            <p className="m-0 text-[0.8rem] text-[#8ab4f8] leading-normal">
                                Either a <strong className="text-[#e6edf3]">Resume</strong> or a <strong className="text-[#e6edf3]">Self Description</strong> is required to generate a personalized plan.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Card Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-[#2a3348] bg-[#161b22]">
                    <span className="text-[0.8rem] text-[#7d8590]">AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button
                        onClick={handleGenerateReport}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-[#ff2d78] to-[#cc2460] text-white text-sm font-semibold border-none rounded-lg cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all duration-150 shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className="flex flex-col gap-3 w-full max-w-[900px]">
                    <h2 className="text-xl font-bold text-[#e6edf3]">My Recent Interview Plans</h2>
                    <ul className="flex gap-3 flex-wrap list-none p-0 m-0">
                        {reports.map(report => (
                            <li 
                                key={report._id} 
                                className="bg-[#161b22] border border-[#2a3348] rounded-lg p-4 flex-1 min-w-[250px] flex flex-col gap-2 cursor-pointer hover:border-[#ff2d78] transition-colors duration-200" 
                                onClick={() => navigate(`/interview/${report._id}`)}
                            >
                                <h3 className="text-base font-semibold text-[#e6edf3] m-0">{report.title || 'Untitled Position'}</h3>
                                <p className="text-[0.8rem] text-[#7d8590] m-0">Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`text-[0.8rem] font-semibold m-0 ${report.matchScore >= 80 ? 'text-green-400' : report.matchScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                                    Match Score: {report.matchScore}%
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Page Footer */}
            <footer className="flex gap-6 mt-4">
                <a href="#" className="text-[0.8rem] text-[#7d8590] no-underline hover:text-[#e6edf3] transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="text-[0.8rem] text-[#7d8590] no-underline hover:text-[#e6edf3] transition-colors duration-200">Terms of Service</a>
                <a href="#" className="text-[0.8rem] text-[#7d8590] no-underline hover:text-[#e6edf3] transition-colors duration-200">Help Center</a>
            </footer>
        </div>
    )
}

export default Home