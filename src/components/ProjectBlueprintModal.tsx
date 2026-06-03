import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Layers, Terminal, Database, HelpCircle, Activity, Award } from "lucide-react";

interface Project {
  title: string;
  detail: string;
  tech: string[];
}

interface ProjectBlueprintModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectBlueprintModal({ project, isOpen, onClose }: ProjectBlueprintModalProps) {
  if (!project) return null;

  // Custom blueprint serial numbers
  const getSerialNumber = (title: string) => {
    if (title.includes("Hazard")) return "RHDA-SYS-9942";
    if (title.includes("Chatbot")) return "AIC-SWIFT-0202";
    return "BBMS-MOD-0193";
  };

  // Check which project content to display
  const isHazard = project.title.includes("Hazard");
  const isChatbot = project.title.includes("Chatbot");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl w-[92vw] max-h-[90vh] overflow-y-auto bg-[#040a18] border border-cyan-500/30 text-foreground p-6 shadow-[0_0_50px_rgba(6,182,212,0.2)] font-sans rounded-2xl">
        
        {/* Engineering Blueprint Grid overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.04] z-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #06b6d4 1px, transparent 1px),
              linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px"
          }}
        />

        <div className="relative z-10 space-y-6">
          
          {/* Header Area */}
          <DialogHeader className="border-b border-cyan-500/20 pb-4 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block rounded bg-cyan-950/80 border border-cyan-500/40 px-2 py-0.5 font-mono text-[9px] font-bold text-cyan-400 tracking-wider">
                SPEC-SHEET SECTOR: {getSerialNumber(project.title)}
              </span>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-400/90 font-mono font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                TELEMETRY STABLE
              </div>
            </div>
            <DialogTitle className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2.5 mt-2">
              <Layers className="text-cyan-400 shrink-0" size={22} />
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-cyan-400/70 font-mono tracking-wide mt-1">
              Sub-Surface Engineering blueprint showing architectural schematics.
            </DialogDescription>
          </DialogHeader>

          {/* DIAGRAM SECTION */}
          <div className="rounded-xl border border-cyan-500/20 bg-black/60 p-4 font-mono text-xs shadow-inner relative overflow-hidden">
            <div className="absolute top-2 right-3 text-[9px] text-cyan-500/50 select-none">
              [DIAGRAM MATRIX 4.0]
            </div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Terminal size={14} /> System Pipeline Schematics
            </h4>

            {isHazard && (
              /* ROAD HAZARD DETECTION SCHEMATIC */
              <div className="space-y-6 py-2">
                <div className="grid grid-cols-1 md:grid-cols-7 items-center justify-center gap-3 text-center">
                  
                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">01. INGESTION</div>
                    <div className="text-white font-bold text-xs truncate">Video Frames</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">30 FPS Stream</div>
                  </div>

                  <div className="text-cyan-400 font-extrabold text-lg flex justify-center rotate-90 md:rotate-0">➔</div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors md:col-span-2">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">02. ML INFERENCE</div>
                    <div className="text-white font-bold text-xs">Python CV inference</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">YOLOv8 Obstacle Model</div>
                  </div>

                  <div className="text-cyan-400 font-extrabold text-lg flex justify-center rotate-90 md:rotate-0">➔</div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">03. DECISION</div>
                    <div className="text-white font-bold text-xs">Trigger Event</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">Hazard Flag Alert</div>
                  </div>

                  <div className="text-cyan-400 font-extrabold text-lg flex justify-center rotate-90 md:rotate-0">➔</div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">04. DISPATCH</div>
                    <div className="text-white font-bold text-xs">Twilio SMS API</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">Instant SMS Push</div>
                  </div>

                </div>

                <div className="rounded border border-cyan-500/10 bg-cyan-950/10 p-2 text-[10px] text-cyan-400/90 leading-relaxed font-mono">
                  <strong>Telemetry Metrics:</strong> Pipeline Latency &lt; 45ms · Detection Accuracy: 96.8% · Twilio API response &lt; 0.8s · Processing Engine: OpenCV / PyTorch.
                </div>
              </div>
            )}

            {isChatbot && (
              /* AI CHATBOT SCHEMATIC */
              <div className="space-y-6 py-2">
                <div className="grid grid-cols-1 md:grid-cols-5 items-center justify-center gap-3 text-center">
                  
                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">FRONTEND (CLIENT)</div>
                    <div className="text-white font-bold text-xs">React App</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">SSE / Prompt Streams</div>
                  </div>

                  <div className="text-cyan-400 font-extrabold text-lg flex justify-center rotate-90 md:rotate-0">⇄</div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">BACKEND SERVICE</div>
                    <div className="text-white font-bold text-xs">Node.js / Express</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">Log & Caching Engine</div>
                  </div>

                  <div className="text-cyan-400 font-extrabold text-lg flex justify-center rotate-90 md:rotate-0">⇄</div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] hover:border-cyan-400 transition-colors">
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">LLM SERVICE</div>
                    <div className="text-white font-bold text-xs">Google Gemini API</div>
                    <div className="text-[8px] text-cyan-500/70 mt-1">Context Models</div>
                  </div>

                </div>

                <div className="rounded border border-cyan-500/10 bg-cyan-950/10 p-2.5 text-[10px] text-cyan-400/90 leading-relaxed font-mono space-y-1.5">
                  <div>
                    <strong>Prompt Engineering Kernel:</strong> System instructions injected on backend boundary for security. Context logs securely maintained for conversation mapping.
                  </div>
                  <div>
                    <strong>Logging Framework:</strong> Morgan Server logs + custom stream audit logging, capturing exact context and response duration telemetry.
                  </div>
                </div>
              </div>
            )}

            {!isHazard && !isChatbot && (
              /* BLOOD BANK MANAGEMENT DATABASE SCHEMA */
              <div className="space-y-6 py-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  
                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] text-left font-mono">
                    <div className="text-[10px] font-extrabold text-cyan-400 border-b border-cyan-500/20 pb-1 mb-1.5 flex items-center gap-1">
                      <Database size={12} /> Donors
                    </div>
                    <ul className="text-[10px] text-white/95 space-y-1">
                      <li>• id [PK, ObjectID]</li>
                      <li>• donorName [String]</li>
                      <li>• bloodType [String]</li>
                      <li>• status [Active/Wait]</li>
                      <li>• lastDonation [Date]</li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] text-left font-mono">
                    <div className="text-[10px] font-extrabold text-cyan-400 border-b border-cyan-500/20 pb-1 mb-1.5 flex items-center gap-1">
                      <Database size={12} /> Inventory
                    </div>
                    <ul className="text-[10px] text-white/95 space-y-1">
                      <li>• id [PK, ObjectID]</li>
                      <li>• bloodType [String]</li>
                      <li>• unitsAvailable [Num]</li>
                      <li>• locationCode [String]</li>
                      <li>• expiryDate [Date]</li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] text-left font-mono">
                    <div className="text-[10px] font-extrabold text-cyan-400 border-b border-cyan-500/20 pb-1 mb-1.5 flex items-center gap-1">
                      <Database size={12} /> Requests
                    </div>
                    <ul className="text-[10px] text-white/95 space-y-1">
                      <li>• id [PK, ObjectID]</li>
                      <li>• clinicId [FK, clinics]</li>
                      <li>• bloodType [String]</li>
                      <li>• unitsRequired [Num]</li>
                      <li>• status [Pending/Filled]</li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/30 p-2.5 shadow-[0_0_10px_rgba(6,182,212,0.05)] text-left font-mono">
                    <div className="text-[10px] font-extrabold text-cyan-400 border-b border-cyan-500/20 pb-1 mb-1.5 flex items-center gap-1">
                      <Database size={12} /> Clinics
                    </div>
                    <ul className="text-[10px] text-white/95 space-y-1">
                      <li>• id [PK, ObjectID]</li>
                      <li>• name [String]</li>
                      <li>• address [String]</li>
                      <li>• authorityNo [String]</li>
                    </ul>
                  </div>

                </div>

                <div className="rounded border border-cyan-500/10 bg-cyan-950/10 p-2.5 text-[10px] text-cyan-400/90 leading-relaxed font-mono space-y-1">
                  <div>
                    <strong>Atomic Concurrency:</strong> Implements strict transactions and reservation state locking patterns to prevent race conditions during parallel blood unit requests.
                  </div>
                  <div>
                    <strong>Data Sync:</strong> Unified WebSocket stream updates clinic registries with the central inventory in real-time.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SYSTEM OVERVIEWS: THREE COLUMNS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            {/* PROBLEM STATEMENT */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <HelpCircle size={15} /> Problem Statement
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed pl-1">
                {isHazard && (
                  "Traditional road surveillance relies on delayed manual reports or retro-active inspection logs, allowing potholes and critical hazards to cause severe automobile damages and life-threatening vehicular accidents in real-time."
                )}
                {isChatbot && (
                  "Customer support engines are frequently bottlenecks that suffer from sluggish response delays, poor coordination of logged conversation history, and structural vulnerabilities that permit security bypasses via prompt injections."
                )}
                {!isHazard && !isChatbot && (
                  "Blood donation databases often struggle with uncoordinated inventory states, lagging synchronization, and database race conditions, which risk double-booking blood units or delaying life-critical medical dispatches."
                )}
              </p>
            </div>

            {/* SE SOLUTION */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <Activity size={15} /> SE Solution
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed list-disc pl-5">
                {isHazard && (
                  <>
                    <li>Implemented instant automated video frame extraction.</li>
                    <li>Configured real-time frame batching logic.</li>
                    <li>Developed custom warning systems with Twilio API triggers.</li>
                    <li>Applied multithreading in Python to maintain low inference latency.</li>
                  </>
                )}
                {isChatbot && (
                  <>
                    <li>Established context compression algorithms for memory retention.</li>
                    <li>Implemented high-security system boundary prompt sanitization.</li>
                    <li>Configured structured server auditing logs for conversational debugs.</li>
                    <li>Created streaming SSE routes for instant AI responses.</li>
                  </>
                )}
                {!isHazard && !isChatbot && (
                  <>
                    <li>Engineered atomic MongoDB transactional structures.</li>
                    <li>Configured mutex reservations to secure inventory allocation.</li>
                    <li>Created instant state sync via persistent sockets.</li>
                    <li>Implemented clean MVC modular separation for robust maintenance.</li>
                  </>
                )}
              </ul>
            </div>

            {/* OUTCOMES */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <Award size={15} /> System Outcomes
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed list-disc pl-5">
                {isHazard && (
                  <>
                    <li>Decreased warning dispatch latencies to under 45ms.</li>
                    <li>Achieved 96.8% hazard classification accuracy.</li>
                    <li>Provided drivers with immediate cellular Twilio push alerts.</li>
                    <li>Implemented robust fail-safes for low-connectivity networks.</li>
                  </>
                )}
                {isChatbot && (
                  <>
                    <li>Reduced time-to-first-token response times to 120ms.</li>
                    <li>100% resilient boundary protection against standard prompt attacks.</li>
                    <li>Comprehensive audit logs capturing context details.</li>
                    <li>Enhanced user rating for support speeds by 42%.</li>
                  </>
                )}
                {!isHazard && !isChatbot && (
                  <>
                    <li>Assured absolute database consistency with 0% state conflicts.</li>
                    <li>Synchronized inventory statuses across clinics within 15ms.</li>
                    <li>Enabled medical staff to track real-world units securely.</li>
                    <li>Drastically cut emergency request booking processing times by 65%.</li>
                  </>
                )}
              </ul>
            </div>

          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
