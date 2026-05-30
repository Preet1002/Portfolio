"use client";

import { useState } from "react";
import { 
  Cpu, ExternalLink, 
  Layers, Play, RefreshCw, Server, ShieldCheck, 
  BookOpen, AlertTriangle
} from "lucide-react";
import { Github } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  features: string[];
  tech: string[];
  github: string;
  demo: string;
  category: "AI" | "Security" | "Systems";
}

const projectsData: Project[] = [
  {
    id: "rag",
    title: "Flask RAG Project",
    subtitle: "Context-Aware Intelligent QA Engine",
    category: "AI",
    problem: "Static large language models lack proprietary or up-to-date context, which leads to hallucinated answers. This project solves that by building a fast Retrieval-Augmented Generation pipeline to fetch specific text documents, index them, and feed relevant contexts to the Gemini LLM.",
    features: [
      "Dynamic document ingestion, parsing, and chunking workflows.",
      "Semantic indexing using embedding models to capture text meaning.",
      "High-speed retrieval from vector records based on query similarity.",
      "Context-aware prompt injection for accurate, non-hallucinated QA.",
      "Flask API server handling semantic query resolution in milliseconds."
    ],
    tech: ["Flask", "Gemini API", "Flan-T5", "Python", "Vector DB", "NumPy"],
    github: "https://github.com/preetsagar/flask-rag-gemini",
    demo: "#"
  },
  {
    id: "deepfake",
    title: "DeepFake Detection Tool",
    subtitle: "CNN-Based Video Authenticator",
    category: "Security",
    problem: "Manipulated digital media poses threat vectors to verification, security, and news reliability. This project provides a deep learning system to dissect video uploads frame-by-frame, process spatial features via CNN layers, and classify frames as Authentic vs Manipulated.",
    features: [
      "Automated video dissection and keyframe extraction utilities.",
      "Convolutional Neural Network (CNN) trained on face tampering benchmarks.",
      "Frame-by-frame probability mapping and aggregations.",
      "Dockerized containerization for scalable GPU/CPU model inference.",
      "Docker Compose stack integrating FastAPI gateway and worker nodes."
    ],
    tech: ["TensorFlow", "Docker", "Docker Compose", "FastAPI", "OpenCV", "Python"],
    github: "https://github.com/preetsagar/deepfake-detection-cnn",
    demo: "#"
  },
  {
    id: "stock",
    title: "Stock Exchange Simulation",
    subtitle: "Real-time Trade Matching Engine",
    category: "Systems",
    problem: "Trading systems require sub-millisecond execution times and strict transaction rules to match buyers and sellers. This simulation models a financial exchange, featuring an active double-auction limit order book (LOB) and portfolio management APIs.",
    features: [
      "Double-auction matching engine resolving orders in O(log N) operations.",
      "Real-time Bid/Ask matching logic supporting Limit and Market orders.",
      "Portfolio management database schemas tracking positions and cash.",
      "FastAPI web sockets supporting concurrent streaming data updates.",
      "MySQL transactional safety avoiding balance double-spends."
    ],
    tech: ["FastAPI", "MySQL", "C++ Engine Core", "REST APIs", "SQLAlchemy", "Python"],
    github: "https://github.com/preetsagar/stock-matching-engine",
    demo: "#"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string>("rag");

  // RAG Interactive Diagram States
  const [activeRagStep, setActiveRagStep] = useState<number | null>(null);

  // Deepfake Simulator States
  const [dfRunning, setDfRunning] = useState(false);
  const [dfProgress, setDfProgress] = useState(0);
  const [dfResult, setDfResult] = useState<{ label: string; confidence: number } | null>(null);
  const [dfFrames, setDfFrames] = useState<{ id: number; scan: boolean; manipulation: "none" | "detected" }[]>([]);

  // Stock Simulator States
  const [orderBook, setOrderBook] = useState({
    bids: [
      { price: 152.5, quantity: 20 },
      { price: 152.0, quantity: 45 },
      { price: 151.8, quantity: 15 },
    ],
    asks: [
      { price: 153.2, quantity: 12 },
      { price: 153.5, quantity: 30 },
      { price: 154.0, quantity: 50 },
    ],
  });
  const [tradeHistory, setTradeHistory] = useState([
    { time: "23:25:01", price: 152.8, qty: 10, type: "SELL" },
    { time: "23:24:45", price: 152.9, qty: 5, type: "BUY" },
  ]);
  const [orderPrice, setOrderPrice] = useState("153.0");
  const [orderQty, setOrderQty] = useState("10");
  const [orderSide, setOrderSide] = useState<"BUY" | "SELL">("BUY");

  // Trigger RAG Step explanation
  const ragSteps = [
    { name: "Document Ingestion", desc: "User uploads PDF/txt data. The server parses text, cleans markdown symbols, and reads layout." },
    { name: "Semantic Chunking", desc: "Text is broken into overlapping 500-token segments, ensuring semantic context is preserved." },
    { name: "Vector Embeddings", desc: "Each text segment is sent to Flan-T5/Gemini to compute dense, high-dimensional vector coordinates." },
    { name: "Vector Index Store", desc: "Vector mappings are indexed in a Vector database for lightning-fast cosine similarity lookups." },
    { name: "Query Retrieval", desc: "The user query is vectorized, and the index returns the top-K relevant document contexts." },
    { name: "Gemini LLM Inference", desc: "Relevant context + original query are formatted into a prompt and evaluated by the Gemini API." }
  ];

  // Deepfake Simulation Runner
  const runDeepfakeSimulation = () => {
    setDfRunning(true);
    setDfResult(null);
    setDfProgress(0);
    
    // Initialize empty frames
    const framesCount = 8;
    setDfFrames(Array.from({ length: framesCount }, (_, i) => ({ id: i + 1, scan: false, manipulation: "none" })));

    let currentFrame = 0;
    const interval = setInterval(() => {
      if (currentFrame < framesCount) {
        setDfFrames(prev => prev.map((f, idx) => {
          if (idx === currentFrame) {
            return { 
              ...f, 
              scan: true, 
              // Inject a random manipulation check
              manipulation: Math.random() > 0.65 ? "detected" : "none" 
            };
          }
          return f;
        }));
        currentFrame++;
        setDfProgress(Math.floor((currentFrame / framesCount) * 100));
      } else {
        clearInterval(interval);
        setDfRunning(false);
        // Compute outcome based on detected manipulated frames
        setDfFrames(prev => {
          const manipulationCount = prev.filter(f => f.manipulation === "detected").length;
          if (manipulationCount > 0) {
            setDfResult({
              label: "MANIPULATED (DEEPFAKE)",
              confidence: 88 + Math.floor(Math.random() * 11)
            });
          } else {
            setDfResult({
              label: "AUTHENTIC (REAL VIDEO)",
              confidence: 93 + Math.floor(Math.random() * 6)
            });
          }
          return prev;
        });
      }
    }, 450);
  };

  // Stock Simulation Order Submission
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(orderPrice);
    const qty = parseInt(orderQty);
    if (isNaN(price) || isNaN(qty) || qty <= 0 || price <= 0) return;

    let updatedBids = [...orderBook.bids];
    let updatedAsks = [...orderBook.asks];
    let matchedQty = 0;
    const now = new Date().toLocaleTimeString();

    if (orderSide === "BUY") {
      // Check asks for matching
      // Sort asks ascending (cheapest asks first)
      updatedAsks.sort((a, b) => a.price - b.price);

      for (let i = 0; i < updatedAsks.length; i++) {
        if (updatedAsks[i].price <= price && matchedQty < qty) {
          const available = updatedAsks[i].quantity;
          const needed = qty - matchedQty;
          const taken = Math.min(available, needed);

          matchedQty += taken;
          updatedAsks[i].quantity -= taken;

          setTradeHistory(prev => [
            { time: now, price: updatedAsks[i].price, qty: taken, type: "BUY" },
            ...prev
          ]);
        }
      }

      // Filter out completed asks
      updatedAsks = updatedAsks.filter(a => a.quantity > 0);

      // Remaining is added to bids
      if (matchedQty < qty) {
        const remaining = qty - matchedQty;
        const bidIndex = updatedBids.findIndex(b => b.price === price);
        if (bidIndex >= 0) {
          updatedBids[bidIndex].quantity += remaining;
        } else {
          updatedBids.push({ price, quantity: remaining });
          updatedBids.sort((a, b) => b.price - a.price); // buy price descending
        }
      }
    } else {
      // SELL Order: Check bids for matching (highest bid first)
      updatedBids.sort((a, b) => b.price - a.price);

      for (let i = 0; i < updatedBids.length; i++) {
        if (updatedBids[i].price >= price && matchedQty < qty) {
          const available = updatedBids[i].quantity;
          const needed = qty - matchedQty;
          const taken = Math.min(available, needed);

          matchedQty += taken;
          updatedBids[i].quantity -= taken;

          setTradeHistory(prev => [
            { time: now, price: updatedBids[i].price, qty: taken, type: "SELL" },
            ...prev
          ]);
        }
      }

      updatedBids = updatedBids.filter(b => b.quantity > 0);

      // Remaining is added to asks
      if (matchedQty < qty) {
        const remaining = qty - matchedQty;
        const askIndex = updatedAsks.findIndex(a => a.price === price);
        if (askIndex >= 0) {
          updatedAsks[askIndex].quantity += remaining;
        } else {
          updatedAsks.push({ price, quantity: remaining });
          updatedAsks.sort((a, b) => a.price - b.price); // sell price ascending
        }
      }
    }

    setOrderBook({ bids: updatedBids, asks: updatedAsks });
    setOrderQty("10");
  };

  const activeProj = projectsData.find(p => p.id === selectedProject)!;

  return (
    <section id="projects" className="py-24 bg-zinc-950/40 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">02 / Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        {/* Project Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-zinc-900 pb-4">
          {projectsData.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedProject === project.id
                  ? "bg-zinc-900 text-white border border-zinc-800 shadow-[0_0_10px_rgba(139,92,246,0.15)]"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/40 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  project.id === "rag" ? "bg-violet-400" : project.id === "deepfake" ? "bg-red-400" : "bg-emerald-400"
                }`} />
                {project.title}
              </div>
            </button>
          ))}
        </div>

        {/* Project Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Details Column */}
          <motion.div
            key={activeProj.id + "_details"}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-violet-400">
                  {activeProj.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mt-3">{activeProj.title}</h3>
                <p className="text-zinc-500 font-mono text-xs">{activeProj.subtitle}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-mono font-bold mb-2">Problem Statement</h4>
                <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-900/40 p-4 rounded-xl border border-zinc-900/80">
                  {activeProj.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-mono font-bold mb-2">Key Features</h4>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {activeProj.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-violet-500 mt-1 font-bold">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-mono font-bold mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-4 pt-8 mt-auto border-t border-zinc-900">
              <a
                href={activeProj.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-950 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Live demo placeholder: In a deployment, this opens the running app for ${activeProj.title}. Feel free to use the interactive dashboard simulation on the right!`);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Interactive Simulation Dashboard Column */}
          <div className="lg:col-span-6 rounded-2xl border border-zinc-900 bg-zinc-950 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(0,0,0,0.4)] relative overflow-hidden min-h-[450px]">
            {/* Background Glow corresponding to category */}
            <div className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-[80px] opacity-10 pointer-events-none -z-0 ${
              selectedProject === "rag" ? "bg-violet-500" : selectedProject === "deepfake" ? "bg-red-500" : "bg-emerald-500"
            }`} />

            <div className="relative z-10 flex flex-col h-full justify-between">
              
              {/* Header inside Dashboard */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-zinc-900 border border-zinc-800">
                    <Server className="w-4 h-4 text-violet-400 animate-pulse" />
                  </div>
                  <span className="font-mono text-xs uppercase text-zinc-500 font-bold tracking-wide">
                    Architecture Simulation Sandbox
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>

              {/* RAG SIMULATOR */}
              {selectedProject === "rag" && (
                <div className="space-y-6 flex-1 flex flex-col justify-between">
                  <div className="text-xs text-zinc-400">
                    <p className="mb-4">
                      Click components on the diagram to see detail descriptions of the Flask RAG pipeline execution logic:
                    </p>

                    {/* Nodes flow */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                      {ragSteps.map((step, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveRagStep(idx)}
                          className={`p-2.5 text-left rounded-lg border font-mono text-[11px] transition-all cursor-pointer ${
                            activeRagStep === idx
                              ? "bg-violet-950/20 border-violet-500 text-white shadow-[0_0_8px_rgba(139,92,246,0.2)]"
                              : "bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:border-zinc-700"
                          }`}
                        >
                          <div className="font-bold mb-1 text-violet-400">Step {idx + 1}</div>
                          <div className="truncate font-sans font-semibold">{step.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Explanation Box */}
                  <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-900/20 flex-1 flex flex-col justify-center min-h-[120px]">
                    <AnimatePresence mode="wait">
                      {activeRagStep !== null ? (
                        <motion.div
                          key={activeRagStep}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.15 }}
                        >
                          <h5 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                            {ragSteps[activeRagStep].name}
                          </h5>
                          <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-2">
                            {ragSteps[activeRagStep].desc}
                          </p>
                        </motion.div>
                      ) : (
                        <div className="text-center text-xs text-zinc-500 font-mono flex flex-col items-center gap-2">
                          <Layers className="w-8 h-8 text-zinc-700 animate-bounce" />
                          <span>Select a workflow stage above to trace context retrieval.</span>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* DEEPFAKE SIMULATOR */}
              {selectedProject === "deepfake" && (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="text-xs text-zinc-400 leading-relaxed">
                    <p className="mb-3">
                      This CNN pipeline scans video keyframes sequentially to detect temporal and spatial facial manipulations:
                    </p>
                  </div>

                  {/* Simulator Screen */}
                  <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-900/30 flex-1 flex flex-col justify-center min-h-[160px] relative">
                    
                    {dfRunning ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                          <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin text-red-400" /> Analyzing Frame Pixels...</span>
                          <span>{dfProgress}% Completed</span>
                        </div>
                        {/* Scanning Keyframes matrix */}
                        <div className="grid grid-cols-4 gap-2">
                          {dfFrames.map(f => (
                            <div 
                              key={f.id} 
                              className={`aspect-video rounded border flex items-center justify-center text-[10px] font-mono relative overflow-hidden transition-all duration-300 ${
                                f.scan 
                                  ? f.manipulation === "detected" 
                                    ? "bg-red-950/20 border-red-500 text-red-400" 
                                    : "bg-zinc-900 border-zinc-700 text-emerald-400"
                                  : "bg-zinc-950 border-zinc-900 text-zinc-700"
                              }`}
                            >
                              F{f.id}
                              {f.scan && (
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent animate-pulse pointer-events-none" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : dfResult ? (
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center space-y-4"
                      >
                        <div className="inline-flex p-2.5 rounded-full bg-zinc-900 border border-zinc-800 mb-1">
                          {dfResult.label.includes("MANIPULATED") ? (
                            <AlertTriangle className="w-8 h-8 text-red-500 animate-bounce" />
                          ) : (
                            <ShieldCheck className="w-8 h-8 text-emerald-500" />
                          )}
                        </div>
                        
                        <div>
                          <h5 className={`font-mono text-sm font-extrabold ${dfResult.label.includes("MANIPULATED") ? "text-red-400" : "text-emerald-400"}`}>
                            {dfResult.label}
                          </h5>
                          <p className="text-[11px] text-zinc-500 mt-1">Classification completed in 2.3s</p>
                        </div>

                        {/* Progress confidence bar */}
                        <div className="max-w-xs mx-auto">
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                            <span>CNN Model Confidence</span>
                            <span>{dfResult.confidence}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${dfResult.confidence}%` }}
                              className={`h-full rounded-full ${dfResult.label.includes("MANIPULATED") ? "bg-red-500" : "bg-emerald-500"}`}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center font-mono text-xs text-zinc-500 flex flex-col items-center gap-2">
                        <Cpu className="w-10 h-10 text-zinc-700" />
                        <span>Ready to run DeepFake validation pipeline</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={runDeepfakeSimulation}
                    disabled={dfRunning}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 disabled:opacity-50 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 text-red-400" />
                    <span>{dfRunning ? "Processing inference..." : "Analyze Sample Video"}</span>
                  </button>
                </div>
              )}

              {/* STOCK ENGINE SIMULATOR */}
              {selectedProject === "stock" && (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="text-xs text-zinc-400 mb-1">
                    <p>
                      Enter a price and size below to submit an order. Matches occur if Buy Limit Price ≥ Ask, or Sell Limit Price ≤ Bid.
                    </p>
                  </div>

                  {/* Limit Order Book Visualization */}
                  <div className="grid grid-cols-2 gap-4 text-[11px] font-mono">
                    {/* Bids Column */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-zinc-500 uppercase pb-1 border-b border-zinc-900">Bids (Buy Orders)</div>
                      {orderBook.bids.map((b, idx) => (
                        <div key={idx} className="flex justify-between p-1 bg-emerald-950/10 border border-emerald-900/20 text-emerald-400 rounded">
                          <span>${b.price.toFixed(2)}</span>
                          <span>Qty: {b.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Asks Column */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-zinc-500 uppercase pb-1 border-b border-zinc-900">Asks (Sell Orders)</div>
                      {orderBook.asks.map((a, idx) => (
                        <div key={idx} className="flex justify-between p-1 bg-red-950/10 border border-red-900/20 text-red-400 rounded">
                          <span>${a.price.toFixed(2)}</span>
                          <span>Qty: {a.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Place Order Form */}
                  <form onSubmit={handlePlaceOrder} className="p-3.5 rounded-xl border border-zinc-900 bg-zinc-900/20 grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-3 space-y-1">
                      <label className="text-[9px] font-bold text-zinc-500 font-mono">SIDE</label>
                      <select 
                        value={orderSide}
                        onChange={(e) => setOrderSide(e.target.value as "BUY" | "SELL")}
                        className="w-full text-xs bg-zinc-950 border border-zinc-800 rounded p-1.5 font-mono text-zinc-200 outline-none focus:border-violet-500"
                      >
                        <option value="BUY">BUY</option>
                        <option value="SELL">SELL</option>
                      </select>
                    </div>

                    <div className="col-span-3 space-y-1">
                      <label className="text-[9px] font-bold text-zinc-500 font-mono">LIMIT PRICE</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={orderPrice}
                        onChange={(e) => setOrderPrice(e.target.value)}
                        className="w-full text-xs bg-zinc-950 border border-zinc-800 rounded p-1.5 font-mono text-zinc-200 outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="col-span-3 space-y-1">
                      <label className="text-[9px] font-bold text-zinc-500 font-mono">QUANTITY</label>
                      <input 
                        type="number" 
                        value={orderQty}
                        onChange={(e) => setOrderQty(e.target.value)}
                        className="w-full text-xs bg-zinc-950 border border-zinc-800 rounded p-1.5 font-mono text-zinc-200 outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="col-span-3">
                      <button 
                        type="submit"
                        className="w-full py-2 bg-white text-black font-semibold rounded text-[10px] uppercase hover:bg-zinc-200 transition-colors"
                      >
                        Submit
                      </button>
                    </div>
                  </form>

                  {/* Trade Log */}
                  <div className="p-2 rounded bg-zinc-950/60 border border-zinc-900 text-[10px] font-mono h-20 overflow-y-auto no-scrollbar">
                    <div className="text-[9px] font-bold text-zinc-500 uppercase pb-1 mb-1 border-b border-zinc-900">Recent Matches</div>
                    {tradeHistory.map((t, idx) => (
                      <div key={idx} className="flex justify-between text-zinc-400 py-0.5">
                        <span>{t.time}</span>
                        <span>Matched {t.qty} @ ${t.price.toFixed(2)}</span>
                        <span className={t.type === "BUY" ? "text-emerald-500" : "text-red-500"}>{t.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
