import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
  useReactFlow,
  ReactFlowProvider,
  Node,
  Edge,
  Connection,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { FounderBlockNode } from '@/src/components/FounderBlockNode';
import { Board, STARTUP_TEMPLATES, BoardNode } from '@/src/types';
import { generateStartupBoard, createBlankBoard } from '@/src/services/aiService';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  Presentation, 
  Save, 
  ArrowLeft, 
  Share2, 
  Plus, 
  Trash2, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight,
  X,
  Sparkles,
  LayoutGrid,
  Loader2,
  Info,
  Copy,
  Settings,
  Zap,
  PanelLeft,
  PanelRight,
  FileText,
  Image as ImageIcon,
  ClipboardCopy
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const nodeTypes = {
  founderBlock: FounderBlockNode,
};

function BoardEditorContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fitView, zoomTo, setCenter } = useReactFlow();
  
  const [board, setBoard] = useState<Board | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState<BoardNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [isPresenting, setIsPresenting] = useState(false);
  const [presentIndex, setPresentIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  
  const [isMobile, setIsMobile] = useState(false);
  const [showLeftSidebar, setShowLeftSidebar] = useState(true);
  const [showRightSidebar, setShowRightSidebar] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setShowLeftSidebar(false);
        setShowRightSidebar(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Load board from localStorage or generate new one
  useEffect(() => {
    if (id === 'new') {
      const pendingData = localStorage.getItem('pitchcanvas_pending_board');
      if (!pendingData) {
        navigate('/builder');
        return;
      }

      const { templateId, idea, isManual } = JSON.parse(pendingData);
      
      if (isManual) {
        handleCreateManualBoard(templateId);
      } else {
        handleGenerateBoard(templateId, idea);
      }
      return;
    }

    const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
    const currentBoard = savedBoards.find((b: Board) => b.id === id);
    
    if (currentBoard) {
      setBoard(currentBoard);
      // Add content change handler to each node
      const nodesWithHandlers = currentBoard.nodes.map((node: any) => ({
        ...node,
        data: {
          ...node.data,
          onContentChange: (newContent: string) => {
            setNodes((nds) => 
              nds.map((n) => (n.id === node.id ? { ...n, data: { ...n.data, content: newContent } } : n))
            );
          }
        }
      }));
      setNodes(nodesWithHandlers);
      setEdges(currentBoard.edges || []);
    } else {
      navigate('/builder');
    }
  }, [id, navigate, setNodes, setEdges]);

  const handleGenerateBoard = async (templateId: string, idea: string) => {
    setIsGenerating(true);
    try {
      const newBoard = await generateStartupBoard(templateId, idea);
      
      const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
      localStorage.setItem('pitchcanvas_boards', JSON.stringify([...savedBoards, newBoard]));
      localStorage.removeItem('pitchcanvas_pending_board');

      navigate(`/board/${newBoard.id}`, { replace: true });
    } catch (error) {
      console.error('Generation failed:', error);
      navigate('/builder');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateManualBoard = (templateId: string) => {
    try {
      const newBoard = createBlankBoard(templateId);
      
      const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
      localStorage.setItem('pitchcanvas_boards', JSON.stringify([...savedBoards, newBoard]));
      localStorage.removeItem('pitchcanvas_pending_board');

      navigate(`/board/${newBoard.id}`, { replace: true });
    } catch (error) {
      console.error('Manual creation failed:', error);
      navigate('/builder');
    }
  };

  // Auto-save
  useEffect(() => {
    if (!board || id === 'new') return;
    const saveTimeout = setTimeout(() => {
      const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
      const updatedBoards = savedBoards.map((b: Board) => 
        b.id === id ? { ...b, nodes, edges, updatedAt: Date.now() } : b
      );
      localStorage.setItem('pitchcanvas_boards', JSON.stringify(updatedBoards));
    }, 1000);
    return () => clearTimeout(saveTimeout);
  }, [nodes, edges, board, id]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
    setShowRightSidebar(true);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
    setShowRightSidebar(false);
  }, []);

  const addNode = useCallback(() => {
    const id = `node-${Date.now()}`;
    const newNode: BoardNode = {
      id,
      type: 'founderBlock',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        title: 'New Block',
        content: '',
        description: 'A custom block for your strategy.',
        color: '#94A3B8',
        onContentChange: (newContent: string) => {
          setNodes((nds) => 
            nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, content: newContent } } : n))
          );
        }
      },
    };
    setNodes((nds) => nds.concat(newNode));
    setSelectedNodeId(id);
    setShowRightSidebar(true);
  }, [setNodes]);

  const duplicateNode = useCallback(() => {
    if (!selectedNode) return;
    const id = `node-${Date.now()}`;
    const newNode: BoardNode = {
      ...selectedNode,
      id,
      position: { x: selectedNode.position.x + 40, y: selectedNode.position.y + 40 },
      selected: false,
      data: {
        ...selectedNode.data,
        onContentChange: (newContent: string) => {
          setNodes((nds) => 
            nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, content: newContent } } : n))
          );
        }
      }
    };
    setNodes((nds) => nds.concat(newNode));
    setSelectedNodeId(id);
  }, [selectedNode, setNodes]);

  const deleteNode = useCallback(() => {
    if (!selectedNodeId) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
    setEdges((eds) => eds.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId));
    setSelectedNodeId(null);
    setShowRightSidebar(false);
  }, [selectedNodeId, setNodes, setEdges]);

  const updateNodeData = useCallback((field: string, value: any) => {
    if (!selectedNodeId) return;
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === selectedNodeId) {
          return {
            ...n,
            data: { ...n.data, [field]: value },
          };
        }
        return n;
      })
    );
  }, [selectedNodeId, setNodes]);

  const handleExportPng = async () => {
    const element = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!element) return;
    
    try {
      const dataUrl = await toPng(element, {
        backgroundColor: '#F9FAFB',
        quality: 1,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `${board?.title || 'pitch-board'}.png`;
      link.href = dataUrl;
      link.click();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  const handleExportPdf = async () => {
    const element = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!element) return;
    
    try {
      const dataUrl = await toPng(element, {
        backgroundColor: '#F9FAFB',
        quality: 1,
        pixelRatio: 2,
      });
      
      // Create PDF in landscape mode matching the viewport aspect ratio
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [element.offsetWidth, element.offsetHeight]
      });
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, element.offsetWidth, element.offsetHeight);
      pdf.save(`${board?.title || 'pitch-board'}.pdf`);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  const handleCopySummary = () => {
    if (!board) return;
    
    // Sort nodes for logical flow in summary
    const sortedNodes = [...nodes].sort((a, b) => {
      if (Math.abs(a.position.y - b.position.y) < 50) {
        return a.position.x - b.position.x;
      }
      return a.position.y - b.position.y;
    });

    const summary = `
# PitchCanvax Startup Summary: ${board.title}
Idea: ${board.startupIdea}

${sortedNodes.map(node => `## ${node.data.title}\n${node.data.content}`).join('\n\n')}

---
Generated with PitchCanvax (https://pitchcanvas.app)
    `.trim();

    navigator.clipboard.writeText(summary);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 }
    });
  };

  const startPresentation = () => {
    // Sort nodes by position (top-to-bottom, then left-to-right) for a logical flow
    const sortedNodes = [...nodes].sort((a, b) => {
      if (Math.abs(a.position.y - b.position.y) < 50) {
        return a.position.x - b.position.x;
      }
      return a.position.y - b.position.y;
    });
    
    setNodes(sortedNodes);
    setIsPresenting(true);
    setPresentIndex(0);
    setShowLeftSidebar(false);
    setShowRightSidebar(false);
    
    // Small delay to ensure sidebars are closed before focusing
    setTimeout(() => {
      const firstNode = sortedNodes[0];
      if (firstNode) {
        setCenter(firstNode.position.x + 160, firstNode.position.y + 100, { zoom: 1.4, duration: 800 });
      }
    }, 100);
  };

  const focusNode = (index: number) => {
    const node = nodes[index];
    if (node) {
      setCenter(node.position.x + 160, node.position.y + 100, { zoom: 1.4, duration: 800 });
    }
  };

  const nextSlide = useCallback(() => {
    if (presentIndex < nodes.length - 1) {
      const nextIdx = presentIndex + 1;
      setPresentIndex(nextIdx);
      focusNode(nextIdx);
    } else {
      setIsPresenting(false);
      setTimeout(() => fitView({ duration: 800 }), 100);
    }
  }, [presentIndex, nodes, setCenter, fitView]);

  const prevSlide = useCallback(() => {
    if (presentIndex > 0) {
      const prevIdx = presentIndex - 1;
      setPresentIndex(prevIdx);
      focusNode(prevIdx);
    }
  }, [presentIndex, nodes, setCenter]);

  // Keyboard navigation for presentation
  useEffect(() => {
    if (!isPresenting) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        setIsPresenting(false);
        fitView({ duration: 800 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenting, nextSlide, prevSlide, fitView]);

  if (isGenerating) {
    return (
      <div className="h-screen w-full bg-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md"
        >
          <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-3xl font-bold mb-4 font-display text-slate-900">AI is building your board...</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We're analyzing your startup idea and mapping out your strategy. This usually takes about 10-15 seconds.
          </p>
          
          <div className="mt-12 space-y-4">
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="h-full w-1/2 bg-blue-600 rounded-full"
              />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Generating structured content</p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!board) return null;

  return (
    <div className="h-screen w-full bg-[#F9FAFB] flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-gray-200 bg-white px-4 sm:px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900 shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="h-4 w-px bg-gray-200 mx-0.5 sm:mx-1 shrink-0" />
          <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 hidden xs:flex">
              <LayoutGrid className="text-white w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-gray-900 truncate">{board.title}</h1>
                <div className="flex items-center gap-1 px-1.5 py-0.5 bg-green-50 text-green-600 text-[8px] font-bold uppercase tracking-widest rounded border border-green-100">
                  <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                  Saved
                </div>
              </div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold truncate">
                {board.templateType.replace('-', ' ')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/boards')}
            className="rounded-xl text-gray-500 hover:text-blue-600 hover:bg-blue-50 hidden md:flex mr-2"
          >
            My Boards
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => handleGenerateBoard(board.templateType, board.startupIdea)}
            className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 hidden lg:flex"
          >
            <Sparkles className="w-4 h-4 mr-2 text-blue-600" /> Generate Again
          </Button>
          <div className="h-4 w-px bg-gray-200 mx-1 hidden lg:block" />
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 hidden sm:flex">
                <Download className="w-4 h-4 mr-2" /> Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-xl border-gray-200">
              <DropdownMenuLabel className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 py-2">
                Download Assets
              </DropdownMenuLabel>
              <DropdownMenuItem onClick={handleExportPng} className="rounded-xl gap-3 py-2.5 cursor-pointer">
                <ImageIcon className="w-4 h-4 text-blue-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold">Export as PNG</span>
                  <span className="text-[10px] text-gray-400">High-quality image</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleExportPdf} className="rounded-xl gap-3 py-2.5 cursor-pointer">
                <FileText className="w-4 h-4 text-red-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold">Export as PDF</span>
                  <span className="text-[10px] text-gray-400">Clean document</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuLabel className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 py-2">
                Copy to Clipboard
              </DropdownMenuLabel>
              <DropdownMenuItem onClick={handleCopySummary} className="rounded-xl gap-3 py-2.5 cursor-pointer">
                <ClipboardCopy className="w-4 h-4 text-green-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold">Copy Summary</span>
                  <span className="text-[10px] text-gray-400">Text-based strategy</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm" onClick={startPresentation} className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
            <Presentation className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Present</span>
          </Button>
          <Button 
            variant="default" 
            size="sm" 
            className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white hidden sm:flex"
            onClick={() => {
              const savedBoards = JSON.parse(localStorage.getItem('pitchcanvas_boards') || '[]');
              const updatedBoards = savedBoards.map((b: Board) => 
                b.id === id ? { ...b, nodes, edges, updatedAt: Date.now() } : b
              );
              localStorage.setItem('pitchcanvas_boards', JSON.stringify(updatedBoards));
              confetti({ particleCount: 50, spread: 40, origin: { y: 0.8 } });
            }}
          >
            <Save className="w-4 h-4 mr-2" /> Save
          </Button>
          <Button variant="outline" size="sm" className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
            <Share2 className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar (Desktop) */}
        {!isMobile && (
          <AnimatePresence>
            {showLeftSidebar && (
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                className="w-72 border-r border-gray-200 bg-white flex flex-col z-20 shadow-sm"
              >
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-bold text-gray-900 flex items-center gap-2">
                    <LayoutGrid className="w-4 h-4 text-blue-600" />
                    Board Assets
                  </h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowLeftSidebar(false)} className="h-8 w-8 text-gray-400">
                    <PanelLeft className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Components</p>
                    <Button 
                      onClick={addNode}
                      variant="outline" 
                      className="w-full justify-start gap-3 h-12 rounded-xl border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Founder Block</span>
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Template Info</p>
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900 mb-2">{board.templateType.replace('-', ' ')}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {STARTUP_TEMPLATES.find(t => t.id === board.templateType)?.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">AI Actions</p>
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start gap-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm">Refine Strategy</span>
                      </Button>
                      <Button variant="ghost" className="w-full justify-start gap-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm">Generate Competitors</span>
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-100">
                  <div className="bg-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-200">
                    <p className="text-xs font-bold opacity-80 mb-1 uppercase tracking-widest">Pro Tip</p>
                    <p className="text-xs leading-relaxed">Connect blocks to visualize the flow of your startup story.</p>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        )}

        {/* Mobile Left Sidebar (Sheet) */}
        {isMobile && (
          <Sheet open={showLeftSidebar} onOpenChange={setShowLeftSidebar}>
            <SheetContent side="left" className="w-72 p-0">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-blue-600" />
                  Board Assets
                </h2>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Components</p>
                  <Button 
                    onClick={() => { addNode(); setShowLeftSidebar(false); }}
                    variant="outline" 
                    className="w-full justify-start gap-3 h-12 rounded-xl border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Founder Block</span>
                  </Button>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Template Info</p>
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-900 mb-2">{board.templateType.replace('-', ' ')}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {STARTUP_TEMPLATES.find(t => t.id === board.templateType)?.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">AI Actions</p>
                  <div className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                      <Zap className="w-4 h-4" />
                      <span className="text-sm">Refine Strategy</span>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                      <Sparkles className="w-4 h-4" />
                      <span className="text-sm">Generate Competitors</span>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-100 mt-auto">
                <div className="bg-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-200">
                  <p className="text-xs font-bold opacity-80 mb-1 uppercase tracking-widest">Pro Tip</p>
                  <p className="text-xs leading-relaxed">Connect blocks to visualize the flow of your startup story.</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        )}

        {/* Canvas Area */}
        <div className="flex-1 relative">
          {(!showLeftSidebar || isMobile) && (
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setShowLeftSidebar(true)}
              className="absolute top-4 left-4 z-20 bg-white shadow-md rounded-xl border-gray-200"
            >
              <PanelLeft className="w-4 h-4" />
            </Button>
          )}

          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            className="bg-[#F9FAFB]"
          >
            <Background color="#E5E7EB" variant={BackgroundVariant.Dots} gap={20} size={1} />
            <Controls className="bg-white border-gray-200 shadow-sm rounded-xl overflow-hidden" />
            
            <Panel position="bottom-center" className="mb-6">
              <div className="bg-white/80 backdrop-blur-md border border-gray-200 px-4 py-2 rounded-2xl shadow-lg flex items-center gap-4">
                <div className="flex items-center gap-2 px-2 py-1 bg-blue-50 rounded-lg">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs font-bold text-blue-700">AI Assistant Active</span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <p className="text-xs text-gray-500 italic">"Drag blocks to organize your strategy."</p>
              </div>
            </Panel>
          </ReactFlow>

          {/* Right Sidebar (Inspector) */}
          {!isMobile && (
            <AnimatePresence>
              {showRightSidebar && selectedNode && (
                <motion.aside
                  initial={{ x: 320 }}
                  animate={{ x: 0 }}
                  exit={{ x: 320 }}
                  className="absolute top-0 right-0 h-full w-80 border-l border-gray-200 bg-white flex flex-col z-20 shadow-xl"
                >
                  <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="font-bold text-gray-900 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-gray-400" />
                      Block Inspector
                    </h2>
                    <Button variant="ghost" size="icon" onClick={() => setShowRightSidebar(false)} className="h-8 w-8 text-gray-400">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Block Title</Label>
                        <Input 
                          value={selectedNode.data.title}
                          onChange={(e) => updateNodeData('title', e.target.value)}
                          className="rounded-xl border-gray-200 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Content</Label>
                        <Textarea 
                          value={selectedNode.data.content}
                          onChange={(e) => updateNodeData('content', e.target.value)}
                          className="rounded-xl border-gray-200 focus:ring-blue-500 min-h-[150px] resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tag / Label</Label>
                        <Input 
                          value={selectedNode.data.tag || ''}
                          onChange={(e) => updateNodeData('tag', e.target.value)}
                          placeholder="e.g. High Priority"
                          className="rounded-xl border-gray-200 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Theme Color</Label>
                        <div className="flex flex-wrap gap-2">
                          {['#EF4444', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#94A3B8'].map((color) => (
                            <button
                              key={color}
                              onClick={() => updateNodeData('color', color)}
                              className={cn(
                                "w-8 h-8 rounded-full border-2 transition-all",
                                selectedNode.data.color === color ? "border-blue-600 scale-110" : "border-transparent"
                              )}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 space-y-3">
                      <Button 
                        variant="outline" 
                        onClick={duplicateNode}
                        className="w-full justify-start gap-3 h-11 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50"
                      >
                        <Copy className="w-4 h-4" />
                        <span>Duplicate Block</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={deleteNode}
                        className="w-full justify-start gap-3 h-11 rounded-xl border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete Block</span>
                      </Button>
                    </div>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          )}

          {/* Mobile Right Sidebar (Sheet) */}
          {isMobile && (
            <Sheet open={showRightSidebar && !!selectedNode} onOpenChange={setShowRightSidebar}>
              <SheetContent side="right" className="w-80 p-0">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-bold text-gray-900 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-gray-400" />
                    Block Inspector
                  </h2>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                  {selectedNode && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Block Title</Label>
                        <Input 
                          value={selectedNode.data.title}
                          onChange={(e) => updateNodeData('title', e.target.value)}
                          className="rounded-xl border-gray-200 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Content</Label>
                        <Textarea 
                          value={selectedNode.data.content}
                          onChange={(e) => updateNodeData('content', e.target.value)}
                          className="rounded-xl border-gray-200 focus:ring-blue-500 min-h-[150px] resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tag / Label</Label>
                        <Input 
                          value={selectedNode.data.tag || ''}
                          onChange={(e) => updateNodeData('tag', e.target.value)}
                          placeholder="e.g. High Priority"
                          className="rounded-xl border-gray-200 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Theme Color</Label>
                        <div className="flex flex-wrap gap-2">
                          {['#EF4444', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#94A3B8'].map((color) => (
                            <button
                              key={color}
                              onClick={() => updateNodeData('color', color)}
                              className={cn(
                                "w-8 h-8 rounded-full border-2 transition-all",
                                selectedNode.data.color === color ? "border-blue-600 scale-110" : "border-transparent"
                              )}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t border-gray-100 space-y-3">
                    <Button 
                      variant="outline" 
                      onClick={() => { duplicateNode(); setShowRightSidebar(false); }}
                      className="w-full justify-start gap-3 h-11 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Duplicate Block</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => { deleteNode(); setShowRightSidebar(false); }}
                      className="w-full justify-start gap-3 h-11 rounded-xl border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete Block</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}

        {/* Presentation Overlay */}
        <AnimatePresence>
          {isPresenting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 pointer-events-none flex flex-col"
            >
              <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px]" />
              
              {/* Top Progress Bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-200/50 z-50">
                <motion.div 
                  className="h-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${((presentIndex + 1) / nodes.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                />
              </div>

              {/* Controls Overlay */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-auto flex items-center gap-4 bg-white/90 backdrop-blur-xl border border-gray-200 p-3 rounded-3xl shadow-2xl">
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={prevSlide} 
                    disabled={presentIndex === 0} 
                    className="rounded-2xl h-12 w-12 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={nextSlide} 
                    className="rounded-2xl h-12 w-12 hover:bg-slate-100"
                  >
                    {presentIndex === nodes.length - 1 ? <X className="w-6 h-6 text-red-500" /> : <ChevronRight className="w-6 h-6" />}
                  </Button>
                </div>

                <div className="h-8 w-px bg-gray-200 mx-1" />

                <div className="px-4 flex flex-col items-center min-w-[180px]">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-0.5">
                    Slide {presentIndex + 1} of {nodes.length}
                  </span>
                  <span className="text-sm font-bold text-slate-900 truncate max-w-[200px]">
                    {nodes[presentIndex]?.data.title as string}
                  </span>
                </div>

                <div className="h-8 w-px bg-gray-200 mx-1" />

                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => {
                    setIsPresenting(false);
                    setTimeout(() => fitView({ duration: 800 }), 100);
                  }} 
                  className="rounded-2xl h-12 w-12 text-slate-400 hover:text-red-500 hover:bg-red-50"
                  title="Exit Presentation (Esc)"
                >
                  <Maximize2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Highlight Frame */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div 
                  layoutId="present-frame"
                  className="w-[360px] h-[240px] border-[3px] border-blue-500 rounded-[32px] shadow-[0_0_0_100vmax_rgba(255,255,255,0.6)]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
                <div className="absolute w-[360px] h-[240px] rounded-[32px] ring-1 ring-blue-500/20 animate-pulse" />
              </div>

              {/* Hint */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-50">
                Use arrow keys to navigate • Esc to exit
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  </div>
  );
}

export default function BoardEditor() {
  return (
    <ReactFlowProvider>
      <BoardEditorContent />
    </ReactFlowProvider>
  );
}
