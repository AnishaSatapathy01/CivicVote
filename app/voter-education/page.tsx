"use client"
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { TipLogo } from "@/assests/logo";
import { fetchVoterEducationContent } from "@/lib/voterEducationData";
import { PageContent, VotingStep } from "@/lib/voterEducationData";
import ElectionDates from "@/components/election/ElectionDates";
import OfficialResources from "@/components/election/OfficialResources";
import CommonQuestions from "@/components/election/Commonquestions";
// ─── Skeleton loader ──────────────────────────────────────────────────────────

function StepSkeleton() {
    return (
        <div className="flex gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse">
            <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />
            <div className="flex-1 space-y-3 pt-1">
                <div className="h-4 w-2/5 rounded bg-slate-200" />
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
                <div className="h-3 w-1/3 rounded bg-blue-100 mt-2" />
            </div>
        </div>
    );
}

// ─── Step card ────────────────────────────────────────────────────────────────

function StepCard({ step, index }: { step: VotingStep; index: number }) {
    return (
        <div
            className="group flex gap-5 rounded-2xl border border-slate-100 bg-white p-9 shadow-sm
                 transition-all  hover:shadow-md hover:-translate-y-0.5"
            style={{ animationDelay: `${index * 80}ms` }}
        >
            {/* Number badge */}
            <div
                className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full
                      bg-blue-600 text-white font-bold shadow-md text-[16px]
                      bg-blue-700 transition-colors duration-200"
            >
                {step.id}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <h3 className="mb-2 text-[20px] font-semibold text-slate-800 leading-snug">
                    {step.title}
                </h3>
                <p className="mb-3 text-sm text-[16px] text-slate-500 leading-relaxed">
                    {step.description}
                </p>

                {/* Tip pill */}
                <Box className="inline-flex items-center gap-2 py-1 px-2 text-xs bg-[#EFF6FF] rounded-md font-medium text-blue-600">
                     <TipLogo />
                    {step.tip}
                </Box>
            </div>
        </div>
    );
}


// ─── Page ─────────────────────────────────────────────────────────────────────

export default function VoterEducation() {
    const [content, setContent] = useState<PageContent | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchVoterEducationContent()
            .then(setContent)
            .catch(() => setError("Failed to load content. Please try again."))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 font-sans">


            {/* ── Hero ── */}
            <header className="bg-gradient-to-b from-blue-50 to-slate-50 px-6 py-16 text-center">
                {loading ? (
                    <div className="mx-auto max-w-lg animate-pulse space-y-4">
                        <div className="mx-auto h-9 w-72 rounded-lg bg-slate-200" />
                        <div className="mx-auto h-4 w-96 rounded bg-slate-100" />
                    </div>
                ) : error ? null : (
                    <>
                        <Typography variant="h1" >
                            {content?.heroTitle}
                        </Typography>

                        <Typography variant="subtitle2" className="!mt-[15px] !text-gray-600">
                            {content?.heroSubtitle}
                        </Typography>
                    </>
                )}
            </header>
            <div className="h-px bg-gray-200 w-full my-8"></div>

            {/* ── Steps section ── */}
            <main className="mx-auto max-w-4xl px-4 py-14">
                {/* Section heading */}
                <div className="mb-8 text-center">
                    {loading ? (
                        <div className="mx-auto h-7 w-52 animate-pulse rounded-lg bg-slate-200" />
                    ) : (
                        <Typography variant="h4" className="!text-[30px]  !font-bold">
                            {content?.sectionTitle}
                        </Typography>
                    )}
                </div>

                {/* Error state */}
                {error && (
                    <div className="rounded-xl border border-red-100 bg-red-50 px-6 py-5 text-center text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Loading skeletons */}
                {loading && !error && (
                    <div className="flex flex-col gap-4">
                        {[...Array(3)].map((_, i) => (
                            <StepSkeleton key={i} />
                        ))}
                    </div>
                )}

                {/* Step cards */}
                {!loading && !error && content && (
                    <div className="flex flex-col gap-4">
                        {content.steps.map((step, i) => (
                            <StepCard key={step.id} step={step} index={i} />
                        ))}
                    </div>
                )}
                <ElectionDates />
                
               

            </main>
            <CommonQuestions />
             <OfficialResources />
            <Box className="bg-slate-100 py-7 px-5 text-center border-t border-slate-200">
                <p className="text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
                    This page provides general informational guidance. For official and legally binding information, please refer to government and electoral authority sources.
                </p>
            </Box>
        </div>

    );
}