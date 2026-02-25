import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ClipboardList,
  Target,
  Sparkles,
  Users,
  TrendingUp,
  Compass,
  BookOpen,
  Rocket,
  Star,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

const interestOptions = [
  "Math",
  "Science",
  "Coding",
  "Engineering",
  "Writing",
  "History",
  "Business",
  "Art/Design",
  "Health/Medicine",
  "Public Speaking",
  "Leadership",
  "Environment",
];

const majorPaths = {
  Engineering: {
    icon: "⚙️",
    core: ["Geometry/Algebra 2/Precalculus (H if eligible)", "Chemistry in the Earth Systems (H)", "Physics in the Universe (H)", "AP Computer Science Principles or AP CSA", "Engineering/Robotics elective if available"],
    advanced: ["AP Calculus AB/BC", "AP Physics", "AP Chemistry", "AP Computer Science A", "AP Statistics"],
    tips: "Build a strong math + physics foundation early, then add AP/dual enrollment when ready.",
  },
  "Computer Science": {
    icon: "💻",
    core: ["AP Computer Science Principles", "AP Computer Science A", "Algebra 2/Precalculus", "Physics in the Universe", "English"],
    advanced: ["AP Calculus AB/BC", "AP Statistics", "AP Physics", "AP English Lang", "Video Production / Digital Design (for projects)"],
    tips: "Take both CS courses if possible and pair them with a real project or tutoring/club leadership.",
  },
  "Biology/Pre-Med": {
    icon: "🧬",
    core: ["The Living Earth", "Chemistry in the Earth Systems", "Algebra 2/Precalculus", "English", "Anatomy and Physiology"],
    advanced: ["AP Biology", "AP Chemistry", "AP Psychology", "AP Statistics", "AP English Lang"],
    tips: "Strong science progression matters most: bio → chem → advanced science courses.",
  },
  Business: {
    icon: "📈",
    core: ["Intro to Business", "Business Communications & Technology", "Business Management", "Algebra 2/Stats", "Public Speaking / English"],
    advanced: ["AP Statistics", "AP Calculus AB", "AP Macroecon / AP US Gov", "Economics", "Publication/Yearbook (communication skills)"],
    tips: "Business looks strongest when you combine math, communication, and leadership.",
  },
  "Social Sciences": {
    icon: "🏛️",
    core: ["World History", "US History", "Government", "Economics", "English"],
    advanced: ["AP Human Geography", "AP European History", "AP US History", "AP Psychology", "AP English Lang/Lit"],
    tips: "Reading/writing rigor + debate/speaking + service gives this path a strong profile.",
  },
  "Arts/Design": {
    icon: "🎨",
    core: ["Art Fundamentals", "Art Projects / 3-D Art", "Digital Photo", "Brand Creation & Design", "Fashion Design"],
    advanced: ["AP Studio Art (2D/3D/Drawing)", "Advanced 3D Art/Design", "Advanced Photo", "Video Production", "Publication/Yearbook"],
    tips: "Use electives to build a portfolio you can actually show—finished work matters.",
  },
  Undecided: {
    icon: "🧭",
    core: ["Strong core (Math, Science, English, History)", "World Language progression", "One exploratory elective per year"],
    advanced: ["AP/Honors in strongest subjects", "AP Statistics", "AP English", "AP Psychology or APES"],
    tips: "Stay broad but rigorous and test interests through electives + clubs.",
  },
};

const ylhsCourses = {
  "Business": [
    "Intro to Business",
    "Business Communications & Technology",
    "Business Management"
  ],
  "Computer Science": [
    "AP Computer Science A",
    "AP Computer Science Principles"
  ],
  "Fine Arts": [
    "Art Fundamentals",
    "AP Studio Art",
    "Art Projects",
    "3-D Art/Design",
    "Advanced 3D Art/Design",
    "AP Studio Art 2D - Photo",
    "AP Studio Art 3D - Ceramics",
    "AP Studio Art Drawing",
    "Ceramics",
    "Advanced Ceramics",
    "Drawing/Painting",
    "Advanced Drawing/Painting",
    "Film Appreciation",
    "Digital Photo",
    "Advanced Photo",
    "Brand Creation & Design",
    "Advanced Brand Creation & Design",
    "Fashion Design",
    "Video Production",
    "Publication/Annual/Yearbook"
  ],
  "Performing Arts": [
    "Advanced Band",
    "Jazz Ensemble I & II",
    "Guitar",
    "Orchestra",
    "Concert Choir",
    "Advanced Dance (Dance Team)",
    "Colorguard",
    "Theatre Arts (Beg)",
    "Theatre Arts (Inter)",
    "Theatre Arts (Adv)",
    "Musical Theater",
    "Theater Arts Production",
    "Stagecraft"
  ],
  "Culinary & Hospitality": [
    "ROP Intro to Culinary",
    "Culinary Arts",
    "Culinary Hospitality Management"
  ],
  "Language Arts": [
    "Lang Arts 1",
    "Lang Arts 1-H",
    "Lang Arts 2",
    "Lang Arts 2-H",
    "Lang Arts 3",
    "AP English Lang & Comp",
    "Lang Arts 4",
    "AP English Lit & Comp",
    "Bible British Lit",
    "Publication/Newspaper"
  ],
  "Math": [
    "Algebra 1",
    "Algebra 1-A",
    "Algebra 1-B",
    "Geometry",
    "Geometry-H",
    "Algebra 2",
    "Algebra 2/Trig",
    "Algebra 2/Trig-H",
    "Precalculus",
    "Precalculus-H",
    "AP Calculus AB",
    "AP Calculus BC",
    "AP Statistics",
    "Statistical Reasoning Sports"
  ],
  "Science": [
    "The Living Earth",
    "The Living Earth-H",
    "AP Biology",
    "Chemistry in the Earth Systems",
    "Chemistry in the Earth Systems-H",
    "AP Chemistry",
    "Environmental Science",
    "AP Environmental Science",
    "Anatomy and Physiology",
    "Physics in the Universe",
    "Physics in the Universe-H",
    "AP Physics"
  ],
  "Social Science": [
    "AP Human Geography",
    "World History",
    "AP European History",
    "US History",
    "AP US History",
    "Government",
    "AP Macroecon / AP US Gov",
    "Economics",
    "Multicultural Studies",
    "Psychology/Sociology",
    "AP Psychology",
    "Civics Honors"
  ],
  "World Language": [
    "Chinese 1, 2, 2-H, 3, 3-H, AP Chinese",
    "French 3, 3-H, 4, AP French Lang",
    "German 1, 2, 2-H, 3, 3-H, 4, AP German Lang",
    "Spanish 1, 2, 2-H, 3, 3-H, 4, AP Spanish Lang"
  ],
  "Other Programs": [
    "AVID 9-12",
    "Academic Decathlon",
    "CollegeLink / FCC",
    "Tentative: Intro to Biotechnology",
    "Tentative: Intro to Business (college course)",
    "ROP options: Graphic Design, Med Careers, Nursing Assistant, EMT, Auto Tech, CTE Internship"
  ]
};

function recommendByInterests(interests) {
  const picks = [];
  if (interests.includes("Coding") || interests.includes("Engineering")) picks.push("Try AP CSA, Robotics, or an engineering elective and build one small project.");
  if (interests.includes("Math")) picks.push("Stay on the highest math track you can manage while keeping your grades strong.");
  if (interests.includes("Science")) picks.push("Take a lab science every year; AP sciences are ideal after you build solid foundations.");
  if (interests.includes("Writing")) picks.push("Honors/AP English plus speech, journalism, or debate can boost writing and communication.");
  if (interests.includes("Business") || interests.includes("Leadership")) picks.push("Add economics/business/public speaking and look for leadership roles or service projects.");
  if (interests.includes("Art/Design")) picks.push("Use electives to build a visual portfolio (design, photo, web, studio art). ");
  if (interests.includes("Environment")) picks.push("AP Environmental Science + a community project is a strong combo.");
  if (interests.includes("Health/Medicine")) picks.push("Prioritize biology and chemistry progression, then add health/anatomy if available.");
  if (picks.length === 0) picks.push("Choose one challenge class and one exploration elective so you grow without burning out.");
  return picks;
}

function scoreFit(major, interests, gpaStyle) {
  let score = 55;
  if (major && major !== "Undecided") score += 15;
  score += Math.min(interests.length * 3, 18);
  if (gpaStyle) score += 7;
  return Math.min(score, 98);
}

function MetricCard({ label, value, sub, icon: Icon }) {
  return (
    <Card className="rounded-2xl border-white/40 bg-white/80 backdrop-blur shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{value}</p>
            <p className="text-xs text-slate-500 mt-1">{sub}</p>
          </div>
          <div className="p-2 rounded-xl bg-slate-100">
            <Icon className="w-5 h-5 text-slate-700" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CourseAdviceWebsite() {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [major, setMajor] = useState("Undecided");
  const [gpaStyle, setGpaStyle] = useState("");
  const [interests, setInterests] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [note, setNote] = useState("");
  const [activeTab, setActiveTab] = useState("planner");

  const path = majorPaths[major] || majorPaths.Undecided;
  const interestAdvice = useMemo(() => recommendByInterests(interests), [interests]);
  const fitScore = useMemo(() => scoreFit(major, interests, gpaStyle), [major, interests, gpaStyle]);

  const toggleInterest = (item) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  };

  const workloadAdvice = useMemo(() => {
    if (gpaStyle === "Balanced") return "1–2 advanced classes + 1 strong extracurricular focus is a smart setup for most students.";
    if (gpaStyle === "Rigorous") return "2–4 advanced classes can work if your grades, sleep, and time management are already stable.";
    if (gpaStyle === "Explore") return "Prioritize exploration: mix core classes with electives to discover what you actually like.";
    return "Pick a workload based on your grades, sleep, and commitments—not just what your friends are taking.";
  }, [gpaStyle]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="rounded-3xl border-white/50 bg-white/75 backdrop-blur-xl shadow-xl overflow-hidden">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-blue-500/10 to-cyan-400/10" />
              <CardHeader className="relative p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-white shadow-md border">
                      <Compass className="w-7 h-7 text-slate-700" />
                    </div>
                    <div>
                      <CardTitle className="text-3xl md:text-4xl tracking-tight text-slate-900">Course Compass</CardTitle>
                      <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl">
                        A YLHS course-planning guide for underclassmen ✨ Built with real 2026–2027 course offerings so students can choose classes based on major goals and interests.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge className="rounded-full">Major-based advice</Badge>
                        <Badge variant="secondary" className="rounded-full">Interest matching</Badge>
                        <Badge variant="secondary" className="rounded-full">College-app impact tracking</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 w-full md:w-[320px]">
                    <MetricCard label="Students helped" value="0" sub="Connect Google Form later" icon={Users} />
                    <MetricCard label="Avg. rating" value="-" sub="Auto-fill from feedback" icon={Star} />
                  </div>
                </div>
              </CardHeader>
            </div>
          </Card>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid grid-cols-3 w-full rounded-2xl p-1 bg-white/80 backdrop-blur border">
            <TabsTrigger value="planner" className="rounded-xl">Planner</TabsTrigger>
            <TabsTrigger value="major-paths" className="rounded-xl">Major Paths</TabsTrigger>
            <TabsTrigger value="impact" className="rounded-xl">Impact Tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="planner" className="space-y-6">
            <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6">
              <motion.div initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}>
                <Card className="rounded-3xl bg-white/80 backdrop-blur border-white/50 shadow-lg h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><ClipboardList className="w-5 h-5" /> Student Profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Name (optional)" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl" />

                    <div className="grid md:grid-cols-2 gap-3">
                      <Select value={grade} onValueChange={setGrade}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Grade level" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="9">9th grade</SelectItem>
                          <SelectItem value="10">10th grade</SelectItem>
                          <SelectItem value="11">11th grade</SelectItem>
                          <SelectItem value="12">12th grade</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={gpaStyle} onValueChange={setGpaStyle}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Workload style" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Balanced">Balanced</SelectItem>
                          <SelectItem value="Rigorous">Rigorous</SelectItem>
                          <SelectItem value="Explore">Exploration first</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Select value={major} onValueChange={setMajor}>
                      <SelectTrigger className="rounded-xl"><SelectValue placeholder="Intended major" /></SelectTrigger>
                      <SelectContent>
                        {Object.keys(majorPaths).map((m) => (
                          <SelectItem key={m} value={m}>{majorPaths[m].icon} {m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="p-3 rounded-2xl border bg-white">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Planning completeness</p>
                        <span className="text-xs text-slate-500">{fitScore}%</span>
                      </div>
                      <Progress value={fitScore} className="h-2" />
                      <p className="text-xs text-slate-500 mt-2">Add interests + workload style for more accurate recommendations.</p>
                    </div>

                    <div>
                      <p className="text-sm mb-2 text-slate-700">Interests</p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {interestOptions.map((item) => (
                          <label key={item} className="flex items-center gap-2 text-sm p-2 rounded-xl bg-white border hover:shadow-sm transition">
                            <Checkbox checked={interests.includes(item)} onCheckedChange={() => toggleInterest(item)} />
                            <span>{item}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <Textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="rounded-xl min-h-[90px]"
                      placeholder="Optional: list your favorite classes, clubs, or what you are good at"
                    />

                    <div className="flex gap-2">
                      <Button className="flex-1 rounded-xl" onClick={() => setShowResults(true)}>
                        <Rocket className="w-4 h-4 mr-2" /> Get advice
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => {
                          setName("");
                          setGrade("");
                          setMajor("Undecided");
                          setGpaStyle("");
                          setInterests([]);
                          setNote("");
                          setShowResults(false);
                        }}
                      >
                        Reset
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }}>
                <Card className="rounded-3xl bg-white/80 backdrop-blur border-white/50 shadow-lg h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Target className="w-5 h-5" /> Personalized Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!showResults ? (
                      <div className="space-y-3 text-sm text-slate-600 leading-6">
                        <div className="p-3 rounded-xl bg-slate-50 border">
                          Fill out the profile on the left and click <span className="font-medium">Get advice</span>. This tool gives a suggested course path, advanced options, and practical tips based on your interests.
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                          <div className="p-3 rounded-xl border bg-white flex items-start gap-2"><Lightbulb className="w-4 h-4 mt-0.5" /><p>It’s okay to be undecided. A smart course plan can still keep college options open.</p></div>
                          <div className="p-3 rounded-xl border bg-white flex items-start gap-2"><BookOpen className="w-4 h-4 mt-0.5" /><p>Choose rigor you can maintain. Colleges prefer strong performance over burnout.</p></div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-gradient-to-r from-white to-slate-50 border">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-xs text-slate-500">Student profile</p>
                              <p className="text-base text-slate-900 font-medium">{name || "Student"} {grade ? `• Grade ${grade}` : ""}</p>
                              <div className="mt-2 flex flex-wrap gap-2">
                                <Badge className="rounded-full">{path.icon} {major}</Badge>
                                {gpaStyle && <Badge variant="secondary" className="rounded-full">{gpaStyle}</Badge>}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-slate-500">Fit score</p>
                              <p className="text-2xl font-semibold">{fitScore}%</p>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-3">
                          <div className="p-3 rounded-2xl border bg-white">
                            <p className="text-sm text-slate-600 mb-2">Suggested core courses</p>
                            <ul className="space-y-1.5 text-sm">
                              {path.core.map((c) => (
                                <li key={c} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500" /><span>{c}</span></li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-3 rounded-2xl border bg-white">
                            <p className="text-sm text-slate-600 mb-2">Advanced options (when ready)</p>
                            <ul className="space-y-1.5 text-sm">
                              {path.advanced.map((c) => (
                                <li key={c} className="flex items-start gap-2"><Star className="w-4 h-4 mt-0.5 text-slate-500" /><span>{c}</span></li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-3 rounded-2xl border bg-white">
                          <p className="text-sm text-slate-600 mb-2">Interest-based advice</p>
                          <ul className="space-y-1.5 text-sm">
                            {interestAdvice.map((a) => (
                              <li key={a} className="flex items-start gap-2"><Sparkles className="w-4 h-4 mt-0.5 text-slate-500" /><span>{a}</span></li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 rounded-2xl border bg-white">
                          <p className="text-sm text-slate-600">Workload recommendation</p>
                          <p className="text-sm mt-1 text-slate-800">{workloadAdvice}</p>
                        </div>

                        <div className="p-3 rounded-2xl border bg-gradient-to-r from-indigo-50 to-cyan-50">
                          <p className="text-sm text-slate-700 flex items-center gap-2"><Sparkles className="w-4 h-4" /> Extra tip for this path</p>
                          <p className="text-sm mt-1">{path.tips}</p>
                          {note && <p className="text-xs text-slate-500 mt-2">Note used: “{note}”</p>}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="major-paths">
            <Card className="rounded-3xl bg-white/80 backdrop-blur border-white/50 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><GraduationCap className="w-5 h-5" /> Explore Major-Based Course Paths</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                  {Object.entries(majorPaths).map(([majorName, data]) => (
                    <motion.div key={majorName} whileHover={{ y: -3 }}>
                      <Card className="rounded-2xl border bg-white shadow-sm h-full">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-slate-900">{data.icon} {majorName}</p>
                            <Badge variant="secondary" className="rounded-full">Path</Badge>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 mb-1">Core focus</p>
                            <ul className="text-sm space-y-1 list-disc pl-4">
                              {data.core.slice(0, 3).map((c) => <li key={c}>{c}</li>)}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 mb-1">Tip</p>
                            <p className="text-sm text-slate-700">{data.tips}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl border bg-white">
                  <p className="text-sm font-medium text-slate-800 mb-3">YLHS 2026–2027 Course Catalog (added)</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(ylhsCourses).map(([dept, courses]) => (
                      <div key={dept} className="p-3 rounded-xl border bg-slate-50">
                        <p className="text-sm font-medium text-slate-800 mb-2">{dept}</p>
                        <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4 max-h-44 overflow-auto">
                          {courses.map((course) => (
                            <li key={course}>{course}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="impact">
            <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6">
              <Card className="rounded-3xl bg-white/80 backdrop-blur border-white/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><Users className="w-5 h-5" /> Impact Tracking for College Apps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard label="Total users" value="0" sub="From Google Form" icon={Users} />
                    <MetricCard label="Avg helpfulness" value="0.0/5" sub="Feedback rating" icon={Star} />
                    <MetricCard label="Would recommend" value="0%" sub="Yes / total" icon={TrendingUp} />
                    <MetricCard label="Follow-up requests" value="0" sub="1:1 advising interest" icon={Rocket} />
                  </div>

                  <div className="p-4 rounded-2xl border bg-white">
                    <p className="text-slate-700 font-medium mb-2">What to track</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700">
                      <li>Total number of students served</li>
                      <li>Grade levels and intended majors</li>
                      <li>Average website helpfulness score (1–5)</li>
                      <li>% of students who became more confident in course planning</li>
                      <li># of students requesting follow-up advising</li>
                      <li>Common improvement suggestions (to show iteration)</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl border bg-gradient-to-r from-green-50 to-emerald-50">
                    <p className="text-slate-700 font-medium mb-2">College app wording example</p>
                    <p className="text-slate-800">
                      Built and launched a course-planning website for underclassmen; guided <span className="font-semibold">[X]+ students</span> with major- and interest-based recommendations. Collected feedback (avg <span className="font-semibold">[Y]/5</span>) and improved advising resources based on student responses.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl bg-white/80 backdrop-blur border-white/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><ClipboardList className="w-5 h-5" /> Google Form Questions (Ready to Copy)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {[
                    "What grade are you in?",
                    "What is your intended major (or likely major)?",
                    "Did the website help you choose courses more clearly?",
                    "How helpful was the website overall? (1–5)",
                    "Did the recommendations match your interests?",
                    "After using the website, do you feel more confident about your course plan?",
                    "What course(s) are you now considering because of this website?",
                    "What was the most useful part of the website?",
                    "What should be improved?",
                    "Would you recommend this website to another student?",
                    "(Optional) Name",
                    "(Optional) School email for follow-up help",
                  ].map((q, i) => (
                    <div key={q} className="p-2.5 rounded-xl border bg-white flex gap-2">
                      <Badge variant="secondary" className="rounded-full h-fit">{i + 1}</Badge>
                      <p>{q}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
