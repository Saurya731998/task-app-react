import { useEffect, useState } from "react";
import api from "../api/interceptor";
import { Link, useParams, useNavigate } from "react-router-dom";
import Select from "react-select";

const SaveTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    employee: "",
    project: "",
    types: "",
    deadline: "",
  });

  // dropdown states
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [typesList, setTypesList] = useState([]);

  // selected states (IMPORTANT)
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  const [loading, setLoading] = useState(false);

  // FETCH ALL DROPDOWNS
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, projRes, typeRes] = await Promise.all([
          api.get("user/employee/byrole"),
          api.get("project"),
          api.get("type"),
        ]);

        setEmployees(
          empRes.data.data.map(u => ({
            value: u._id,
            label: `${u.name} (${u.email})`,
          }))
        );

        setProjects(
          projRes.data.data.map(p => ({
            value: p._id,
            label: p.name,
          }))
        );

        setTypesList(
          typeRes.data.data.map(t => ({
            value: t._id,
            label: t.name,
          }))
        );

      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  // FETCH TASK (EDIT)
  useEffect(() => {
    if (id) {
      api.get(`task/${id}`)
        .then((res) => {
          const t = res.data.data;

          const empId = t.employee?._id || t.employee;
          const projId = t.project?._id || t.project;
          const typeId = t.types?._id || t.types;

          setForm({
            title: t.title || "",
            description: t.description || "",
            employee: empId,
            project: projId,
            types: typeId,
            deadline: t.deadline
              ? t.deadline.substring(0, 10)
              : "",
          });

          // temp set
          setSelectedEmployee({ value: empId, label: "Loading..." });
          setSelectedProject({ value: projId, label: "Loading..." });
          setSelectedType({ value: typeId, label: "Loading..." });
        });
    }
  }, [id]);

  // FIX SELECT AFTER LOAD
  useEffect(() => {
    if (employees.length && form.employee) {
      const m = employees.find(e => e.value === form.employee);
      if (m) setSelectedEmployee(m);
    }
  }, [employees, form.employee]);

  useEffect(() => {
    if (projects.length && form.project) {
      const m = projects.find(p => p.value === form.project);
      if (m) setSelectedProject(m);
    }
  }, [projects, form.project]);

  useEffect(() => {
    if (typesList.length && form.types) {
      const m = typesList.find(t => t.value === form.types);
      if (m) setSelectedType(m);
    }
  }, [typesList, form.types]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.employee || !form.project || !form.types || !form.deadline) {
      alert("All required fields missing");
      return;
    }

    try {
      setLoading(true);

      if (id) {
        await api.put(`task/${id}`, form);
        alert("Updated");
      } else {
        await api.post("task", form);
        alert("Created");
      }

      navigate("/tasks");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-4">
        <h4>{id ? "Edit Task" : "New Task"}</h4>
        <Link to="/tasks" className="btn btn-outline-danger">Back</Link>
      </div>

      <div className="card p-4">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            {/* TITLE */}
            <div className="col-md-12">
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Task title"
                className="form-control"
                required
              />
            </div>

            {/* DESCRIPTION */}
            <div className="col-12">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="form-control"
                rows="4"
                placeholder="Description"
              />
            </div>

            {/* EMPLOYEE */}
            <div className="col-md-6">
              <Select
                options={employees}
                value={selectedEmployee}
                onChange={(s) => {
                  setSelectedEmployee(s);
                  setForm({ ...form, employee: s?.value || "" });
                }}
                placeholder="Select Employee"
              />
            </div>

            {/* PROJECT */}
            <div className="col-md-6">
              <Select
                options={projects}
                value={selectedProject}
                onChange={(s) => {
                  setSelectedProject(s);
                  setForm({ ...form, project: s?.value || "" });
                }}
                placeholder="Select Project"
              />
            </div>

            {/* TYPES */}
            <div className="col-md-6">
              <Select
                options={typesList}
                value={selectedType}
                onChange={(s) => {
                  setSelectedType(s);
                  setForm({ ...form, types: s?.value || "" });
                }}
                placeholder="Select Type"
              />
            </div>

            {/* DEADLINE */}
            <div className="col-md-6">
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            {/* SUBMIT */}
            <div className="col-12">
              <button className="btn btn-primary" disabled={loading}>
                {loading ? "Saving..." : id ? "Update Task" : "Save Task"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default SaveTask;