import { motion } from "framer-motion";
import {
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  type LucideIcon,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { skillsData } from "../../data/skills";
import { timelineData } from "../../data/timeline";

type QuickInfoItem = {
  label: string;
  value: string;
  icon: LucideIcon;
  gradient: string;
  valueClassName?: string;
};

const quickInfo: QuickInfoItem[] = [
  { label: "Role", value: profileData.role, icon: BriefcaseBusiness, gradient: "from-blue-500 to-purple-500" },
  { label: "Location", value: profileData.contact.location, icon: MapPin, gradient: "from-purple-500 to-pink-500" },
  { label: "Education", value: profileData.education, icon: GraduationCap, gradient: "from-orange-500 to-red-500" },
  { label: "Experience", value: profileData.internship, icon: Sparkles, gradient: "from-cyan-500 to-blue-500" },
  {
    label: "Status",
    value: profileData.availability,
    icon: BadgeCheck,
    gradient: "from-green-500 to-teal-500",
    valueClassName: "text-green-400",
  },
] as const;

function AboutPage() {
  return (
    <div className="bg-slate-950 py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Just a developer who loves building cool stuff on the web
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
              <div className="pl-8">
                <h2 className="text-3xl font-bold text-white mb-6">My Story</h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  {profileData.aboutStory.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Info</h3>
              <div className="space-y-4">
                {quickInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-4 text-slate-300">
                    <div
                      className={`w-10 h-10 bg-gradient-to-r ${item.gradient} rounded-lg flex items-center justify-center`}
                    >
                      <item.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className={`font-medium ${item.valueClassName ?? ""}`}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Interests</h3>
              <div className="flex flex-wrap gap-3">
                {profileData.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-blue-300 rounded-full text-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <h2 className="text-4xl font-bold text-white text-center mb-12">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-slate-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className={`h-full bg-gradient-to-r ${skill.gradient} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-white text-center mb-12">Journey Timeline</h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block" />

            <div className="space-y-12">
              {timelineData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="relative pl-20"
                  >
                    <div className="absolute left-0 w-16 h-16 bg-slate-900 border-4 border-slate-950 rounded-2xl flex items-center justify-center">
                      <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300 rounded-full text-sm font-medium">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-purple-400 font-medium mb-3">{item.organization}</p>
                      <p className="text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AboutPage;
