import React, { useState, useEffect, useRef } from "react";
import {
  Plus, Trash2, Pin, PinOff, Search, Edit3,
  Mic, Share2, Timer, Trophy, Menu, X, Check, CheckCircle
} from "lucide-react";
import confetti from "canvas-confetti";
import Particles from "react-particles";
import { loadStarsPreset } from "tsparticles-preset-stars";
import html2canvas from "html2canvas";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- CONSTANTS ---------------- */
const COLORS = [
  { name: "Cosmic Purple", value: "bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-950 border-purple-500/50" },
  { name: "Neon Teal", value: "bg-gradient-to-br from-teal-800 via-cyan-900 to-blue-950 border-cyan-400/50" },
  { name: "Crimson Flame", value: "bg-gradient-to-br from-rose-800 via-red-900 to-pink-950 border-rose-500/60" },
  { name: "Emerald Glow", value: "bg-gradient-to-br from-emerald-800 via-green-900 to-teal-950 border-emerald-400/50" },
  { name: "Amber Nebula", value: "bg-gradient-to-br from-amber-700 via-orange-800 to-yellow-900 border-amber-400/60" },
];

const CATEGORIES = [
  { name: "Work", icon: "💼" },
  { name: "Personal", icon: "❤️" },
  { name: "Ideas", icon: "💡" },
  { name: "Study", icon: "📚" },
  { name: "Urgent", icon: "🔥" },
];

/* ---------------- MAIN APP ---------------- */
export default function App() {
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem("arfa-nebula-notes")) || []);
  const [xp, setXp] = useState(() => Number(localStorage.getItem("arfa-nebula-xp")) || 0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [focusTime, setFocusTime] = useState(25 * 60);
  const [isBreak, setIsBreak] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [newNote, setNewNote] = useState({ title: "", content: "", color: COLORS[0], category: "Personal", pinned: false, completed: false });

  useEffect(() => {
    localStorage.setItem("arfa-nebula-notes", JSON.stringify(notes));
    localStorage.setItem("arfa-nebula-xp", xp);
  }, [notes, xp]);

  useEffect(() => {
    let timer;
    if (isFocusMode && focusTime > 0) {
      timer = setInterval(() => setFocusTime((prev) => prev - 1), 1000);
    } else if (focusTime === 0) {
      triggerBurst();
      setIsBreak(!isBreak);
      setFocusTime(!isBreak ? 5 * 60 : 25 * 60);
    }
    return () => clearInterval(timer);
  }, [isFocusMode, focusTime, isBreak]);

  const triggerBurst = () => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#a855f7', '#06b6d4', '#ffffff'] });
  };

  const saveNote = () => {
    if (!newNote.title.trim() && !newNote.content.trim()) return;
    if (editingId) {
      setNotes(notes.map(n => n.id === editingId ? { ...newNote, id: editingId } : n));
    } else {
      setNotes([{ ...newNote, id: Date.now() }, ...notes]);
      setXp(prev => prev + 20);
      triggerBurst();
    }
    setIsAdding(false);
    setEditingId(null);
    setNewNote({ title: "", content: "", color: COLORS[0], category: "Personal", pinned: false, completed: false });
  };

  const shareNote = async (note, ref) => {
    try {
      const canvas = await html2canvas(ref.current);
      const blob = await (await fetch(canvas.toDataURL())).blob();
      const file = new File([blob], "nebula-note.png", { type: "image/png" });
      if (navigator.share) await navigator.share({ files: [file], title: note.title });
    } catch(e) { console.log("Share error") }
  };

  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || n.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => b.pinned - a.pinned);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      <Particles init={loadStarsPreset} options={{ preset: "stars", background: { color: "transparent" } }} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10 p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 hover:bg-white/10 rounded-full transition text-white"><Menu/></button>
          <h1 className="text-lg md:text-xl font-black tracking-tighter bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">ARFA'S NEBULA</h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1 md:gap-2 text-yellow-400 font-bold bg-white/5 px-2 md:px-3 py-1 rounded-full border border-yellow-400/20 text-sm"><Trophy size={14}/> {xp}</div>
          <button onClick={() => setIsFocusMode(true)} className="bg-purple-600 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold flex items-center gap-2">
            <Timer size={12}/> Focus
          </button>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/80 z-[60] md:hidden" />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="fixed left-0 top-0 bottom-0 w-64 bg-gray-950 z-[70] p-6 border-r border-white/10 md:hidden">
              <div className="flex justify-between items-center mb-8"><h2 className="font-black text-cyan-400">SECTORS</h2><button onClick={() => setMobileMenuOpen(false)}><X/></button></div>
              <nav className="space-y-2">
                <button onClick={() => {setSelectedCategory("All"); setMobileMenuOpen(false)}} className={`w-full text-left p-3 rounded-xl ${selectedCategory === "All" ? 'bg-purple-600' : 'hover:bg-white/5'}`}>🌌 All Space</button>
                {CATEGORIES.map(c => (
                  <button key={c.name} onClick={() => {setSelectedCategory(c.name); setMobileMenuOpen(false)}} className={`w-full flex items-center gap-3 p-3 rounded-xl ${selectedCategory === c.name ? 'bg-white/10 text-cyan-400' : 'hover:bg-white/5 opacity-70'}`}><span>{c.icon}</span> {c.name}</button>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Sidebar Desktop */}
      <aside className="fixed left-0 top-16 bottom-0 w-64 hidden md:block p-6 border-r border-white/10 bg-black/40">
        <button onClick={() => setSelectedCategory("All")} className={`w-full text-left p-3 rounded-xl mb-6 transition ${selectedCategory === "All" ? 'bg-purple-600' : 'hover:bg-white/5'}`}>🌌 All Space</button>
        <p className="text-[10px] text-white/30 font-bold uppercase tracking-[2px] mb-4 pl-3">Categories</p>
        <div className="space-y-2">
          {CATEGORIES.map(c => (
            <button key={c.name} onClick={() => setSelectedCategory(c.name)} className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${selectedCategory === c.name ? 'bg-white/10 text-cyan-400' : 'hover:bg-white/5 opacity-70'}`}><span>{c.icon}</span> {c.name}</button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 pt-24 px-4 md:px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="relative mb-8 max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search missions..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 md:py-4 pl-12 pr-4 outline-none focus:border-cyan-500/50 transition-all text-sm md:text-base" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredNotes.map(note => (
                <NoteCard key={note.id} note={note} 
                  onDelete={() => setNotes(prev => prev.filter(n => n.id !== note.id))}
                  onPin={() => setNotes(prev => prev.map(n => n.id === note.id ? {...n, pinned: !n.pinned} : n))}
                  onComplete={() => {
                    setNotes(prev => prev.map(n => n.id === note.id ? {...n, completed: !n.completed} : n));
                    if(!note.completed) { setXp(x => x + 10); triggerBurst(); }
                  }}
                  onEdit={() => {setEditingId(note.id); setNewNote(note); setIsAdding(true)}}
                  onShare={shareNote}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Add Button */}
      <button onClick={() => setIsAdding(true)} className="fixed bottom-6 right-6 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-tr from-purple-600 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center z-40 text-white"><Plus size={28} /></button>

      {/* Modal - FIXED BOX OVERFLOW */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-950 border border-white/10 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] w-full max-w-lg shadow-2xl overflow-y-auto max-h-[90vh]">
              <input placeholder="Mission Title" value={newNote.title} onChange={e => setNewNote({...newNote, title: e.target.value})} className="w-full bg-transparent text-xl md:text-2xl font-bold mb-4 md:mb-6 outline-none border-b border-white/5 pb-2 text-white placeholder:text-white/20" />
              <textarea placeholder="Mission Log..." value={newNote.content} onChange={e => setNewNote({...newNote, content: e.target.value})} className="w-full bg-transparent h-32 md:h-40 resize-none outline-none text-white/80 mb-4 md:mb-6 text-sm md:text-base" />
              
              <div className="mb-6 md:mb-8">
                <p className="text-[10px] uppercase tracking-[2px] text-white/30 font-bold mb-3">Sector</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat.name} onClick={() => setNewNote({...newNote, category: cat.name})} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] md:text-xs transition-all ${newNote.category === cat.name ? 'bg-cyan-600 border-cyan-400' : 'bg-white/5 border-white/10 opacity-60'}`}>
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* FOOTER - FIXED BUTTONS */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[2px] text-white/30 font-bold">Color Picker BG.</p>
                  <div className="flex gap-2">
                    {COLORS.map(c => (
                      <button key={c.name} onClick={() => setNewNote({...newNote, color: c})} className={`w-6 h-6 rounded-full ${c.value} border-2 ${newNote.color.name === c.name ? 'border-white scale-110' : 'border-transparent opacity-40'}`} />
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={() => {setIsAdding(false); setEditingId(null)}} className="flex-1 order-2 sm:order-1 py-3 text-white/40 font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">CANCEL</button>
                  <button onClick={saveNote} className="flex-[2] order-1 sm:order-2 py-3 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-cyan-400 transition-all active:scale-95 shadow-lg shadow-white/10">SAVE MISSION</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Focus Overlay */}
      <AnimatePresence>
        {isFocusMode && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6 text-white text-center">
            <div className={`w-60 h-60 md:w-72 md:h-72 rounded-full border-8 flex items-center justify-center mb-10 relative ${isBreak ? 'border-green-500/20' : 'border-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.2)]'}`}>
              <div className="text-6xl md:text-8xl font-black tabular-nums">{Math.floor(focusTime/60)}:{(focusTime%60).toString().padStart(2,'0')}</div>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className={`absolute inset-0 rounded-full border-t-4 ${isBreak ? 'border-green-500' : 'border-purple-500'}`} />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-4 tracking-widest uppercase">{isBreak ? "Resting" : "Deep Focus"}</h2>
            <button onClick={() => { setIsFocusMode(false); setFocusTime(25*60); }} className="px-8 py-3 border border-white/20 rounded-full font-black text-xs tracking-widest hover:bg-white/10 uppercase">Abort</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NoteCard({ note, onDelete, onPin, onComplete, onEdit, onShare }) {
  const cardRef = useRef();
  const cat = CATEGORIES.find(c => c.name === note.category) || CATEGORIES[1];
  return (
    <motion.div layout ref={cardRef} className={`p-5 md:p-6 rounded-[1.5rem] border-2 ${note.color.value} flex flex-col min-h-[220px] md:min-h-[250px] relative group transition-all duration-500 ${note.completed ? 'opacity-40 scale-95 grayscale' : 'opacity-100'}`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className={`font-bold text-sm md:text-base flex-1 pr-6 leading-tight ${note.completed ? 'line-through' : 'text-white'}`}>{note.title || "Untitled"}</h3>
        <div className="flex gap-1 absolute top-4 right-4 md:opacity-0 group-hover:opacity-100 transition-all">
          <button onClick={onPin} className={`p-1.5 rounded-lg ${note.pinned ? 'text-cyan-400 bg-white/10' : 'text-white/40'}`}>{note.pinned ? <PinOff size={14}/> : <Pin size={14}/>}</button>
          <button onClick={onDelete} className="p-1.5 rounded-lg text-white/40 hover:text-red-400"><Trash2 size={14}/></button>
        </div>
      </div>
      <p className={`text-[11px] md:text-xs flex-1 line-clamp-5 leading-relaxed mb-6 ${note.completed ? 'text-white/20' : 'text-white/70'}`}>{note.content}</p>
      <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/5">
        <div className="flex items-center gap-2">
            <span className="text-[9px] md:text-[10px] font-bold text-white/40 uppercase tracking-widest">{cat.icon} {cat.name}</span>
            <div className="flex gap-2 md:opacity-0 group-hover:opacity-100">
                <button onClick={() => onShare(note, cardRef)} className="text-white/30 hover:text-cyan-400"><Share2 size={14}/></button>
                <button onClick={onEdit} className="text-white/30 hover:text-white"><Edit3 size={14}/></button>
            </div>
        </div>
        <button onClick={onComplete} className={`text-[9px] md:text-[10px] font-black uppercase tracking-[1px] px-2 py-1 rounded-full transition-all ${note.completed ? 'text-green-400 bg-green-500/10' : 'text-white/30 hover:text-cyan-400'}`}>
          {note.completed ? <CheckCircle size={12}/> : "Done"}
        </button>
      </div>
      {note.pinned && <div className="absolute left-0 top-1/4 w-0.5 md:w-1 h-8 md:h-12 bg-cyan-400 rounded-r-full shadow-[0_0_10px_cyan]" />}
    </motion.div>
  );
}