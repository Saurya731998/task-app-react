import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/interceptor";

const ProjectDetail = () => {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProject = async () => {
    try {
      const res = await api.get(`project/${id}`);
      setProject(res.data.data);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const getStatusBadge = (status) => {
    const map = {
      pending: "warning",
      "in-progress": "info",
      completed: "success",
    };
    return map[status] || "secondary";
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!project) {
    return <div className="text-center py-5">No Data Found</div>;
  }

  return (
    <div className="container py-5">

      {/* Back */}
      <Link to="/projects" className="btn btn-outline-secondary mb-4">
        ← Back
      </Link>

      {/* MAIN CARD */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">

            <div>
              <h2 className="fw-bold text-capitalize mb-1">
                {project.name}
              </h2>
              <p className="text-muted mb-0">
                {project.description}
              </p>
            </div>

            <span className={`badge bg-${getStatusBadge(project.status)} px-3 py-2 text-capitalize`}>
              {project.status}
            </span>

          </div>

        </div>
      </div>

      {/* INFO GRID */}
      <div className="row g-3">

        {/* MANAGER */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">

              <p className="text-muted small mb-2">Manager</p>

              <div className="fw-semibold text-capitalize">
                {project.manager?.name}
              </div>

              <div className="text-muted small">
                {project.manager?.email}
              </div>

            </div>
          </div>
        </div>

        {/* DEADLINE */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">

              <p className="text-muted small mb-2">Deadline</p>

              <div className="fw-semibold">
                {new Date(project.deadline).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>

            </div>
          </div>
        </div>

        {/* CREATED */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">

              <p className="text-muted small mb-2">Created On</p>

              <div className="fw-semibold">
                {new Date(project.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProjectDetail;