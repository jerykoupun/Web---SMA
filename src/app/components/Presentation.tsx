import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  Utensils, 
  Instagram, 
  AlertCircle, 
  BarChart3, 
  Target, 
  UserCircle2, 
  PenTool, 
  PlayCircle,
  TrendingUp,
  CheckCircle2,
  Heart,
  MessageCircle,
  Share2,
  Bookmark
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Import member photos using figma:asset scheme
import imgJery from "figma:asset/Jery_Koupun.jpeg";
import imgHizkia from "figma:asset/Hizkia_Palar.jpeg";
import imgDSC09709 from "figma:asset/DSC09709.JPG";
import imgChrista from "figma:asset/Christa_Tumbol.jpeg";
import imgAccountProfile from "figma:asset/SS_-_profil_account.jpeg";
import imgOldPost3 from "figma:asset/(old)_-_post_3.jpeg";
import imgOldPost4 from "figma:asset/(old)_-_post_4.jpeg";
import vidOldPost5 from "figma:asset/(old)_-_post_5.mp4";
import imgArya from "figma:asset/arya.jpg";
import imgNewPost1 from "figma:asset/(new)_-_post_1.jpeg";
import vidNewPost2 from "figma:asset/(new)_-_post_2_-_reels_1.mp4";
import vidNewPost3 from "figma:asset/(new)_-_post_3_-_reels_2.mp4";

// Content Configuration for the user to easily modify
const PRESENTATION_DATA = {
  title: "Social Media Campaign and Analytics",
  team: [
    { name: "Jery Koupun", role: "Strategist", img: imgJery },
    { name: "Hizkia Palar", role: "Content Creator", img: imgHizkia },
    { name: "Given Pantouw", role: "Designer", img: imgDSC09709 },
    { name: "Christa Tumbol", role: "Researcher", img: imgChrista },
  ],
  business: {
    type: "Food & Beverages RM",
    name: "Rumah Makan Aunty Lela",
    platforms: ["Instagram"],
    goal: "Menyediakan makanan dan minuman yang terjangkau harganya",
    description: "Makanan dan minuman khas nusantara dengan cita rasa otentik yang disajikan dengan standar kualitas tinggi namun tetap ramah di kantong mahasiswa.",
    screenshot: imgAccountProfile
  },
  problems: [
    { title: "Inconsistent Posting", desc: "Jadwal postingan yang tidak teratur membuat audiens kehilangan minat dan menurunkan visibilitas akun di algoritma Instagram." },
    { title: "Low Engagement Rate", desc: "Interaksi pada postingan sangat minim dibandingkan jumlah jangkauan, menandakan konten kurang relevan dengan audiens." },
    { title: "Poor Content Strategy", desc: "Strategi konten yang kurang matang, visual yang kurang menarik, dan tidak memiliki 'call to action' yang kuat." }
  ],
  analysisBefore: [
    { id: "Post 3", likes: 15, comments: 0, share: 0, repost: 0, saves: 0, reach: 185, er: 8.1, img: imgOldPost3 },
    { id: "Post 4", likes: 15, comments: 0, share: 0, repost: 0, saves: 0, reach: 180, er: 8.3, img: imgOldPost4 },
    { id: "Post 5", likes: 59, comments: 0, share: 25, repost: 0, saves: 0, reach: 1450, er: 5.8, type: "video", url: vidOldPost5, thumbnail: imgOldPost3 }
  ],
  avgERBefore: 7.4,
  smart: {
    specific: "Meningkatkan Engagement rate (likes, comments, saves, shares, repost) pada konten instagram RM Aunty Lela secara menyeluruh.",
    measurable: "Mendapatkan minimal 100 interaksi baru dan mencapai engagement rates per reach sebesar 8,3% per postingan di awal kampanye.",
    achievable: "Target ini sangat realistis karena pembuatan kampanye ini hanya membutuhkan dana minim dan tim memiliki perlengkapan memadai.",
    relevant: "Membangun kesadaran merek (brand awareness) agar RM Aunty Lela semakin dikenal luas dan mendorong kunjungan pelanggan langsung.",
    timebound: "Meningkatkan ER dari 7,4% menjadi 20% selama 12 hari, dengan evaluasi final pada tanggal 4 Mei mendatang."
  },
  persona: {
    name: "Arya Koupun",
    age: 19,
    background: "Mahasiswa universitas klabat yang tinggal di airmadidi. Suka nongkrong bersama teman-teman dan mencari opsi makanan hemat.",
    goals: "Menemukan tempat makan yang enak, porsi mengenyangkan, dengan harga murah dan lokasi yang dekat dengan kampus.",
    painPoints: "Kesulitan mencari informasi akurat mengenai lokasi rumah makan murah yang sedang promo atau memiliki menu variatif.",
    social: "Instagram",
    formats: "Video reels & poster digital",
    motivation: "Konten yang informatif tentang lokasi dan harga relevan dengan kebutuhannya membantu dia menghemat pengeluaran bulanan.",
    img: imgArya
  },
  strategy: {
    platform: "Instagram (Target: Mahasiswa)",
    formats: ["Carousel (Fokus Makanan)", "Video Reels (Storytelling)"],
    postingFrequency: "1 konten per hari"
  },
  contentCreated: [
    { type: "image", url: imgNewPost1, title: "Carousel: Menu Murah" },
    { type: "video", url: vidNewPost2, title: "Reels: Storytelling" },
    { type: "video", url: vidNewPost3, title: "Reels: Lokasi" }
  ],
  analysisAfter: [
    { id: "Post 1 (Carousel)", likes: 90, comments: 54, share: 17, repost: 11, saves: 10, reach: 488, er: 37, img: imgNewPost1 },
    { id: "Post 2 (Reels 1)", likes: 290, comments: 66, share: 84, repost: 26, saves: 11, reach: 3624, er: 13, type: "video", url: vidNewPost2, thumbnail: imgNewPost1 },
    { id: "Post 3 (Reels 2)", likes: 443, comments: 56, share: 94, repost: 23, saves: 15, reach: 6624, er: 10, type: "video", url: vidNewPost3, thumbnail: imgNewPost1 },
  ],
  avgERAfter: 20,
  comparisonData: [
    { name: 'P3 (Lama)', er: 8.1, type: 'Lama', phase: 'Sebelum' },
    { name: 'P4 (Lama)', er: 8.3, type: 'Lama', phase: 'Sebelum' },
    { name: 'P5 (Lama)', er: 5.8, type: 'Lama', phase: 'Sebelum' },
    { name: 'P1 (Baru)', er: 37.0, type: 'Baru', phase: 'Sesudah' },
    { name: 'P2 (Baru)', er: 13.0, type: 'Baru', phase: 'Sesudah' },
    { name: 'P3 (Baru)', er: 10.0, type: 'Baru', phase: 'Sesudah' },
  ]
};

const Slide = ({ children, index, current }: { children: React.ReactNode, index: number, current: number }) => {
  return (
    <AnimatePresence mode="wait">
      {index === current && (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="w-full h-full flex flex-col p-6 md:p-10 lg:p-12 overflow-hidden relative"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 20;

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="fixed inset-0 bg-brand-bg text-white font-sans selection:bg-brand-gold selection:text-brand-bg flex flex-col overflow-hidden">
      {/* Top Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800 z-50">
        <motion.div 
          className="h-full bg-brand-gold"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative">
        {/* Slide 1: Title */}
        <Slide index={0} current={currentSlide}>
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 lg:space-y-8 relative overflow-hidden py-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.1, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand-gold)_0%,transparent_70%)] pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-brand-gold/20 flex items-center justify-center text-brand-gold relative z-10"
            >
              <Utensils size={40} />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-serif text-5xl md:text-7xl lg:text-9xl text-brand-gold tracking-tight leading-tight relative z-10"
            >
              {PRESENTATION_DATA.title}
            </motion.h1>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 128 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="h-px bg-brand-gold/30 mt-4 lg:mt-8 relative z-10" 
            />
          </div>
        </Slide>

        {/* Slide 2: Team */}
        <Slide index={1} current={currentSlide}>
          <div className="h-full flex flex-col relative justify-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 blur-[100px] rounded-full -z-10" />
            <div className="flex items-center gap-6 mb-8 lg:mb-12">
              <div className="w-px h-12 bg-brand-gold" />
              <div className="space-y-1">
                <h2 className="font-serif text-4xl lg:text-5xl text-white">The Creative Minds</h2>
                <p className="text-zinc-500 tracking-[0.3em] text-[10px] uppercase">Project Development Team</p>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-center min-h-0">
              {PRESENTATION_DATA.team.map((member, i) => (
                <motion.div 
                  key={`team-member-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="group relative flex flex-col"
                >
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 group-hover:border-brand-gold/30 transition-all duration-500 relative shrink-0">
                    <ImageWithFallback 
                      src={member.img} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-[1.1] group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="mt-4 space-y-1">
                    <h3 className="text-xl lg:text-2xl font-serif text-white group-hover:text-brand-gold transition-colors">{member.name}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 3: Business Info */}
        <Slide index={2} current={currentSlide}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 h-full items-center py-4">
            <div className="lg:col-span-7 space-y-8 lg:space-y-12">
              <div className="space-y-3 lg:space-y-5">
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs font-medium tracking-widest uppercase">
                   Client Portfolio
                </div>
                <h2 className="font-serif text-5xl lg:text-7xl text-white leading-tight">
                   {PRESENTATION_DATA.business.name}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
                <div className="space-y-3 p-8 lg:p-10 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm">
                   <div className="flex items-center gap-3 text-brand-gold mb-2">
                      <Target size={18} />
                      <span className="uppercase text-xs tracking-[0.2em] font-bold">Mission Goal</span>
                   </div>
                   <p className="text-zinc-300 text-lg lg:text-xl leading-relaxed italic">
                     "{PRESENTATION_DATA.business.goal}"
                   </p>
                </div>
                <div className="space-y-3 p-8 lg:p-10 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm">
                   <div className="flex items-center gap-3 text-brand-gold mb-2">
                      <Instagram size={18} />
                      <span className="uppercase text-xs tracking-[0.2em] font-bold">Primary Channel</span>
                   </div>
                   <p className="text-zinc-300 text-lg lg:text-xl leading-relaxed">
                     {PRESENTATION_DATA.business.platforms.join(", ")} Strategy
                   </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 h-full flex items-center justify-center">
              <div className="relative group w-full max-w-[420px] aspect-[9/16]">
                <div className="absolute -inset-10 bg-brand-gold/20 blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative h-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                  <ImageWithFallback 
                    src={PRESENTATION_DATA.business.screenshot} 
                    alt="Business Screenshot"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 4: Problems */}
        <Slide index={3} current={currentSlide}>
          <div className="h-full flex flex-col justify-center relative py-4">
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-red-500/5 blur-[150px] rounded-full -z-10" />
            <div className="flex items-center gap-6 mb-8 lg:mb-12">
              <div className="p-3 lg:p-4 rounded-2xl bg-red-500/10 text-red-500">
                <AlertCircle size={28} />
              </div>
              <div className="space-y-1">
                <h2 className="font-serif text-4xl lg:text-5xl text-white">Main Problem</h2>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center min-h-0">
              {PRESENTATION_DATA.problems.map((prob, i) => (
                <motion.div 
                  key={`problem-${i}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="p-8 lg:p-10 rounded-[2rem] bg-zinc-900/50 border border-white/5 hover:border-red-500/30 transition-all group relative overflow-hidden flex flex-col"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <AlertCircle size={100} />
                  </div>
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-white/5 flex items-center justify-center text-zinc-500 mb-6 font-serif text-xl group-hover:bg-red-500 group-hover:text-white transition-all">
                    0{i+1}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-serif text-white mb-4 leading-tight">{prob.title}</h3>
                  <p className="text-zinc-400 text-base lg:text-lg leading-relaxed font-light">{prob.desc}</p>
                  <div className="mt-auto pt-6 flex items-center gap-2 text-red-500/50 text-[10px] font-medium uppercase tracking-widest">
                    High Impact Priority
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 5, 6, 7: Post Analysis Before */}
        {[4, 5, 6].map((slideIdx, i) => {
          const data = PRESENTATION_DATA.analysisBefore[i];
          const isFixedCenteredMedia = slideIdx === 6;
          return (
            <Slide key={slideIdx} index={slideIdx} current={currentSlide}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 h-full items-center py-4">
                <div className="lg:col-span-7 space-y-6 lg:space-y-8">
                  <div className="space-y-3 lg:space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-500 text-[10px] font-bold tracking-widest uppercase">
                        Post Audit 0{i+3}
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                    </div>
                    <h2 className="font-serif text-5xl lg:text-6xl text-white">Baseline Performance</h2>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 lg:gap-6">
                    {[
                      { icon: <Heart className="text-pink-500" size={20} />, label: 'Likes', value: data.likes },
                      { icon: <MessageCircle className="text-blue-500" size={20} />, label: 'Comments', value: data.comments },
                      { icon: <Share2 className="text-green-500" size={20} />, label: 'Shares', value: data.share }
                    ].map((stat, index) => (
                      <div key={`stat-before-${slideIdx}-${index}`} className="bg-zinc-900/60 p-6 lg:p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
                        <div className="mb-4 lg:mb-6 group-hover:scale-110 transition-transform origin-left">{stat.icon}</div>
                        <div className="text-4xl lg:text-5xl font-serif text-white mb-1 lg:mb-2">{stat.value}</div>
                        <div className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-medium">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    <div className="p-8 lg:p-10 rounded-[2rem] bg-brand-gold/5 border border-brand-gold/20 flex flex-col justify-center">
                      <h4 className="text-brand-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-3">Engagement Rate</h4>
                      <div className="flex items-end gap-2">
                        <div className="text-6xl lg:text-8xl font-serif text-brand-gold leading-none">{data.er}</div>
                        <div className="text-2xl lg:text-4xl font-serif text-brand-gold/50 mb-1"> %</div>
                      </div>
                    </div>
                    <div className="p-8 lg:p-10 rounded-[2rem] bg-zinc-900/50 border border-white/5 flex flex-col justify-center">
                      <h4 className="text-zinc-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-3">Account Reach</h4>
                      <div className="text-4xl lg:text-6xl font-serif text-white leading-none">{data.reach.toLocaleString()}</div>
                      <p className="mt-3 text-zinc-600 text-[10px] italic font-light">Total unique accounts reached</p>
                    </div>
                  </div>
                </div>
                <div className={`lg:col-span-5 ${isFixedCenteredMedia ? 'h-full flex items-center justify-center' : 'h-[80%] flex flex-col justify-center'}`}>
                  <div className={`relative group ${isFixedCenteredMedia ? 'w-full max-w-[420px] aspect-[9/16]' : 'h-full'}`}>
                    <div className="absolute inset-0 bg-brand-gold/20 blur-[100px] opacity-10 group-hover:opacity-30 transition-opacity" />
                    <div className="relative h-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-zinc-950">
                      {data.type === 'video' ? (
                        <div className="relative w-full h-full group/video">
                          {data.type === 'video' ? (
                            <video 
                              key={`v-full-${data.id}-${data.url}`}
                              src={data.url} 
                              className="w-full h-full object-cover opacity-80 group-hover/video:opacity-100 transition-opacity duration-700 block"
                              controls
                              playsInline
                            />
                          ) : (
                            <ImageWithFallback 
                              src={data.img || ''} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                          )}
                        </div>
                      ) : (
                        <ImageWithFallback
                          src={data.img || ''}
                          className={`w-full h-full ${slideIdx === 14 ? 'object-contain bg-black' : 'object-cover transition-transform duration-700 group-hover:scale-105'}`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </Slide>
          );
        })}

        {/* Slide 8: Average ER Before */}
        <Slide index={7} current={currentSlide}>
          <div className="h-full flex flex-col items-center justify-center text-center space-y-8 lg:space-y-12 py-4">
            <div className="p-4 lg:p-6 rounded-full bg-brand-gold/10 text-brand-gold inline-block">
              <TrendingUp size={40} />
            </div>
            <div className="space-y-2 lg:space-y-4">
              <h2 className="font-serif text-2xl lg:text-3xl text-zinc-400">Baseline Engagement Rate</h2>
              <p className="text-zinc-500 text-base lg:text-lg">Average of Posts 3, 4, & 5</p>
            </div>
            <div className="relative">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-[10rem] md:text-[14rem] lg:text-[18rem] font-serif leading-none text-brand-gold relative z-10"
              >
                {PRESENTATION_DATA.avgERBefore}%
              </motion.div>
              <div className="absolute -inset-10 bg-brand-gold/10 blur-[100px] rounded-full animate-pulse" />
            </div>
            <p className="text-zinc-400 text-sm lg:text-base max-w-lg mx-auto">
              This represents our starting point before implementing the new social media campaign strategy.
            </p>
          </div>
        </Slide>

        {/* Slide 9: SMART Goals */}
        <Slide index={8} current={currentSlide}>
          <div className="h-full flex flex-col relative py-4 justify-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-gold/5 blur-[150px] rounded-full -z-10" />
            <div className="flex items-center gap-6 mb-8 lg:mb-12">
              <div className="p-3 lg:p-4 rounded-2xl bg-brand-gold/10 text-brand-gold">
                <Target size={28} />
              </div>
              <div className="space-y-1">
                <h2 className="font-serif text-4xl lg:text-5xl text-white">SMART</h2>
              </div>
            </div>
            <div className="w-full max-w-[1500px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-3 lg:gap-6 flex-1 items-stretch justify-items-center content-center min-h-0">
              {['Specific', 'Measurable', 'Achievable', 'Relevant', 'Time-bound'].map((key, i) => (
                <motion.div 
                  key={key}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="w-full h-full min-h-[320px] p-6 lg:p-8 rounded-[2rem] bg-zinc-900/40 border border-white/5 backdrop-blur-xl flex flex-col hover:border-brand-gold/30 transition-all group relative overflow-hidden"
                >
                  <div className="absolute -top-4 -right-4 text-brand-gold/5 group-hover:text-brand-gold/10 transition-colors pointer-events-none">
                    <span className="font-serif text-7xl lg:text-9xl leading-none">{key[0]}</span>
                  </div>
                  <div className="relative z-10 h-full flex flex-col">
                    <span className="text-brand-gold font-serif text-4xl lg:text-5xl mb-4 lg:mb-6 group-hover:scale-110 origin-left transition-transform inline-block">{key[0]}</span>
                    <h3 className="text-lg lg:text-xl font-bold text-white mb-3 lg:mb-4">{key}</h3>
                    <div className="w-8 lg:w-12 h-0.5 bg-brand-gold/20 mb-4 lg:mb-6 group-hover:w-16 lg:group-hover:w-20 transition-all" />
                    <p className="text-zinc-400 text-xs lg:text-sm leading-relaxed font-light">
                      {PRESENTATION_DATA.smart[key.toLowerCase().replace('-', '') as keyof typeof PRESENTATION_DATA.smart]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 10: Platform Strategy */}
        <Slide index={9} current={currentSlide}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 h-full items-center py-4">
            <div className="space-y-6 lg:space-y-10">
              <div className="space-y-4 lg:space-y-6">
                <div className="inline-flex items-center gap-3 px-3 py-1 lg:px-4 lg:py-2 rounded-full bg-blue-500/10 text-blue-400 text-[10px] lg:text-xs font-medium border border-blue-500/20">
                  <Instagram size={14} /> Platform Strategy
                </div>
                <h2 className="font-serif text-4xl lg:text-5xl text-white">Focus on Instagram</h2>
                <p className="text-zinc-300 text-lg lg:text-xl leading-relaxed">
                  Instagram was chosen as the primary platform due to its high concentration of our target audience: <span className="text-brand-gold font-medium">Mahasiswa (University Students)</span>.
                </p>
              </div>
              <div className="space-y-4 lg:space-y-6">
                <div className="inline-flex items-center gap-3 px-3 py-1 lg:px-4 lg:py-2 rounded-full bg-brand-gold/10 text-brand-gold text-[10px] lg:text-xs font-medium border border-brand-gold/20">
                  <PenTool size={14} /> Content Formats
                </div>
                <div className="grid grid-cols-2 gap-3 lg:gap-4">
                  {PRESENTATION_DATA.strategy.formats.map((format, i) => (
                    <div key={`strategy-format-${i}`} className="p-4 lg:p-6 rounded-2xl bg-zinc-900 border border-white/10 flex items-center gap-3 lg:gap-4 group hover:border-brand-gold/30 transition-all">
                      <CheckCircle2 className="text-brand-gold" size={20} />
                      <span className="text-white font-medium text-sm lg:text-base">{format}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative h-[60%] lg:h-[70%]">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/10 to-transparent rounded-3xl" />
               <div className="h-full flex flex-col justify-center items-center space-y-6 lg:space-y-8 p-8 lg:p-12 bg-zinc-900/50 rounded-3xl border border-white/5 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <TrendingUp size={150} />
                  </div>
                  <div className="text-6xl lg:text-8xl font-serif text-brand-gold">20%</div>
                  <div className="text-center space-y-2 lg:space-y-3">
                    <h3 className="text-xl lg:text-2xl font-serif text-white">Target Engagement</h3>
                    <p className="text-zinc-500 text-xs lg:text-sm max-w-xs mx-auto">Meningkatkan ER dari 7,4% menjadi 20% dalam waktu 12 hari.</p>
                  </div>
                  <div className="w-full h-1.5 lg:h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-brand-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                  </div>
               </div>
            </div>
          </div>
        </Slide>

        {/* Slide 11: Audience Persona */}
        <Slide index={10} current={currentSlide}>
          <div className="h-full flex flex-col relative justify-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.05)_0%,transparent_70%)] -z-10" />
            <div className="flex items-center gap-6 mb-4 lg:mb-8 shrink-0">
              <div className="p-2 lg:p-3 rounded-2xl bg-brand-gold/10 text-brand-gold">
                <UserCircle2 size={24} />
              </div>
              <div className="space-y-0.5">
                <h2 className="font-serif text-3xl lg:text-4xl text-white">Audience Persona</h2>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center min-h-0 py-2">
              <div className="lg:col-span-4 h-full flex flex-col justify-center">
                <div className="aspect-[3/4] lg:aspect-auto lg:h-full max-h-[400px] lg:max-h-[550px] rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-900 relative group shadow-2xl">
                  <ImageWithFallback src={PRESENTATION_DATA.persona.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.1] group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-6 lg:p-8">
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                      <h3 className="text-3xl lg:text-4xl font-serif text-white mb-1">{PRESENTATION_DATA.persona.name}</h3>
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-0.5 rounded-full bg-brand-gold text-brand-bg text-[8px] lg:text-[10px] font-bold">{PRESENTATION_DATA.persona.age} Years Old</span>
                        <span className="text-zinc-400 tracking-widest uppercase text-[8px]">University Student</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 h-fit">
                {[
                  { label: 'Background', value: PRESENTATION_DATA.persona.background, icon: <Users size={14} /> },
                  { label: 'Goals', value: PRESENTATION_DATA.persona.goals, icon: <Target size={14} /> },
                  { label: 'Pain Points', value: PRESENTATION_DATA.persona.painPoints, icon: <AlertCircle size={14} /> },
                  { label: 'Motivation', value: PRESENTATION_DATA.persona.motivation, icon: <TrendingUp size={14} /> },
                  { label: 'Platforms', value: PRESENTATION_DATA.persona.social, icon: <Instagram size={14} /> },
                  { label: 'Formats', value: PRESENTATION_DATA.persona.formats, icon: <PlayCircle size={14} /> }
                ].map((item, i) => (
                  <motion.div 
                    key={`persona-item-${i}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="p-4 lg:p-6 rounded-2xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm group hover:border-brand-gold/20 transition-all flex flex-col justify-center min-h-[120px] lg:min-h-[150px]"
                  >
                    <div className="flex items-center gap-2 mb-2 text-brand-gold shrink-0">
                      {item.icon}
                      <h4 className="text-[10px] lg:text-xs uppercase tracking-[0.2em] font-bold">{item.label}</h4>
                    </div>
                    <p className="text-zinc-300 text-xs lg:text-sm leading-relaxed font-light line-clamp-4">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 12: Frequency Strategy */}
        <Slide index={11} current={currentSlide}>
          <div className="h-full flex flex-col items-center justify-center text-center space-y-8 lg:space-y-12 py-4">
            <h2 className="font-serif text-4xl lg:text-6xl text-white max-w-4xl leading-tight">
              Solving <span className="text-brand-gold italic">Inconsistent Posting</span>
            </h2>
            <div className="relative">
              <div className="absolute -inset-20 bg-brand-gold/5 blur-[120px] rounded-full" />
              <div className="relative z-10 flex flex-col items-center gap-6 lg:gap-10">
                <div className="flex gap-3 lg:gap-4">
                  {[...Array(7)].map((_, i) => (
                    <motion.div 
                      key={`frequency-check-${i}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-12 h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 rounded-2xl bg-zinc-900 border border-brand-gold/30 flex items-center justify-center text-brand-gold shadow-2xl shadow-brand-gold/10"
                    >
                      <CheckCircle2 size={i % 2 === 0 ? 32 : 24} />
                    </motion.div>
                  ))}
                </div>
                <div className="space-y-2 lg:space-y-4">
                  <div className="text-4xl lg:text-6xl font-serif text-brand-gold">1 Post / Day</div>
                  <p className="text-zinc-400 text-lg lg:text-xl font-light">Consistency is the key to building a loyal community.</p>
                </div>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 13: Content Strategy Detail */}
        <Slide index={12} current={currentSlide}>
          <div className="h-full flex flex-col justify-center py-4">
            <div className="flex items-center gap-4 mb-8 lg:mb-12">
              <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                <PenTool size={24} />
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl text-white">Content Tactical Approach</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 flex-1 max-h-[65%]">
              <div className="p-8 lg:p-10 rounded-[2.5rem] bg-zinc-900 border border-white/5 space-y-4 lg:space-y-6 flex flex-col justify-center group hover:border-brand-gold/20 transition-all">
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                  <PenTool size={24} />
                </div>
                <h3 className="text-2xl lg:text-3xl font-serif text-white">01. Carousel Posts</h3>
                <p className="text-zinc-400 text-base lg:text-lg leading-relaxed font-light">
                  Strategi terbaik untuk memperkenalkan menu lengkap Rumah Makan Aunty Lela dengan visual yang menggugah selera.
                </p>
                <div className="pt-2 flex items-center gap-3 text-brand-gold font-medium text-sm lg:text-base">
                  <CheckCircle2 size={18} /> Fokus pada Visual Makanan
                </div>
              </div>
              <div className="p-8 lg:p-10 rounded-[2.5rem] bg-brand-gold text-brand-bg space-y-4 lg:space-y-6 flex flex-col justify-center group">
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-black/10 flex items-center justify-center text-black mb-2">
                  <PlayCircle size={24} />
                </div>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold">02. Video Reels</h3>
                <div className="space-y-3 lg:space-y-4">
                  <p className="font-medium text-base lg:text-lg leading-relaxed">
                    1) Edukasi cara pemesanan dan benefit makan di tempat agar pelanggan tidak ragu saat datang.
                  </p>
                  <p className="font-medium text-base lg:text-lg leading-relaxed border-t border-black/10 pt-3 lg:pt-4">
                    2) Informasi lokasi strategis melalui visual agar mempermudah mahasiswa menemukan RM Aunty Lela.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 14: Content Showcase */}
        <Slide index={13} current={currentSlide}>
          <div className="h-full flex flex-col relative justify-center">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.03)_0%,transparent_70%)] -z-10" />
            <div className="flex items-center justify-between mb-4 lg:mb-8 shrink-0">
              <div className="flex items-center gap-4">
                <div className="p-2 lg:p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                  <PlayCircle size={24} />
                </div>
                <div className="space-y-0.5">
                  <h2 className="font-serif text-3xl lg:text-4xl text-white">Campaign Creative Assets</h2>
                  <p className="text-zinc-500 tracking-[0.3em] text-[8px] lg:text-[10px] uppercase">High-Engagement Video Production</p>
                </div>
              </div>
              <div className="hidden md:block px-3 py-1 rounded-full border border-white/10 text-zinc-500 text-[8px] lg:text-[10px] font-medium uppercase tracking-widest">
                 3/3 Content Delivered
              </div>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8 items-center min-h-0 py-2">
              {PRESENTATION_DATA.contentCreated.map((content, i) => (
                <motion.div 
                  key={`content-showcase-${i}`}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="relative group rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden border border-white/5 bg-zinc-950 shadow-2xl flex flex-col h-fit max-h-[90%]"
                >
                  <div className="relative overflow-hidden aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5]">
                    {content.type === 'video' ? (
                      <div className="w-full h-full relative group/vid overflow-hidden">
                        <video 
                          key={`content-vid-${i}`}
                          src={content.url} 
                          className="w-full h-full object-contain bg-black transition-all duration-700 block"
                          playsInline
                          loop
                          onMouseOver={(e) => {
                            const v = e.target as HTMLVideoElement;
                            v.play().catch(() => {});
                          }}
                          onMouseOut={(e) => {
                            const v = e.target as HTMLVideoElement;
                            v.pause();
                          }}
                        />
                      </div>
                    ) : (
                      <ImageWithFallback src={content.url} className="w-full h-full object-contain bg-black transition-all duration-700" />
                    )}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition-all duration-700 flex items-center justify-center pointer-events-none">
                      {content.type === 'video' && (
                        <motion.div whileHover={{ scale: 1.2 }}>
                          <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 drop-shadow-2xl" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                  <div className="p-4 lg:p-6 bg-zinc-900/80 backdrop-blur-md space-y-2 lg:space-y-3 shrink-0">
                     <div className="flex items-center justify-between">
                       <div className="px-2 py-0.5 rounded-full bg-brand-gold text-brand-bg font-bold text-[8px] lg:text-[10px] uppercase tracking-widest">
                         {content.type === 'video' ? 'Reels' : 'Carousel'} 0{i+1}
                       </div>
                       <div className="flex gap-1">
                          <div className="w-1 h-1 rounded-full bg-brand-gold" />
                          <div className="w-1 h-1 rounded-full bg-white/20" />
                          <div className="w-1 h-1 rounded-full bg-white/20" />
                       </div>
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 15, 16, 17: Post Analysis After */}
        {[14, 15, 16].map((slideIdx, i) => {
          const data = PRESENTATION_DATA.analysisAfter[i];
          const isFixedCenteredMedia = slideIdx === 14 || slideIdx === 15 || slideIdx === 16;
          const mediaFrameClass =
            slideIdx === 14
              ? 'w-full max-w-[460px] aspect-[4/5]'
              : 'w-full max-w-[420px] aspect-[9/16]';
          return (
            <Slide key={slideIdx} index={slideIdx} current={currentSlide}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 h-full items-center py-4">
                <div className="lg:col-span-7 space-y-6 lg:space-y-8">
                  <div className="space-y-3 lg:space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-1.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold tracking-widest uppercase">
                        Post Result 0{i+1}
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent" />
                    </div>
                    <h2 className="font-serif text-5xl lg:text-6xl text-white">Impact Performance</h2>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 lg:gap-6">
                    {[
                      { icon: <Heart className="text-pink-500" size={20} />, label: 'Likes', value: data.likes },
                      { icon: <MessageCircle className="text-blue-500" size={20} />, label: 'Comments', value: data.comments },
                      { icon: <Share2 className="text-green-500" size={20} />, label: 'Shares', value: data.share }
                    ].map((stat, idx) => (
                      <div key={`stat-after-${slideIdx}-${idx}`} className="bg-zinc-900/60 p-6 lg:p-8 rounded-3xl border border-white/5 hover:border-green-500/20 transition-all group">
                        <div className="mb-4 lg:mb-6 group-hover:scale-110 transition-transform origin-left">{stat.icon}</div>
                        <div className="text-5xl lg:text-6xl font-serif text-white mb-1 lg:mb-2">{stat.value}</div>
                        <div className="text-zinc-500 text-xs lg:text-sm uppercase tracking-[0.2em] font-medium">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 lg:gap-6">
                    <div className="p-6 lg:p-8 rounded-[2rem] bg-zinc-900/40 border border-white/5 group hover:border-white/10 transition-all flex flex-col justify-center">
                       <div className="flex items-center gap-3 mb-2 text-zinc-500 group-hover:text-brand-gold transition-colors">
                          <Bookmark size={16} />
                          <h4 className="text-xs lg:text-sm uppercase tracking-[0.2em] font-bold">Content Saves</h4>
                       </div>
                       <div className="text-4xl lg:text-5xl font-serif text-white">{data.saves}</div>
                    </div>
                    <div className="p-6 lg:p-8 rounded-[2rem] bg-zinc-900/40 border border-white/5 group hover:border-white/10 transition-all flex flex-col justify-center">
                       <div className="flex items-center gap-3 mb-2 text-zinc-500 group-hover:text-brand-gold transition-colors">
                          <TrendingUp size={16} />
                          <h4 className="text-xs lg:text-sm uppercase tracking-[0.2em] font-bold">Total Reposts</h4>
                       </div>
                       <div className="text-4xl lg:text-5xl font-serif text-white">{data.repost}</div>
                    </div>
                  </div>

                  <div className="p-8 lg:p-10 rounded-[2.5rem] bg-green-500/10 border border-green-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 text-green-500/5 group-hover:scale-110 transition-transform duration-1000">
                       <TrendingUp size={120} />
                    </div>
                    <div className="relative z-10 flex justify-between items-end">
                      <div className="space-y-3 lg:space-y-4">
                        <h4 className="text-green-400 text-xs lg:text-sm uppercase tracking-[0.3em] font-bold">Optimized Engagement Rate</h4>
                        <div className="flex items-end gap-2">
                          <div className="text-7xl lg:text-9xl font-serif text-green-400 leading-none">{data.er}</div>
                          <div className="text-2xl lg:text-4xl font-serif text-green-400/50 mb-2"> %</div>
                        </div>
                      </div>
                      <div className="text-right space-y-1 lg:space-y-2">
                        <h4 className="text-zinc-500 text-xs lg:text-sm uppercase tracking-[0.2em] font-medium">Post Reach</h4>
                        <div className="text-4xl lg:text-6xl font-serif text-white">{data.reach.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`lg:col-span-5 ${isFixedCenteredMedia ? 'h-full flex items-center justify-center' : 'h-[80%] flex flex-col justify-center'}`}>
                  <div className={`relative group ${isFixedCenteredMedia ? mediaFrameClass : 'h-full'}`}>
                    <div className="absolute inset-0 bg-green-500/20 blur-[100px] opacity-10 group-hover:opacity-30 transition-opacity" />
                    <div className="relative h-full rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl bg-zinc-950">
                      {data.type === 'video' ? (
                        <div className="relative w-full h-full group/video">
                          {data.type === 'video' ? (
                            <video 
                              key={`v-full-after-${data.id}-${data.url}`}
                              src={data.url} 
                              className="w-full h-full object-cover opacity-80 group-hover/video:opacity-100 transition-opacity duration-700 block"
                              controls
                              playsInline
                            />
                          ) : (
                            <ImageWithFallback 
                              src={data.img || ''} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                          )}
                        </div>
                      ) : (
                        <ImageWithFallback src={data.img || ''} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </Slide>
          );
        })}

        {/* Slide 18: Success Metrics (Page 18) */}
        <Slide index={17} current={currentSlide}>
          <div className="h-full flex flex-col justify-center py-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="space-y-6 lg:space-y-8">
                <h2 className="font-serif text-5xl lg:text-6xl text-white">Campaign <span className="text-brand-gold italic text-6xl lg:text-7xl block mt-2">Success Metrics</span></h2>
                <p className="text-zinc-400 text-lg lg:text-xl leading-relaxed">
                  Melalui implementasi jadwal posting yang konsisten dan strategi konten yang terarah, kami berhasil mencapai peningkatan signifikan dalam interaksi audiens.
                </p>
                <div className="flex items-center gap-8 lg:gap-12 pt-4">
                  <div>
                    <h4 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">Sebelum Kampanye</h4>
                    <div className="text-3xl lg:text-4xl font-serif text-zinc-600">{PRESENTATION_DATA.avgERBefore}%</div>
                  </div>
                  <div className="w-8 h-px bg-brand-gold/40" />
                  <div>
                    <h4 className="text-brand-gold text-[10px] uppercase tracking-widest mb-2 font-bold">Sesudah Kampanye</h4>
                    <div className="text-7xl lg:text-8xl font-serif text-brand-gold">{PRESENTATION_DATA.avgERAfter}%</div>
                  </div>
                </div>
              </div>
              <div className="h-[300px] lg:h-[400px] w-full bg-zinc-900/50 p-6 lg:p-8 rounded-3xl border border-white/10">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart id="success-metrics-bar-chart" data={[
                    { name: 'Baseline', er: PRESENTATION_DATA.avgERBefore },
                    { name: 'Goal', er: 20 },
                    { name: 'Achieved', er: PRESENTATION_DATA.avgERAfter }
                  ]}>
                    <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.3} />
                    <XAxis key="x-axis" dataKey="name" stroke="#71717a" tick={{ fontSize: 12 }} />
                    <YAxis key="y-axis" stroke="#71717a" unit="%" tick={{ fontSize: 12 }} />
                    <Tooltip 
                      key="tooltip"
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                      itemStyle={{ color: '#D4AF37' }}
                    />
                    <Bar key="bar" dataKey="er" radius={[8, 8, 0, 0]} barSize={50}>
                      <Cell key="cell-0" fill="#3f3f46" />
                      <Cell key="cell-1" fill="#D4AF37" opacity={0.3} />
                      <Cell key="cell-2" fill="#D4AF37" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 19: Performance Evolution (Page 19) */}
        <Slide index={18} current={currentSlide}>
          <div className="h-full flex flex-col justify-center py-4">
            <div className="flex items-center gap-4 mb-6 lg:mb-8">
              <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                <TrendingUp size={24} />
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl text-white">Performance Evolution</h2>
            </div>
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 max-h-[70%]">
              <div className="lg:col-span-3 bg-zinc-900/40 p-6 lg:p-10 rounded-[2rem] border border-white/5 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart id="performance-evolution-line-chart" key="evolution-chart" data={PRESENTATION_DATA.comparisonData}>
                    <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.3} />
                    <XAxis 
                      key="x-axis"
                      dataKey="name" 
                      stroke="#71717a" 
                      tick={{ fill: '#71717a', fontSize: 10 }}
                      axisLine={false}
                    />
                    <YAxis 
                      key="y-axis"
                      stroke="#71717a" 
                      unit="%" 
                      tick={{ fill: '#71717a', fontSize: 10 }}
                      axisLine={false}
                    />
                    <Tooltip 
                      key="tooltip"
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '16px' }}
                      itemStyle={{ color: '#D4AF37' }}
                    />
                    <Line 
                      key="line"
                      type="monotone" 
                      dataKey="er" 
                      stroke="#D4AF37" 
                      strokeWidth={4} 
                      dot={{ fill: '#D4AF37', r: 5, strokeWidth: 2, stroke: '#0a0a0a' }}
                      activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-4 lg:gap-6">
                 <div className="p-6 lg:p-8 rounded-3xl bg-zinc-900/60 border border-white/5 flex-1 flex flex-col justify-center">
                    <h4 className="text-zinc-500 uppercase text-[10px] tracking-[0.2em] mb-2 lg:mb-4">Tahap Sebelum</h4>
                    <p className="text-zinc-300 text-xs lg:text-sm leading-relaxed font-light">
                      Konten lama (Post 3-5) menunjukkan fluktuasi rendah dengan rata-rata ER di bawah 10%.
                    </p>
                 </div>
                 <div className="p-6 lg:p-8 rounded-3xl bg-brand-gold/10 border border-brand-gold/20 flex-1 flex flex-col justify-center">
                    <h4 className="text-brand-gold uppercase text-[10px] tracking-[0.2em] mb-2 lg:mb-4">Tahap Sesudah</h4>
                    <p className="text-white text-xs lg:text-sm leading-relaxed">
                      Transformasi signifikan terlihat pada konten baru (Post 1-3), mencapai puncaknya di 37% ER.
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 20: Thank You (Page 20) */}
        <Slide index={19} current={currentSlide}>
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 lg:space-y-10 py-4 relative">
            <motion.div
              initial={{ rotate: -10, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative"
            >
              <div className="absolute -inset-10 lg:-inset-20 bg-brand-gold/20 blur-[60px] lg:blur-[100px] rounded-full" />
              <h1 className="font-serif text-[6rem] md:text-[10rem] lg:text-[14rem] text-brand-gold leading-none italic relative z-10">
                Terima Kasih
              </h1>
            </motion.div>
            <div className="space-y-2 lg:space-y-4 relative z-10">
              <h2 className="text-xl md:text-2xl lg:text-3xl text-zinc-400 font-light tracking-widest uppercase">
                Any Questions for RM Aunty Lela?
              </h2>
              <p className="text-brand-gold text-lg lg:text-xl font-serif">Final Project Social Media Campaign</p>
            </div>
          </div>
        </Slide>
      </main>

      {/* Footer / Controls */}
      <footer className="h-20 border-t border-white/5 flex items-center justify-between px-8 md:px-16 bg-brand-bg/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold">
            <Utensils size={20} />
          </div>
          <span className="text-sm text-zinc-500 font-medium tracking-wider hidden md:block">RM AUNTY LELA • FINAL PROJECT</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-sm font-medium">
            <span className="text-brand-gold">{currentSlide + 1}</span>
            <span className="text-zinc-600 mx-2">/</span>
            <span className="text-zinc-500">{totalSlides}</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white disabled:opacity-20 transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
              className="p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white disabled:opacity-20 transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
