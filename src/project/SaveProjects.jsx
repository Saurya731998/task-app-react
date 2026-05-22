import { useEffect, useState } from "react";
import api from "../api/interceptor";
import { Link, useParams, useNavigate } from "react-router-dom";
import Select from "react-select";

const SaveProjects = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [managers, setManagers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    manager: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    if (id) {
      api
        .get(`project/${id}`)
        .then((res) => {
          const project = res.data?.data || res.data;
          setForm({
            name: project.name || "",
            description: project.description || "",
            manager: project.manager  || "",
            deadline: project.deadline
              ? project.deadline.substring(0, 10)
              : "",
          });

        })
        .catch((err) => {
          console.error("Fetch error:", err);
          setFetchError("Project load karne mein error aaya ");
        });
    }
  }, [id]);

  useEffect(() => {
    api.get("user/manager/byrole")
      .then(res => {
        const options = res.data.data.map(user => ({
          value: user._id,
          label: `${user.name} (${user.email})`
        }));
        setManagers(options);
      })
      .catch(err => console.log(err));
}, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.description ||
      !form.manager ||
      !form.deadline
    ) {
      alert("All fields are required ");
      return;
    }

    try {
      setLoading(true);

      let res;

      if (id) {
        res = await api.put(`project/${id}`, form);
      } else {
        res = await api.post("project", form);
      }

      const isSuccess =
        res.data?.success === true || res.data?.success === undefined;

      if (isSuccess) {
        alert(id ? "Project Has been updated " : "Project Has been saved ");
        navigate("/projects");
      } else {
        alert(res.data?.message || "Something went wrong, try again ");
      }
    } catch (error) {
      const errMsg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Server Error ";
      console.error("Submit error:", error.response?.data || error.message);
      alert(`Error: ${errMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="d-flex justify-content-between mb-4">

        {/*  Title + Subtitle */}
        <div>
          <h4 className="fw-bold mb-0">
            {id ? "Edit Project" : "New Project"}
          </h4>
          <p className="text-muted small mb-0">
            {id
              ? "Update the project details below"
              : "Fill in the details to create a project"}
          </p>
        </div>

        <Link to="/projects" className="btn btn-outline-danger rounded-3 px-2 d-flex align-items-center gap-1">
          ← Back to Projects
        </Link>
      </div>

      {/* Fetch Error */}
      {fetchError && (
        <div className="alert alert-danger">{fetchError}</div>
      )}

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              {/* Project Name */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Project Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter project name"
                  value={form.name}
                  onChange={handleChange}
                  className="form-control rounded-3"
                  required
                />
              </div>

              {/* Manager */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Manager</label>
                <Select
                  options={managers}
                  value={managers.find(u => u.value === form.manager) || null}
                  onChange={(selected) =>
                    setForm({ ...form, manager: selected?.value })
                  }
                  placeholder="Search manager..."
                  isClearable
                  required
                />

              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  name="description"
                  placeholder="Enter description"
                  value={form.description}
                  onChange={handleChange}
                  className="form-control rounded-3"
                  rows="4"
                  required
                />
              </div>

              {/* Deadline */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="form-control rounded-3"
                  required
                />
              </div>

              {/* Submit */}
              <div className="col-12">
                <hr className="mt-2 mb-3" />
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary rounded-3 px-4"
                    disabled={loading}
                  >
                    {loading
                      ? "Saving..."
                      : id
                      ? "Update Project"
                      : "Save Project"}
                  </button>
                  <Link
                    to="/projects"
                    className="btn btn-danger rounded-3 px-4"
                  >
                    Cancel
                  </Link>
                </div>
              </div>

            </div>
          </form>
        </div>
      </div>

    </div>
  );
};

export default SaveProjects;