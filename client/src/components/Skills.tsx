import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";

const languageData = [
  { name: 'C#', level: 90, color: 'hsl(var(--primary))' },
  { name: 'Java', level: 85, color: 'hsl(var(--accent))' },
  { name: 'SQL', level: 85, color: '#8b5cf6' }, // Purple
  { name: 'JavaScript', level: 80, color: '#f59e0b' }, // Amber
  { name: 'Python', level: 75, color: '#ec4899' }, // Pink
];

const frameworkData = [
  { name: 'AngularJS', level: 80 },
  { name: 'React', level: 75 },
  { name: '.NET Core', level: 85 },
  { name: 'Node.js', level: 70 },
  { name: 'MVC', level: 85 },
];

export function Skills() {
  return (
    <div className="space-y-8">
      <Card className="border-slate-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Technical Proficiency</CardTitle>
          <p className="text-slate-600">A breakdown of my technical stack, from programming languages to development tools.</p>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Languages Chart */}
        <Card className="border-slate-200 shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-slate-700">Programming Languages</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={languageData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#475569', fontSize: 13, fontWeight: 500 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={32}>
                  {languageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Frameworks Chart */}
        <Card className="border-slate-200 shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-slate-700">Frameworks & Architectures</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] w-full">
             <div className="space-y-6 pt-4">
               {frameworkData.map((item) => (
                 <div key={item.name} className="space-y-2">
                   <div className="flex justify-between text-sm font-medium">
                     <span className="text-slate-700">{item.name}</span>
                     <span className="text-slate-500">{item.level}%</span>
                   </div>
                   <Progress value={item.level} className="h-2.5 bg-slate-100" />
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Tools & Platforms */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkillCard 
          title="DevOps & CI/CD" 
          skills={["Jenkins", "SonarQube", "Git / SVN", "Docker", "Azure Basics"]} 
          color="blue"
        />
        <SkillCard 
          title="Databases" 
          skills={["MS SQL Server", "MySQL", "PostgreSQL", "Database Design", "Stored Procedures"]} 
          color="emerald"
        />
        <SkillCard 
          title="Tools & IDES" 
          skills={["Visual Studio", "VS Code", "Kanbanize", "Jira", "Postman"]} 
          color="slate"
        />
      </div>
    </div>
  );
}

function SkillCard({ title, skills, color }: { title: string, skills: string[], color: "blue" | "emerald" | "slate" }) {
  const colors = {
    blue: "text-blue-500",
    emerald: "text-emerald-500",
    slate: "text-slate-500"
  };

  return (
    <Card className="border-slate-200 shadow-sm bg-white hover:shadow-md transition-all">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-bold text-slate-800 uppercase tracking-wide">{title}</CardTitle>
        <div className="h-1 w-12 bg-slate-200 rounded mt-2"></div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {skills.map((skill, i) => (
            <li key={i} className="flex items-center text-sm text-slate-600">
              <span className={`mr-3 ${colors[color]} text-lg`}>•</span> 
              {skill}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
