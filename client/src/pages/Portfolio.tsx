import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Briefcase, 
  Cpu, 
  GraduationCap, 
  Mail, 
  MapPin, 
  Car,
  LogOut
} from "lucide-react";
import { Overview } from "@/components/Overview";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/abstract_blue_and_emerald_geometric_glassmorphism_background.png";

type Tab = "overview" | "experience" | "skills" | "education";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const { user } = useAuth();

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12">
      {/* Hero Section */}
      <header className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src={heroBg} alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4 max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-2">
                  Mohamed Ahmed
                </h1>
                <h2 className="text-2xl md:text-3xl text-primary font-medium font-display">
                  Software Engineer | University Lecturer
                </h2>
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-slate-300 text-lg leading-relaxed max-w-2xl"
              >
                BSc IT Graduate (10 Distinctions) with dual expertise in enterprise software engineering and academic instruction. 
                Passionate about Agile methodologies, clean code, and digital transformation.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3 pt-4"
              >
                <span className="flex items-center gap-2 px-4 py-2 bg-blue-950/50 border border-blue-800 rounded-full text-sm text-blue-200 backdrop-blur-sm">
                  <MapPin className="w-4 h-4" /> Johannesburg/Benoni
                </span>
                <span className="flex items-center gap-2 px-4 py-2 bg-blue-950/50 border border-blue-800 rounded-full text-sm text-blue-200 backdrop-blur-sm hover:bg-blue-900/50 transition-colors cursor-pointer">
                  <Mail className="w-4 h-4" /> mohamedbulbulia@gmail.com
                </span>
                <span className="flex items-center gap-2 px-4 py-2 bg-emerald-950/50 border border-emerald-800 rounded-full text-sm text-emerald-200 backdrop-blur-sm">
                  <Car className="w-4 h-4" /> Code B License
                </span>
              </motion.div>
            </div>

            {/* Quick Stats Cards and User Info */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-4 w-full md:w-auto"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-5 rounded-xl text-center hover:bg-slate-800/70 transition-colors">
                  <div className="text-4xl font-bold text-accent mb-1">10</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Distinctions</div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-5 rounded-xl text-center hover:bg-slate-800/70 transition-colors">
                  <div className="text-4xl font-bold text-primary mb-1">3+</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Years Exp</div>
                </div>
              </div>
              
              {user && (
                <div className="flex items-center justify-between gap-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 px-4 py-3 rounded-xl">
                  <div className="flex items-center gap-3">
                    {user.profileImageUrl && (
                      <img 
                        src={user.profileImageUrl} 
                        alt="Profile" 
                        className="w-8 h-8 rounded-full object-cover"
                        data-testid="img-user-avatar"
                      />
                    )}
                    <span className="text-sm text-slate-300" data-testid="text-user-name">
                      {user.firstName || user.email || "User"}
                    </span>
                  </div>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-white hover:bg-slate-700"
                    data-testid="button-logout"
                  >
                    <a href="/api/logout">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </a>
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex overflow-x-auto no-scrollbar space-x-1">
            <TabButton 
              active={activeTab === "overview"} 
              onClick={() => setActiveTab("overview")} 
              icon={<LayoutDashboard className="w-4 h-4" />}
              label="Overview"
            />
            <TabButton 
              active={activeTab === "experience"} 
              onClick={() => setActiveTab("experience")} 
              icon={<Briefcase className="w-4 h-4" />}
              label="Professional Experience"
            />
            <TabButton 
              active={activeTab === "skills"} 
              onClick={() => setActiveTab("skills")} 
              icon={<Cpu className="w-4 h-4" />}
              label="Technical Skills"
            />
            <TabButton 
              active={activeTab === "education"} 
              onClick={() => setActiveTab("education")} 
              icon={<GraduationCap className="w-4 h-4" />}
              label="Education & Projects"
            />
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div key="overview" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
              <Overview />
            </motion.div>
          )}
          {activeTab === "experience" && (
            <motion.div key="experience" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
              <Experience />
            </motion.div>
          )}
          {activeTab === "skills" && (
            <motion.div key="skills" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
              <Skills />
            </motion.div>
          )}
          {activeTab === "education" && (
            <motion.div key="education" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
              <Education />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap
        ${active 
          ? "border-primary text-primary bg-blue-50/50" 
          : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
}
