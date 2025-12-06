import Icon from '../ui/Icon';
import { lexicon } from '../../data/lexicon';
import { formatMath } from '../../utils/formatters';
import { explainConcept, isAIEnabled } from '../../services/ai';
import { useState } from 'react';

const DefinitionModal = ({ concept, lang, onClose }) => {
    if (!concept) return null;
    const def = lexicon[concept] ? lexicon[concept][lang] : "Définition non disponible.";
    const [aiExplanation, setAiExplanation] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleExplain = async () => {
        setLoading(true);
        const text = await explainConcept(concept, lang);
        setAiExplanation(text);
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-ink/80 backdrop-blur-sm animate-fade-in" onClick={onClose}>
            <div className="bg-surface border border-border p-8 rounded-xl max-w-md w-full shadow-2xl relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-subtle hover:text-ink"><Icon name="x" className="w-5 h-5" /></button>
                <div className="text-highlight text-xs font-mono tracking-widest mb-2 font-bold">LEXIQUE</div>
                <h3 className="text-3xl font-display font-extrabold text-ink mb-4">{concept}</h3>
                <p className="text-subtle font-serif text-xl leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: formatMath(def) }}></p>

                {isAIEnabled() && !aiExplanation && (
                    <button
                        onClick={handleExplain}
                        disabled={loading}
                        className="w-full py-3 bg-paper border border-border rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-subtle hover:text-accent hover:border-accent transition-all flex items-center justify-center gap-2 group"
                    >
                        {loading ? (
                            <Icon name="loader" className="w-4 h-4 animate-spin" />
                        ) : (
                            <Icon name="sparkles" className="w-4 h-4 group-hover:text-highlight" />
                        )}
                        {lang === 'fr' ? 'Augmenter (IA)' : 'Deepen (AI)'}
                    </button>
                )}

                {aiExplanation && (
                    <div className="mt-6 p-4 bg-highlight/5 border border-highlight/20 rounded-xl animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex items-center gap-2 mb-2 text-highlight">
                            <Icon name="bot" className="w-4 h-4" />
                            <span className="text-[10px] font-mono font-bold uppercase">AI Insight</span>
                        </div>
                        <p className="text-sm text-ink/90 leading-relaxed italic">{aiExplanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DefinitionModal;
