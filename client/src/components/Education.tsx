import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Star, Trophy, FolderGit2, ExternalLink, Github, Award, FileCheck } from "lucide-react";

export function Education() {
  return (
    <div className="space-y-10">
      {/* Education Hero */}
      <Card className="border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary rounded-full opacity-20 blur-3xl"></div>
        <CardContent className="p-8 md:p-10 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border-emerald-500/50">2018 - 2020</Badge>
              <h2 className="text-3xl font-display font-bold mb-2">Bachelor of Science in Information Technology</h2>
              <p className="text-slate-300 text-lg">Eduvos (Formerly Pearson Institute of Higher Education)</p>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
              <div className="text-5xl font-bold text-accent mb-1">10</div>
              <div className="text-sm font-medium text-slate-300 uppercase tracking-wider">Distinctions</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Distinctions Grid */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> 
          Academic Distinctions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            "Software Engineering", "Programming Logic", "Database Design", "Internet Programming",
            "Data Science", "Information Systems", "IT Project Management", "Systems Analysis",
            "Cloud Computing", "Mobile Dev"
          ].map((subject, i) => (
            <div key={i} className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm text-center hover:border-primary/50 transition-colors group">
              <div className="text-sm font-semibold text-slate-700 group-hover:text-primary transition-colors">{subject}</div>
              <div className="text-xs text-slate-400 mt-1">Distinction</div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificates Section */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-600" /> 
          Professional Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CertificateCard 
            title="Microsoft Azure Fundamentals"
            issuer="Microsoft"
            date="2023"
            credentialId="AZ-900"
            verifyUrl="https://learn.microsoft.com/en-us/credentials/"
            color="blue"
          />
          <CertificateCard 
            title="Agile & Scrum Fundamentals"
            issuer="LinkedIn Learning"
            date="2022"
            credentialId="AGILE-2022"
            verifyUrl="https://www.linkedin.com/learning/"
            color="emerald"
          />
          <CertificateCard 
            title="C# Programming Specialist"
            issuer="Eduvos"
            date="2020"
            credentialId="CSHARP-SPEC"
            verifyUrl="#"
            color="purple"
          />
          <CertificateCard 
            title="Database Administration"
            issuer="Eduvos"
            date="2020"
            credentialId="DBA-2020"
            verifyUrl="#"
            color="amber"
          />
          <CertificateCard 
            title="Web Development Fundamentals"
            issuer="Coursera"
            date="2021"
            credentialId="WEB-DEV-101"
            verifyUrl="https://www.coursera.org/"
            color="pink"
          />
          <CertificateCard 
            title="DevOps Essentials"
            issuer="LinkedIn Learning"
            date="2022"
            credentialId="DEVOPS-ESS"
            verifyUrl="https://www.linkedin.com/learning/"
            color="slate"
          />
        </div>
      </div>

      {/* Projects with Links */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-blue-600" /> 
          Key Academic & Personal Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard 
            title="Online Banking App (Android)"
            tech="Java, Android Studio, Firebase"
            description="A fully functional mobile banking application featuring secure login, fund transfers between accounts, and transaction history tracking."
            githubUrl="https://github.com/mohamedbulbulia"
            liveUrl="#"
          />
          <ProjectCard 
            title="Inventory Management System"
            tech="C#, .NET, SQL Server"
            description="Desktop application for managing stock levels, supplier orders, and sales reporting with real-time database synchronization."
            githubUrl="https://github.com/mohamedbulbulia"
            liveUrl="#"
          />
          <ProjectCard 
            title="E-Commerce Platform"
            tech="ASP.NET MVC, Entity Framework"
            description="Web-based retail platform with shopping cart functionality, user authentication, and admin dashboard for product management."
            githubUrl="https://github.com/mohamedbulbulia"
            liveUrl="#"
          />
          <ProjectCard 
            title="Mining Operations Dashboard"
            tech="Angular, C#, Siemens OpsCenter"
            description="Enterprise dashboard visualizing real-time mining data, equipment status, and operational efficiency metrics."
            githubUrl="#"
            liveUrl="#"
            isPrivate={true}
          />
        </div>
      </div>
    </div>
  );
}

interface CertificateCardProps {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  color: "blue" | "emerald" | "purple" | "amber" | "pink" | "slate";
}

function CertificateCard({ title, issuer, date, credentialId, verifyUrl, color }: CertificateCardProps) {
  const colorStyles = {
    blue: { bg: "bg-blue-50", border: "border-blue-200", accent: "text-blue-600", badge: "bg-blue-100 text-blue-700" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-200", accent: "text-emerald-600", badge: "bg-emerald-100 text-emerald-700" },
    purple: { bg: "bg-purple-50", border: "border-purple-200", accent: "text-purple-600", badge: "bg-purple-100 text-purple-700" },
    amber: { bg: "bg-amber-50", border: "border-amber-200", accent: "text-amber-600", badge: "bg-amber-100 text-amber-700" },
    pink: { bg: "bg-pink-50", border: "border-pink-200", accent: "text-pink-600", badge: "bg-pink-100 text-pink-700" },
    slate: { bg: "bg-slate-50", border: "border-slate-200", accent: "text-slate-600", badge: "bg-slate-100 text-slate-700" },
  };

  const theme = colorStyles[color];

  return (
    <Card className={`${theme.bg} ${theme.border} shadow-sm hover:shadow-md transition-all group`}>
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${theme.badge} flex items-center justify-center`}>
            <FileCheck className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-bold text-slate-800 mb-1 truncate">{title}</h4>
            <p className={`text-sm font-medium ${theme.accent} mb-2`}>{issuer}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Issued: {date}</span>
              <span className="text-slate-300">•</span>
              <span className="font-mono">{credentialId}</span>
            </div>
          </div>
        </div>
        {verifyUrl !== "#" && (
          <a 
            href={verifyUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 mt-4 text-sm font-medium ${theme.accent} hover:underline`}
            data-testid={`link-verify-${credentialId}`}
          >
            Verify Credential <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </CardContent>
    </Card>
  );
}

interface ProjectCardProps {
  title: string;
  tech: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
}

function ProjectCard({ title, tech, description, githubUrl, liveUrl, isPrivate }: ProjectCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm bg-white hover:shadow-md transition-all group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg text-slate-800 group-hover:text-primary transition-colors">{title}</CardTitle>
            <CardDescription className="font-mono text-xs text-slate-500 bg-slate-100 inline-block px-2 py-1 rounded w-fit mt-2">
              {tech}
            </CardDescription>
          </div>
          {isPrivate && (
            <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-500">
              Private
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-3 pt-2">
          {githubUrl && githubUrl !== "#" && (
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              data-testid={`link-github-${title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <Github className="w-4 h-4" /> View Code
            </a>
          )}
          {liveUrl && liveUrl !== "#" && (
            <a 
              href={liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
              data-testid={`link-live-${title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
          {(!githubUrl || githubUrl === "#") && (!liveUrl || liveUrl === "#") && (
            <span className="text-xs text-slate-400 italic">Project materials available upon request</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
