import React from 'react';
// import { gestures, operationalTensions } from '../../data/gestures'; // operationalTensions needed? 
import { gestures as gestureData, operationalTensions } from '../../data/gestures';
// gestureData used to map props

const EMPRDiagram = ({ lang, onSelectGesture, setTension }) => {
    const size = 500;
    const center = size / 2;
    const radius = 150;
    const nodeSize = 100;

    const positions = {
        E: { x: center + radius * Math.sin(0), y: center - radius * Math.cos(0), color: 'text-warning' }, // Top (0 deg)
        M: { x: center + radius * Math.sin(Math.PI / 2), y: center - radius * Math.cos(Math.PI / 2), color: 'text-accent' }, // Right (90 deg)
        P: { x: center + radius * Math.sin(Math.PI), y: center - radius * Math.cos(Math.PI), color: 'text-highlight' }, // Bottom (180 deg)
        R: { x: center + radius * Math.sin(3 * Math.PI / 2), y: center - radius * Math.cos(3 * Math.PI / 2), color: 'text-danger' }  // Left (270 deg)
    };

    const colorMap = {
        'text-warning': '#d97706',
        'text-accent': '#2563eb',
        'text-highlight': '#7c3aed',
        'text-danger': '#dc2626',
    };

    const links = [
        { from: 'E', to: 'M', tension: operationalTensions.find(t => t.id === 'E-M'), color: '#94a3b8' },
        { from: 'M', to: 'P', tension: operationalTensions.find(t => t.id === 'M-P'), color: '#94a3b8' },
        { from: 'P', to: 'R', tension: operationalTensions.find(t => t.id === 'P-R'), color: '#94a3b8' },
        { from: 'R', to: 'E', tension: operationalTensions.find(t => t.id === 'E-R'), color: '#94a3b8' },

        // Cross Tensions (for visibility)
        { from: 'E', to: 'R', tension: operationalTensions.find(t => t.id === 'E-R'), color: '#94a3b8', dashed: true },
        { from: 'M', to: 'P', tension: operationalTensions.find(t => t.id === 'M-P'), color: '#94a3b8', dashed: true },
    ];

    const renderLink = (link) => {
        if (!link.tension) return null; // Safety check
        const p1 = positions[link.from];
        const p2 = positions[link.to];

        const path = `M${p1.x},${p1.y} L${p2.x},${p2.y}`;

        return (
            <g key={link.from + link.to} className="empr-link" onClick={() => setTension(link.tension)}>
                <path
                    d={path}
                    stroke={link.color}
                    strokeDasharray={link.dashed ? "6,6" : "none"}
                    className={`hover:stroke-accent transition-all duration-300`}
                />
            </g>
        );
    };

    return (
        <div className="flex flex-col items-center justify-center relative w-full h-[600px] empr-diagram" style={{ perspective: '1000px' }}>
            <div
                style={{
                    width: size, height: size,
                    transform: 'rotateX(45deg) rotateZ(45deg)', // Tilt the diagram in 3D space
                    transformStyle: 'preserve-3d',
                    position: 'relative'
                }}
            >
                <svg width={size} height={size} style={{ position: 'absolute', top: 0, left: 0 }}>
                    {links.map(renderLink)}
                </svg>

                {gestureData.map(g => {
                    const pos = positions[g.id];
                    const nodeColor = colorMap[g.color];
                    return (
                        <div
                            key={g.id}
                            className="empr-node shadow-2xl hover:shadow-tech-hover"
                            style={{
                                borderColor: nodeColor,
                                color: nodeColor,
                                top: pos.y - nodeSize / 2,
                                left: pos.x - nodeSize / 2,
                                transform: 'translateZ(20px) rotateX(-45deg) rotateY(0deg) rotateZ(-45deg)'
                            }}
                            onClick={() => onSelectGesture(g)}
                        >
                            <span className="text-4xl font-display font-extrabold text-ink">{g.id}</span>
                            <span className="text-xs font-mono font-bold" style={{ color: nodeColor }}>{g.symbol}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default EMPRDiagram;
