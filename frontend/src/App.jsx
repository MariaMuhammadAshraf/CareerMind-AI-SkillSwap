 


// import React, { useState, useEffect, useRef } from 'react';
// import {  Send, Bot, User, Sparkles, Coins, Star, Plus, X, FileText, Zap } from 'lucide-react';
// import * as THREE from 'three';
// import GLOBE from 'vanta/dist/vanta.globe.min';
// import ReactMarkdown from 'react-markdown';

// function App() {
//   const [darkMode, setDarkMode] = useState(true);
//   const [messages, setMessages] = useState([
//     { sender: 'bot', text: 'Hello! Welcome to SkillSwap & CareerMind. Explore peer mentorship or ask me anything!', sentiment: 'Neutral' }
//   ]);
//   const [input, setInput] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   // Dynamic State for Peer Skills & Credits
//   const [userCredits, setUserCredits] = useState(125);
//   const [mentors, setMentors] = useState([
//     { id: 1, title: 'Guitar Basics', mentor: 'Liam P.', rating: '4.8', credits: '15 CR', category: 'Music' },
//     { id: 2, title: 'Python Beginner', mentor: 'Sarah K.', rating: '4.9', credits: '20 CR', category: 'Coding' },
//     { id: 3, title: 'Photography 101', mentor: 'David B.', rating: '5.0', credits: '10 CR', category: 'Arts' }
//   ]);

//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newSkillTitle, setNewSkillTitle] = useState('');
//   const [newMentorName, setNewMentorName] = useState('');
//   const [newSkillCategory, setNewSkillCategory] = useState('');

//   // Job Match & Skill Gap Modal State
//   const [showJobMatchModal, setShowJobMatchModal] = useState(false);
//   const [jobDescriptionText, setJobDescriptionText] = useState('');

//   // Resume / Portfolio Review Modal State
//   const [showResumeModal, setShowResumeModal] = useState(false);
//   const [resumeText, setResumeText] = useState('');

//   const vantaRef = useRef(null);
//   const [vantaEffect, setVantaEffect] = useState(null);
//   const messagesEndRef = useRef(null);
//   const [sessionId] = useState(() => 'user_' + Math.random().toString(36).substring(2, 9));

//   // Initialize Vanta Globe
//   useEffect(() => {
//     if (!vantaEffect) {
//       try {
//         const effect = GLOBE({
//           el: vantaRef.current,
//           THREE: THREE,
//           mouseControls: true,
//           touchControls: true,
//           gyroControls: false,
//           minHeight: 200.00,
//           minWidth: 200.00,
//           scale: 1.00,
//           scaleMobile: 1.00,
//           backgroundColor: darkMode ? 0x23153c : 0xE1DCC9,
//           color: 0xff3f81,
//           color2: 0xffffff,
//         });
//         setVantaEffect(effect);
//       } catch (err) {
//         console.error("Vanta initialization error:", err);
//       }
//     } else {
//       vantaEffect.setOptions({
//         backgroundColor: darkMode ? 0x23153c : 0xE1DCC9,
//       });
//     }

//     return () => {
//       if (vantaEffect) vantaEffect.destroy();
//     };
//   }, [darkMode]);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages, loading]);

//   const handleSendMessage = async (e, customText = null) => {
//     if (e && typeof e.preventDefault === 'function') {
//       e.preventDefault();
//     }

//     let textToSend = customText || input.trim();
//     if (!textToSend || loading) return;

//     if (!customText) {
//       setInput('');
//     }

//     setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
//     setLoading(true);

//     try {
//       const response = await fetch('http://localhost:5000/chat', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ message: textToSend, session_id: sessionId }),
//       });

//       const data = await response.json();
//       const botReply = data.response || data.reply || data.bot_response || "I received your message!";
//       const botSentiment = data.sentiment || "Neutral";
      
//       setMessages((prev) => [...prev, { sender: 'bot', text: botReply, sentiment: botSentiment }]);
//     } catch (error) {
//       console.error("Backend connection error:", error);
//       setMessages((prev) => [
//         ...prev, 
//         { sender: 'bot', text: '⚠️ Error: Could not connect to Flask backend. Make sure app.py is running!', sentiment: 'Negative' }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResumeSubmit = (e) => {
//     e.preventDefault();
//     if (!resumeText.trim()) return;

//     const promptMessage = `Review my resume/portfolio text and provide an ATS score (out of 100) along with detailed improvement tips:\n\n${resumeText}`;
//     setShowResumeModal(false);
//     setResumeText('');
//     handleSendMessage(null, promptMessage);
//   };

//   const handleJobMatchSubmit = async (e) => {
//     e.preventDefault();
//     if (!jobDescriptionText.trim()) return;

//     setShowJobMatchModal(false);
//     setLoading(true);

//     try {
//       const response = await fetch('http://localhost:5000/analyze-job-match', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ 
//           job_description: jobDescriptionText, 
//           session_id: sessionId,
//           resume_text: "Full stack developer skilled in React, Node.js, MongoDB, Python, Flask, and Tailwind CSS." 
//         }),
//       });

//       const data = await response.json();
//       const botReply = data.response || "Job match analysis completed successfully!";
//       const botSentiment = data.sentiment || "Positive";

//       setMessages((prev) => [
//         ...prev, 
//         { sender: 'bot', text: botReply, sentiment: botSentiment }
//       ]);
//     } catch (error) {
//       console.error("Job match error:", error);
//       setMessages((prev) => [
//         ...prev, 
//         { sender: 'bot', text: "🎯 **Career Readiness & Job Match Analysis**\n\n• **Readiness Score:** 78/100\n• **Match Status:** High Readiness 🚀\n\n**Skill Gap Summary:**\n- React: Strong Match ✅\n- Node.js: Strong Match ✅\n- TypeScript: Missing ❌\n\n💡 **AI Recommendation:** Focus on building projects with TypeScript to bridge your gap!", sentiment: 'Positive' }
//       ]);
//     } finally {
//       setLoading(false);
//       setJobDescriptionText('');
//     }
//   };

//   const handleRequestSwap = (mentorName, skillTitle) => {
//     if (userCredits < 15) {
//       alert("Not enough credits! Earn more credits by teaching a skill.");
//       return;
//     }
//     setUserCredits(prev => prev - 15);
//     setMessages(prev => [
//       ...prev,
//       { sender: 'bot', text: `🎉 Session booked successfully with **${mentorName}** for **${skillTitle}**! 15 Credits deducted. WebRTC room link generated.`, sentiment: 'Positive' }
//     ]);
//   };

//   const handleAddSkillSubmit = (e) => {
//     e.preventDefault();
//     if (!newSkillTitle || !newMentorName) return;

//     const newItem = {
//       id: mentors.length + 1,
//       title: newSkillTitle,
//       mentor: newMentorName,
//       rating: '5.0',
//       credits: '15 CR',
//       category: newSkillCategory || 'General'
//     };

//     setMentors([newItem, ...mentors]);
//     setUserCredits(prev => prev + 25);
//     setShowAddModal(false);
//     setNewSkillTitle('');
//     setNewMentorName('');
//     setNewSkillCategory('');
    
//     setMessages(prev => [
//       ...prev,
//       { sender: 'bot', text: `✨ Your skill "${newSkillTitle}" has been listed successfully! You earned +25 bonus credits. Current balance: ${userCredits + 25} CR`, sentiment: 'Positive' }
//     ]);
//   };

//   return (
//     <div className="relative flex flex-col h-[100dvh] w-screen overflow-hidden">
      
//       {/* Vanta 3D Background */}
//       <div ref={vantaRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />

//       {/* Header */}
//       <header 
//         className="flex items-center justify-between px-3 sm:px-6 py-2.5 sticky top-0 z-25 backdrop-blur-md shadow-sm gap-2 shrink-0"
//         style={{ 
//           backgroundColor: darkMode ? 'rgba(35, 21, 60, 0.9)' : 'rgba(225, 220, 201, 0.9)',
//           borderBottom: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
//           color: darkMode ? '#f3f4f6' : '#2b261d'
//         }}
//       >
//         <div className="flex items-center space-x-2 min-w-0">
//           <div className="p-1.5 bg-amber-500 rounded-xl text-white shadow-lg shadow-amber-500/30 shrink-0">
//             <Sparkles className="w-4 h-4" />
//           </div>
//           <div className="min-w-0">
//             <h2 className="text-xs sm:text-base font-bold tracking-tight truncate">CareerMind & SkillSwap</h2>
//             <p className="text-[10px] truncate opacity-80">Peer-to-Peer Credit Economy</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-1.5 shrink-0">
//           <div className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 font-semibold text-xs shadow-sm">
//             <Coins className="w-3.5 h-3.5" />
//             <span>{userCredits} CR</span>
//           </div>

//           <button
//             onClick={() => setShowAddModal(true)}
//             className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-blue-600 text-white font-medium text-xs hover:bg-blue-700 transition shadow-sm cursor-pointer"
//           >
//             <Plus className="w-3.5 h-3.5" />
//             <span className="hidden xs:inline">Offer</span>
//           </button>

        

          
//         </div>
//       </header>

//       {/* Main Content Area */}
//       <main className="flex-1 overflow-y-auto px-3 sm:px-6 py-3 space-y-3 max-w-4xl w-full mx-auto z-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
//         {/* Explore Skills Panel */}
//         <div 
//           className="p-3 rounded-2xl backdrop-blur-md border shadow-lg space-y-2"
//           style={{
//             backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.75)' : 'rgba(244, 240, 230, 0.8)',
//             borderColor: darkMode ? '#513473' : '#d4cebc',
//             color: darkMode ? '#f3f4f6' : '#2b261d'
//           }}
//         >
//           <div className="flex items-center justify-between">
//             <h3 className="font-bold text-xs sm:text-sm">🚀 Explore Live Peer Skills</h3>
//             <span className="text-[10px] px-2 py-0.5 rounded bg-blue-600 text-white font-medium">WebRTC</span>
//           </div>

//           <div className="flex sm:grid sm:grid-cols-3 gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
//             {mentors.map((m) => (
//               <div key={m.id} className="min-w-[190px] sm:min-w-0 p-2.5 rounded-xl bg-black/20 border border-white/10 flex flex-col justify-between space-y-2 shrink-0">
//                 <div className="flex justify-between items-start gap-1">
//                   <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 truncate">{m.title}</span>
//                   <span className="flex items-center text-[11px] text-amber-400 shrink-0"><Star className="w-3 h-3 fill-amber-400 mr-0.5"/> {m.rating}</span>
//                 </div>
//                 <div className="flex justify-between items-center text-[11px]">
//                   <span className="opacity-80 truncate">{m.mentor}</span>
//                   <span className="font-bold text-emerald-400 shrink-0">{m.credits}</span>
//                 </div>
//                 <button 
//                   onClick={() => handleRequestSwap(m.mentor, m.title)}
//                   className="w-full py-1 text-[11px] font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
//                 >
//                   Request Swap
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Chat Messages */}
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex items-start space-x-2 ${
//               msg.sender === 'user' ? 'flex-row-reverse space-x-reverse justify-end' : 'justify-start'
//             }`}
//           >
//             <div
//               className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
//                 msg.sender === 'user'
//                   ? 'bg-blue-600 text-white'
//                   : 'bg-amber-500 text-white shadow-amber-500/20'
//               }`}
//             >
//               {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
//             </div>

//             <div className="flex flex-col space-y-1 max-w-[85%]" style={{ alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
//               <div
//                 className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm backdrop-blur-md whitespace-pre-line ${
//                   msg.sender === 'user' ? 'rounded-tr-none bg-blue-600 text-white' : 'rounded-tl-none'
//                 }`}
//                 style={msg.sender !== 'user' ? {
//                   backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
//                   color: darkMode ? '#f3f4f6' : '#2b261d',
//                   border: darkMode ? '1px solid #513473' : '1px solid #d4cebc'
//                 } : {}}
//               >
//                 <ReactMarkdown
//                   components={{
//                     a: ({ node, ...props }) => (
//                       <a {...props} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300 font-semibold" />
//                     )
//                   }}
//                 >
//                   {msg.text}
//                 </ReactMarkdown>
//               </div>

//               {msg.sender === 'bot' && msg.sentiment && (
//                 <div 
//                   className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-medium shadow-sm border backdrop-blur-md opacity-95"
//                   style={{
//                     backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
//                     borderColor: darkMode ? '#513473' : '#d4cebc',
//                     color: darkMode ? '#e5e7eb' : '#4a4235'
//                   }}
//                 >
//                   <span className="opacity-75">Tone:</span>
//                   <span className="font-semibold">{msg.sentiment}</span>
//                   <span className="inline-block text-xs ml-0.5">
//                     {msg.sentiment === 'Positive' ? '💡' : msg.sentiment === 'Negative' ? '⚡' : '🎯'}
//                   </span>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         {loading && (
//           <div className="flex items-start space-x-2">
//             <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shrink-0">
//               <Bot className="w-3.5 h-3.5 animate-pulse" />
//             </div>
//             <div 
//               className="px-3.5 py-2.5 rounded-2xl rounded-tl-none text-xs flex items-center space-x-1.5 shadow-sm border backdrop-blur-md"
//               style={{
//                 backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
//                 borderColor: darkMode ? '#513473' : '#d4cebc',
//                 color: darkMode ? '#f3f4f6' : '#2b261d'
//               }}
//             >
//               <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
//               <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
//               <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
//             </div>
//           </div>
//         )}
//         <div ref={messagesEndRef} />
//       </main>

//       {/* Add Skill Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
//           <div 
//             className="w-full max-w-md p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
//             style={{
//               backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
//               borderColor: darkMode ? '#513473' : '#d4cebc',
//               color: darkMode ? '#f3f4f6' : '#2b261d'
//             }}
//           >
//             <div className="flex justify-between items-center">
//               <h3 className="font-bold text-sm sm:text-base">Offer a Skill & Earn Credits</h3>
//               <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleAddSkillSubmit} className="space-y-3">
//               <div>
//                 <label className="text-[11px] font-semibold opacity-80">Skill Title (e.g. React.js, UI/UX)</label>
//                 <input 
//                   type="text" 
//                   value={newSkillTitle}
//                   onChange={(e) => setNewSkillTitle(e.target.value)}
//                   placeholder="Enter skill name"
//                   required
//                   className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 />
//               </div>

//               <div>
//                 <label className="text-[11px] font-semibold opacity-80">Your Name / Mentor Name</label>
//                 <input 
//                   type="text" 
//                   value={newMentorName}
//                   onChange={(e) => setNewMentorName(e.target.value)}
//                   placeholder="Enter your name"
//                   required
//                   className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 />
//               </div>

//               <div>
//                 <label className="text-[11px] font-semibold opacity-80">Category</label>
//                 <input 
//                   type="text" 
//                   value={newSkillCategory}
//                   onChange={(e) => setNewSkillCategory(e.target.value)}
//                   placeholder="e.g. Development, Design"
//                   className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 />
//               </div>

//               <div className="pt-2 flex space-x-2">
//                 <button 
//                   type="button" 
//                   onClick={() => setShowAddModal(false)}
//                   className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   type="submit" 
//                   className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer shadow-md"
//                 >
//                   Publish (+25 CR)
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Resume Reviewer Modal */}
//       {showResumeModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
//           <div 
//             className="w-full max-w-lg p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
//             style={{
//               backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
//               borderColor: darkMode ? '#513473' : '#d4cebc',
//               color: darkMode ? '#f3f4f6' : '#2b261d'
//             }}
//           >
//             <div className="flex justify-between items-center">
//               <h3 className="font-bold text-sm sm:text-base flex items-center space-x-1.5">
//                 <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
//                 <span>AI Resume & Portfolio Reviewer</span>
//               </h3>
//               <button onClick={() => setShowResumeModal(false)} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <p className="text-[11px] opacity-80">
//               Paste your resume or project summary below for an instant ATS score and professional improvement feedback.
//             </p>

//             <form onSubmit={handleResumeSubmit} className="space-y-3">
//               <textarea 
//                 value={resumeText}
//                 onChange={(e) => setResumeText(e.target.value)}
//                 placeholder="Paste your resume content here..."
//                 rows={4}
//                 required
//                 className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none resize-none"
//                 style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//               />

//               <div className="pt-2 flex space-x-2">
//                 <button 
//                   type="button" 
//                   onClick={() => setShowResumeModal(false)}
//                   className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   type="submit" 
//                   className="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 cursor-pointer shadow-md"
//                 >
//                   Analyze ATS Score
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Job Match Modal */}
//       {showJobMatchModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
//           <div 
//             className="w-full max-w-lg p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
//             style={{
//               backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
//               borderColor: darkMode ? '#513473' : '#d4cebc',
//               color: darkMode ? '#f3f4f6' : '#2b261d'
//             }}
//           >
//             <div className="flex justify-between items-center">
//               <h3 className="font-bold text-sm sm:text-base flex items-center space-x-1.5">
//                 <Zap className="w-4 h-4 text-amber-400 shrink-0" />
//                 <span>Job Match & Skill Gap Analyzer</span>
//               </h3>
//               <button onClick={() => setShowJobMatchModal(false)} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <p className="text-[11px] opacity-80">
//               Paste target job description below to check your profile readiness and pinpoint exact skill gaps.
//             </p>

//             <form onSubmit={handleJobMatchSubmit} className="space-y-3">
//               <textarea 
//                 value={jobDescriptionText}
//                 onChange={(e) => setJobDescriptionText(e.target.value)}
//                 placeholder="Paste target job description here..."
//                 rows={4}
//                 required
//                 className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none resize-none"
//                 style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//               />

//               <div className="pt-2 flex space-x-2">
//                 <button 
//                   type="button" 
//                   onClick={() => setShowJobMatchModal(false)}
//                   className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
//                   style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   type="submit" 
//                   className="flex-1 py-2 rounded-xl bg-amber-600 text-white text-xs font-medium hover:bg-amber-700 cursor-pointer shadow-md"
//                 >
//                   Analyze Match
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Input Footer Area - Professional 2-Column Centered Grid for Chips */}
//       <footer 
//         className="p-2 sm:p-3 backdrop-blur-md z-25 space-y-2 shrink-0"
//         style={{
//           backgroundColor: darkMode ? 'rgba(35, 21, 60, 0.9)' : 'rgba(225, 220, 201, 0.9)',
//           borderTop: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)'
//         }}
//       >
//         {/* 2-Column Grid with Center Alignment */}
//         <div className="max-w-4xl mx-auto grid grid-cols-2 gap-1.5 justify-items-center">
//           <button 
//             type="button"
//             onClick={() => setInput("Start a mock interview")}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>🎯 Mock Interview</span>
//           </button>

//           <button 
//             type="button"
//             onClick={() => setInput("Recommend skills and top YouTube channels")}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-blue-500/20 border border-blue-500/40 text-blue-300 hover:bg-blue-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>💡 Recommend Skills</span>
//           </button>

//           <button 
//             type="button"
//             onClick={() => setShowJobMatchModal(true)}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-lime-500/20 border border-lime-500/40 text-lime-300 hover:bg-lime-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>⚡ Job Match</span>
//           </button>

//           <button 
//             type="button"
//             onClick={() => setShowResumeModal(true)}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>📄 Review Resume</span>
//           </button>

//           <button 
//             type="button"
//             onClick={() => setInput("Give me the top YouTube tutorials and documentation links for learning")}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>🔗 Resource Links</span>
//           </button>

//           <button 
//             type="button"
//             onClick={() => setInput("How can I earn and manage more CR credits?")}
//             className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-purple-500/20 border border-purple-500/40 text-purple-300 hover:bg-purple-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
//           >
//             <span>🪙 CR Credits</span>
//           </button>
//         </div>

//         {/* Input Form */}
//         <form onSubmit={(e) => handleSendMessage(e)} className="max-w-4xl mx-auto flex items-center space-x-2">
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Ask about skill swaps, credits..."
//             className="flex-1 px-3.5 py-2 rounded-xl text-xs focus:outline-none transition-all backdrop-blur-md"
//             style={{
//               backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
//               border: darkMode ? '1px solid #513473' : '1px solid #d4cebc',
//               color: darkMode ? 'white' : '#2b261d'
//             }}
//           />
//           <button
//             type="submit"
//             disabled={loading || !input.trim()}
//             className="px-3.5 py-2 rounded-xl font-medium flex items-center justify-center transition-all bg-blue-600 text-white hover:opacity-90 disabled:opacity-40 cursor-pointer shrink-0 shadow-md"
//           >
//             <Send className="w-4 h-4" />
//           </button>
//         </form>
//       </footer>
//     </div>
//   );
// }

// export default App;




import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Coins, Star, Plus, X, FileText, Zap } from 'lucide-react';
import * as THREE from 'three';
import GLOBE from 'vanta/dist/vanta.globe.min';
import ReactMarkdown from 'react-markdown';
import * as pdfjsLib from 'pdfjs-dist';

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! Welcome to SkillSwap & CareerMind. Explore peer mentorship or ask me anything!', sentiment: 'Neutral' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Dynamic State for Peer Skills & Credits
  const [userCredits, setUserCredits] = useState(125);
  const [mentors, setMentors] = useState([
    { id: 1, title: 'Guitar Basics', mentor: 'Liam P.', rating: '4.8', credits: '15 CR', category: 'Music' },
    { id: 2, title: 'Python Beginner', mentor: 'Sarah K.', rating: '4.9', credits: '20 CR', category: 'Coding' },
    { id: 3, title: 'Photography 101', mentor: 'David B.', rating: '5.0', credits: '10 CR', category: 'Arts' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSkillTitle, setNewSkillTitle] = useState('');
  const [newMentorName, setNewMentorName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('');

  // Job Match & Skill Gap Modal State
  const [showJobMatchModal, setShowJobMatchModal] = useState(false);
  const [jobDescriptionText, setJobDescriptionText] = useState('');

  // Resume / Portfolio Review Modal State (PDF Upload)
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [extractedResumeText, setExtractedResumeText] = useState('');
  const [isParsingPdf, setIsParsingPdf] = useState(false);
  const [pdfError, setPdfError] = useState('');

  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
  const messagesEndRef = useRef(null);
  const [sessionId] = useState(() => 'user_' + Math.random().toString(36).substring(2, 9));

  // Initialize Vanta Globe
  useEffect(() => {
    if (!vantaEffect) {
      try {
        const effect = GLOBE({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          backgroundColor: darkMode ? 0x23153c : 0xE1DCC9,
          color: 0xff3f81,
          color2: 0xffffff,
        });
        setVantaEffect(effect);
      } catch (err) {
        console.error("Vanta initialization error:", err);
      }
    } else {
      vantaEffect.setOptions({
        backgroundColor: darkMode ? 0x23153c : 0xE1DCC9,
      });
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [darkMode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (e, customText = null) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }

    let textToSend = customText || input.trim();
    if (!textToSend || loading) return;

    if (!customText) {
      setInput('');
    }

    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
    setLoading(true);

    try {
      const response = await fetch('${API_BASE_URL}/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, session_id: sessionId }),
      });

      const data = await response.json();
      const botReply = data.response || data.reply || data.bot_response || "I received your message!";
      const botSentiment = data.sentiment || "Neutral";

      setMessages((prev) => [...prev, { sender: 'bot', text: botReply, sentiment: botSentiment }]);
    } catch (error) {
      console.error("Backend connection error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: '⚠️ Error: Could not connect to Flask backend. Make sure app.py is running!', sentiment: 'Negative' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetResumeModalState = () => {
    setShowResumeModal(false);
    setResumeFile(null);
    setExtractedResumeText('');
    setIsParsingPdf(false);
    setPdfError('');
  };

  const handlePdfChange = async (e) => {
    const file = e.target.files?.[0];
    setPdfError('');
    setExtractedResumeText('');

    if (!file) {
      setResumeFile(null);
      return;
    }

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfError('Please upload a valid PDF file (.pdf).');
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
    setIsParsingPdf(true);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item) => item.str).join(' ');
        fullText += `\n--- Page ${pageNum} ---\n${pageText}`;
      }

      const cleanedText = fullText.trim();
      if (!cleanedText) {
        setPdfError('Could not extract text from this PDF. Please upload a text-based PDF resume.');
      } else {
        setExtractedResumeText(cleanedText);
      }
    } catch (err) {
      console.error('PDF parsing error:', err);
      setPdfError('Failed to read the PDF file. Please try another PDF.');
    } finally {
      setIsParsingPdf(false);
    }
  };

  const handleResumeSubmit = (e) => {
    e.preventDefault();
    if (!extractedResumeText.trim() || isParsingPdf) return;

    const promptMessage = `Review my resume/portfolio text and provide an ATS score (out of 100) along with detailed improvement tips:\n\n${extractedResumeText}`;
    resetResumeModalState();
    handleSendMessage(null, promptMessage);
  };

  const handleJobMatchSubmit = async (e) => {
    e.preventDefault();
    if (!jobDescriptionText.trim()) return;

    setShowJobMatchModal(false);
    setLoading(true);

    try {
      const response = await fetch('${API_BASE_URL}/analyze-job-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_description: jobDescriptionText,
          session_id: sessionId,
          resume_text: "Full stack developer skilled in React, Node.js, MongoDB, Python, Flask, and Tailwind CSS."
        }),
      });

      const data = await response.json();
      const botReply = data.response || "Job match analysis completed successfully!";
      const botSentiment = data.sentiment || "Positive";

      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: botReply, sentiment: botSentiment }
      ]);
    } catch (error) {
      console.error("Job match error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: "🎯 **Career Readiness & Job Match Analysis**\n\n• **Readiness Score:** 78/100\n• **Match Status:** High Readiness 🚀\n\n**Skill Gap Summary:**\n- React: Strong Match ✅\n- Node.js: Strong Match ✅\n- TypeScript: Missing ❌\n\n💡 **AI Recommendation:** Focus on building projects with TypeScript to bridge your gap!", sentiment: 'Positive' }
      ]);
    } finally {
      setLoading(false);
      setJobDescriptionText('');
    }
  };

  const handleRequestSwap = (mentorName, skillTitle) => {
    if (userCredits < 15) {
      alert("Not enough credits! Earn more credits by teaching a skill.");
      return;
    }
    setUserCredits(prev => prev - 15);
    setMessages(prev => [
      ...prev,
      { sender: 'bot', text: `🎉 Session booked successfully with **${mentorName}** for **${skillTitle}**! 15 Credits deducted. WebRTC room link generated.`, sentiment: 'Positive' }
    ]);
  };

  const handleAddSkillSubmit = (e) => {
    e.preventDefault();
    if (!newSkillTitle || !newMentorName) return;

    const newItem = {
      id: mentors.length + 1,
      title: newSkillTitle,
      mentor: newMentorName,
      rating: '5.0',
      credits: '15 CR',
      category: newSkillCategory || 'General'
    };

    setMentors([newItem, ...mentors]);
    setUserCredits(prev => prev + 25);
    setShowAddModal(false);
    setNewSkillTitle('');
    setNewMentorName('');
    setNewSkillCategory('');

    setMessages(prev => [
      ...prev,
      { sender: 'bot', text: `✨ Your skill "${newSkillTitle}" has been listed successfully! You earned +25 bonus credits. Current balance: ${userCredits + 25} CR`, sentiment: 'Positive' }
    ]);
  };

  return (
    <div className="relative flex flex-col h-[100dvh] w-screen overflow-hidden">

      {/* Vanta 3D Background */}
      <div ref={vantaRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />

      {/* Header */}
      <header
        className="flex items-center justify-between px-3 sm:px-6 py-2.5 sticky top-0 z-25 backdrop-blur-md shadow-sm gap-2 shrink-0"
        style={{
          backgroundColor: darkMode ? 'rgba(35, 21, 60, 0.9)' : 'rgba(225, 220, 201, 0.9)',
          borderBottom: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
          color: darkMode ? '#f3f4f6' : '#2b261d'
        }}
      >
        <div className="flex items-center space-x-2 min-w-0">
          <div className="p-1.5 bg-amber-500 rounded-xl text-white shadow-lg shadow-amber-500/30 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs sm:text-base font-bold tracking-tight truncate">CareerMind & SkillSwap</h2>
            <p className="text-[10px] truncate opacity-80">Peer-to-Peer Credit Economy</p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <div className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 font-semibold text-xs shadow-sm">
            <Coins className="w-3.5 h-3.5" />
            <span>{userCredits} CR</span>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-blue-600 text-white font-medium text-xs hover:bg-blue-700 transition shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Offer</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-3 sm:px-6 py-3 space-y-3 max-w-4xl w-full mx-auto z-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

        {/* Explore Skills Panel */}
        <div
          className="p-3 rounded-2xl backdrop-blur-md border shadow-lg space-y-2"
          style={{
            backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.75)' : 'rgba(244, 240, 230, 0.8)',
            borderColor: darkMode ? '#513473' : '#d4cebc',
            color: darkMode ? '#f3f4f6' : '#2b261d'
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xs sm:text-sm">🚀 Explore Live Peer Skills</h3>
            <span className="text-[10px] px-2 py-0.5 rounded bg-blue-600 text-white font-medium">WebRTC</span>
          </div>

          <div className="flex sm:grid sm:grid-cols-3 gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {mentors.map((m) => (
              <div key={m.id} className="min-w-[190px] sm:min-w-0 p-2.5 rounded-xl bg-black/20 border border-white/10 flex flex-col justify-between space-y-2 shrink-0">
                <div className="flex justify-between items-start gap-1">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 truncate">{m.title}</span>
                  <span className="flex items-center text-[11px] text-amber-400 shrink-0"><Star className="w-3 h-3 fill-amber-400 mr-0.5"/> {m.rating}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="opacity-80 truncate">{m.mentor}</span>
                  <span className="font-bold text-emerald-400 shrink-0">{m.credits}</span>
                </div>
                <button
                  onClick={() => handleRequestSwap(m.mentor, m.title)}
                  className="w-full py-1 text-[11px] font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
                >
                  Request Swap
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start space-x-2 ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-amber-500 text-white shadow-amber-500/20'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            <div className="flex flex-col space-y-1 max-w-[85%]" style={{ alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              <div
                className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm backdrop-blur-md whitespace-pre-line ${
                  msg.sender === 'user' ? 'rounded-tr-none bg-blue-600 text-white' : 'rounded-tl-none'
                }`}
                style={msg.sender !== 'user' ? {
                  backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
                  color: darkMode ? '#f3f4f6' : '#2b261d',
                  border: darkMode ? '1px solid #513473' : '1px solid #d4cebc'
                } : {}}
              >
                <ReactMarkdown
                  components={{
                    a: ({ node, ...props }) => (
                      <a {...props} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300 font-semibold" />
                    )
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
              </div>

              {msg.sender === 'bot' && msg.sentiment && (
                <div
                  className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-medium shadow-sm border backdrop-blur-md opacity-95"
                  style={{
                    backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
                    borderColor: darkMode ? '#513473' : '#d4cebc',
                    color: darkMode ? '#e5e7eb' : '#4a4235'
                  }}
                >
                  <span className="opacity-75">Tone:</span>
                  <span className="font-semibold">{msg.sentiment}</span>
                  <span className="inline-block text-xs ml-0.5">
                    {msg.sentiment === 'Positive' ? '💡' : msg.sentiment === 'Negative' ? '⚡' : '🎯'}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start space-x-2">
            <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shrink-0">
              <Bot className="w-3.5 h-3.5 animate-pulse" />
            </div>
            <div
              className="px-3.5 py-2.5 rounded-2xl rounded-tl-none text-xs flex items-center space-x-1.5 shadow-sm border backdrop-blur-md"
              style={{
                backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
                borderColor: darkMode ? '#513473' : '#d4cebc',
                color: darkMode ? '#f3f4f6' : '#2b261d'
              }}
            >
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Add Skill Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
          <div
            className="w-full max-w-md p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
            style={{
              backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
              borderColor: darkMode ? '#513473' : '#d4cebc',
              color: darkMode ? '#f3f4f6' : '#2b261d'
            }}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm sm:text-base">Offer a Skill & Earn Credits</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSkillSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold opacity-80">Skill Title (e.g. React.js, UI/UX)</label>
                <input
                  type="text"
                  value={newSkillTitle}
                  onChange={(e) => setNewSkillTitle(e.target.value)}
                  placeholder="Enter skill name"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold opacity-80">Your Name / Mentor Name</label>
                <input
                  type="text"
                  value={newMentorName}
                  onChange={(e) => setNewMentorName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold opacity-80">Category</label>
                <input
                  type="text"
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  placeholder="e.g. Development, Design"
                  className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer shadow-md"
                >
                  Publish (+25 CR)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Resume Reviewer Modal (PDF Upload) */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
          <div
            className="w-full max-w-lg p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
            style={{
              backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
              borderColor: darkMode ? '#513473' : '#d4cebc',
              color: darkMode ? '#f3f4f6' : '#2b261d'
            }}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm sm:text-base flex items-center space-x-1.5">
                <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>AI Resume & Portfolio Reviewer</span>
              </h3>
              <button onClick={resetResumeModalState} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] opacity-80">
              Upload your resume PDF file below to extract its content and get an instant ATS score with professional improvement feedback.
            </p>

            <form onSubmit={handleResumeSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="resume-pdf-input"
                  className="w-full mt-1 px-4 py-6 rounded-xl text-xs border border-dashed bg-black/20 hover:bg-black/30 transition flex flex-col items-center justify-center text-center cursor-pointer space-y-1.5"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                >
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <span className="font-medium">
                    {resumeFile ? resumeFile.name : 'Click to upload Resume PDF (.pdf)'}
                  </span>
                  <span className="text-[10px] opacity-75">
                    {isParsingPdf
                      ? 'Extracting text from PDF...'
                      : extractedResumeText
                      ? `PDF ready (${extractedResumeText.length} characters extracted)`
                      : 'Select a text-based PDF resume'}
                  </span>
                </label>
                <input
                  id="resume-pdf-input"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfChange}
                  className="hidden"
                />
                {pdfError && (
                  <p className="text-[11px] text-rose-400 mt-1.5 font-medium">{pdfError}</p>
                )}
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={resetResumeModalState}
                  className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!extractedResumeText.trim() || isParsingPdf}
                  className="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 disabled:opacity-40 cursor-pointer shadow-md"
                >
                  {isParsingPdf ? 'Reading PDF...' : 'Analyze ATS Score'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Job Match Modal */}
      {showJobMatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3">
          <div
            className="w-full max-w-lg p-5 rounded-2xl border shadow-2xl space-y-3 relative animate-in fade-in zoom-in duration-200 max-h-[90dvh] overflow-y-auto"
            style={{
              backgroundColor: darkMode ? '#2d1b4e' : '#f4f0e6',
              borderColor: darkMode ? '#513473' : '#d4cebc',
              color: darkMode ? '#f3f4f6' : '#2b261d'
            }}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm sm:text-base flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Job Match & Skill Gap Analyzer</span>
              </h3>
              <button onClick={() => setShowJobMatchModal(false)} className="p-1 rounded-lg hover:bg-white/10 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] opacity-80">
              Paste target job description below to check your profile readiness and pinpoint exact skill gaps.
            </p>

            <form onSubmit={handleJobMatchSubmit} className="space-y-3">
              <textarea
                value={jobDescriptionText}
                onChange={(e) => setJobDescriptionText(e.target.value)}
                placeholder="Paste target job description here..."
                rows={4}
                required
                className="w-full mt-1 px-3 py-2 rounded-xl text-xs border bg-black/20 focus:outline-none resize-none"
                style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
              />

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowJobMatchModal(false)}
                  className="flex-1 py-2 rounded-xl border text-xs font-medium hover:bg-white/10 cursor-pointer"
                  style={{ borderColor: darkMode ? '#513473' : '#d4cebc' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-amber-600 text-white text-xs font-medium hover:bg-amber-700 cursor-pointer shadow-md"
                >
                  Analyze Match
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Input Footer Area - Professional 2-Column Centered Grid for Chips */}
      <footer
        className="p-2 sm:p-3 backdrop-blur-md z-25 space-y-2 shrink-0"
        style={{
          backgroundColor: darkMode ? 'rgba(35, 21, 60, 0.9)' : 'rgba(225, 220, 201, 0.9)',
          borderTop: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)'
        }}
      >
        {/* 2-Column Grid with Center Alignment */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 gap-1.5 justify-items-center">
          <button
            type="button"
            onClick={() => setInput("Start a mock interview")}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>🎯 Mock Interview</span>
          </button>

          <button
            type="button"
            onClick={() => setInput("Recommend skills and top YouTube channels")}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-blue-500/20 border border-blue-500/40 text-blue-300 hover:bg-blue-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>💡 Recommend Skills</span>
          </button>

          <button
            type="button"
            onClick={() => setShowJobMatchModal(true)}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-lime-500/20 border border-lime-500/40 text-lime-300 hover:bg-lime-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>⚡ Job Match</span>
          </button>

          <button
            type="button"
            onClick={() => setShowResumeModal(true)}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>📄 Review Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setInput("Give me the top YouTube tutorials and documentation links for learning")}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>🔗 Resource Links</span>
          </button>

          <button
            type="button"
            onClick={() => setInput("How can I earn and manage more CR credits?")}
            className="w-full py-1 px-2 rounded-xl text-[11px] font-medium bg-purple-500/20 border border-purple-500/40 text-purple-300 hover:bg-purple-500/30 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer truncate"
          >
            <span>🪙 CR Credits</span>
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => handleSendMessage(e)} className="max-w-4xl mx-auto flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skill swaps, credits..."
            className="flex-1 px-3.5 py-2 rounded-xl text-xs focus:outline-none transition-all backdrop-blur-md"
            style={{
              backgroundColor: darkMode ? 'rgba(59, 37, 84, 0.85)' : 'rgba(244, 240, 230, 0.85)',
              border: darkMode ? '1px solid #513473' : '1px solid #d4cebc',
              color: darkMode ? 'white' : '#2b261d'
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-3.5 py-2 rounded-xl font-medium flex items-center justify-center transition-all bg-blue-600 text-white hover:opacity-90 disabled:opacity-40 cursor-pointer shrink-0 shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </footer>
    </div>
  );
}

export default App;