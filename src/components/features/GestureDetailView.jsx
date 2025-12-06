import React, { useState } from 'react';
import Icon from '../ui/Icon';
import { content } from '../../data/content';
import { formatMath } from '../../utils/formatters';
import { expandContent, isAIEnabled } from '../../services/ai';

const GestureDetailView = ({ gesture, lang, onClose }) => {
    const [aiExplanation, setAiExplanation] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);

    const handleExplainAI = async () => {
        setLoadingAI(true);
        const text = await expandContent(`${gesture.name[lang]} (${gesture.symbol})`, gesture.desc[lang], lang);
        setAiExplanation(text);
        setLoadingAI(false);
    };

    return (
        <div className="fixed inset-0 z-[60] bg-paper flex flex-col animate-fade-in overflow-y-auto">
            <button onClick={onClose} className="absolute top-6 right-6 z-50 flex items-center gap-2 text-subtle hover:text-ink px-4 py-2 bg-surface rounded-full border border-border backdrop-blur transition-all hover:border-accent">
                <span className="text-xs uppercase tracking-widest font-bold">{content[lang].close}</span> <Icon name="x" className="w-4 h-4" />
            </button>
            <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] opacity-10 ${gesture.bgColor}`}></div>
                <div className="max-w-4xl w-full relative z-10 my-12">
                    <div className="flex items-baseline gap-6 mb-8 border-b border-border pb-8">
                        <span className={`text-8xl md:text-9xl font-display font-extrabold ${gesture.color} opacity-90`}>{gesture.id}</span>
                        <div className="flex flex-col justify-end">
                            <span className="text-4xl md:text-6xl font-mono text-subtle">{gesture.symbol}</span>
                            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-ink">{gesture.name[lang]}</h2>
                        </div>
                    </div>
                    <div className="grid gap-8">
                        <div className="glass-card p-8 rounded-xl border-l-4 border-l-accent">
                            <p className="text-2xl md:text-3xl text-ink font-serif leading-relaxed" dangerouslySetInnerHTML={{ __html: formatMath(gesture.desc[lang]) }}></p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-surface p-8 rounded-xl border border-border">
                                <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-4 font-bold flex items-center gap-2"><Icon name="activity" className="w-4 h-4" /> Rôle</h3>
                                <p className="text-base text-ink leading-relaxed font-sans" dangerouslySetInnerHTML={{ __html: formatMath(gesture.role[lang]) }}></p>
                            </div>
                            <div className="bg-red-50 p-8 rounded-xl border border-danger/50">
                                <h3 className="text-xs font-mono text-danger uppercase tracking-widest mb-4 font-bold flex items-center gap-2"><Icon name="alert-triangle" className="w-4 h-4" /> Pathologie</h3>
                                <p className="text-base text-ink leading-relaxed font-sans" dangerouslySetInnerHTML={{ __html: formatMath(gesture.danger[lang]) }}></p>
                            </div>
                        </div>
                        <div className="glass-card p-8 rounded-xl flex items-start gap-6">
                            <div className="p-4 bg-highlight/10 rounded-full border border-highlight/50"><Icon name="lightbulb" className="w-6 h-6 text-highlight" /></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xs font-mono text-highlight uppercase tracking-widest font-bold">Exemple</h3>
                                    {isAIEnabled() && !aiExplanation && (
                                        <button
                                            onClick={handleExplainAI}
                                            disabled={loadingAI}
                                            className="text-[10px] flex items-center gap-1 text-subtle hover:text-highlight transition-colors uppercase font-bold tracking-widest"
                                        >
                                            <Icon name="sparkles" className="w-3 h-3" /> {lang === 'fr' ? 'Approfondir (IA)' : 'Deepen (AI)'}
                                        </button>
                                    )}
                                </div>

                                <p className="text-xl text-ink font-serif italic mb-4" dangerouslySetInnerHTML={{ __html: formatMath(gesture.example[lang]) }}></p>

                                {loadingAI && (
                                    <div className="text-center py-4"><Icon name="loader" className="w-5 h-5 animate-spin text-subtle inline" /></div>
                                )}

                                {aiExplanation && (
                                    <div className="mt-4 p-4 bg-paper/50 rounded-lg border border-border animate-fade-in">
                                        <div className="text-[10px] font-mono text-highlight uppercase font-bold mb-2">AI Analysis</div>
                                        <p className="text-sm text-ink leading-relaxed">{aiExplanation}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GestureDetailView;
