import { useState } from "react";

const initialStudents = [
  { id: "BC-001", name: "Abel Tesfaye", email: "abel@example.com", course: "Frontend Development" },
  { id: "BC-002", name: "Hana Bekele", email: "hana@example.com", course: "Data Science" },
  { id: "BC-003", name: "Samuel Girma", email: "samuel@example.com", course: "Backend Development" },
  { id: "BC-004", name: "Liya Alemu", email: "liya@example.com", course: "UI/UX Design" },
  { id: "BC-005", name: "Dawit Mekonnen", email: "dawit@example.com", course: "Cybersecurity" },
  { id: "BC-006", name: "Meron Tadesse", email: "meron@example.com", course: "Mobile Development" },
];

function Header({ total }) {
  return (
    <header className="header">
      <h1>Bootcamp Directory</h1>
      <p>{total} students enrolled</p>
    </header>
  );
}

function SearchBar({ value, onSearch }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search by name or course"
      aria-label="Search students by name or course"
      value={value}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

// Shows the image if one is given, otherwise the student's initials
function StudentCard({ name, email, course, id, image }) {
  const initials = name.split(" ").map((part) => part[0]).join("");

  return (
    <li className="card">
      {image ? (
        <img className="avatar" src={image} alt={name} />
      ) : (
        <div className="avatar" aria-hidden="true">{initials}</div>
      )}
      <div className="info">
        <h2>{name}</h2>
        <p className="course">{course}</p>
        <a href={`mailto:${email}`}>{email}</a>
        <p className="id">ID: {id}</p>
      </div>
    </li>
  );
}

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No students match. Try another name or course.</p>;
  }

  return (
    <ul className="grid">
      {students.map((student) => (
        <StudentCard key={student.id} {...student} />
      ))}
    </ul>
  );
}

export default function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  // Derived from state, so it doesn't need its own useState
  const query = search.trim().toLowerCase();
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query)
  );

  return (
    <div className="app">
      <style>{styles}</style>
      <Header total={students.length} />
      <main>
        <SearchBar value={search} onSearch={setSearch} />
        <StudentList students={filtered} />
      </main>
    </div>
  );
}

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  .app {
    --bg: #f5f3ff; --surface: #ffffff; --text: #1e1b4b;
    --muted: #5b5785; --accent: #6d28d9; --line: #ddd6fe;
    min-height: 100vh; background: var(--bg); color: var(--text);
    font-family: "Trebuchet MS", "Segoe UI", sans-serif;
  }
  .header { background: linear-gradient(120deg, #6d28d9, #be185d); color: #fff; padding: 28px 20px; }
  .header h1 { font-size: 1.8rem; }
  .header, main { padding-inline: max(20px, calc((100% - 900px) / 2)); }
  main { padding-block: 20px; }
  .search {
    width: 100%; padding: 12px 14px; font: inherit; font-size: 1rem;
    border: 2px solid var(--line); border-radius: 8px;
    background: var(--surface); color: var(--text); margin-bottom: 20px;
  }
  .search:focus { outline: 3px solid var(--accent); outline-offset: 1px; }
  .grid {
    list-style: none; display: grid; gap: 14px;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  }
  .card {
    display: flex; gap: 14px; padding: 16px; background: var(--surface);
    border: 1px solid var(--line); border-top: 6px solid var(--card); border-radius: 14px;
  }
  .card { --card: #6d28d9; }
  .card:nth-child(5n+2) { --card: #be185d; }
  .card:nth-child(5n+3) { --card: #c2410c; }
  .card:nth-child(5n+4) { --card: #0f766e; }
  .card:nth-child(5n+5) { --card: #1d4ed8; }
  .avatar {
    flex: 0 0 52px; height: 52px; border-radius: 50%; object-fit: cover;
    display: grid; place-items: center; font-weight: 700;
    background: var(--card); color: #fff;
  }
  .info { min-width: 0; line-height: 1.6; }
  .info h2 { font-size: 1.05rem; }
  .info a { color: var(--accent); overflow-wrap: anywhere; }
  .course { font-weight: 700; font-size: .9rem; }
  .id, .empty { color: var(--muted); font-size: .85rem; }
  @media (prefers-color-scheme: dark) {
    .app {
      --bg: #13102b; --surface: #1f1b3d; --text: #ede9fe;
      --muted: #b4addb; --accent: #8b5cf6; --line: #3b3566;
    }
    .info a { color: #c4b5fd; }
  }
`;
