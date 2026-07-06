import { FiAward, FiBookOpen, FiGlobe, FiTarget, FiTrendingUp, FiUsers } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import InstructorCard from '../components/InstructorCard.jsx';

const values = [
  { icon: FiTarget, title: 'Mission', text: 'Make practical, high-quality education accessible to every ambitious learner.' },
  { icon: FiGlobe, title: 'Vision', text: 'Build a global classroom where skills, mentorship, and opportunity meet.' },
  { icon: FiAward, title: 'Why choose us', text: 'Project-based learning, expert instructors, clear paths, and responsive support.' },
];

const team = [
  { name: 'Maya Chen', role: 'Head of Curriculum', students: 18250, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
  { name: 'Noah Williams', role: 'Design Lead', students: 12100, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
  { name: 'Priya Nair', role: 'Business Mentor', students: 16450, image: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=400&q=80' },
  { name: 'Ethan Brooks', role: 'Security Coach', students: 11280, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
];

export default function About() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About LearnSphere</p>
            <h1 className="section-title">A modern learning platform built for real progress.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              LearnSphere began as a small mentorship project for students who wanted career-ready skills without confusing roadmaps. Today, we combine expert instruction, guided projects, and supportive community features to help learners move from curiosity to confidence.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
            alt="Team teaching in a workshop"
            className="h-[420px] w-full rounded-lg object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-teal-50 text-secondary dark:bg-teal-950"><Icon size={24} /></span>
              <h2 className="mt-5 text-xl font-extrabold text-slate-950 dark:text-white">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              [FiUsers, '60K+', 'Learners'],
              [FiBookOpen, '120+', 'Courses'],
              [FiTrendingUp, '92%', 'Satisfaction'],
              [FiAward, '35+', 'Mentors'],
            ].map(([Icon, value, label]) => (
              <div key={label} className="rounded-lg bg-canvas p-6 text-center dark:bg-slate-900">
                <Icon className="mx-auto text-secondary" size={28} />
                <div className="mt-4 text-3xl font-extrabold text-primary">{value}</div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow">Meet our team</p>
            <h2 className="section-title">People behind the platform</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => <InstructorCard key={member.name} {...member} />)}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-white">
        <div className="container-shell flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-wide text-blue-100">Start today</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Ready to build your next skill?</h2>
          </div>
          <Button to="/courses" variant="secondary">Explore Courses</Button>
        </div>
      </section>
    </>
  );
}
