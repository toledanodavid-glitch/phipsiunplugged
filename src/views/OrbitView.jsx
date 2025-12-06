import React from 'react';
import Icon from '../components/ui/Icon';
import VolumeCard from '../components/cards/VolumeCard';
import { content } from '../data/content';
import { volumes, prismQuestions } from '../data/volumes';
import { coreTensions } from '../data/gestures';
import { formatMath } from '../utils/formatters';

const OrbitView = ({ setView, setActiveVol, lang }) => (
    <div className="w-full max-w-7xl mx-auto px-6 pt-32 pb-32 animate-fade-in lg:ml-28">
        <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none"></div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-border rounded-full bg-surface mb-8 shadow-tech">
                <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
                <span className="text-[10px] font-mono tracking-[0.3em] text-subtle font-bold">{content[lang].system}</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-extrabold text-ink mb-8 relative z-10 text-balance tracking-tight">
                {content[lang].title}
            </h1>

            <p className="text-2xl text-ink font-serif max-w-4xl mx-auto relative z-10 leading-relaxed mb-6">
                {content[lang].mission}
            </p>
            <p className="text-lg text-subtle font-serif italic max-w-3xl mx-auto relative z-10 leading-relaxed">
                "{content[lang].subtitle}"
            </p>

            <a
                href="mailto:phipsiproject@gmail.com"
                className="inline-flex items-center justify-center mt-12 px-8 py-4 bg-accent text-surface font-bold text-sm uppercase tracking-widest rounded-full shadow-xl shadow-accent/40 hover:bg-accent/90 transition-all transform hover:scale-105 duration-300 group"
            >
                {content[lang].contactAction}
                <Icon name="mail" className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
            </a>

        </div>

        {/* --- NEW FEATURED CONTENT SECTION (Video & PDF) --- */}
        <div className="mb-24 grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div className="lg:col-span-2 glass-card p-1 rounded-xl shadow-tech overflow-hidden border-border">
                <div className="aspect-video bg-ink relative group">
                    <iframe className="w-full h-full opacity-100"
                        src={`https://www.youtube.com/embed/ZON1VijTttE`}
                        title="Fondations Vidéo"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>

            <div>
                <span className="text-xs font-mono text-highlight border border-highlight/50 px-2 py-1 rounded mb-4 inline-block font-bold">RÉFÉRENCE UNIFIÉE</span>
                <h3 className="text-2xl font-display font-extrabold text-ink mb-4">Architecture du Nécessaire</h3>
                <p className="text-subtle text-base font-sans mb-6">
                    Le document fondateur présentant l'axiome et les preuves de viabilité.
                </p>
                <div className="aspect-[4/5] w-full bg-surface border border-border rounded-lg overflow-hidden relative shadow-inner">
                    <iframe
                        src="/All_Necessary_Architecture.pdf"
                        className="w-full h-full"
                        title="Architecture of Necessity PDF"
                    ></iframe>
                    <a href="/All_Necessary_Architecture.pdf" target="_blank" className="absolute bottom-4 right-4 p-2 bg-surface/90 backdrop-blur border border-border rounded-full text-accent hover:text-highlight shadow-sm z-10">
                        <Icon name="maximize" className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>
        {/* --- END NEW FEATURED CONTENT SECTION --- */}


        {/* Core Volumes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {volumes.map((vol) => (
                <VolumeCard key={vol.id} vol={vol} setView={setView} setActiveVol={setActiveVol} lang={lang} />
            ))}
        </div>

        {/* Structural Tensions Section */}
        <div className="mb-24">
            <div className="flex items-center gap-6 mb-12 justify-center opacity-100">
                <div className="h-px w-24 bg-border"></div>
                <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold">{content[lang].resonance}</h2>
                <div className="h-px w-24 bg-border"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {coreTensions.map((tension, i) => (
                    <div key={i} className="glass-card p-6 rounded-xl border-t-4 border-accent/70">
                        <div className="flex items-center gap-4 mb-3">
                            <Icon name={tension.icon} className="w-5 h-5 text-accent" />
                            <h3 className="text-lg font-display font-bold text-ink" dangerouslySetInnerHTML={{ __html: formatMath(tension.id) }}></h3>
                        </div>
                        <p className="text-sm text-subtle font-serif leading-relaxed" dangerouslySetInnerHTML={{ __html: formatMath(tension.desc[lang]) }}></p>
                    </div>
                ))}
            </div>
        </div>

        {/* Prism Section */}
        <div className="mb-24 max-w-4xl mx-auto">
            <div className="flex items-center gap-6 mb-12 justify-center opacity-100">
                <div className="h-px w-24 bg-border"></div>
                <h2 className="text-xs font-mono text-subtle uppercase tracking-widest font-bold">{content[lang].prism}</h2>
                <div className="h-px w-24 bg-border"></div>
            </div>
            <div className="grid gap-4">
                {prismQuestions.map((q, i) => (
                    <div key={i} onClick={() => { setActiveVol(q.targetVol); setView('reader'); }} className="group flex items-center justify-between p-6 glass-card hover:shadow-tech cursor-pointer">
                        <span className="text-lg font-serif text-ink group-hover:text-highlight italic pr-8" dangerouslySetInnerHTML={{ __html: formatMath(q.q[lang]) }}></span>
                        <span className="text-[10px] font-mono text-subtle transition-colors whitespace-nowrap flex items-center gap-2 opacity-100 group-hover:text-accent font-bold transform translate-x-0 duration-300">
                            {volumes[q.targetVol].code} <Icon name="arrow-right" className="w-3 h-3" />
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default OrbitView;
