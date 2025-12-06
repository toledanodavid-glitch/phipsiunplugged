import React from 'react';

const Tag = ({ children, onClick }) => (
    <span onClick={onClick} className={`px-2 py-1 bg-surface border border-border text-[10px] font-mono text-subtle uppercase tracking-wider rounded hover:bg-paper transition-colors ${onClick ? 'cursor-help hover:border-accent hover:text-accent' : 'cursor-default'}`}>
        {children}
    </span>
);

export default Tag;
