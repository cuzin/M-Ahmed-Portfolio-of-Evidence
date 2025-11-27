import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from "recharts";
import { motion } from "framer-motion";
import { CheckCircle2, Lightbulb, TrendingUp, Award } from "lucide-react";

const competencyData = [
  { subject: 'Backend Eng', A: 90, fullMark: 100 },
  { subject: 'Frontend Dev', A: 85, fullMark: 100 },
  { subject: 'Agile/Scrum', A: 85, fullMark: 100 },
  { subject: 'Teaching', A: 95, fullMark: 100 },
  { subject: 'DevOps', A: 70, fullMark: 100 },
  { subject: 'System Design', A: 80, fullMark: 100 },
];

export function Overview() {
  return (
    <div className="space-y-8">
      {/* Summary Card */}
      <Card className="border-slate-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Professional Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-600 leading-relaxed">
          <p>
            I am a confident and dedicated software professional with a unique blend of <span className="font-semibold text-primary">industry execution</span> and <span className="font-semibold text-accent">academic instruction</span>. 
            My journey includes a significant tenure at <strong>Siemens Large Drive Application</strong>, where I contributed to a major mining digitalization project for 
            Anglo American Platinum, implementing agile workflows and complex backend logic.
          </p>
          <p>
            Currently serving as a <strong>University Lecturer at Eduvos</strong>, I mentor the next generation of developers in C#, Java, and SQL, 
            ensuring a deep understanding of object-oriented principles. I am passionate about efficiently bringing organizational missions to life through robust software solutions.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Radar Chart */}
        <Card className="border-slate-200 shadow-sm bg-white flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg text-slate-700">Core Competency Matrix</CardTitle>
            <CardDescription>Visualizing the balance between technical engineering and soft skills.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px] flex items-center justify-center p-0 md:p-6">
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={competencyData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Competency"
                    dataKey="A"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: 'hsl(var(--primary))', fontWeight: 'bold' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Key Achievements */}
        <Card className="border-slate-200 shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-slate-700">Key Achievements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <AchievementItem 
              icon={<TrendingUp className="w-5 h-5 text-blue-600" />}
              color="bg-blue-100"
              title="Mining Digitalization"
              description="Successfully engineered packages for Siemens' OpsCenter to digitize operations for Anglo American Platinum."
            />
            <AchievementItem 
              icon={<Award className="w-5 h-5 text-emerald-600" />}
              color="bg-emerald-100"
              title="Academic Excellence"
              description="Achieved 10 Distinctions during BSc IT degree, now lecturing advanced software modules."
            />
            <AchievementItem 
              icon={<CheckCircle2 className="w-5 h-5 text-purple-600" />}
              color="bg-purple-100"
              title="Full Stack Delivery"
              description="Developed varied solutions including an Android Banking App, Inventory Systems, and E-Commerce platforms."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AchievementItem({ icon, color, title, description }: { icon: React.ReactNode, color: string, title: string, description: string }) {
  return (
    <div className="flex items-start gap-4 group">
      <div className={`flex-shrink-0 w-10 h-10 rounded-full ${color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div>
        <h4 className="text-base font-semibold text-slate-800 mb-1">{title}</h4>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
