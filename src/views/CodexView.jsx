import React from 'react';
import CodexCard from '../components/cards/CodexCard';
import { content } from '../data/content';
import { codexArticles } from '../data/articles';

const CodexView = ({ lang }) => (
    <div className="w-full max-w-4xl mx-auto px-6 pt-32 pb-32 animate-fade-in lg:ml-28">
        <header className="mb-20 border-b border-border pb-10">
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-ink mb-6">{content[lang].sections.codex}</h1>
            <p className="text-subtle font-mono text-xs tracking-widest uppercase font-bold">{content[lang].codexHeader}</p>
        </header>
        <div className="space-y-8">
            {codexArticles.map((art) => <CodexCard key={art.id} article={art} lang={lang} />)}
        </div>
    </div>
);

export default CodexView;
