import React, { useState } from 'react';
import Icon from '../ui/Icon';
import { formatMath } from '../../utils/formatters';
import { expandContent, isAIEnabled } from '../../services/ai';

const ResonanceBox = ({ qa, lang }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [aiAnalysis, setAiAnalysis] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);

    const handleExpandAI = async () => {
        setLoadingAI(true);
        const analysis = await expandContent(qa.q[lang], qa.a[lang], lang);
        setAiAnalysis(analysis);
        setLoadingAI(false);
    };

    return (
        <div className="border border-border bg-surface rounded overflow-hidden mb-3 transition-all hover:border-accent hover:shadow-tech">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full p-5 flex items-center justify-between text-left text-ink hover:text-accent transition-colors group">
                <span className="text-base font-display font-bold pr-4 group-hover:text-highlight transition-colors" dangerouslySetInnerHTML={{ __html: formatMath(qa.q[lang]) }}></span>
                <Icon name={isOpen ? "minus" : "plus"} className="w-4 h-4 text-subtle group-hover:text-ink transition-colors flex-shrink-0" />
            </button>
            {isOpen && (
                <div className="p-6 pt-2 border-t border-border animate-fade-in">
                    <div className="text-base text-subtle leading-relaxed font-serif mb-4" dangerouslySetInnerHTML={{ __html: formatMath(qa.a[lang]) }}></div>

                    {isAIEnabled() && !aiAnalysis && (
                        <button
                            onClick={(e) => { e.stopPropagation(); handleExpandAI(); }}
                            disabled={loadingAI}
                            className="text-[10px] flex items-center gap-1 text-subtle hover:text-accent transition-colors uppercase font-bold tracking-widest"
                        >
                            {loadingAI ? <Icon name="loader" className="w-3 h-3 animate-spin" /> : <Icon name="sparkles" className="w-3 h-3" />}
                            {lang === 'fr' ? 'Approfondir la Résonance (IA)' : 'Deepen Resonance (AI)'}
                        </button>
                    )}

                    {aiAnalysis && (
                        <div className="mt-4 p-4 bg-highlight/5 border border-highlight/20 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                            <div className="flex items-center gap-2 mb-2 text-highlight">
                                <Icon name="bot" className="w-3 h-3" />
                                <span className="text-[10px] font-mono font-bold uppercase">AI Resonance</span>
                            </div>
                            <p className="text-sm text-ink/90 leading-relaxed italic">{aiAnalysis}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ResonanceBox;
