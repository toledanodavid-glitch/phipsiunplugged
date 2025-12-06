import React from 'react';
import Icon from '../ui/Icon';
import { volumes } from '../../data/volumes';

const VolumeMenu = ({ activeVol, setView, setActiveVol, lang, view }) => (
    <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-24 bg-surface/95 backdrop-blur-md border-r border-border p-4 hidden lg:flex flex-col z-40">
        <div className="text-xs font-mono text-accent uppercase tracking-widest font-bold mb-4">Volumes</div>
        <nav className="space-y-3">
            {volumes.map(vol => (
                <button
                    key={vol.id}
                    onClick={() => { setActiveVol(vol.id); setView('reader'); }}
                    className={`w-full flex flex-col items-center p-2 rounded-lg transition-colors group ${activeVol === vol.id && view === 'reader'
                            ? 'bg-accent/10 border border-accent text-accent font-bold shadow-tech'
                            : 'text-subtle hover:bg-paper hover:text-ink'
                        }`}
                >
                    <Icon name={vol.icon} className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-mono tracking-widest">{vol.code}</span>
                    <span className={`text-[9px] font-sans transition-colors`}>{vol.title[lang].toUpperCase()}</span>
                </button>
            ))}
        </nav>
    </div>
);

export default VolumeMenu;
