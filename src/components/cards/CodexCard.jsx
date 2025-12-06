import React, { useState } from 'react';
import Icon from '../ui/Icon';
import { formatMath } from '../../utils/formatters';
import { expandContent, isAIEnabled } from '../../services/ai';

const CodexCard = ({ article, lang }) => {
    const [expanded, setExpanded] = useState(false);
    const [aiAnalysis, setAiAnalysis] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);

    const handleExpandAI = async () => {
        setLoadingAI(true);
        const analysis = await expandContent(article.title[lang], article.content[lang], lang);
        setAiAnalysis(analysis);
        setLoadingAI(false);
    };
    return (
        <div onClick={() => setExpanded(!expanded)} className={`glass-card p-8 cursor-pointer transition-all duration-500 group ${expanded ? 'shadow-tech-hover border-accent' : 'shadow-tech'}`}>
            <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-highlight border border-highlight/50 px-2 py-0.5 rounded uppercase tracking-widest font-bold">{article.tag}</span>
                <span className="text-[10px] text-subtle flex items-center gap-1 font-mono"><Icon name="clock" className="w-3 h-3" /> {article.readTime}</span>
            </div>
            <h3 className="text-2xl font-display font-extrabold text-ink mb-3 group-hover:text-accent transition-colors">{article.title[lang]}</h3>
            <p className={`text-base text-subtle font-sans leading-relaxed ${expanded ? 'hidden' : 'block'}`} dangerouslySetInnerHTML={{ __html: formatMath(article.summary[lang]) }}></p>
            {expanded && (
                <div className="mt-8 pt-8 border-t border-border animate-fade-in">
                    <p className="text-lg font-serif text-ink leading-loose indent-8 text-justify" dangerouslySetInnerHTML={{ __html: formatMath(article.content[lang]) }}></p>

                    {/* AI Expansion Section */}
                    <div className="mt-8">
                        {isAIEnabled() && !aiAnalysis && (
                            <button
                                onClick={(e) => { e.stopPropagation(); handleExpandAI(); }}
                                disabled={loadingAI}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-full text-xs font-mono font-bold uppercase tracking-widest text-subtle hover:text-highlight hover:border-highlight transition-all"
                            >
                                {loadingAI ? <Icon name="loader" className="w-3 h-3 animate-spin" /> : <Icon name="sparkles" className="w-3 h-3" />}
                                {lang === 'fr' ? 'Analyse IA' : 'AI Analysis'}
                            </button>
                        )}

                        {aiAnalysis && (
                            <div className="mt-4 p-6 bg-highlight/5 border border-highlight/20 rounded-xl animate-in fade-in slide-in-from-bottom-2 cursor-auto" onClick={e => e.stopPropagation()}>
                                <div className="flex items-center gap-2 mb-3 text-highlight">
                                    <Icon name="bot" className="w-4 h-4" />
                                    <span className="text-[10px] font-mono font-bold uppercase">AI Insight</span>
                                </div>
                                <p className="text-sm text-ink/90 leading-relaxed italic">{aiAnalysis}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodexCard;
