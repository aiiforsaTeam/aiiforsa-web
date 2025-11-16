'use client';

import { getAllJobs } from '@/actions/job-actions';
import { CoverLetterDialog } from '@/components/jobs/CoverLetterDialog';
import { CvMatchDialog } from '@/components/jobs/CvMatch';
import { JobDetailsDialog } from '@/components/jobs/JobDetailsDialog';
import { JobItem } from '@/components/jobs/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Job } from '@/types/job.types';
import { useEffect, useMemo, useState } from 'react';

// Helper function to map backend Job to frontend JobItem
function mapJobToJobItem(job: Job): JobItem {
    return {
        id: job.id.toString(),
        title: job.title,
        company: job.companyName,
        location: job.location || 'Remote',
        salaryMin: job.salaryMin || undefined,
        salaryMax: job.salaryMax || undefined,
        type: mapJobType(job.type),
        postedAt: job.postedAt,
        description: job.description || 'No description available',
        requirements: job.requirements
            ? job.requirements.split('\n').filter(r => r.trim())
            : [],
        benefits: [], // Backend doesn't have benefits field yet
    };
}

// Helper function to map backend job type to frontend job type
function mapJobType(type: Job['type']): JobItem['type'] {
    switch (type) {
        case 'FULL_TIME':
            return 'Full-time';
        case 'PART_TIME':
            return 'Part-time';
        case 'CONTRACT':
            return 'Contract';
        case 'FREELANCE':
            return 'Remote';
        case 'INTERNSHIP':
            return 'Full-time'; // Default to full-time for internship
        default:
            return 'Full-time';
    }
}

export default function JobsPage() {
    const [jobs, setJobs] = useState<JobItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState('');
    const [advancedOpen, setAdvancedOpen] = useState(false);
    const [location, setLocation] = useState('');
    const [minSalary, setMinSalary] = useState('');
    const [maxSalary, setMaxSalary] = useState('');
    const [jobType, setJobType] = useState('');

    const [selected, setSelected] = useState<JobItem | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [showCover, setShowCover] = useState(false);
    const [showMatch, setShowMatch] = useState(false);
    const [appliedMsg, setAppliedMsg] = useState<string | null>(null);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await getAllJobs();
            if (result.success && result.data) {
                const jobItems = result.data.map(mapJobToJobItem);
                setJobs(jobItems);
            } else {
                setError(result.error || 'Failed to load jobs');
                // Keep empty jobs array instead of crashing
                setJobs([]);
            }
        } catch {
            setError(
                'Failed to connect to job service. Please ensure the backend is running.',
            );
            // Keep empty jobs array instead of crashing
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    const reload = () => {
        loadJobs();
    };

    const filtered = useMemo(() => {
        const q = query.toLowerCase();
        return jobs.filter(j => {
            const text = `${j.title} ${j.company} ${j.location}`.toLowerCase();
            if (q && !text.includes(q)) return false;
            if (
                location &&
                !j.location.toLowerCase().includes(location.toLowerCase())
            )
                return false;
            const min = parseInt(minSalary || '0', 10);
            const max = parseInt(maxSalary || '0', 10);
            if (min && (j.salaryMin ?? 0) < min) return false;
            if (max && (j.salaryMax ?? 0) > max) return false;
            if (jobType && j.type !== jobType) return false;
            return true;
        });
    }, [jobs, query, location, minSalary, maxSalary, jobType]);

    const openDetails = (job: JobItem) => {
        setSelected(job);
        setShowDetails(true);
    };

    const onApply = (job: JobItem) => {
        setShowDetails(false);
        setAppliedMsg(`${job.title} at ${job.company}: Job applied`);
        setTimeout(() => setAppliedMsg(null), 1500);
    };

    const onCover = (job: JobItem) => {
        setShowDetails(false);
        setSelected(job);
        setShowCover(true);
    };

    const onMatch = (job: JobItem) => {
        setShowDetails(false);
        setSelected(job);
        setShowMatch(true);
    };

    return (
        <div className="min-h-screen p-6 md:p-8">
            <div className="mx-auto max-w-6xl space-y-6">
                <h1 className="text-3xl font-bold">Matched Jobs</h1>

                {/* Search Bar with Reload */}
                <Card className="p-4 bg-background/60">
                    <div className="flex items-center gap-2">
                        <Input
                            placeholder="Search by title or company..."
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                        <Button
                            onClick={reload}
                            className="bg-orange-500 hover:bg-orange-600 text-white"
                        >
                            Reload
                        </Button>
                    </div>

                    <button
                        className="text-sm mt-3 text-muted-foreground hover:text-foreground"
                        onClick={() => setAdvancedOpen(v => !v)}
                    >
                        {advancedOpen
                            ? 'Hide Advanced Search'
                            : 'Show Advanced Search'}
                    </button>

                    {advancedOpen && (
                        <div className="grid md:grid-cols-4 gap-3 mt-3">
                            <Input
                                placeholder="Location"
                                value={location}
                                onChange={e => setLocation(e.target.value)}
                            />
                            <Input
                                placeholder="Min Salary"
                                type="number"
                                value={minSalary}
                                onChange={e => setMinSalary(e.target.value)}
                            />
                            <Input
                                placeholder="Max Salary"
                                type="number"
                                value={maxSalary}
                                onChange={e => setMaxSalary(e.target.value)}
                            />
                            <Input
                                placeholder="Job Type (Full-time, Remote, ...)"
                                value={jobType}
                                onChange={e =>
                                    setJobType(e.target.value as any)
                                }
                            />
                        </div>
                    )}
                </Card>

                {loading && (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">Loading jobs...</p>
                    </div>
                )}

                {error && (
                    <div className="text-center py-8">
                        <p className="text-red-500">{error}</p>
                        <Button
                            onClick={reload}
                            className="mt-2 bg-orange-500 hover:bg-orange-600 text-white"
                        >
                            Try Again
                        </Button>
                    </div>
                )}

                {!loading && !error && (
                    <p className="text-sm text-muted-foreground">
                        Found {filtered.length} jobs
                    </p>
                )}

                {!loading && !error && (
                    <div className="space-y-3">
                        {filtered.map(job => (
                            <Card
                                key={job.id}
                                className="p-6 cursor-pointer"
                                onClick={() => openDetails(job)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold">
                                                {job.title}
                                            </h3>
                                            <Badge variant="secondary">
                                                {new Date(
                                                    job.postedAt,
                                                ).toLocaleDateString()}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {job.company}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {job.location} • {job.type} • $
                                            {`$${job.salaryMin?.toLocaleString()} - $${job.salaryMax?.toLocaleString()}`}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {appliedMsg && (
                    <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg">
                        {appliedMsg}
                    </div>
                )}
            </div>

            <JobDetailsDialog
                job={selected}
                open={showDetails}
                onOpenChange={setShowDetails}
                onApply={onApply}
                onCover={onCover}
                onMatch={onMatch}
            />

            <CoverLetterDialog
                job={selected}
                open={showCover}
                onOpenChange={setShowCover}
            />
            <CvMatchDialog
                job={selected}
                open={showMatch}
                onOpenChange={setShowMatch}
            />
        </div>
    );
}
