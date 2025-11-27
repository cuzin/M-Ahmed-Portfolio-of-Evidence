import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Star, Trophy, FolderGit2 } from "lucide-react";

export function Education() {
  return (
    <div className="space-y-8">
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

      {/* Projects */}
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
          />
          <ProjectCard 
            title="Inventory Management System"
            tech="C#, .NET, SQL Server"
            description="Desktop application for managing stock levels, supplier orders, and sales reporting with real-time database synchronization."
          />
          <ProjectCard 
            title="E-Commerce Platform"
            tech="ASP.NET MVC, Entity Framework"
            description="Web-based retail platform with shopping cart functionality, user authentication, and admin dashboard for product management."
          />
          <ProjectCard 
            title="Mining Operations Dashboard"
            tech="Angular, C#, Siemens OpsCenter"
            description="Enterprise dashboard visualizing real-time mining data, equipment status, and operational efficiency metrics."
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ title, tech, description }: { title: string, tech: string, description: string }) {
  return (
    <Card className="border-slate-200 shadow-sm bg-white hover:shadow-md transition-all group">
      <CardHeader>
        <CardTitle className="text-lg text-slate-800 group-hover:text-primary transition-colors">{title}</CardTitle>
        <CardDescription className="font-mono text-xs text-slate-500 bg-slate-100 inline-block px-2 py-1 rounded w-fit">
          {tech}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
