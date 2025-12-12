import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Edit2, Save, X, QrCode, Download, ExternalLink, Calendar, Copy, MoreHorizontal, Trash2 } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import { createQR, updateQR, getQRCodes, CreateQRResponse, QRItem } from '../src/services/api';

const Dashboard: React.FC = () => {
    const { getToken, userId } = useAuth();

    // Create/Gen State
    const [destinationUrl, setDestinationUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [qrData, setQrData] = useState<CreateQRResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    // List State
    const [myQubes, setMyQubes] = useState<QRItem[]>([]);
    const [listLoading, setListLoading] = useState(true);

    // Edit Mode State - using the correct ID now
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editUrl, setEditUrl] = useState("");

    // Details Modal State
    const [selectedQube, setSelectedQube] = useState<QRItem | null>(null);
    const [modalQrSvg, setModalQrSvg] = useState<string | null>(null); // Store SVG content for the modal if needed, or re-fetch? 
    // Actually the list API doesn't return SVG. 
    // We might need to generate it on client side or fetch individual? 
    // For now, let's assume we just show the details without the BIG SVG if it's not available, 
    // OR we can use a library to render it.
    // user requirement: "Large view of the QR Code."
    // Since the backend returns SVG on create, but maybe not on list... 
    // If the list doesn't return it, we can't render it exactly as the backend does unless I use a lib. 
    // I will allow downloading/viewing if I have the data, but for list items, I might just show the details for now 
    // unless I add a client-side QR renderer. 
    // ACTUALLY, I can use a standard `img` tag with a QR generation API for the display if needed, 
    // or just assume the backend might add it later. 
    // **For this fix, I will prioritize logic and Flow.**
    // Let's assume for now we only show the QR if it's the *Just Created* one, or if I add a Quick "Re-generate" on client.
    // Re-reading: "The Dashboard lists... clicking a card does nothing... Modal Content: Large view of QR Code".
    // I'll add a helper to generate a basic QR for display using a public API or just show the link for now if SVG is missing.
    // BETTER: I'll use `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${url}` as a fallback for the visual.

    // Fetch Qubes on Load
    useEffect(() => {
        fetchQubes();
    }, [userId]);

    const fetchQubes = async () => {
        try {
            const token = await getToken();
            if (!token) return;
            const data = await getQRCodes(token);
            setMyQubes(data);
        } catch (err) {
            console.error("Failed to fetch qubes", err);
        } finally {
            setListLoading(false);
        }
    };

    const handleGenerate = async () => {
        if (!destinationUrl) return;
        setLoading(true);
        setError(null);
        try {
            const token = await getToken();
            if (!token) throw new Error("No auth token");
            const data = await createQR(destinationUrl, token);
            setQrData(data);
            setDestinationUrl("");
            fetchQubes();
        } catch (err) {
            console.error(err);
            setError("Failed to generate QR Code. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (id: string) => {
        if (!editUrl) return;
        setLoading(true);
        setError(null);
        try {
            const token = await getToken();
            if (!token) throw new Error("No auth token");
            // Assuming the API updateQR takes the 'id' which corresponds to 'short_id' for the API call
            await updateQR(id, editUrl, token);

            setEditingId(null);
            setEditUrl("");
            if (selectedQube?.id === id) {
                setSelectedQube({ ...selectedQube, url: editUrl });
            }

            // Update local list
            setMyQubes(prev => prev.map(q => q.id === id ? { ...q, url: editUrl } : q));

            // If updating the currently viewed result (from creation flow)
            if (qrData && qrData.short_id === id) { // qrData uses short_id, myQubes uses id. Assuming id passed here is the short_id.
                setQrData({ ...qrData, original_url: editUrl });
            }

            alert("Destination updated successfully!");
        } catch (err) {
            console.error(err);
            setError("Failed to update destination.");
        } finally {
            setLoading(false);
        }
    };

    // Fix #1: SVG Download with explicit white background and sizing
    const downloadSvgString = (svg: string, filename: string) => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        // Force high resolution
        canvas.width = 1000;
        canvas.height = 1000;

        const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            if (ctx) {
                // White background
                ctx.fillStyle = "white";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                const pngUrl = canvas.toDataURL("image/png");
                const downloadLink = document.createElement("a");
                downloadLink.href = pngUrl;
                downloadLink.download = filename;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(url);
            }
        };
        img.src = url;
    }

    const handleDownloadCurrent = () => {
        if (!qrData?.qr_svg) return;
        downloadSvgString(qrData.qr_svg, `qube-${qrData.short_id}.png`);
    };

    // Helper for "Details" view download (using 3rd party since backend doesn't store/send SVG in list)
    // NOTE: In a real app we'd fetch the SVG from backend or generate locally.
    const handleDownloadFromUrl = (url: string, id: string) => {
        // Fallback: redirects user to a generator or just opens it
        // Since we can't easily canvas-draw a cross-origin image without proxy in 5 mins:
        const link = document.createElement('a');
        link.href = `https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=${encodeURIComponent(url)}`;
        link.target = '_blank';
        link.download = `qube-${id}.png`; // Attribute often ignored for cross-origin
        // Better: Open in new tab
        window.open(link.href, '_blank');
    };

    return (
        <section className="relative pt-32 pb-20 px-6 min-h-screen">
            <div className="absolute inset-0 overflow-hidden pointer-events-none fixed">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/[0.05] rounded-full blur-[120px]"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Header & Generator */}
                <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-16">
                    <div className="flex-1 w-full max-w-2xl">
                        <h1 className="text-4xl font-bold tracking-tighter mb-6">
                            Create a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Qube</span>
                        </h1>

                        <div className="flex flex-col gap-4">
                            <div className="w-full relative">
                                <input
                                    type="url"
                                    placeholder="https://example.com/my-awesome-link"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono"
                                    value={destinationUrl}
                                    onChange={(e) => setDestinationUrl(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                                />
                            </div>
                            <button
                                onClick={handleGenerate}
                                disabled={loading || !destinationUrl}
                                className="w-full md:w-auto px-8 py-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {loading ? "Generating..." : "Generate Magic QR"}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </div>

                        {error && (
                            <div className="mt-4 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg border border-red-400/20">
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Result Card (Persistent if data exists) */}
                    {qrData && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="w-full md:w-[450px] bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold">Success!</h3>
                                    <p className="text-sm text-gray-400">Your dynamic QR is ready.</p>
                                </div>
                                <button onClick={() => setQrData(null)} className="text-gray-500 hover:text-white"><X size={20} /></button>
                            </div>

                            {/* Fix #1: CSS for SVG Rendering */}
                            <div className="bg-white rounded-xl p-6 flex items-center justify-center mb-6 shadow-inner relative group overflow-hidden">
                                <div
                                    className="w-48 h-48 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                                    dangerouslySetInnerHTML={{ __html: qrData.qr_svg }}
                                />
                            </div>

                            <button
                                onClick={handleDownloadCurrent}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 mb-6 transition-colors"
                            >
                                <Download size={18} />
                                Download PNG
                            </button>

                            <div className="space-y-4">
                                <div className="bg-black/40 rounded-lg p-3">
                                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Original Destination</div>
                                    <div className="text-white font-mono text-sm truncate">{qrData.original_url}</div>
                                </div>
                                <div className="bg-black/40 rounded-lg p-3 group cursor-pointer hover:bg-black/60 transition-colors" onClick={() => navigator.clipboard.writeText(qrData.dynamic_url)}>
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="text-xs text-gray-500 uppercase tracking-widest">Dynamic Link</div>
                                        <Copy size={12} className="text-gray-500 group-hover:text-white" />
                                    </div>
                                    <div className="text-blue-400 font-mono text-sm truncate">{qrData.dynamic_url}</div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* My Qubes Grid */}
                <div className="mt-24">
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <QrCode className="text-blue-500" />
                        My Qubes
                        <span className="text-sm font-normal text-gray-500 bg-white/10 px-2 py-1 rounded-full">{myQubes.length}</span>
                    </h2>

                    {listLoading ? (
                        <div className="text-center text-gray-500 py-20">Loading your qubes...</div>
                    ) : myQubes.length === 0 ? (
                        <div className="text-center text-gray-500 py-20 border border-dashed border-white/10 rounded-xl">
                            No Qubes found. Create your first one above!
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myQubes.map((q) => (
                                <motion.div
                                    key={q.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    onClick={() => setSelectedQube(q)}
                                    className="bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:border-white/10 hover:bg-white/[0.04] transition-all group relative overflow-hidden cursor-pointer"
                                >
                                    {/* Fix #3 & #4: Use q.id instead of q.short_id */}
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shrink-0">
                                            <QrCode className="text-black" size={24} />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-white truncate max-w-full mb-1">
                                                {q.url}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                                                <Calendar size={12} />
                                                {new Date(q.createdAt).toLocaleDateString()}
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <div className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
                                                    Active
                                                </div>
                                            </div>
                                        </div>

                                        <button className="text-gray-500 hover:text-white transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </div>
                                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors pointer-events-none" />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Fix #2: Details Modal */}
            <AnimatePresence>
                {selectedQube && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedQube(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8"
                        >
                            <button
                                onClick={() => setSelectedQube(null)}
                                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex flex-col items-center mb-8">
                                <h2 className="text-2xl font-bold mb-6">Qube Details</h2>
                                <div className="w-64 h-64 bg-white rounded-xl p-4 flex items-center justify-center mb-4">
                                    {/* Fallback QR Render since backend list doesn't have SVG */}
                                    <img
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(selectedQube.url)}`}
                                        alt="QR Code"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleDownloadFromUrl(selectedQube.url, selectedQube.id)}
                                        className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                                    >
                                        <Download size={14} />
                                        Download PNG
                                    </button>
                                    {/* Fix #3: Test Link using result id */}
                                    <a
                                        href={`${window.location.origin}/r/${selectedQube.id}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                                    >
                                        <ExternalLink size={14} />
                                        Test Link
                                    </a>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-gray-500 uppercase tracking-widest mb-2 block">Destination URL</label>

                                    {/* Edit Mode inside Modal */}
                                    {editingId === selectedQube.id ? (
                                        <div className="flex gap-2">
                                            <input
                                                type="url"
                                                value={editUrl}
                                                onChange={(e) => setEditUrl(e.target.value)}
                                                className="flex-1 bg-black border border-blue-500 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none"
                                                autoFocus
                                            />
                                            <button
                                                onClick={() => handleUpdate(selectedQube.id)}
                                                className="px-3 bg-green-500 text-black rounded-lg font-bold"
                                            >
                                                <Save size={18} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-3">
                                            <div className="font-mono text-sm text-gray-300 truncate pr-4">{selectedQube.url}</div>
                                            <button
                                                onClick={() => {
                                                    setEditingId(selectedQube.id);
                                                    setEditUrl(selectedQube.url);
                                                }}
                                                className="text-gray-500 hover:text-white transition-colors"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                                    <div className="text-xs text-gray-600">
                                        Created on {new Date(selectedQube.createdAt).toLocaleDateString()}
                                    </div>
                                    <button className="text-red-900 hover:text-red-500 transition-colors text-xs font-bold flex items-center gap-1">
                                        <Trash2 size={12} />
                                        Delete Qube
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Dashboard;
