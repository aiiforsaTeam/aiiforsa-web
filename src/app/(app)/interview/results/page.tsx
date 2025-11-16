'use client';

import InterviewSteps from '@/components/interview/InterviewSteps';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Repeat } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

function CircularProgress({ score }: { score: number }) {
    const radius = 48;
    const stroke = 8;
    const normalizedRadius = radius - stroke / 2;
    const circumference = 2 * Math.PI * normalizedRadius;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    return (
        <svg
            width="96"
            height="96"
            viewBox={`0 0 ${radius * 2} ${radius * 2}`}
            className="block"
        >
            <defs>
                <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#fb923c" />
                </linearGradient>
            </defs>

            {/* background ring */}
            <circle
                stroke="rgba(255,255,255,0.06)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
            />

            {/* foreground progress */}
            <circle
                stroke="url(#g1)"
                fill="transparent"
                strokeWidth={stroke}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 800ms ease' }}
                transform={`rotate(-90 ${radius} ${radius})`}
            />

            {/* center label */}
            <g>
                <text
                    x="50%"
                    y="50%"
                    dy="6"
                    textAnchor="middle"
                    className="text-3xl font-semibold"
                    style={{ fontSize: '20px', fill: 'white' }}
                >
                    {score}%
                </text>
            </g>
        </svg>
    );
}

function SegmentedToggle({
    value,
    onChange,
    leftLabel,
    rightLabel,
}: {
    value: 'summary' | 'per-question';
    onChange: (v: 'summary' | 'per-question') => void;
    leftLabel: string;
    rightLabel: string;
}) {
    return (
        <div className="inline-flex items-center rounded-full bg-white/5 p-1">
            <button
                type="button"
                aria-pressed={value === 'summary'}
                onClick={() => onChange('summary')}
                className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                    value === 'summary'
                        ? 'bg-accent text-white'
                        : 'text-gray-400'
                }`}
            >
                {leftLabel}
            </button>

            <button
                type="button"
                aria-pressed={value === 'per-question'}
                onClick={() => onChange('per-question')}
                className={`ml-1 px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                    value === 'per-question'
                        ? 'bg-accent text-white'
                        : 'text-gray-400'
                }`}
            >
                {rightLabel}
            </button>
        </div>
    );
}

function InterviewResultsContent() {
    const breakdown = [
        { label: 'Technical Knowledge', value: 88 },
        { label: 'Communication', value: 85 },
        { label: 'Problem Solving', value: 82 },
        { label: 'Leadership & Teamwork', value: 90 },
    ];

    const [view, setView] = useState<'summary' | 'per-question'>('summary');
    const searchParams = useSearchParams();

    useEffect(() => {
        const q = searchParams.get('view');
        if (q === 'per-question') setView('per-question');
    }, [searchParams]);

    const questions = [
        {
            id: 1,
            title: 'Tell me about yourself',
            prompt: 'Tell me about a challenging project you worked on and how you overcame the obstacles.',
            score: 88,
            feedback:
                'Excellent response with concrete examples. You demonstrated strong problem-solving skills and clear communication. Consider providing more specific metrics to quantify the impact of your solutions.',
            strengths: ['Problem-solving', 'Communication', 'Technical depth'],
            areasToImprove: ['Quantitative metrics', 'Time management details'],
        },
        {
            id: 2,
            title: 'Describe a technical challenge',
            prompt: 'How do you approach problem-solving when faced with a complex technical issue?',
            score: 82,
            feedback:
                'Good systematic approach. You showed understanding of debugging methodologies. Could improve by discussing collaboration with team members and documentation practices.',
            strengths: ['Systematic thinking', 'Technical knowledge'],
            areasToImprove: ['Team collaboration', 'Documentation'],
        },
        {
            id: 3,
            title: 'System design question',
            prompt: 'What strategies do you use to stay updated with industry trends and technologies?',
            score: 78,
            feedback:
                'Solid answer with good examples of continuous learning. Consider mentioning specific resources, courses, or communities you engage with to strengthen this response.',
            strengths: ['Continuous learning', 'Curiosity'],
            areasToImprove: ['Specific resources', 'Application of learning'],
        },
    ];

    const highlights = [
        {
            title: 'Strong Leadership Skills',
            body: 'Demonstrated excellent conflict resolution and team collaboration',
            tone: 'green',
        },
        {
            title: 'Technical Expertise',
            body: 'Clear understanding of debugging and system architecture',
            tone: 'teal',
        },
        {
            title: 'Continuous Learner',
            body: 'Shows commitment to professional development',
            tone: 'amber',
        },
    ];

    return (
        <div className="min-h-screen p-8 flex items-center justify-center">
            <div className="max-w-6xl w-full">
                <InterviewSteps active={4} />

                {/* The analysis overlay is shown on the dedicated /interview/analysis
                    page which redirects back to results after a short pause. */}

                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h1 className="text-2xl text-white font-semibold">
                            Interview Results
                        </h1>
                        <p className="text-sm text-gray-400">
                            Complete analysis of your interview performance
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                        >
                            <Repeat className="w-4 h-4" />
                            Redo Interview
                        </Button>
                        <Button className="bg-accent flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Report
                        </Button>
                    </div>
                </div>

                {/* Toggle placed under title and before analysis/percentage */}
                <div className="flex items-center justify-end gap-2 mb-6">
                    <SegmentedToggle
                        value={view}
                        onChange={v => {
                            // Immediately switch the view on the Results page.
                            // The AI analysis waiting period is only used on the
                            // dedicated /interview/analysis page (which will
                            // redirect back to results after 5s). Clicking the
                            // toggle should not introduce any waiting.
                            setView(v);
                        }}
                        leftLabel="Total Score & Feedback"
                        rightLabel="Each Question Feedback"
                    />
                </div>

                {view === 'summary' && (
                    <div className="mb-6">
                        <div className="flex gap-6">
                            <div className="flex-1">
                                <div className="p-6 bg-background/40 border border-white/10 rounded-xl">
                                    <div className="flex items-center gap-8">
                                        {/* render only the circular progress without the square background */}
                                        <div className="flex items-center justify-center">
                                            <CircularProgress score={82} />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-lg text-white font-semibold mb-2">
                                                Overall Performance
                                            </h3>
                                            <div className="mb-3">
                                                <span className="inline-block bg-emerald-700/20 text-emerald-300 text-xs px-2 py-1 rounded">
                                                    Excellent
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-6">
                                                <div>
                                                    {breakdown.map(b => (
                                                        <div
                                                            key={b.label}
                                                            className="mb-4"
                                                        >
                                                            <div className="flex justify-between text-sm text-gray-300 mb-1">
                                                                <div>
                                                                    {b.label}
                                                                </div>
                                                                <div>
                                                                    {b.value}%
                                                                </div>
                                                            </div>

                                                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                                                <div
                                                                    className="h-2 bg-accent"
                                                                    style={{
                                                                        width: `${b.value}%`,
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div>
                                                    <h4 className="text-sm text-gray-300 mb-3">
                                                        Key Highlights
                                                    </h4>
                                                    <div className="space-y-3">
                                                        {highlights.map(h => (
                                                            <div
                                                                key={h.title}
                                                                className="p-3 rounded-md bg-white/5"
                                                            >
                                                                <div className="text-sm text-accent font-semibold mb-1">
                                                                    {h.title}
                                                                </div>
                                                                <div className="text-sm text-gray-300">
                                                                    {h.body}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/** summary / per-question toggle area moved above; render whichever view here */}
                {view === 'summary' ? (
                    <Card>
                        <CardContent>
                            <h3 className="text-lg text-white font-semibold mb-3">
                                Overall Feedback
                            </h3>
                            <p className="text-sm text-gray-300 mb-3">
                                You demonstrated strong technical competency and
                                excellent communication skills throughout the
                                interview. The examples you provided were
                                relevant and well-articulated, particularly when
                                discussing team dynamics and problem-solving
                                approaches.
                            </p>

                            <p className="text-sm text-gray-300">
                                Areas for improvement include providing more
                                quantitative metrics when discussing project
                                outcomes and elaborating on documentation
                                practices. Overall, this was a strong
                                performance that reflects well-rounded
                                professional capabilities.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <Card>
                        <CardContent>
                            <h3 className="text-lg text-white font-semibold mb-3">
                                Each Question Feedback
                            </h3>

                            <div className="space-y-6">
                                {questions.map(q => (
                                    <div
                                        key={q.id}
                                        className="p-6 rounded-xl bg-white/5 border border-white/5"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="text-xs text-gray-300">
                                                Question {q.id}
                                            </div>

                                            <div className="text-sm text-emerald-300 font-semibold">
                                                Score: {q.score}/100
                                            </div>
                                        </div>

                                        <div className="text-sm text-gray-200 mb-3">
                                            {q.prompt}
                                        </div>

                                        <div className="w-full h-2 bg-white/10 rounded-full mb-4">
                                            <div
                                                className="h-2 bg-gradient-to-r from-accent to-accent/70"
                                                style={{ width: `${q.score}%` }}
                                            />
                                        </div>

                                        <div className="text-sm text-gray-300 mb-2 font-semibold">
                                            Feedback
                                        </div>

                                        <div className="text-sm text-gray-300 mb-4">
                                            {q.feedback}
                                        </div>

                                        <div className="flex items-start justify-between gap-6">
                                            <div className="flex-1">
                                                <div className="text-sm text-gray-300 mb-2 font-semibold">
                                                    Strengths
                                                </div>

                                                <div className="flex flex-wrap gap-2">
                                                    {q.strengths.map(s => (
                                                        <span
                                                            key={s}
                                                            className="text-xs inline-block bg-emerald-700/20 text-emerald-300 px-2 py-1 rounded-full"
                                                        >
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex-1">
                                                <div className="text-sm text-gray-300 mb-2 font-semibold">
                                                    Areas to Improve
                                                </div>

                                                <div className="flex flex-wrap gap-2">
                                                    {q.areasToImprove.map(a => (
                                                        <span
                                                            key={a}
                                                            className="text-xs inline-block bg-amber-700/20 text-amber-300 px-2 py-1 rounded-full"
                                                        >
                                                            {a}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}

export default function InterviewResultsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <InterviewResultsContent />
        </Suspense>
    );
}
