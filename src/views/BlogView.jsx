import React from 'react';
import BlogArticleCard from '../components/cards/BlogArticleCard';
import { content } from '../data/content';
import { blogArticles } from '../data/articles';

const BlogView = ({ lang }) => (
    <div className="w-full max-w-7xl mx-auto px-6 pt-32 pb-32 animate-fade-in lg:ml-28">
        <header className="mb-20 border-b border-border pb-10">
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-ink mb-6">{content[lang].sections.blog}</h1>
            <p className="text-subtle font-mono text-xs tracking-widest uppercase font-bold">{content[lang].blogHeader}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-8">
            {/* Featured Article (first one) spans 2 cols if desired, or handled by logic */}
            {blogArticles.map((art, i) => (
                <BlogArticleCard key={art.id} article={art} lang={lang} featured={i === 0} />
            ))}
        </div>
    </div>
);

export default BlogView;
