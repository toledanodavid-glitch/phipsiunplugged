import React, { useState } from 'react';
import Icon from '../ui/Icon';
import { formatMath } from '../../utils/formatters';
import { expandContent, isAIEnabled } from '../../services/ai';

const BlogArticleCard = ({ article, lang, featured }) => {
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
        <div
            onClick={() => setExpanded(!expanded)}
            className={`glass-card p-8 cursor-pointer transition-all duration-500 group flex flex-col h-full 
            ${featured ? 'md:col-span-2' : ''}
            `}
        >
            <div className="flex justify-between items-start mb-4">
                <span className={`text-[10px] font-mono border px-2 py-0.5 rounded uppercase tracking-widest font-bold ${featured ? 'text-highlight border-highlight/50' : 'text-success border-success/50'}`}>{article.tag}</span>
                <span className="text-[10px] text-subtle flex items-center gap-1 font-mono"><Icon name="book-open" className="w-3 h-3" /> {article.readTime}</span>
            </div>
            <h3 className={`${featured ? 'text-4xl md:text-5xl' : 'text-2xl'} font-display font-extrabold text-ink mb-4 group-hover:text-accent transition-colors`}>{article.title[lang]}</h3>
            <p className={`text-base text-subtle font-serif italic leading-relaxed mb-4 ${expanded ? 'hidden' : 'block'}`} dangerouslySetInnerHTML={{ __html: formatMath(article.summary[lang]) }}></p>

            {/* Visual spacer for grid alignment */}
            <div className="flex-grow"></div>

            {expanded && (
                <div className="mt-8 pt-8 border-t border-border animate-fade-in">
                    <p className="text-lg font-serif text-ink leading-loose text-justify" dangerouslySetInnerHTML={{ __html: formatMath(article.content[lang]) }}></p>

                    {/* AI Expansion Section */}
                    <div className="mt-8">
                        {isAIEnabled() && !aiAnalysis && (
                            <button
                                onClick={(e) => { e.stopPropagation(); handleExpandAI(); }}
                                disabled={loadingAI}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-full text-xs font-mono font-bold uppercase tracking-widest text-subtle hover:text-highlight hover:border-highlight transition-all"
                            >
                                {loadingAI ? <Icon name="loader" className="w-3 h-3 animate-spin" /> : <Icon name="sparkles" className="w-3 h-3" />}
                                {lang === 'fr' ? 'Analyse & Critique (IA)' : 'AI Analysis & Critique'}
                            </button>
                        )}

                        {aiAnalysis && (
                            <div className="mt-4 p-6 bg-highlight/5 border border-highlight/20 rounded-xl animate-in fade-in slide-in-from-bottom-2 cursor-auto" onClick={e => e.stopPropagation()}>
                                <div className="flex items-center gap-2 mb-3 text-highlight">
                                    <Icon name="bot" className="w-4 h-4" />
                                    <span className="text-[10px] font-mono font-bold uppercase">AI Critique</span>
                                </div>
                                <p className="text-sm text-ink/90 leading-relaxed italic">{aiAnalysis}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {!expanded && (
                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent group-hover:text-highlight transition-colors">
                    Lire l'article <Icon name="arrow-right" className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
            )}
        </div>
    );
};

export default BlogArticleCard;
