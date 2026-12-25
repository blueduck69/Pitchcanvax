import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  Plus, 
  Search, 
  Trash2, 
  Copy, 
  ExternalLink, 
  Clock, 
  ArrowRight,
  MoreVertical,
  Zap,
  Sparkles
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Board, STARTUP_TEMPLATES } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

export default function BoardsList() {
  const navigate = useNavigate();
  const [boards, setBoards] = useState<Board[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
    // Sort by updated time descending
    const sortedBoards = savedBoards.sort((a: Board, b: Board) => b.updatedAt - a.updatedAt);
    setBoards(sortedBoards);
    setIsLoaded(true);
  }, []);

  const deleteBoard = (id: string) => {
    const updatedBoards = boards.filter(b => b.id !== id);
    setBoards(updatedBoards);
    localStorage.setItem('pitchcanvas_boards', JSON.stringify(updatedBoards));
  };

  const duplicateBoard = (board: Board) => {
    const newBoard: Board = {
      ...board,
      id: `board-${Date.now()}`,
      title: `${board.title} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updatedBoards = [newBoard, ...boards];
    setBoards(updatedBoards);
    localStorage.setItem('pitchcanvas_boards', JSON.stringify(updatedBoards));
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  const filteredBoards = boards.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.startupIdea.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-gray-200 bg-white px-6 flex items-center justify-between sticky top-0 z-10">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <LayoutGrid className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">PitchCanvax</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/builder">
            <Button size="sm" className="rounded-xl bg-blue-600 hover:bg-blue-700 shadow-sm">
              <Plus className="w-4 h-4 mr-2" /> New Board
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-display mb-2">My Strategy Boards</h1>
            <p className="text-slate-500">Manage and refine your startup ideas.</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search boards..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl border-slate-200 bg-white focus:ring-blue-500"
            />
          </div>
        </div>

        {filteredBoards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredBoards.map((board, index) => {
                const template = STARTUP_TEMPLATES.find(t => t.id === board.templateType);
                return (
                  <motion.div
                    key={board.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="group h-full border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest border border-blue-100">
                            {template?.name || board.templateType}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-900">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl border-slate-200">
                              <DropdownMenuItem onClick={() => navigate(`/board/${board.id}`)} className="gap-2 rounded-lg cursor-pointer">
                                <ExternalLink className="w-4 h-4" /> Open Board
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => duplicateBoard(board)} className="gap-2 rounded-lg cursor-pointer">
                                <Copy className="w-4 h-4" /> Duplicate
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => deleteBoard(board.id)} className="gap-2 text-red-600 focus:text-red-600 rounded-lg cursor-pointer">
                                <Trash2 className="w-4 h-4" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                          {board.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 pb-6">
                        <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-4 italic">
                          "{board.startupIdea}"
                        </p>
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Updated {formatDistanceToNow(board.updatedAt)} ago</span>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0 pb-6 px-6">
                        <Button 
                          onClick={() => navigate(`/board/${board.id}`)}
                          className="w-full rounded-xl bg-slate-900 hover:bg-blue-600 group/btn transition-all h-11"
                        >
                          Open Board
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
              <Zap className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No boards found</h3>
            <p className="text-slate-500 max-w-sm mb-8">
              {searchQuery ? "We couldn't find any boards matching your search." : "You haven't created any strategy boards yet. Start by building your first one!"}
            </p>
            <Link to="/builder">
              <Button size="lg" className="rounded-full px-8 bg-blue-600 hover:bg-blue-700 h-14 text-lg font-semibold shadow-lg shadow-blue-200">
                <Plus className="w-5 h-5 mr-2" /> Create New Board
              </Button>
            </Link>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center">
              <LayoutGrid className="text-white w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-900">PitchCanvax</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 PitchCanvax. Built for founders.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-400 hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="text-sm text-slate-400 hover:text-slate-900 transition-colors">Terms</a>
            <a href="#" className="text-sm text-slate-400 hover:text-slate-900 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
