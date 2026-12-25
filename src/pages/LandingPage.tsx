import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { STARTUP_TEMPLATES } from '@/src/types';
import { 
  ArrowRight, 
  LayoutGrid, 
  Sparkles, 
  Presentation, 
  FileDown, 
  Layers, 
  CheckCircle2, 
  Zap,
  ChevronRight,
  Pencil,
  Share2,
  Timer,
  Plus,
  Minus,
  Lightbulb,
  Grid,
  Monitor,
  Filter,
  Rocket,
  MoreHorizontal,
  Menu,
  X
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-slate-50/50 transition-colors"
      >
        <span className="font-bold text-slate-900">{question}</span>
        <div className={cn("transition-transform duration-300", isOpen ? "rotate-180" : "rotate-0")}>
          {isOpen ? <Minus className="w-5 h-5 text-blue-600" /> : <Plus className="w-5 h-5 text-slate-400" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-5 text-slate-600 leading-relaxed text-sm border-t border-slate-50 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function LandingPage() {
  const [hasBoards, setHasBoards] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
    setHasBoards(savedBoards.length > 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutGrid className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight font-display">PitchCanvax</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#templates" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Templates</a>
            <Link to="/boards" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">My Decks</Link>
          </div>
          <div className="flex items-center gap-4">
            {hasBoards && (
              <Link 
                to="/boards" 
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors hidden sm:block"
              >
                Dashboard
              </Link>
            )}
            <Link 
              to="/builder" 
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "bg-blue-600 hover:bg-blue-700 rounded-full px-4 sm:px-6 flex")}
            >
              <span className="hidden xs:inline">Start Building</span>
              <span className="xs:hidden">Start</span>
            </Link>
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-900">Features</a>
                <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-900">How it Works</a>
                <a href="#templates" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-900">Templates</a>
                <Link to="/boards" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-900">My Decks</Link>
                <Link 
                  to="/builder" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "bg-blue-600 hover:bg-blue-700 rounded-full w-full")}
                >
                  Start Building
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-50" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-8 border border-blue-100">
              <Zap className="w-4 h-4 fill-blue-700" />
              <span>The Future of Startup Ideation</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 font-display text-slate-900">
              Turn startup ideas into <br className="hidden md:block" />
              <span className="text-blue-600">investor-ready</span> pitch decks
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-12 max-w-3xl mx-auto">
              Generate professional pitch decks with prebuilt templates or AI in minutes. Built for founders who want clarity and speed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/builder" 
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "bg-blue-600 hover:bg-blue-700 rounded-full px-10 h-14 text-lg font-semibold shadow-lg shadow-blue-200 transition-all hover:scale-105")}
              >
                Create with AI
              </Link>
              <a 
                href="#templates" 
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-10 h-14 text-lg font-semibold border-slate-200 hover:bg-slate-50 transition-all")}
              >
                Browse Templates
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section id="features" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Everything you need to map your vision</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Powerful tools designed specifically for the early-stage founder journey.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "AI-Powered Generation",
                description: "Describe your startup idea and our AI creates a complete pitch deck structure with slides, talking points, and investor talking points.",
                icon: Sparkles,
                color: "bg-purple-50 text-purple-600"
              },
              {
                title: "Battle-Tested Templates",
                description: "Choose from proven frameworks like Lean Canvas, Pitch Story Board, GTM Strategy, Business Model Canvas, and MVP Roadmap.",
                icon: Layers,
                color: "bg-blue-50 text-blue-600"
              },
              {
                title: "Full Editing Control",
                description: "AI generates the first draft, but you control everything. Edit text, reorder slides, add images, and customize for your audience.",
                icon: Pencil,
                color: "bg-emerald-50 text-emerald-600"
              },
              {
                title: "Export to Any Format",
                description: "Download as PowerPoint, PDF, or Google Slides. Share with investors, teams, or your board instantly.",
                icon: Share2,
                color: "bg-orange-50 text-orange-600"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", feature.color)}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-display leading-tight">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 font-display leading-tight">From messy thoughts to <span className="text-blue-600">structured strategy</span> in 3 steps</h2>
              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Pick a Template or Start with AI",
                    description: "Choose from 8+ proven frameworks like Business Model Canvas or let AI generate a custom structure for your specific niche."
                  },
                  {
                    step: "02",
                    title: "Describe Your Startup Idea",
                    description: "Type a few sentences about what you're building. Our AI understands context, industry nuances, and investor expectations."
                  },
                  {
                    step: "03",
                    title: "Generate, Edit, and Export",
                    description: "Instantly get a visual strategy board. Refine the details, collaborate with your team, and export as a professional PDF or presentation."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="text-4xl font-black text-slate-100 font-display shrink-0">{item.step}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 font-display">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              {/* V2 Product Transformation Mockup */}
              <div className="relative bg-slate-50/50 rounded-[40px] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-blue-500/5 overflow-hidden group">
                {/* Trust Pills */}
                <div className="absolute top-6 left-6 flex flex-wrap gap-2 z-20">
                  <div className="px-3 py-1 bg-white/90 backdrop-blur-sm border border-slate-100 rounded-full text-[10px] font-bold text-slate-500 shadow-sm">
                    No design skills needed
                  </div>
                  <div className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-[10px] font-bold text-blue-600 shadow-sm">
                    AI structures your thinking
                  </div>
                  <div className="px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[10px] font-bold text-emerald-600 shadow-sm hidden sm:block">
                    Founder-ready in minutes
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-8 py-8 md:py-12">
                  {/* Step 1: Idea Input */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="w-full max-w-[340px] bg-white rounded-2xl p-5 shadow-xl shadow-slate-200/50 border border-slate-100 relative z-10"
                  >
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      Startup Idea
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      “AI app that helps gym owners reduce member churn using predictive alerts and smart retention offers.”
                    </p>
                    <div className="mt-4 flex justify-end">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Step 2: AI Transformation Transition */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center gap-2 relative"
                  >
                    <div className="h-8 w-px bg-gradient-to-b from-blue-200 to-transparent absolute -top-8" />
                    <div className="px-4 py-2 bg-blue-600 rounded-full shadow-lg shadow-blue-200 flex items-center gap-2 border border-blue-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span className="text-[11px] font-bold text-white whitespace-nowrap tracking-wide">Turning messy ideas into clarity...</span>
                    </div>
                    <div className="h-8 w-px bg-gradient-to-t from-blue-200 to-transparent absolute -bottom-8" />
                  </motion.div>

                  {/* Step 3: Structured Output Preview */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-[480px]"
                  >
                    {[
                      { title: "Problem", color: "text-red-600 bg-red-50/50 border-red-100" },
                      { title: "User", color: "text-purple-600 bg-purple-50/50 border-purple-100" },
                      { title: "Solution", color: "text-emerald-600 bg-emerald-50/50 border-emerald-100" },
                      { title: "Monetization", color: "text-amber-600 bg-amber-50/50 border-amber-100" },
                      { title: "GTM", color: "text-blue-600 bg-blue-50/50 border-blue-100" },
                      { title: "MVP", color: "text-indigo-600 bg-indigo-50/50 border-indigo-100" },
                    ].map((block, i) => (
                      <div key={i} className={cn("p-3 rounded-xl border shadow-sm flex flex-col gap-2 bg-white/80 backdrop-blur-sm transition-all hover:scale-105 hover:shadow-md", block.color)}>
                        <div className="text-[9px] font-black uppercase tracking-tighter opacity-80">{block.title}</div>
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-full bg-current opacity-10 rounded-full" />
                          <div className="h-1.5 w-2/3 bg-current opacity-10 rounded-full" />
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                {/* Background Decoration */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] -z-10 opacity-40 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent" />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 right-6 z-20 bg-white px-4 py-2 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce">
                  <Timer className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px] font-bold text-slate-900">Ready in 3 mins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Preview Section */}
      <section id="templates" className="py-32 bg-[#030712] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-display tracking-tight">Start with a proven template</h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
              Choose from startup-ready frameworks used by successful founders and top accelerators to map your vision with clarity.
            </p>
          </div>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-12 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-6 px-6 md:mx-0 md:px-0">
            {STARTUP_TEMPLATES.map((template, i) => {
              const Icon = {
                Lightbulb,
                Grid,
                Monitor,
                Filter,
                Rocket
              }[template.icon] || LayoutGrid;
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.95 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="min-w-[280px] sm:min-w-0 snap-center"
                >
                  <Link
                    to="/builder"
                    className="group relative aspect-[1.1/1] bg-slate-900/40 backdrop-blur-md rounded-[24px] md:rounded-[32px] p-6 md:p-8 border border-white/5 hover:border-blue-500/40 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] h-full"
                  >
                    {/* Premium Glow Effect */}
                    <div className="absolute -inset-px bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6 md:mb-8">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-slate-800/80 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                          <Icon className="w-6 h-6 md:w-7 md:h-7 text-slate-400 group-hover:text-white" />
                        </div>
                        <div className="px-3 py-1 md:px-4 md:py-1.5 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
                          <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">Framework</span>
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-xl md:text-2xl font-display leading-tight text-white mb-2 md:mb-4 group-hover:text-blue-400 transition-colors">{template.name}</h3>
                      <p className="text-sm md:text-base text-slate-400 leading-relaxed line-clamp-2 group-hover:text-slate-200 transition-colors">{template.description}</p>
                    </div>

                    <div className="relative z-10 pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-blue-500/50 transition-colors" />
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-blue-500/50 transition-colors" />
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-blue-500/50 transition-colors" />
                      </div>
                      <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-bold tracking-[0.2em] text-slate-500 group-hover:text-blue-400 transition-all duration-300">
                        USE TEMPLATE <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trusted by Founders Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Trusted by Founders</h2>
            <p className="text-slate-600 font-medium">Used by 100+ founders building startups. ⭐⭐⭐⭐⭐</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                quote: "Created my entire pitch deck in 5 minutes. The AI understood my vision perfectly.",
                name: "Sarah Chen",
                role: "Founder, MarketAI"
              },
              {
                quote: "Finally, a tool built for founders, not designers. This saved me hours.",
                name: "Alex Rodriguez",
                role: "Co-founder, DataFlow"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-slate-50 border border-slate-100 rounded-3xl relative"
              >
                <p className="text-lg text-slate-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[120px] opacity-60" />
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-slate-100 rounded-[40px] p-12 md:p-20 shadow-2xl shadow-blue-100/50"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Build clarity for your startup</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
              Stop struggling with messy docs and scattered thoughts. Map your vision visually and get everyone on the same page.
            </p>
            <div className="flex justify-center">
              <Link 
                to="/builder" 
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "bg-blue-600 hover:bg-blue-700 rounded-full px-12 h-16 text-xl font-bold shadow-xl shadow-blue-200 transition-all hover:scale-105 w-full sm:w-auto")}
              >
                Create with AI
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">Free MVP</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">AI Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">No Credit Card</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Frequently Asked Questions</h2>
            <p className="text-slate-600">Everything you need to know about PitchCanvax.</p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                q: "Is PitchCanvax free?",
                a: "Yes! Create your first pitch deck for free. No credit card required. Pro features coming soon."
              },
              {
                q: "What AI do you use?",
                a: "We use the latest AI models of Gemini to understand your startup and generate professional pitch structures."
              },
              {
                q: "Can I edit the deck after AI generates it?",
                a: "Absolutely. AI creates the first draft, but you have full control to edit text, reorder slides, add images, and customize everything."
              },
              {
                q: "What formats can I export?",
                a: "Export as PowerPoint (.pptx), PDF, or save directly to Google Slides. Choose what works for your team."
              },
              {
                q: "Do I need design skills?",
                a: "No. Our templates are professionally designed. AI handles the structure. You just need your idea."
              },
              {
                q: "Can I use just templates without AI?",
                a: "Yes! Browse our template library and customize any template with your own content. AI generation is optional."
              },
              {
                q: "How long does it take to create a pitch?",
                a: "Usually 3-5 minutes. Pick a template → describe your idea → AI generates → export. Done."
              }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <LayoutGrid className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight font-display">PitchCanvax</span>
              </div>
              <p className="text-slate-500 max-w-xs leading-relaxed text-sm">
                The visual strategy tool for founders. Turn messy ideas into structured, investor-ready pitch decks in minutes.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 font-display">Product</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link to="/builder" className="hover:text-blue-600 transition-colors">Builder</Link></li>
                <li><a href="#templates" className="hover:text-blue-600 transition-colors">Templates</a></li>
                <li><a href="#features" className="hover:text-blue-600 transition-colors">Features</a></li>
                <li><Link to="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 font-display">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="https://x.com/ranjitdash_" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 font-display">Legal</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">© 2026 PitchCanvax. All rights reserved.</p>
            <p className="text-xs text-slate-400 font-medium italic">Made for founders. Built with ❤️ Pitchcanvax.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
