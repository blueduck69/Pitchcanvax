import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { STARTUP_TEMPLATES, StartupTemplate, Board } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { 
  LayoutGrid, 
  Sparkles, 
  Loader2, 
  Lightbulb, 
  Grid, 
  Monitor, 
  Filter, 
  Rocket,
  ChevronDown,
  CheckCircle2,
  Hexagon,
  ArrowRight
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { cn } from '@/lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const IconMap: Record<string, any> = {
  Lightbulb,
  Grid,
  Monitor,
  Filter,
  Rocket
};

export default function TemplateSelector() {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<StartupTemplate | null>(null);
  const [idea, setIdea] = useState('');

  const handleGenerate = () => {
    if (!selectedTemplate || !idea.trim()) return;

    // Store pending board data in localStorage to be picked up by the board page
    const pendingBoard = {
      templateId: selectedTemplate.id,
      idea: idea.trim(),
      isManual: false,
      timestamp: Date.now()
    };
    
    localStorage.setItem('pitchcanvas_pending_board', JSON.stringify(pendingBoard));
    
    // Navigate to the new board creation route
    navigate('/board/new');
  };

  const handleManualCreate = () => {
    if (!selectedTemplate) return;

    const pendingBoard = {
      templateId: selectedTemplate.id,
      isManual: true,
      timestamp: Date.now()
    };
    
    localStorage.setItem('pitchcanvas_pending_board', JSON.stringify(pendingBoard));
    navigate('/board/new');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <LayoutGrid className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight font-display">PitchCanvax</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Cancel
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto pt-16 pb-32 px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display"
          >
            What are you trying to build?
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Choose a founder template and describe your startup idea. PitchCanvax will generate a structured startup board for you.
          </motion.p>
        </div>

        <div className="space-y-12">
          {/* Template Selection */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">1</div>
              <h2 className="text-xl font-bold font-display">Select a Template</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STARTUP_TEMPLATES.map((template, i) => {
                const Icon = IconMap[template.icon] || LayoutGrid;
                const isSelected = selectedTemplate?.id === template.id;
                
                return (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    onClick={() => setSelectedTemplate(template)}
                    className="cursor-pointer group"
                  >
                    <Card className={cn(
                      "h-full border-2 transition-all duration-300 rounded-2xl overflow-hidden relative",
                      isSelected 
                        ? "border-blue-600 bg-blue-50/30 ring-4 ring-blue-50" 
                        : "border-slate-100 hover:border-slate-200 bg-white hover:shadow-md"
                    )}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                            isSelected ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"
                          )}>
                            <Icon className="w-6 h-6" />
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            >
                              <CheckCircle2 className="w-6 h-6 text-blue-600" />
                            </motion.div>
                          )}
                        </div>
                        <h3 className={cn(
                          "text-lg font-bold mb-2 font-display transition-colors",
                          isSelected ? "text-blue-900" : "text-slate-900"
                        )}>
                          {template.name}
                        </h3>
                        <p className="text-sm text-slate-500 leading-relaxed">
                          {template.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Startup Idea Input */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">2</div>
              <h2 className="text-xl font-bold font-display">Describe Your Idea</h2>
            </div>

            <div className={cn(
              "bg-white rounded-3xl p-8 border-2 transition-all duration-300",
              idea.trim() ? "border-blue-100 shadow-lg shadow-blue-50" : "border-slate-100"
            )}>
              <Textarea
                placeholder="What are you building?"
                className="min-h-[180px] text-xl md:text-2xl border-none focus-visible:ring-0 p-0 resize-none placeholder:text-slate-300 font-medium"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
              />
              
              <div className="mt-8 pt-8 border-t border-slate-50">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Try these examples:</p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "An AI tool that helps students find scholarships faster",
                    "A platform for small businesses to automate customer follow-ups",
                    "A marketplace for local fitness coaches"
                  ].map((text, i) => (
                    <button 
                      key={i} 
                      onClick={() => setIdea(text)}
                      className="text-sm px-4 py-2 rounded-full bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100 hover:border-blue-100"
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Submit Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
            <Button
              size="lg"
              disabled={!selectedTemplate || !idea.trim()}
              onClick={handleGenerate}
              className="h-16 px-12 rounded-2xl bg-blue-600 hover:bg-blue-700 text-xl font-bold shadow-xl shadow-blue-200 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:grayscale w-full md:w-auto"
            >
              <Sparkles className="mr-2 w-5 h-5" />
              Generate with AI
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>

            <div className="hidden md:block h-12 w-px bg-slate-200" />
            <div className="md:hidden flex items-center gap-4 w-full">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">OR</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <Button
              size="lg"
              variant="outline"
              disabled={!selectedTemplate}
              onClick={handleManualCreate}
              className="h-16 px-12 rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 text-xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] w-full md:w-auto"
            >
              Start with Blank Board
            </Button>
            
            {!selectedTemplate && (
              <p className="text-sm text-blue-600 font-medium animate-pulse absolute -bottom-12">Please select a template above to continue</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
