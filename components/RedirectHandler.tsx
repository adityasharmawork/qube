import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { resolveQR } from '../src/services/api';
import { AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RedirectHandler: React.FC = () => {
    const { shortId } = useParams<{ shortId: string }>();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const handleRedirect = async () => {
            if (!shortId) {
                setError("Invalid Link");
                return;
            }

            try {
                const data = await resolveQR(shortId);
                // Perform the redirect
                window.location.href = data.destination;
            } catch (err) {
                console.error(err);
                setError("Link Expired or Invalid");
            }
        };

        handleRedirect();
    }, [shortId]);

    if (error) {
        return (
            <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
                >
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertCircle size={32} className="text-red-500" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Oops!</h1>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <a href="/" className="inline-block px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors">
                        Go to Homepage
                    </a>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
            <div className="text-center">
                <Loader2 size={48} className="animate-spin text-blue-500 mx-auto mb-4" />
                <h2 className="text-xl font-medium text-gray-300">Redirecting...</h2>
            </div>
        </div>
    );
};

export default RedirectHandler;
