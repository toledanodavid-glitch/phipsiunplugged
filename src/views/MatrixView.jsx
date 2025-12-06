import React, { useState } from 'react';
import EMPRDiagram from '../components/features/EMPRDiagram';
import { content } from '../data/content';
import { operationalTensions } from '../data/gestures';
import { formatMath } from '../utils/formatters';
import Icon from '../components/ui/Icon';

const MatrixView = ({ lang, onSelectGesture }) => {
    const [selectedTension, setSelectedTension] = useState(null);

    return (
        <div className="w-full h-full flex flex-col lg:ml-28 animate-fade-in relative overflow-hidden min-h-screen">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <span className="font-display font-extrabold text-[20rem] text-ink">4</span>
            </div>

            <div className="px-8 pt-12 pb-4 flex justify-between items-end relative z-10 pointer-events-none">
                <div>
                    <h1 className="text-4xl md:text-6xl font-display font-extrabold text-ink mb-2">{content[lang].sections.matrix}</h1>
                    <p className="text-subtle font-mono text-xs tracking-widest uppercase font-bold">{content[lang].matrixHeader}</p>
                </div>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row items-center justify-center relative">
                {/* Left Panel: Context or Tension Detail */}
                <div className="lg:w-1/3 p-8 lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 z-20 pointer-events-none">
                    <div className="glass-panel p-6 rounded-xl border-l-4 border-l-accent pointer-events-auto shadow-tech transition-all duration-500">
                        {selectedTension ? (
                            <div className="animate-fade-in text-balance">
                                <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                                    <span className="text-xs font-mono text-accent uppercase tracking-widest font-bold">{content[lang].tensionsHeader}</span>
                                    <button onClick={() => setSelectedTension(null)} className="text-subtle hover:text-ink"><Icon name="x" className="w-4 h-4" /></button>
                                </div>
                                <h3 className="text-2xl font-display font-bold text-ink mb-4">{selectedTension[lang]}</h3>
                                <div className="mb-6">
                                    <h4 className="text-[10px] font-mono text-subtle uppercase mb-2">Tension</h4>
                                    <p className="text-sm font-serif italic text-ink" dangerouslySetInnerHTML={{ __html: formatMath(selectedTension.tension[lang]) }}></p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-mono text-danger uppercase mb-2 font-bold">Pathologie</h4>
                                    <p className="text-sm font-sans text-ink" dangerouslySetInnerHTML={{ __html: formatMath(selectedTension.pathology[lang]) }}></p>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h3 className="text-xl font-display font-bold text-ink mb-3">{content[lang].matrixHeader}</h3>
                                <p className="text-sm text-subtle font-serif italic leading-relaxed mb-6">"{content[lang].matrixQuote}"</p>
                                <p className="text-xs text-ink font-sans leading-relaxed">
                                    {content[lang].cycleIntro} <br /><br />
                                    <span className="text-accent font-bold"><Icon name="mouse-pointer" className="w-3 h-3 inline" /> {content[lang].analyze}</span>
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Center: Diagram */}
                <div className="w-full lg:w-2/3 h-[600px] flex items-center justify-center relative z-10">
                    <EMPRDiagram lang={lang} onSelectGesture={onSelectGesture} setTension={setSelectedTension} />
                </div>
            </div>
        </div>
    );
};

export default MatrixView;
