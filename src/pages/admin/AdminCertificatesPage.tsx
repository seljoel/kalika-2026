import { Link, useParams } from "react-router-dom";
import ErrorState from "../../components/ui/ErrorState";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { useSupabaseQuery } from "../../hooks/useSupabase";
import type { EventWithResults } from "../../types";
import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { ArrowLeft, Trash } from "lucide-react";
import StatusBadge from "../../components/ui/StatusBadge";

interface Entry { name: string; department: string; }

export default function AdminCertificatesPage() {
    const { eventId } = useParams<{ eventId: string }>();
    const { data: events, loading, error, refetch } = useSupabaseQuery<EventWithResults>(
        'events',
        '*, results(id, position, student_name, year, department_id, departments(name))',
        (q) => (q as any).eq('id', eventId),
        [eventId]
    );
    const [activePosition, setActivePosition] = useState(1);
    const [entriesByPos, setEntriesByPos] = useState<Record<number, Entry[]>>({});
    const [certEntry, setCertEntry] = useState<Entry | null>(null);
    const certRef = useRef<HTMLDivElement>(null);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        if (!events || events.length === 0) return;
        const event = events[0];
        const init: Record<number, Entry[]> = {};
        event.results.forEach((r) => {
            init[r.position] = [{
                name: r.student_name ?? "",
                department: (r as any).departments?.name ?? "",
            }];
        });
        setEntriesByPos(init);
    }, [events]);

    if (loading) return <LoadingSpinner message="Loading event results..." />;
    if (error) return <ErrorState message={error} onRetry={refetch} />;
    if (!events || events.length === 0) return <div>No events found</div>;
    const event = events[0];
    if (event.status !== "results_published") return <div>Results have not published yet.</div>;

    const entries = entriesByPos[activePosition] ?? [];
    const isGroup = event.type !== "individual";

    const updateEntry = (idx: number, field: keyof Entry, value: string) => {
        setEntriesByPos((prev) => {
            const list = [...(prev[activePosition] ?? [])];
            list[idx] = { ...list[idx], [field]: value };
            return { ...prev, [activePosition]: list };
        });
    };

    const addEntry = () => {
        setEntriesByPos((prev) => ({
            ...prev,
            [activePosition]: [...(prev[activePosition] ?? []), { name: "", department: prev[activePosition]?.[0].department || "" }],
        }));
    };

    const removeEntry = (idx: number) => {
        setEntriesByPos((prev) => {
            const list = [...(prev[activePosition] ?? [])];
            list.splice(idx, 1);
            return { ...prev, [activePosition]: list };
        });
    };

    const renderEntryToCanvas = async (entry: Entry, scale: number) => {
        setCertEntry(entry);
        await new Promise((r) => setTimeout(r, 50)); // let DOM paint the new entry
        return html2canvas(certRef.current!, { scale, backgroundColor: "#ffffff" });
    };

    const downloadEntryImage = async (entry: Entry, scale: 1 | 2) => {
        setDownloading(true);
        try {
            const canvas = await renderEntryToCanvas(entry, scale);
            const link = document.createElement("a");
            link.download = `certificate-${entry.name || "entry"}-${scale}x.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } finally {
            setDownloading(false);
        }
    };

    const downloadEntryPDF = async (entry: Entry) => {
        setDownloading(true);
        try {
            const canvas = await renderEntryToCanvas(entry, 1);
            const img = canvas.toDataURL("image/jpeg", 0.85);
            const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [canvas.width, canvas.height] });
            pdf.addImage(img, "JPEG", 0, 0, canvas.width, canvas.height);
            pdf.save(`certificate-${entry.name || "entry"}.pdf`);
        } finally {
            setDownloading(false);
        }
    };

    const downloadAllImages = async (scale: 1 | 2) => {
        setDownloading(true);
        try {
            for (const entry of entries) {
                const canvas = await renderEntryToCanvas(entry, scale);
                const link = document.createElement("a");
                link.download = `certificate-${entry.name || "entry"}-${scale}x.png`;
                link.href = canvas.toDataURL("image/png");
                link.click();
                await new Promise((r) => setTimeout(r, 200));
            }
        } finally {
            setDownloading(false);
        }
    };

    const downloadAllPDF = async () => {
        setDownloading(true);
        try {
            const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [1122, 793] });
            for (let i = 0; i < entries.length; i++) {
                const canvas = await renderEntryToCanvas(entries[i], 2);
                const img = canvas.toDataURL("image/jpeg", 0.85);
                if (i > 0) pdf.addPage([1122, 793], "landscape");
                pdf.addImage(img, "JPEG", 0, 0, 1122, 793);
            }
            pdf.save(`certificates-${event.name}-${activePosition}.pdf`);
        } finally {
            setDownloading(false);
        }
    };

    return <div className="animate-fadeInUp">
        <title>Certificates - Kalika admin</title>
        <Link
            to="/admin/events"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-kalika-cream/40 transition-colors hover:text-kalika-gold"
        >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
        </Link>

        <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-kalika-gold/20 bg-kalika-gold/5 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-kalika-gold">
                {event.type}
            </span>
            <StatusBadge status={event.status} spotRegistration={event.spot_registration_available} registrations_closed={event.registrations_closed} />
        </div>
        <h1 className="mb-4 font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">{event.name}</h1>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-3 gap-2 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                {event.results.map((result) => (
                    <button
                        key={result.position}
                        onClick={() => setActivePosition(result.position)}
                        className={`flex justify-between rounded-xl border py-3 text-center transition-all flex-col sm:px-8 ${activePosition === result.position
                            ? 'border-kalika-gold/40 bg-kalika-gold/10 text-kalika-gold shadow-lg shadow-kalika-gold/5'
                            : 'border-kalika-gold/10 bg-kalika-surface text-kalika-cream/50 hover:border-kalika-gold/20 hover:text-kalika-cream'
                            }`}
                    >
                        <span className="block text-2xl font-medium uppercase tracking-widest opacity-60">{result.position}</span>
                        <span className="block text-sm font-semibold">
                            {result.student_name ?? (result as any).departments?.short_name ?? (result as any).departments?.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>

        {/* Editable fields */}
        <div className="mb-6 space-y-3">
            {entries.map((entry, idx) => (
                <div key={idx} className="flex flex-wrap items-end gap-3 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-3 place-items-center">
                    <div>
                        <label className="admin-label">Name</label>
                        <input
                            value={entry.name}
                            onChange={(e) => updateEntry(idx, "name", e.target.value)}
                            className="admin-input"
                            placeholder="Student name"
                        />
                    </div>
                    <div>
                        <label className="admin-label">Department</label>
                        <input
                            value={entry.department}
                            onChange={(e) => updateEntry(idx, "department", e.target.value)}
                            className="admin-input"
                            placeholder="Department"
                        />
                    </div>
                    {isGroup && entries.length > 1 && (
                        <button onClick={() => removeEntry(idx)} className="text-sm text-red-400 hover:text-red-300 rounded-lg border border-red-400/40 p-2 aspect-square disabled:opacity-40">
                            <Trash className="h-4 w-4" />
                        </button>
                    )}
                    <div className="flex gap-2">
                        <button onClick={() => downloadEntryPDF(entry)} disabled={downloading} className="rounded-lg bg-kalika-gold px-3 py-1.5 text-xs font-semibold text-black disabled:opacity-40">
                            PDF
                        </button>
                        <button onClick={() => downloadEntryImage(entry, 1)} disabled={downloading} className="rounded-lg border border-kalika-gold/40 px-3 py-1.5 text-xs text-kalika-gold disabled:opacity-40">
                            1x
                        </button>
                        <button onClick={() => downloadEntryImage(entry, 2)} disabled={downloading} className="rounded-lg border border-kalika-gold/20 px-3 py-1.5 text-xs text-kalika-cream/60 disabled:opacity-40">
                            2x
                        </button>
                    </div>
                </div>
            ))}
            {isGroup && (
                <button
                    onClick={addEntry}
                    className="rounded-lg border border-kalika-gold/20 px-4 py-2 text-sm text-kalika-gold hover:bg-kalika-gold/10"
                >
                    + New
                </button>
            )}
        </div>

        {/* Certificate template — off-screen, renders ONE entry at a time for capture */}
        <div style={{ position: "absolute", left: -9999, top: 0 }}>
            <div
                ref={certRef}
                style={{
                    width: 1122,
                    height: 793,
                    background: "#ffffff",
                    position: "relative",
                    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
                }}
            >
                {/* swap in bg image later: style={{ backgroundImage: `url(${bgAsset})`, backgroundSize: 'cover' }} */}
                <div style={{ position: "absolute", top: 80, left: 0, right: 0, textAlign: "center", fontSize: 28, letterSpacing: 2, color: "#333" }}>
                    {event.name}
                </div>
                <div style={{ position: "absolute", top: 160, left: 0, right: 0, textAlign: "center", fontSize: 20, color: "#666" }}>
                    Rank: {activePosition}
                </div>
                <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center" }}>
                    <div style={{ fontSize: 32, color: "#111" }}>
                        {certEntry?.name || "—"}{" "}
                        <span style={{ fontSize: 18, color: "#777" }}>({certEntry?.department || "—"})</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Download all buttons */}
        <div className="flex gap-3">
            <button onClick={downloadAllPDF} disabled={downloading} className="rounded-lg bg-kalika-gold px-4 py-2 text-sm font-semibold text-black disabled:opacity-40">
                Download All (PDF)
            </button>
            <button onClick={() => downloadAllImages(1)} disabled={downloading} className="rounded-lg border border-kalika-gold/40 bg-kalika-gold/10 px-4 py-2 text-sm font-semibold text-kalika-gold disabled:opacity-40">
                Download All (1x)
            </button>
            <button onClick={() => downloadAllImages(2)} disabled={downloading} className="rounded-lg border border-kalika-gold/20 px-4 py-2 text-sm text-kalika-cream/60 hover:text-kalika-cream disabled:opacity-40">
                Download All (2x)
            </button>
        </div>
    </div>
}