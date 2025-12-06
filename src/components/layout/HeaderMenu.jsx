import React from 'react';
import Icon from '../ui/Icon';
import { content } from '../../data/content';

const HeaderMenu = ({ activeView, setView, lang, toggleLang }) => {
    const navItems = [
        { id: 'orbit', label: content[lang].sections.orbit, icon: 'layers' },
        { id: 'codex', label: content[lang].sections.codex, icon: 'book-open' },
        { id: 'matrix', label: content[lang].sections.matrix, icon: 'grid' },
        { id: 'blog', label: content[lang].sections.blog, icon: 'pen-tool' }
    ];

    return (
        <nav className="fixed top-0 w-full z-50 glass-panel h-16 px-6 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setView('orbit')}>
                <div className="w-8 h-8 bg-accent flex items-center justify-center rounded-full text-surface font-display text-sm border border-accent group-hover:border-highlight transition-colors font-bold">Φψ</div>
                <span className="text-subtle text-xs font-display font-bold tracking-widest group-hover:text-ink transition-colors hidden md:inline">{content[lang].system}</span>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
                {navItems.map(item => (
                    <button key={item.id} onClick={() => setView(item.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold tracking-widest transition-all uppercase ${activeView === item.id ? 'bg-accent text-surface shadow-tech' : 'text-subtle hover:text-ink hover:bg-border'}`}>
                        <Icon name={item.icon} className="w-3 h-3" /> <span className="hidden md:inline">{item.label}</span>
                    </button>
                ))}
                <div className="w-px h-6 bg-border mx-2"></div>
                <button onClick={toggleLang} className="flex items-center gap-2 px-3 py-2 rounded-full text-[10px] font-bold tracking-widest transition-all text-highlight border border-highlight/50 hover:bg-highlight/10">
                    {lang === 'fr' ? 'FR' : 'EN'}
                </button>
            </div>
        </nav>
    );
};

export default HeaderMenu;
