import React, { useState, useRef, useEffect } from 'react';
import Icon from '../ui/Icon';
import { chatWithGemini, isAIEnabled } from '../../services/ai';
import { content } from '../../data/content';

import { fullKnowledge } from '../../data/knowledge';

const ChatBot = ({ context = "", contextTitle = "", lang = "fr" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // Initial greeting based on context
    useEffect(() => {
        if (messages.length === 0 && isOpen) {
            const greeting = contextTitle
                ? (lang === 'fr' ? `Bonjour. Je peux répondre à vos questions sur "${contextTitle}".` : `Hello. I can answer your questions about "${contextTitle}".`)
                : (lang === 'fr' ? "Bonjour. Je suis l'assistant Phipsi. Posez-moi une question sur la Viabilité." : "Hello. I am the Phipsi assistant. Ask me a question about Viability.");

            setMessages([{ role: 'model', content: greeting }]);
        }
    }, [isOpen, contextTitle, lang]);

    const handleSend = async () => {
        if (!input.trim() || !isAIEnabled()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        // Prepare history for API (excluding the first greeting if it was automated/local)
        const apiHistory = messages.filter(m => m.role !== 'system');

        // Combine specific context with global knowledge
        const combinedContext = (context ? `CURRENT FOCUS:\n${context}\n\n` : "") +
            `GLOBAL KNOWLEDGE BASE:\n${fullKnowledge}`;

        const responseText = await chatWithGemini(apiHistory, input, combinedContext);

        setMessages(prev => [...prev, { role: 'model', content: responseText }]);
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (!isAIEnabled()) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 md:w-96 h-96 bg-surface/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
                    {/* Header */}
                    <div className="p-4 border-b border-border bg-ink text-surface flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-highlight animate-pulse"></div>
                            <span className="text-xs font-mono font-bold uppercase tracking-widest">
                                {contextTitle ? `AI : ${contextTitle}` : 'AI : ORACLE'}
                            </span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-surface/70 hover:text-white">
                            <Icon name="x" className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-paper/50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-lg text-sm shadow-sm ${msg.role === 'user'
                                    ? 'bg-accent text-white rounded-br-none'
                                    : 'bg-surface border border-border text-ink rounded-bl-none'
                                    }`}>
                                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-surface border border-border p-3 rounded-lg rounded-bl-none flex gap-1">
                                    <div className="w-1.5 h-1.5 bg-subtle rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-subtle rounded-full animate-bounce delay-100"></div>
                                    <div className="w-1.5 h-1.5 bg-subtle rounded-full animate-bounce delay-200"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t border-border bg-surface">
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={lang === 'fr' ? "Posez une question..." : "Ask a question..."}
                                className="w-full pl-4 pr-10 py-2 bg-paper border border-border rounded-full text-sm focus:outline-none focus:border-accent transition-colors"
                            />
                            <button
                                onClick={handleSend}
                                disabled={loading || !input.trim()}
                                className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-accent text-white rounded-full hover:bg-highlight disabled:opacity-50 transition-colors"
                            >
                                <Icon name="arrow-up" className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`group flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-all duration-300 hover:scale-105 ${isOpen ? 'bg-subtle rotate-90' : 'bg-gradient-to-r from-accent to-highlight'}`}
            >
                {isOpen ? (
                    <Icon name="x" className="w-6 h-6 text-white" />
                ) : (
                    <Icon name="message-square" className="w-6 h-6 text-white" />
                )}

                {!isOpen && (
                    <span className="absolute right-full mr-4 px-2 py-1 bg-ink text-surface text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        AI Assistant
                    </span>
                )}
            </button>
        </div>
    );
};

export default ChatBot;
