import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/interceptor";

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 10;

  const fetchProjects = async () => {
    try {
      const res = await api.get(
        `project?page=${page}&limit=${limit}`
      );

      setProjects(res.data.data);
      setTotalPages(res.data.pagination.totalPages);

    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [page]);

  // 🗑️ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;

    try {
      await api.delete(`project/${id}`);

      setProjects(prev => prev.filter(p => p._id !== id));

    } catch (error) {
      alert("Delete failed");
    }
  };

  // STATUS UPDATE
  const handleStatus = async (status, id) => {
    try {
      await api.patch(`project/${id}/status`, {
        status
      });

      setProjects(prev =>
        prev.map(p =>
          p._id === id ? { ...p, status } : p
        )
      );

    } catch (error) {
      alert("Update failed");
    }
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-3">
        <h4>Projects</h4>
      </div>

      <div className="card shadow-sm rounded-4 border-0">
        <div className="card-body p-0">

          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th className="ps-4">#</th>
                <th>Name</th>
                <th>Manager</th>
                <th>Status</th>
                <th>Deadline</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-3">
                    No Projects Found
                  </td>
                </tr>
              ) : (
                projects.map((project, index) => (
                  <tr key={project._id}>
                    <td className="ps-4">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td>{project.name}</td>
                    <td className="text-capitalize">{project.manager?.name || "-"}</td>

                    <td>
                      <select
                        className="form-control"
                        value={project.status}
                        onChange={(e) =>
                          handleStatus(e.target.value, project._id)
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>

                    <td>
                      {project.deadline
                        ? new Date(project.deadline).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="text-end pe-4">
                        <Link
                              to={`/project-details/${project._id}`}
                              className="btn btn-sm btn-outline-primary rounded-3 me-2"
                              title="View Detail"
                            >
                              <i className="fa fa-circle-info"></i>
                        </Link>
                      <Link
                        to={`/save-projects/${project._id}`}
                        className="btn btn-sm btn-outline-primary me-2"
                        title="Edit Detail"
                      >
                        <i className="fa fa-edit"></i>
                      </Link>

                      <button
                        onClick={() => handleDelete(project._id)}
                        className="btn btn-sm btn-outline-danger"
                        title="Delete"
                      >
                        <i className="fa fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* 🔥 PAGINATION */}
          <div className="d-flex justify-content-between align-items-center p-3">
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={page === 1}
              onClick={() => setPage(prev => prev - 1)}
            >
              Prev
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={page === totalPages}
              onClick={() => setPage(prev => prev + 1)}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Project;