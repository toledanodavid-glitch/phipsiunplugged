import React, { useState, useEffect } from 'react';
import Icon from '../components/ui/Icon';
import DeepDive from '../components/features/DeepDive';
import ResonanceBox from '../components/features/ResonanceBox';
import Tag from '../components/ui/Tag';
import { volumes } from '../data/volumes';
import { content } from '../data/content';
import { formatMath } from '../utils/formatters';

const ReaderView = ({ volId, lang, onDefinitionRequest, setAiContext, setAiTitle }) => {
    const vol = volumes.find(v => v.id === volId) || volumes[0];
    const [mediaTab, setMediaTab] = useState(vol.slides ? 'blueprint' : 'video');

    useEffect(() => {
        if (setAiContext && setAiTitle) {
            const contextText = `
                Volume: ${vol.title[lang]}
                Subtitle: ${vol.subtitle[lang]}
                Description: ${vol.desc[lang]}
                Deep Dives: ${vol.deepDives.map(d => `${d.title[lang]}: ${d.content[lang]}`).join('\n')}
                Q&A Resonances: ${vol.qa.map(q => `Q: ${q.q[lang]}\nA: ${q.a[lang]}`).join('\n')}
            `;
            setAiContext(contextText);
            setAiTitle(vol.code);
        }
    }, [volId, lang, setAiContext, setAiTitle]);

    return (
        <div className="w-full max-w-5xl mx-auto px-6 py-24 animate-fade-in lg:ml-32">

            {/* Header Section */}
            <header className="mb-24 relative overflow-hidden rounded-3xl bg-surface border border-border p-12 shadow-2xl">
                <div className={`absolute top-0 right-0 w-96 h-96 ${vol.color.replace('text-', 'bg-')} opacity-5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2`}></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                        <span className={`px-3 py-1 bg-surface border border-border text-xs font-mono font-bold tracking-widest uppercase rounded shadow-sm ${vol.color}`}>{vol.code}</span>
                        <span className="h-px w-12 bg-border"></span>
                        <Icon name={vol.icon} className={`w-5 h-5 ${vol.color}`} />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-display font-extrabold text-ink mb-6 tracking-tight leading-tight">{vol.title[lang]}</h1>
                    <p className="text-2xl md:text-3xl font-serif text-subtle italic mb-12 max-w-3xl leading-relaxed">"{vol.subtitle[lang]}"</p>

                    <div className="flex flex-wrap gap-2 mb-12">
                        {vol.concepts.map(c => (
                            <Tag key={c} onClick={() => onDefinitionRequest(c)}>{c}</Tag>
                        ))}
                    </div>

                    <div className="glass-panel p-8 rounded-xl border-l-4 border-accent bg-paper/50">
                        <p className="text-lg md:text-xl text-ink font-sans leading-loose text-justify" dangerouslySetInnerHTML={{ __html: formatMath(vol.desc[lang]) }}></p>
                    </div>
                </div>
            </header>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-12 gap-12">

                {/* Left Column: Deep Dives (4 cols) */}
                <div className="lg:col-span-4 space-y-8 order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-6 opacity-80 sticky top-24 bg-paper/90 backdrop-blur py-2 z-20">
                        <Icon name="layers" className="w-4 h-4 text-accent" />
                        <h3 className="text-xs font-mono text-ink uppercase tracking-widest font-bold">{content[lang].deepDives}</h3>
                    </div>
                    <div className="space-y-4">
                        {vol.deepDives.map((item, i) => <DeepDive key={i} item={item} lang={lang} />)}
                    </div>

                    {/* Downloads Section */}
                    <div className="mt-12 p-6 bg-surface border border-border rounded-xl sticky top-[500px]">
                        <h4 className="text-xs font-mono text-subtle uppercase tracking-widest font-bold mb-6 flex items-center gap-2">
                            <Icon name="download" className="w-4 h-4" /> Ressources
                        </h4>
                        <div className="space-y-3">
                            {vol.file && (
                                <a href={vol.file} target="_blank" className="flex items-center justify-between p-3 rounded hover:bg-paper transition-colors group border border-transparent hover:border-border cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-red-50 text-danger rounded"><Icon name="file-text" className="w-4 h-4" /></div>
                                        <span className="text-sm font-bold text-ink group-hover:text-accent transition-colors">{content[lang].source}</span>
                                    </div>
                                    <Icon name="external-link" className="w-3 h-3 text-subtle" />
                                </a>
                            )}
                            {vol.slides && (
                                <a href={vol.slides} target="_blank" className="flex items-center justify-between p-3 rounded hover:bg-paper transition-colors group border border-transparent hover:border-border cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-50 text-accent rounded"><Icon name="monitor" className="w-4 h-4" /></div>
                                        <span className="text-sm font-bold text-ink group-hover:text-accent transition-colors">{content[lang].visual}</span>
                                    </div>
                                    <Icon name="external-link" className="w-3 h-3 text-subtle" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Video & QA (8 cols) */}
                <div className="lg:col-span-8 order-1 lg:order-2">
                    {/* Media Section (Video / Blueprint) */}
                    <div className="mb-16 glass-card p-1 rounded-2xl shadow-2xl overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-500 bg-ink">
                        {/* Tabs */}
                        <div className="flex items-center gap-1 p-2 bg-ink border-b border-white/10">
                            {vol.slides && (
                                <button
                                    onClick={() => setMediaTab('blueprint')}
                                    className={`px-4 py-2 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all ${mediaTab === 'blueprint' ? 'bg-surface text-ink shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    <Icon name="monitor" className="w-3 h-3" /> {content[lang].visual}
                                </button>
                            )}
                            <button
                                onClick={() => setMediaTab('video')}
                                className={`px-4 py-2 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all ${mediaTab === 'video' ? 'bg-surface text-ink shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                            >
                                <Icon name="play-circle" className="w-3 h-3" /> Vidéo
                            </button>
                        </div>

                        {/* Content */}
                        <div className="aspect-video w-full relative group bg-ink">
                            {mediaTab === 'video' ? (
                                <iframe
                                    className="w-full h-full"
                                    src={`https://www.youtube.com/embed/${vol.youtubeId}`}
                                    title={vol.title[lang]}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="w-full h-full bg-white relative">
                                    <iframe
                                        src={`/${vol.slides}`}
                                        className="w-full h-full"
                                        title="Blueprint PDF"
                                    ></iframe>
                                    <a href={`/${vol.slides}`} target="_blank" className="absolute bottom-4 right-4 p-2 bg-ink/10 backdrop-blur border border-ink/20 rounded-full text-ink hover:text-accent shadow-sm z-10 transition-colors">
                                        <Icon name="maximize" className="w-4 h-4" />
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* QA Section */}
                    <div>
                        <div className="flex items-center gap-3 mb-8 opacity-80 border-b border-border pb-4">
                            <Icon name="message-circle" className="w-4 h-4 text-accent" />
                            <h3 className="text-xs font-mono text-ink uppercase tracking-widest font-bold">Dialogue & Résonances</h3>
                        </div>
                        <div className="space-y-4">
                            {vol.qa.map((qa, i) => <ResonanceBox key={i} qa={qa} lang={lang} />)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReaderView;
