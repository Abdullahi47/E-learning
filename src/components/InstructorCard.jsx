export default function InstructorCard({ name, role, image, students }) {
  return (
    <article className="rounded-lg bg-white p-5 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900 dark:ring-slate-800">
      <img src={image} alt={name} className="mx-auto h-24 w-24 rounded-lg object-cover" />
      <h3 className="mt-4 font-extrabold text-slate-950 dark:text-white">{name}</h3>
      <p className="mt-1 text-sm text-secondary">{role}</p>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{students.toLocaleString()} students</p>
    </article>
  );
}
