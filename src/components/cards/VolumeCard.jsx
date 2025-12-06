import React from 'react';
import Icon from '../ui/Icon';
import { content } from '../../data/content';
import { formatMath } from '../../utils/formatters';

const VolumeCard = ({ vol, setView, setActiveVol, lang }) => (
    <div
        key={vol.id}
        onClick={() => { setActiveVol(vol.id); setView('reader'); }}
        className="glass-card p-8 rounded-2xl cursor-pointer group relative overflow-hidden flex flex-col h-[420px]"
    >
        <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity scale-150 duration-700 ${vol.color.replace('text-', 'bg-')} blur-3xl rounded-bl-[100px]`}>
            <span className="font-display font-extrabold text-9xl text-ink">{vol.id}</span>
        </div>
        <div className="mb-auto relative z-10">
            <span className={`text-[10px] font-mono ${vol.color} tracking-widest border border-border px-2 py-1 rounded mb-6 inline-block font-bold`}>{vol.code}</span>
            <h3 className="text-3xl font-display font-extrabold text-ink mb-3 group-hover:translate-x-1 transition-transform">{vol.title[lang]}</h3>
            <p className="text-sm font-serif text-subtle italic mb-6" dangerouslySetInnerHTML={{ __html: formatMath(vol.subtitle[lang]) }}></p>
            <p className="text-sm text-ink font-sans leading-relaxed group-hover:text-ink/80 transition-colors" dangerouslySetInnerHTML={{ __html: formatMath(vol.desc[lang]) }}></p>
        </div>
        <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-subtle group-hover:text-highlight transition-colors border-t border-border pt-6">
            <span>{content[lang].explore}</span> <Icon name="arrow-right" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
    </div>
);

export default VolumeCard;
