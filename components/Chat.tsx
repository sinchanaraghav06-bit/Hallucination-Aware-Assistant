
import React, { useState, useRef, useEffect } from 'react';
import { queryRAG } from '../services/geminiService';
import { Message } from '../types';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I am your Hallucination-Aware RAG assistant. You can ask me about India's history, geography, or programming languages like Python, Java, JS, and C. I'll provide citations for my answers." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent | string) => {
    if (typeof e !== 'string') e.preventDefault();
    const query = typeof e === 'string' ? e : input;
    
    if (!query.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const result = await queryRAG(query);
    
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: result.answer,
      citations: result.citations,
      confidence: result.confidenceScore
    }]);
    setIsLoading(false);
  };

  const QuickPrompt = ({ text }: { text: string }) => (
    <button
      onClick={() => handleSend(text)}
      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs rounded-full transition-colors whitespace-nowrap border border-slate-200"
    >
      {text}
    </button>
  );

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-fade-in">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">AI Verified Assistant</h2>
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 bg-green-500 rounded-full"></span>
              <span className="text-xs text-slate-500 font-medium">RAG Verification Engine Active</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Model</span>
            <span className="text-xs font-bold text-indigo-600">Gemini 3 Flash</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
              <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-50 border border-slate-100 text-slate-800 rounded-tl-none'}`}>
                <div className="prose prose-sm max-w-none whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>
              </div>
              
              {msg.role === 'assistant' && msg.citations && msg.citations.length > 0 && (
                <div className="mt-2 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {msg.citations.map((c, i) => (
                      <span key={i} className="flex items-center gap-1 text-[10px] font-bold bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-500 uppercase tracking-tight">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                        {c}
                      </span>
                    ))}
                  </div>
                  {msg.confidence !== undefined && (
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-24 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${msg.confidence > 0.8 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                          style={{ width: `${msg.confidence * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{(msg.confidence * 100).toFixed(0)}% CONFIDENCE</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <div className="flex gap-1">
                <div className="h-2 w-2 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="h-2 w-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="h-2 w-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
              <span className="text-xs font-medium text-slate-400 italic">Consulting knowledge base...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex gap-2 items-center shrink-0 pr-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Programming:</span>
              <QuickPrompt text="Python decorators example" />
              <QuickPrompt text="Java Garbage Collection" />
              <QuickPrompt text="JavaScript Event Loop" />
              <QuickPrompt text="C pointers basic code" />
              <QuickPrompt text="Memory management in C" />
            </div>
            <div className="flex gap-2 items-center shrink-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">India GK:</span>
              <QuickPrompt text="National symbols of India" />
              <QuickPrompt text="Who is the Father of the Indian Constitution?" />
              <QuickPrompt text="Major landmarks in India" />
              <QuickPrompt text="States and Capitals of India" />
              <QuickPrompt text="India's geography facts" />
            </div>
          </div>
          <form onSubmit={handleSend} className="relative">
            <input
              type="text"
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm shadow-sm"
              placeholder="Query the internal knowledge base..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg disabled:bg-slate-300 transition-colors shadow-sm"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
          <p className="text-[10px] text-center text-slate-400 font-medium">
            AI can hallucinate. VeriRAG cross-checks internal documents to ensure factual accuracy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
