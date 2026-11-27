import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

const initialEmployees = [
  { id: 1, name: "Olivia Martin", email: "olivia@ems.com", role: "Product Designer", department: "Design", status: "Active", avatar: "OM", location: "New York", joinDate: "2024-01-15", salary: 92000 },
  { id: 2, name: "Jackson Lee", email: "jackson@ems.com", role: "Frontend Developer", department: "Engineering", status: "Active", avatar: "JL", location: "London", joinDate: "2023-08-22", salary: 88000 },
  { id: 3, name: "Sophia Chen", email: "sophia@ems.com", role: "HR Manager", department: "Human Resources", status: "Active", avatar: "SC", location: "Singapore", joinDate: "2022-11-03", salary: 78000 },
  { id: 4, name: "Noah Williams", email: "noah@ems.com", role: "Marketing Lead", department: "Marketing", status: "On Leave", avatar: "NW", location: "Toronto", joinDate: "2023-04-10", salary: 82000 },
  { id: 5, name: "Ava Rodriguez", email: "ava@ems.com", role: "Backend Developer", department: "Engineering", status: "Active", avatar: "AR", location: "Austin", joinDate: "2024-02-19", salary: 95000 },
  { id: 6, name: "Liam Wilson", email: "liam@ems.com", role: "Financial Analyst", department: "Finance", status: "Inactive", avatar: "LW", location: "Chicago", joinDate: "2021-09-14", salary: 76000 },
];

const initialLeaves = [
  { id: 1, employee: "Noah Williams", type: "Annual leave", from: "Nov 24, 2026", to: "Nov 28, 2026", days: 5, status: "Approved" },
  { id: 2, employee: "Ava Rodriguez", type: "Sick leave", from: "Nov 27, 2026", to: "Nov 27, 2026", days: 1, status: "Pending" },
  { id: 3, employee: "Jackson Lee", type: "Personal leave", from: "Dec 02, 2026", to: "Dec 03, 2026", days: 2, status: "Pending" },
];

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06A1.7 1.7 0 0 0 16.44 18a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V20h-2v-.3A1.7 1.7 0 0 0 12 18a1.7 1.7 0 0 0-1.04-.26 1.7 1.7 0 0 0-1.38.8l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 8.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H6v-2h.9A1.7 1.7 0 0 0 8 10.56a1.7 1.7 0 0 0 .4-1.1 1.7 1.7 0 0 0-.4-1.1l-.06-.06L9.36 6.88l.06.06A1.7 1.7 0 0 0 11.3 7.5a1.7 1.7 0 0 0 1-.6A1.7 1.7 0 0 0 12.7 5.8V5h2v.8A1.7 1.7 0 0 0 15.7 7a1.7 1.7 0 0 0 1.1.6 1.7 1.7 0 0 0 1.1-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 18.8 10a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.5v2h-.5A1.7 1.7 0 0 0 19.4 15Z"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const emptyEmployee = { name: "", email: "", role: "", department: "Engineering", status: "Active", location: "", joinDate: "", salary: "" };

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [employees, setEmployees] = useState(() => JSON.parse(localStorage.getItem("ems-employees")) || initialEmployees);
  const [leaves, setLeaves] = useState(initialLeaves);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyEmployee);

  useEffect(() => localStorage.setItem("ems-employees", JSON.stringify(employees)), [employees]);

  const filteredEmployees = useMemo(() => employees.filter((employee) =>
    (department === "All departments" || employee.department === department) &&
    `${employee.name} ${employee.role} ${employee.email}`.toLowerCase().includes(search.toLowerCase())
  ), [employees, department, search]);

  const openAdd = () => { setEditing(null); setForm(emptyEmployee); setModalOpen(true); };
  const openEdit = (employee) => { setEditing(employee.id); setForm(employee); setModalOpen(true); };
  const saveEmployee = (event) => {
    event.preventDefault();
    if (!form.name || !form.email) return;
    const name = form.name.trim();
    const avatar = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
    if (editing) setEmployees((items) => items.map((item) => item.id === editing ? { ...item, ...form, name, avatar, salary: Number(form.salary) || item.salary } : item));
    else setEmployees((items) => [...items, { ...form, id: Date.now(), name, avatar, salary: Number(form.salary) || 0 }]);
    setModalOpen(false);
  };
  const deleteEmployee = (id) => setEmployees((items) => items.filter((item) => item.id !== id));
  const exportEmployees = () => {
    const rows = [["Name","Email","Role","Department","Status","Location"], ...filteredEmployees.map((e) => [e.name,e.email,e.role,e.department,e.status,e.location])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "employees.csv"; anchor.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {activePage === "Dashboard" && <Dashboard employees={employees} leaves={leaves} setActivePage={setActivePage} />}
        {activePage === "Employees" && (
          <section className="page">
            <div className="page-heading"><div><p className="eyebrow">People</p><h1>Employees</h1></div><div className="heading-actions"><button className="btn-secondary" onClick={exportEmployees}><Icon name="download" size={17}/> Export</button><button className="btn-primary" onClick={openAdd}><Icon name="plus" size={18}/> Add employee</button></div></div>
            <div className="toolbar">
              <label className="search-box"><Icon name="search" size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employees..." /></label>
              <select value={department} onChange={(e) => setDepartment(e.target.value)}><option>All departments</option>{["Design","Engineering","Human Resources","Marketing","Finance"].map((item) => <option key={item}>{item}</option>)}</select>
            </div>
            <div className="table-card">
              <table><thead><tr><th>Employee</th><th>Department</th><th>Location</th><th>Status</th><th></th></tr></thead><tbody>
                {filteredEmployees.map((employee) => <tr key={employee.id}><td><div className="employee-cell"><span className={`avatar avatar-${employee.id % 6}`}>{employee.avatar}</span><div><strong>{employee.name}</strong><small>{employee.email}</small></div></div></td><td><strong className="role-text">{employee.role}</strong><small>{employee.department}</small></td><td>{employee.location}</td><td><span className={`status ${employee.status.toLowerCase().replace(" ", "-")}`}>{employee.status}</span></td><td><button className="icon-button" aria-label={`Actions for ${employee.name}`} onClick={() => openEdit(employee)}><Icon name="more" /></button></td></tr>)}
              </tbody></table>
              {filteredEmployees.length === 0 && <div className="empty-state">No employees found.</div>}
            </div>
          </section>
        )}
        {activePage === "Attendance" && <Attendance employees={employees} />}
        {activePage === "Leave Management" && <LeaveManagement leaves={leaves} setLeaves={setLeaves} />}
        {activePage === "Payroll" && <Payroll employees={employees} />}
      </main>
      <Footer />
      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setModalOpen(false)}>
          <form className="employee-modal" onSubmit={saveEmployee}>
            <div className="modal-heading"><div><p className="eyebrow">Employee details</p><h2>{editing ? "Edit employee" : "Add employee"}</h2></div><button type="button" className="close-button" onClick={() => setModalOpen(false)}>×</button></div>
            <div className="form-grid">
              <label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Emma Davis" /></label>
              <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="emma@ems.com" /></label>
              <label>Job title<input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Product Manager" /></label>
              <label>Department<select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}><option>Engineering</option><option>Design</option><option>Human Resources</option><option>Marketing</option><option>Finance</option></select></label>
              <label>Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="New York" /></label>
              <label>Start date<input type="date" value={form.joinDate} onChange={(e) => setForm({ ...form, joinDate: e.target.value })} /></label>
              <label>Annual salary<input type="number" min="0" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="85000" /></label>
              <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label>
            </div>
            {editing && <button type="button" className="delete-button" onClick={() => { deleteEmployee(editing); setModalOpen(false); }}>Delete employee</button>}
            <div className="modal-actions"><button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="btn-primary">{editing ? "Save changes" : "Add employee"}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

function Dashboard({ employees, leaves, setActivePage }) {
  const active = employees.filter((employee) => employee.status === "Active").length;
  return (
    <section className="page dashboard">
      <div className="page-heading"><div><p className="eyebrow">Friday, November 27</p><h1>Good morning, Alex</h1></div><button className="btn-primary" onClick={() => setActivePage("Employees")}><Icon name="plus" size={18}/> Add employee</button></div>
      <div className="stats-grid">
        <StatCard label="Total employees" value={employees.length} change="+8.2%" tone="blue"/>
        <StatCard label="Active today" value={active} change="+5.1%" tone="green"/>
        <StatCard label="On leave" value={employees.filter((e) => e.status === "On Leave").length} change="This month" tone="orange"/>
        <StatCard label="Open positions" value="4" change="+2" tone="purple"/>
      </div>
      <div className="dashboard-grid">
        <div className="panel"><div className="panel-heading"><div><h2>Team overview</h2><p>Headcount by department</p></div><button className="text-button" onClick={() => setActivePage("Employees")}>View all <Icon name="arrow" size={15}/></button></div><DepartmentChart employees={employees}/></div>
        <div className="panel"><div className="panel-heading"><div><h2>Leave requests</h2><p>Pending approvals</p></div><button className="text-button" onClick={() => setActivePage("Leave Management")}>View all <Icon name="arrow" size={15}/></button></div><div className="leave-list">{leaves.slice(0,3).map((leave) => <div className="leave-row" key={leave.id}><span className={`avatar avatar-${leave.id}`}>{leave.employee.split(" ").map((n) => n[0]).join("")}</span><div><strong>{leave.employee}</strong><small>{leave.type} · {leave.days} day{leave.days > 1 ? "s" : ""}</small></div><span className={`status ${leave.status.toLowerCase()}`}>{leave.status}</span></div>)}</div></div>
      </div>
      <div className="panel recent-panel"><div className="panel-heading"><div><h2>Recent employees</h2><p>Latest team additions</p></div><button className="text-button" onClick={() => setActivePage("Employees")}>View all <Icon name="arrow" size={15}/></button></div><EmployeeMiniTable employees={employees.slice(-4).reverse()}/></div>
    </section>
  );
}

function StatCard({ label, value, change, tone }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={tone === "blue" ? "users" : tone === "green" ? "clock" : tone === "orange" ? "calendar" : "card"} size={19}/></div><div><p>{label}</p><div className="stat-value"><strong>{value}</strong><small>{change}</small></div></div></article>;
}

function DepartmentChart({ employees }) {
  const data = [
    ["Engineering", employees.filter((e) => e.department === "Engineering").length, "#6c63e8"],
    ["Design", employees.filter((e) => e.department === "Design").length, "#a78bfa"],
    ["Human Resources", employees.filter((e) => e.department === "Human Resources").length, "#38bdf8"],
    ["Marketing", employees.filter((e) => e.department === "Marketing").length, "#fb7185"],
    ["Finance", employees.filter((e) => e.department === "Finance").length, "#34d399"],
  ];
  const max = Math.max(...data.map((item) => item[1]), 1);
  return <div className="department-chart">{data.map(([name, count, color]) => <div className="chart-row" key={name}><span>{name}</span><div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max((count / max) * 100, count ? 12 : 2)}%`, background: color }}/></div><strong>{count}</strong></div>)}</div>;
}

function EmployeeMiniTable({ employees }) {
  return <table className="mini-table"><thead><tr><th>Employee</th><th>Department</th><th>Joined</th><th>Status</th></tr></thead><tbody>{employees.map((e) => <tr key={e.id}><td><div className="employee-cell"><span className={`avatar avatar-${e.id % 6}`}>{e.avatar}</span><div><strong>{e.name}</strong><small>{e.email}</small></div></div></td><td>{e.department}</td><td>{e.joinDate || "Nov 2026"}</td><td><span className={`status ${e.status.toLowerCase().replace(" ", "-")}`}>{e.status}</span></td></tr>)}</tbody></table>;
}

function Attendance({ employees }) {
  const [checkedIn, setCheckedIn] = useState(false);
  return <section className="page"><div className="page-heading"><div><p className="eyebrow">Friday, November 27</p><h1>Attendance</h1></div><button className={`btn-primary ${checkedIn ? "checked" : ""}`} onClick={() => setCheckedIn(!checkedIn)}>{checkedIn ? "Check out" : "Check in"}</button></div><div className="stats-grid"><StatCard label="Present" value={employees.length - 1} change="Today" tone="green"/><StatCard label="Absent" value="1" change="Today" tone="orange"/><StatCard label="Late arrivals" value="2" change="Today" tone="blue"/><StatCard label="On leave" value="3" change="Today" tone="purple"/></div><div className="table-card"><table><thead><tr><th>Employee</th><th>Check in</th><th>Check out</th><th>Work hours</th><th>Status</th></tr></thead><tbody>{employees.map((employee, index) => <tr key={employee.id}><td><div className="employee-cell"><span className={`avatar avatar-${employee.id % 6}`}>{employee.avatar}</span><strong>{employee.name}</strong></div></td><td>{index === 5 ? "—" : "09:02 AM"}</td><td>{index === 5 ? "—" : index === 0 && checkedIn ? "—" : "05:48 PM"}</td><td>{index === 5 ? "—" : "8h 46m"}</td><td><span className={`status ${index === 5 ? "inactive" : "active"}`}>{index === 5 ? "Absent" : "Present"}</span></td></tr>)}</tbody></table></div></section>;
}

function LeaveManagement({ leaves, setLeaves }) {
  const updateStatus = (id, status) => setLeaves((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  return <section className="page"><div className="page-heading"><div><p className="eyebrow">Time off</p><h1>Leave management</h1></div><button className="btn-primary" onClick={() => setLeaves((items) => [...items, { id: Date.now(), employee: "Alex Morgan", type: "Annual leave", from: "Dec 10, 2026", to: "Dec 11, 2026", days: 2, status: "Pending" }])}><Icon name="plus" size={18}/> New request</button></div><div className="stats-grid"><StatCard label="Pending" value={leaves.filter((l) => l.status === "Pending").length} change="Needs review" tone="orange"/><StatCard label="Approved" value={leaves.filter((l) => l.status === "Approved").length} change="This month" tone="green"/><StatCard label="Leave balance" value="18" change="Avg. days" tone="blue"/><StatCard label="Declined" value="1" change="This month" tone="purple"/></div><div className="table-card"><table><thead><tr><th>Employee</th><th>Leave type</th><th>Dates</th><th>Duration</th><th>Status</th><th></th></tr></thead><tbody>{leaves.map((leave) => <tr key={leave.id}><td><strong>{leave.employee}</strong></td><td>{leave.type}</td><td>{leave.from} – {leave.to}</td><td>{leave.days} day{leave.days > 1 ? "s" : ""}</td><td><span className={`status ${leave.status.toLowerCase().replace(" ", "-")}`}>{leave.status}</span></td><td>{leave.status === "Pending" ? <div className="action-group"><button className="approve-button" onClick={() => updateStatus(leave.id, "Approved")}>Approve</button><button className="decline-button" onClick={() => updateStatus(leave.id, "Declined")}>Decline</button></div> : <Icon name="more" />}</td></tr>)}</tbody></table></div></section>;
}

function Payroll({ employees }) {
  const total = employees.reduce((sum, employee) => sum + (employee.salary || 0), 0);
  return <section className="page"><div className="page-heading"><div><p className="eyebrow">November 2026</p><h1>Payroll</h1></div><button className="btn-primary"><Icon name="download" size={17}/> Run payroll</button></div><div className="stats-grid"><StatCard label="Monthly payroll" value={`$${(total / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}`} change="+3.4%" tone="blue"/><StatCard label="Annual payroll" value={`$${total.toLocaleString()}`} change="Budget" tone="green"/><StatCard label="Processed" value={employees.filter((e) => e.status === "Active").length} change="This cycle" tone="purple"/><StatCard label="Pending" value={employees.filter((e) => e.status === "Inactive").length} change="Review" tone="orange"/></div><div className="table-card"><table><thead><tr><th>Employee</th><th>Department</th><th>Gross salary</th><th>Tax estimate</th><th>Net pay</th><th>Status</th></tr></thead><tbody>{employees.filter((e) => e.status !== "Inactive").map((employee) => { const tax = (employee.salary || 0) * 0.22 / 12; const gross = (employee.salary || 0) / 12; return <tr key={employee.id}><td><div className="employee-cell"><span className={`avatar avatar-${employee.id % 6}`}>{employee.avatar}</span><strong>{employee.name}</strong></div></td><td>{employee.department}</td><td>${gross.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td><td>${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td><td><strong>${(gross - tax).toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></td><td><span className="status active">Processed</span></td></tr>; })}</tbody></table></div></section>;
}

export default App;