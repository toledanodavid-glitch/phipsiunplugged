import React, { useState } from 'react';
import Icon from '../ui/Icon';
import { formatMath } from '../../utils/formatters';
import { expandContent, isAIEnabled } from '../../services/ai';

const DeepDive = ({ item, lang }) => {
    const [aiAnalysis, setAiAnalysis] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);

    const handleExpandAI = async () => {
        setLoadingAI(true);
        const analysis = await expandContent(item.title[lang], item.content[lang], lang);
        setAiAnalysis(analysis);
        setLoadingAI(false);
    };

    return (
        <div className="bg-surface p-5 rounded border border-border hover:border-accent transition-all group cursor-default hover:shadow-tech">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-1.5 h-1.5 bg-accent rounded-full group-hover:shadow-[0_0_8px_rgba(37,99,235,0.8)] transition-all"></div>
                <h4 className="text-sm font-bold text-ink uppercase tracking-wider font-display" dangerouslySetInnerHTML={{ __html: formatMath(item.title[lang]) }}></h4>
            </div>
            <p className="text-sm text-subtle transition-colors leading-relaxed pl-4 border-l border-border font-serif mb-3" dangerouslySetInnerHTML={{ __html: formatMath(item.content[lang]) }}></p>

            {isAIEnabled() && !aiAnalysis && (
                <div className="pl-4">
                    <button
                        onClick={handleExpandAI}
                        disabled={loadingAI}
                        className="text-[10px] flex items-center gap-1 text-subtle hover:text-accent transition-colors uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 focus:opacity-100"
                    >
                        {loadingAI ? <Icon name="loader" className="w-3 h-3 animate-spin" /> : <Icon name="sparkles" className="w-3 h-3" />}
                        {lang === 'fr' ? 'Augmenter' : 'Expand'}
                    </button>
                </div>
            )}

            {aiAnalysis && (
                <div className="mt-3 pl-4 animate-fade-in">
                    <div className="p-3 bg-highlight/5 border border-highlight/20 rounded text-xs text-ink/90 italic leading-relaxed">
                        <div className="flex items-center gap-1 mb-1 text-highlight not-italic font-bold text-[10px] uppercase tracking-widest">
                            <Icon name="bot" className="w-3 h-3" /> Insight
                        </div>
                        {aiAnalysis}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DeepDive;
