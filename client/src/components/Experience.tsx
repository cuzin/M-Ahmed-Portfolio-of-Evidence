import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 mb-12">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Career Timeline</h3>
        <p className="text-slate-600">A chronological view of my professional journey, highlighting key roles and responsibilities.</p>
      </div>

      <div className="relative space-y-12 pl-8 md:pl-0">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-200 md:hidden" />

        {/* Experience Items */}
        <ExperienceCard 
          side="right"
          date="June 2023 - Present"
          title="University Lecturer"
          company="Eduvos"
          type="Education"
          color="blue"
          details={[
            "Instructing in C#, Java, SQL, Python, and Web Development.",
            "Responsible for all academic aspects including progress management, marking, and student mentorship.",
            "Utilizing digital enablement tools to facilitate remote and contact learning.",
            "Instilling passion for technology and ensuring high exam pass rates."
          ]}
        />

        <ExperienceCard 
          side="left"
          date="Mar 2021 - Mar 2022"
          title="Software Developer Engineer Intern"
          company="Siemens - Large Drive Application"
          type="Engineering"
          color="emerald"
          details={[
            "Implemented Agile/Scrum methodologies using Kanbanize.",
            "Developed packages for SIMATIC IT & OpsCenter (MOM software).",
            "Conducted Unit Testing (xUnit), Integration Testing, and Regression Testing.",
            "Utilized CI/CD pipelines (Jenkins, SonarQube) and Version Control (SVN).",
            "Developed Single Page Applications (AngularJS) and C# .NET backends."
          ]}
        />

        <ExperienceCard 
          side="right"
          date="2019 - 2020"
          title="Front-End Developer"
          company="Concept Creations"
          type="Web Dev"
          color="purple"
          details={[
            "Developed and serviced websites based on stakeholder requirements.",
            "Implemented E-Commerce web applications using MVC architecture.",
            "Focused on UI/UX to ensure client vision attainment."
          ]}
        />
        
        <div className={`relative md:w-1/2 md:pr-12 md:text-right md:ml-0 md:mr-auto`}>
           <div className="absolute left-0 md:left-auto md:-right-12 top-0 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-md md:translate-x-1/2 -translate-x-[9px]" />
           <div className="bg-slate-50 p-6 rounded-xl border border-slate-200/60">
              <div className="flex flex-col md:flex-row-reverse items-start md:items-center justify-between gap-2 mb-3">
                <h4 className="text-lg font-bold text-slate-700">Early Career Roles</h4>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-200 text-slate-700">2015 - 2020</span>
              </div>
              <p className="text-sm text-slate-600 mb-2 font-medium">Marketing Auditor, Sales Representative, Promotion Specialist</p>
              <p className="text-sm text-slate-500">Gained valuable soft skills in communication, reporting, and client interaction at companies like Field Agent and Tufaha Technologies.</p>
           </div>
        </div>

      </div>
    </div>
  );
}

interface ExperienceCardProps {
  side: "left" | "right";
  date: string;
  title: string;
  company: string;
  type: string;
  color: "blue" | "emerald" | "purple";
  details: string[];
}

function ExperienceCard({ side, date, title, company, type, color, details }: ExperienceCardProps) {
  const isRight = side === "right";
  
  const colorStyles = {
    blue: { bg: "bg-blue-50", border: "border-blue-100", text: "text-blue-700", badge: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
    purple: { bg: "bg-purple-50", border: "border-purple-100", text: "text-purple-700", badge: "bg-purple-100 text-purple-700", dot: "bg-purple-500" },
  };

  const theme = colorStyles[color];

  return (
    <div className={`relative md:w-1/2 ${isRight ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12 md:text-right'}`}>
      {/* Timeline Dot */}
      <div className={`absolute top-0 w-6 h-6 rounded-full border-4 border-white shadow-md ${theme.dot} 
        ${isRight ? 'left-0 md:-left-0 md:-translate-x-1/2 -translate-x-[13px]' : 'left-0 md:auto md:-right-0 md:translate-x-1/2 -translate-x-[13px]'}`} 
      />

      <Card className={`border-t-4 shadow-sm hover:shadow-md transition-shadow duration-300 ${isRight ? 'border-l-slate-200' : 'border-r-slate-200'} border-slate-200`}>
        <div className="p-6">
          <div className={`flex flex-col ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'} justify-between items-start md:items-center gap-2 mb-4`}>
            <h4 className="text-lg font-bold text-slate-900">{title}</h4>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${theme.badge}`}>{date}</span>
          </div>
          
          <h5 className={`text-base font-semibold mb-4 ${theme.text}`}>{company}</h5>
          
          <ul className={`space-y-2 text-sm text-slate-600 ${!isRight ? 'md:list-none' : ''}`}>
            {details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2">
                {isRight && <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${theme.dot}`} />}
                <span className={!isRight ? "md:text-right w-full" : ""}>{detail}</span>
                {!isRight && <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${theme.dot} hidden md:block`} />}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
