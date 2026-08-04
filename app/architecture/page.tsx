"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  ArrowLeft, 
  Workflow, 
  Play, 
  Pause, 
  RotateCcw, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  FileText, 
  Layers, 
  Server, 
  Activity, 
  CheckCircle2, 
  ExternalLink,
  Code2,
  Maximize2,
  Clock,
  HardDrive
} from "lucide-react";

interface SwimlaneNode {
  id: string;
  title: string;
  swimlane: "user" | "gateway" | "engine" | "security" | "database";
  swimlaneName: string;
  icon: any;
  endpoint?: string;
  payload?: string;
  response?: string;
  detail: string;
  log: string;
}

interface ArchitectureWorkflow {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  client: string;
  metrics: {
    latency: string;
    throughput: string;
    security: string;
    uptime: string;
  };
  nodes: SwimlaneNode[];
}

export default function ArchitecturePage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>("simad");
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Synchronize theme with HTML data-theme attribute
  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute("data-theme") as "light" | "dark";
    if (currentTheme) setTheme(currentTheme);
  }, []);

  const workflows: Record<string, ArchitectureWorkflow> = {
    simad: {
      id: "simad",
      title: "SIMAD - Enterprise Digital Archiving & PDF Miner Architecture",
      subtitle: "Arsitektur Sistem Manajemen Arsip Lembaga LPDB-KUMKM dengan Ekstraksi Teks PDF & Audit Logs Terenkripsi SHA-256",
      badge: "LPDB-KUMKM Internship Project",
      client: "Lembaga Pengelola Dana Bergulir KUMKM",
      metrics: {
        latency: "38ms avg",
        throughput: "1,200 docs/hr",
        security: "SHA-256 / AES-256",
        uptime: "99.98%"
      },
      nodes: [
        {
          id: "step-1",
          title: "Scan & Drag Document PDF",
          swimlane: "user",
          swimlaneName: "User & Client Layer",
          icon: FileText,
          endpoint: "POST /api/v1/simad/archive/upload",
          payload: "{\n  \"fileName\": \"BAST_LPDB_2026_089.pdf\",\n  \"fileSize\": 2485920,\n  \"mimeType\": \"application/pdf\",\n  \"uploaderId\": \"USR-LPDB-104\"\n}",
          response: "{\n  \"status\": \"ACCEPTED\",\n  \"uploadId\": \"UPL-9821-X\",\n  \"timestamp\": \"2026-07-23T07:44:00Z\"\n}",
          detail: "Pengguna mengunggah dokumen arsip fisik hasil pemindaian melalui antarmuka web SIMAD berbasis React.js.",
          log: "CLIENT: Multipart upload binary stream initiated for BAST_LPDB_2026_089.pdf (2.4MB)"
        },
        {
          id: "step-2",
          title: "API Gateway & Payload Validation",
          swimlane: "gateway",
          swimlaneName: "API Gateway & Microservices",
          icon: Server,
          endpoint: "GATEWAY /middleware/validate-token",
          payload: "{\n  \"authToken\": \"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...\",\n  \"scope\": \"archive:write\"\n}",
          response: "{\n  \"valid\": true,\n  \"permissions\": [\"READ\", \"WRITE\", \"AUDIT\"],\n  \"rateLimitRemaining\": 4998\n}",
          detail: "API Gateway memeriksa autentikasi token JWT, hak akses divisi LPDB, serta membatasi rate limiting.",
          log: "GATEWAY: Token validated successfully. Proxying request to Node.js Archiving Engine."
        },
        {
          id: "step-3",
          title: "PDF Text & Metadata Extraction Engine",
          swimlane: "engine",
          swimlaneName: "Core Processing Engine",
          icon: Cpu,
          endpoint: "WORKER /engine/pdf-miner/extract",
          payload: "{\n  \"streamUri\": \"s3://lpdb-archive/temp/UPL-9821-X.pdf\",\n  \"extractOcr\": true,\n  \"targetFields\": [\"nomorBAST\", \"tanggalTerbit\", \"pihakTerkait\", \"nominalDana\"]\n}",
          response: "{\n  \"extracted\": true,\n  \"metadata\": {\n    \"nomorBAST\": \"BAST/2026/LPDB/089\",\n    \"tanggalTerbit\": \"2026-03-15\",\n    \"nominalDana\": 15000000000\n  }\n}",
          detail: "Modul Node.js PDF Miner membaca buffer dokumen, mengekstrak nomor BAST, tanggal terbit, dan indeks teks untuk pencarian instan.",
          log: "ENGINE: PDF_Miner extracted 18 metadata attributes & 14,200 text tokens in 24ms."
        },
        {
          id: "step-4",
          title: "SHA-256 Audit Log Encryption",
          swimlane: "security",
          swimlaneName: "Security & Encryption Layer",
          icon: Lock,
          endpoint: "SECURITY /crypto/audit-hash",
          payload: "{\n  \"documentHash\": \"SHA256(BAST_LPDB_2026_089.pdf)\",\n  \"action\": \"ARCHIVE_CREATE\",\n  \"actorId\": \"USR-LPDB-104\",\n  \"ipAddress\": \"10.2.14.88\"\n}",
          response: "{\n  \"auditLogId\": \"AUDIT-77821-SEC\",\n  \"hashValue\": \"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\",\n  \"signatureVerified\": true\n}",
          detail: "Engine Keamanan melakukan enkripsi SHA-256 pada isi berkas dan mengunci jejak aktivitas pengunggah untuk kepatuhan audit lembaga.",
          log: "SECURITY: Encrypted SHA-256 audit record appended to immutable ledger."
        },
        {
          id: "step-5",
          title: "Relational Persistence & Instant Search Index",
          swimlane: "database",
          swimlaneName: "Database & Storage Layer",
          icon: Database,
          endpoint: "DB /mysql/transaction/commit",
          payload: "INSERT INTO archive_documents (id, nomor_bast, file_path, audit_hash) VALUES ('DOC-9821', 'BAST/2026/LPDB/089', '/storage/2026/03/DOC-9821.pdf', 'e3b0c44298...');",
          response: "Query OK, 1 row affected (0.003 sec)",
          detail: "Database MySQL menyimpan relasi data arsip, sementara indeks teks penuh (*Full-Text Index*) diperbarui untuk pencarian <10ms.",
          log: "DATABASE: MySQL transaction committed. Elastic Index synchronized. BAST hand-over ready."
        }
      ]
    },
    glowpos: {
      id: "glowpos",
      title: "GlowPOS - Commercial Salon POS & Multi-Branch Architecture",
      subtitle: "Arsitektur Sistem Point of Sale Komersial dengan Pencatatan Kasir Real-time, Formulasi Komisi Stylist, & Prisma ORM",
      badge: "Commercial POS Project",
      client: "Zavilum Commercial POS & Salon Clients",
      metrics: {
        latency: "22ms avg",
        throughput: "500 tx/min",
        security: "JWT / TLS 1.3",
        uptime: "99.99%"
      },
      nodes: [
        {
          id: "g-1",
          title: "Select Treatment & Stylist Pelaksana",
          swimlane: "user",
          swimlaneName: "User & Client Layer",
          icon: Layers,
          endpoint: "POST /api/v1/pos/cart/add",
          payload: "{\n  \"branchId\": \"BR-JAKSEL-01\",\n  \"treatmentId\": \"TRT-HAIR-REBOND\",\n  \"stylistId\": \"STF-SARAH-04\",\n  \"price\": 450000\n}",
          response: "{\n  \"cartId\": \"CRT-9910\",\n  \"itemCount\": 1,\n  \"subtotal\": 450000\n}",
          detail: "Kasir salon mendaftarkan layanan kecantikan dan memilih stylist/kapster pelaksana melalui aplikasi Nuxt 3.",
          log: "CLIENT: Item TRT-HAIR-REBOND assigned to Stylist STF-SARAH-04."
        },
        {
          id: "g-2",
          title: "Commission & Voucher Engine",
          swimlane: "engine",
          swimlaneName: "Core Processing Engine",
          icon: Cpu,
          endpoint: "WORKER /engine/commission/evaluate",
          payload: "{\n  \"stylistId\": \"STF-SARAH-04\",\n  \"treatmentPrice\": 450000,\n  \"tierCommissionRate\": 0.35\n}",
          response: "{\n  \"stylistShare\": 157500,\n  \"salonShare\": 292500,\n  \"autoCalculated\": true\n}",
          detail: "Modul backend menghitung secara otomatis komisi stylist sebesar 35% tanpa risiko kesalahan hitung manual.",
          log: "ENGINE: Evaluated commission: Rp 157.500 allocated to Stylist STF-SARAH-04."
        },
        {
          id: "g-3",
          title: "Payment Gateway Settle & QRIS",
          swimlane: "gateway",
          swimlaneName: "API Gateway & Microservices",
          icon: Server,
          endpoint: "POST /api/v1/payment/qris/settle",
          payload: "{\n  \"transactionId\": \"TX-GLOW-8820\",\n  \"amount\": 450000,\n  \"paymentMethod\": \"QRIS_BCA\"\n}",
          response: "{\n  \"status\": \"SUCCESS\",\n  \"settlementTime\": \"2026-07-23T07:44:02Z\"\n}",
          detail: "Pembayaran diproses via gateway pembayaran QRIS dengan konfirmasi instan.",
          log: "GATEWAY: QRIS Settlement confirmed by Bank Gateway."
        },
        {
          id: "g-4",
          title: "Prisma ORM & PostgreSQL Stock Deduct",
          swimlane: "database",
          swimlaneName: "Database & Storage Layer",
          icon: Database,
          endpoint: "DB /prisma/inventory/decrement",
          payload: "prisma.inventory.update({\n  where: { itemId: 'SUPPLY-KERATIN-BOTTLE' },\n  data: { stock: { decrement: 1 } }\n});",
          response: "{\n  \"itemId\": \"SUPPLY-KERATIN-BOTTLE\",\n  \"remainingStock\": 42\n}",
          detail: "Prisma ORM memperbarui stok bahan salon di database PostgreSQL dan mengirim laporan real-time ke dashboard owner.",
          log: "DATABASE: PostgreSQL stock updated. Real-time owner notification dispatched."
        }
      ]
    }
  };

  const currentWorkflow = workflows[activeWorkflowId];
  const activeNode = activeNodeId 
    ? currentWorkflow.nodes.find(n => n.id === activeNodeId) ?? currentWorkflow.nodes[currentStepIdx]
    : currentWorkflow.nodes[currentStepIdx];

  // Auto Simulation Effect
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setCurrentStepIdx((prev) => {
        if (prev >= currentWorkflow.nodes.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [isSimulating, currentWorkflow]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
      
      {/* --- TOP ARCHITECTURE HEADER NAVBAR --- */}
      <header className="sticky top-0 z-50 bg-[var(--card)]/90 backdrop-blur-md border-b border-[var(--line)] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[var(--ink-soft)] hover:text-[var(--purple)] transition-colors px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)]"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Portofolio Utama
            </Link>
            <div className="h-4 w-[1px] bg-[var(--line)] hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <Workflow className="w-5 h-5 text-[var(--purple)]" />
              <span className="text-sm font-extrabold text-[var(--ink)]">Enterprise Systems Architecture</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 rounded-full text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> BPMN 2.0 Certified Standard
            </span>
          </div>
        </div>
      </header>

      {/* --- MAIN HERO & PRESET SELECTOR --- */}
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        
        {/* Title Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--line)]">
          <div>
            <div className="eyebrow mb-2">ENTERPRISE SYSTEM ARCHITECTURE ENGINE</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              BPMN 2.0 <span className="text-[var(--purple)]">Live System Simulator</span>.
            </h1>
            <p className="text-sm text-[var(--ink-soft)] max-w-2xl mt-2 leading-relaxed">
              Selamat datang di studio arsitektur sistem enterprise Zacky Farel Muhammad. Di halaman khusus ini, Anda dapat menjalankan simulasi alur mikroservis, ekstraksi data, dan enkripsi log secara real-time.
            </p>
          </div>

          {/* Workflow Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {Object.values(workflows).map((wf) => (
              <button
                key={wf.id}
                onClick={() => {
                  setActiveWorkflowId(wf.id);
                  setCurrentStepIdx(0);
                  setActiveNodeId(null);
                  setIsSimulating(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all border ${
                  activeWorkflowId === wf.id
                    ? "bg-[var(--purple)] text-white border-[var(--purple)] shadow-lg shadow-purple-500/20 scale-[1.02]"
                    : "bg-[var(--card)] text-[var(--ink-soft)] border-[var(--line)] hover:border-[var(--purple)]"
                }`}
              >
                {wf.title.split(" - ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* --- SYSTEM PERFORMANCE METRICS DASHBOARD --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-[var(--purple)]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-soft)] font-bold uppercase tracking-wider block">Average Latency</span>
              <strong className="text-sm font-extrabold text-[var(--ink)]">{currentWorkflow.metrics.latency}</strong>
            </div>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-soft)] font-bold uppercase tracking-wider block">Throughput Capacity</span>
              <strong className="text-sm font-extrabold text-[var(--ink)]">{currentWorkflow.metrics.throughput}</strong>
            </div>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-soft)] font-bold uppercase tracking-wider block">Encryption Standard</span>
              <strong className="text-sm font-extrabold text-[var(--ink)]">{currentWorkflow.metrics.security}</strong>
            </div>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-soft)] font-bold uppercase tracking-wider block">SLA Availability</span>
              <strong className="text-sm font-extrabold text-[var(--ink)]">{currentWorkflow.metrics.uptime}</strong>
            </div>
          </div>
        </div>

        {/* --- MAIN INTERACTIVE SIMULATOR CANVAS GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Multi-Swimlane BPMN Canvas (8 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 bg-[var(--card)] border border-[var(--line)] rounded-3xl shadow-xl space-y-6">
              
              {/* Canvas Control Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[var(--purple)] tracking-wider block">
                    {currentWorkflow.badge}
                  </span>
                  <h2 className="text-base font-extrabold text-[var(--ink)]">{currentWorkflow.title}</h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsSimulating(!isSimulating)}
                    className="btn btn-primary text-xs py-2 px-4 shadow-md"
                  >
                    {isSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isSimulating ? "Pause Flow" : "Simulate Flow"}</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentStepIdx(0);
                      setActiveNodeId(null);
                      setIsSimulating(false);
                    }}
                    className="btn btn-outline text-xs py-2 px-3"
                    title="Reset Simulation"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* BPMN Interactive Swimlane Nodes */}
              <div className="space-y-4">
                {currentWorkflow.nodes.map((node, i) => {
                  const NodeIcon = node.icon;
                  const isActive = currentStepIdx === i || activeNodeId === node.id;
                  const isCompleted = currentStepIdx > i;

                  return (
                    <motion.div
                      key={node.id}
                      onClick={() => {
                        setCurrentStepIdx(i);
                        setActiveNodeId(node.id);
                        setIsSimulating(false);
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                        isActive
                          ? "bg-[var(--card)] border-[var(--purple)] shadow-xl shadow-purple-500/15 ring-2 ring-[var(--purple)]/30 scale-[1.01]"
                          : isCompleted
                          ? "bg-[var(--bg-soft)] border-emerald-500/30"
                          : "bg-[var(--card)] border-[var(--line)] hover:border-[var(--purple)]/40"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2.5 rounded-xl flex-none ${
                          isActive 
                            ? "bg-[var(--purple)] text-white" 
                            : isCompleted 
                            ? "bg-emerald-500 text-white" 
                            : "bg-[var(--bg-soft)] text-[var(--ink-soft)]"
                        }`}>
                          <NodeIcon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-soft)] text-[var(--purple)] border border-[var(--line)]">
                              {node.swimlaneName}
                            </span>
                            {isCompleted && (
                              <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Executed
                              </span>
                            )}
                            {isActive && (
                              <span className="text-[10px] font-bold text-[var(--purple)] flex items-center gap-1">
                                <Activity className="w-3.5 h-3.5 animate-spin" /> Active Step
                              </span>
                            )}
                          </div>

                          <h3 className="text-xs sm:text-sm font-extrabold text-[var(--ink)]">{node.title}</h3>
                          <p className="text-xs text-[var(--ink-soft)] mt-1 leading-relaxed">{node.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Developer Terminal Execution Log Box */}
              <div className="bg-[#090d16] text-[#38edf8] rounded-2xl p-4 font-mono text-xs border border-slate-800 space-y-2 shadow-inner">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> System Execution Terminal
                  </span>
                  <span>Cluster Status: HEALTHY</span>
                </div>
                <div className="space-y-1 max-h-36 overflow-y-auto">
                  <div className="text-emerald-400">&gt; WORKFLOW_ENGINE: Initialized {currentWorkflow.id.toUpperCase()}</div>
                  {currentWorkflow.nodes.slice(0, currentStepIdx + 1).map((n, idx) => (
                    <div key={idx} className="text-cyan-300">
                      &gt; {n.log}
                    </div>
                  ))}
                  {isSimulating && (
                    <div className="text-purple-400 animate-pulse">&gt; Processing next microservice step...</div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Deep-Dive Inspector Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[var(--card)] border border-[var(--line)] rounded-3xl shadow-xl sticky top-24 space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-[var(--line)]">
                <Code2 className="w-4 h-4 text-[var(--purple)]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink)]">
                  Node Inspector & Microservice Payload
                </h3>
              </div>

              {/* Active Node Metadata */}
              <div>
                <span className="text-[10px] font-bold uppercase text-[var(--purple)] block mb-1">Target Endpoint</span>
                <div className="p-2.5 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl text-xs font-mono font-bold text-[var(--ink)] flex items-center justify-between">
                  <span>{activeNode.endpoint}</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">200 OK</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-[var(--purple)] block mb-1">Request Payload (JSON)</span>
                <pre className="p-3 bg-[#090d16] text-[#38edf8] rounded-xl text-[11px] font-mono overflow-x-auto border border-slate-800 leading-normal">
                  {activeNode.payload}
                </pre>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-[var(--purple)] block mb-1">Microservice Response Payload</span>
                <pre className="p-3 bg-[#090d16] text-emerald-400 rounded-xl text-[11px] font-mono overflow-x-auto border border-slate-800 leading-normal">
                  {activeNode.response}
                </pre>
              </div>

              <div className="p-3.5 bg-purple-500/10 border border-purple-500/20 rounded-xl text-xs text-[var(--purple)] font-semibold leading-relaxed">
                💡 <strong>Architectural Note:</strong> Node ini mengisolasi proses berat di tingkat worker thread terpisah guna menjaga performa responsif antarmuka pengguna.
              </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
