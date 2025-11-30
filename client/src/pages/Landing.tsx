import { motion } from "framer-motion";
import { LogIn, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/abstract_blue_and_emerald_geometric_glassmorphism_background.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="absolute inset-0 z-0 opacity-40">
        <img src={heroBg} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
      </div>
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
              <User className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Welcome to the Portfolio
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            Sign in to view the complete professional portfolio, including experience, skills, and education details.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-6 gap-3"
              data-testid="button-login"
            >
              <a href="/api/login">
                <LogIn className="w-5 h-5" />
                Sign In
              </a>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400"
          >
            <Shield className="w-4 h-4" />
            <span>Secure authentication powered by Replit</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
