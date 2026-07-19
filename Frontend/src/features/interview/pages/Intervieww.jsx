import React, { useState, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate, useParams } from 'react-router'

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>) },
    { id: 'roadmap', label: 'Preparation Roadmap', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>) },
]

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className="bg-[#161b26] border border-[#222a3a] rounded-xl overflow-hidden transition-all duration-200 hover:border-[#313d54] hover:shadow-md">
            <div 
                className="flex items-start gap-4 p-4 cursor-pointer select-none" 
                onClick={() => setOpen(o => !o)}
            >
                <span className="shrink-0 text-xs font-semibold text-[#6366f1] bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-md px-2 py-0.5 mt-0.5">
                    Q{index + 1}
                </span>
                <p className="flex-1 m-0 text-sm font-medium text-[#f3f4f6] leading-relaxed">{item.question}</p>
                <span className={`shrink-0 text-[#9ca3af] transition-transform duration-200 mt-1 ${open ? 'rotate-180 text-[#6366f1]' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                </span>
            </div>
            {open && (
                <div className="px-4 pb-4 flex flex-col gap-4 border-t border-[#222a3a] pt-4 bg-[#111622]/50">
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[0.65rem] font-bold text-[#a78bfa] bg-[#a78bfa]/10 border border-[#a78bfa]/20 px-2 py-0.5 rounded tracking-wider w-fit uppercase">
                            Intention
                        </span>
                        <p className="m-0 text-sm text-[#9ca3af] leading-relaxed">{item.intention}</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[0.65rem] font-bold text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/20 px-2 py-0.5 rounded tracking-wider w-fit uppercase">
                            Model Answer
                        </span>
                        <p className="m-0 text-sm text-[#d1d5db] bg-[#0d1117] p-3 rounded-lg border border-[#222a3a] leading-relaxed">
                            {item.answer}
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="flex flex-col gap-3 p-[1rem_0_1.5rem_3.5rem] relative before:content-[''] before:absolute before:left-[21px] before:top-[1.4rem] before:w-3 before:h-3 before:rounded-full before:bg-[#0d1117] before:border-2 before:border-[#6366f1] before:z-10">
        <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#6366f1] bg-[#6366f1]/10 border border-[#6366f1]/25 px-2.5 py-0.5 rounded-full">
                Day {day.day}
            </span>
            <h3 className="m-0 text-[0.95rem] font-semibold text-[#f3f4f6]">{day.focus}</h3>
        </div>
        <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {day.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#9ca3af] leading-relaxed">
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#4b5563] mt-2" />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [interviewId])

    if (loading || !report) {
        return (
            <main className="w-full min-h-screen bg-[#0d1117] text-[#f3f4f6] flex flex-col items-center justify-center font-sans">
                <div className="w-8 h-8 border-4 border-[#6366f1] border-t-transparent rounded-full animate-spin mb-4"></div>
                <h1 className="text-lg font-medium text-[#9ca3af]">Loading your interview plan...</h1>
            </main>
        )
    }

    // Dynamic ring and text color configurations matching severity levels
    const scoreRingClass =
        report.matchScore >= 80 ? 'border-[#10b981]' :
            report.matchScore >= 60 ? 'border-[#f59e0b]' : 'border-[#ef4444]'

    const scoreTextClass =
        report.matchScore >= 80 ? 'text-[#10b981]' :
            report.matchScore >= 60 ? 'text-[#f59e0b]' : 'text-[#ef4444]'

    return (
        <div className="min-h-screen bg-[#0d1117] text-[#f3f4f6] font-sans flex items-stretch p-6 box-border">
            <div className="flex flex-col lg:flex-row w-full max-w-[1280px] mx-auto bg-[#111622] border border-[#222a3a] rounded-2xl justify-between overflow-hidden shadow-xl">

                {/* ── Left Nav ── */}
                <nav className="w-full lg:w-[240px] shrink-0 p-6 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#222a3a]">
                    <div className="flex flex-col gap-1">
                        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#6b7280] px-3 mb-3">Sections</p>
                        {NAV_ITEMS.map(item => {
                            const isActive = activeNav === item.id;
                            return (
                                <button
                                    key={item.id}
                                    className={`flex items-center gap-3 w-full p-2.5 rounded-lg font-sans text-sm font-medium cursor-pointer text-left transition-all duration-150 ${
                                        isActive 
                                        ? 'bg-[#6366f1]/10 text-[#818cf8]' 
                                        : 'text-[#9ca3af] hover:bg-[#161b26] hover:text-[#f3f4f6]'
                                    }`}
                                    onClick={() => setActiveNav(item.id)}
                                >
                                    <span className={`flex items-center shrink-0 ${isActive ? '[&>svg]:stroke-[#818cf8]' : '[&>svg]:stroke-[#9ca3af]'}`}>
                                        {item.icon}
                                    </span>
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                    
                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#6366f1] text-white text-sm font-medium rounded-lg hover:bg-[#4f46e5] active:scale-[0.98] transition-all shadow-sm shadow-[#6366f1]/10 w-full"
                    >
                        <svg height="16" width="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path></svg>
                        Download Resume
                    </button>
                </nav>

                {/* ── Center Content ── */}
                <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-h-none lg:max-h-[calc(100vh-3rem)] pb-20">
                    {activeNav === 'technical' && (
                        <section className="min-h-full">
                            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#222a3a]">
                                <h2 className="text-lg font-semibold text-[#f3f4f6] m-0">Technical Questions</h2>
                                <span className="text-xs font-medium text-[#9ca3af] bg-[#161b26] px-3 py-1 rounded-full border border-[#222a3a]">
                                    {report.technicalQuestions.length} Items
                                </span>
                            </div>
                            <div className="flex flex-col gap-3">
                                {report.technicalQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section className="min-h-full">
                            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#222a3a]">
                                <h2 className="text-lg font-semibold text-[#f3f4f6] m-0">Behavioral Questions</h2>
                                <span className="text-xs font-medium text-[#9ca3af] bg-[#161b26] px-3 py-1 rounded-full border border-[#222a3a]">
                                    {report.behavioralQuestions.length} Items
                                </span>
                            </div>
                            <div className="flex flex-col gap-3">
                                {report.behavioralQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section className="min-h-full">
                            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#222a3a]">
                                <h2 className="text-lg font-semibold text-[#f3f4f6] m-0">Preparation Roadmap</h2>
                                <span className="text-xs font-medium text-[#9ca3af] bg-[#161b26] px-3 py-1 rounded-full border border-[#222a3a]">
                                    {report.preparationPlan.length} Days
                                </span>
                            </div>
                            <div className="flex flex-col gap-0 relative before:content-[''] before:absolute before:left-[26px] before:top-4 before:bottom-4 before:w-0.5 before:bg-[#222a3a]">
                                {report.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                {/* ── Right Sidebar ── */}
                <aside className="w-full lg:w-[260px] shrink-0 p-6 flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-[#222a3a] bg-[#131926]">

                    {/* Match Score */}
                    <div className="flex flex-col items-center gap-4 bg-[#161b26] p-4 rounded-xl border border-[#222a3a]">
                        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#6b7280] m-0 self-start">Match Score</p>
                        <div className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 bg-[#0d1117] relative ${scoreRingClass}`}>
                            <span className="text-2xl font-bold text-[#f3f4f6]">{report.matchScore}</span>
                            <span className="text-[0.65rem] text-[#9ca3af] absolute bottom-3">%</span>
                        </div>
                        <p className={`m-0 text-xs font-medium text-center ${scoreTextClass}`}>
                            {report.matchScore >= 80 ? 'Excellent match for this role' : 'Good match, needs minor prep'}
                        </p>
                    </div>

                    {/* Skill Gaps */}
                    <div className="flex flex-col gap-3">
                        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#6b7280] m-0">Skill Gaps</p>
                        <div className="flex flex-wrap gap-2">
                            {report.skillGaps.map((gap, i) => {
                                let severityClass = '';
                                if (gap.severity === 'high') severityClass = 'text-[#ef4444] bg-[#ef4444]/10 border-[#ef4444]/20';
                                else if (gap.severity === 'medium') severityClass = 'text-[#f59e0b] bg-[#f59e0b]/10 border-[#f59e0b]/20';
                                else severityClass = 'text-[#10b981] bg-[#10b981]/10 border-[#10b981]/20';

                                return (
                                    <span key={i} className={`text-xs font-medium px-2.5 py-1 rounded-md border cursor-default ${severityClass}`}>
                                        {gap.skill}
                                    </span>
                                );
                            })}
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    )
}

export default Interview