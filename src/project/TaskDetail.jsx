import { useEffect, useState } from "react";
import api from "../api/interceptor";
import { useParams, Link } from "react-router-dom";

const TaskDetail = () => {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTask = async () => {
    try {
      const res = await api.get(`task/${id}`);
      setTask(res.data.data);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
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

  if (!task) {
    return <div className="text-center py-5">No Task Found</div>;
  }

  return (
    <div className="container py-5">

      {/* 🔙 Back */}
      <Link to="/tasks" className="btn btn-outline-secondary mb-4">
        ← Back
      </Link>

      {/* 🔥 HEADER */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">

            <div>
              <h2 className="fw-bold text-capitalize mb-1">
                {task.title}
              </h2>
              <p className="text-muted mb-0">
                {task.description}
              </p>
            </div>

            <span className={`badge bg-${getStatusBadge(task.status)} px-3 py-2 text-capitalize`}>
              {task.status}
            </span>

          </div>

        </div>
      </div>

      {/* 🔥 INFO GRID */}
      <div className="row g-3">

        {/* 👤 EMPLOYEE */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <p className="text-muted small mb-2">Assigned To</p>

              <div className="fw-semibold text-capitalize">
                {task.employee?.name}
              </div>

              <div className="text-muted small">
                {task.employee?.email}
              </div>
            </div>
          </div>
        </div>

        {/* 📁 PROJECT */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <p className="text-muted small mb-2">Project</p>

              <div className="fw-semibold">
                {task.project?.name}
              </div>
            </div>
          </div>
        </div>

        {/* 🏷️ TYPE */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <p className="text-muted small mb-2">Type</p>

              <div className="fw-semibold">
                {task.types?.name}
              </div>
            </div>
          </div>
        </div>

        {/* 📅 DEADLINE */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <p className="text-muted small mb-2">Deadline</p>

              <div className="fw-semibold">
                {new Date(task.deadline).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 🕒 CREATED */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <p className="text-muted small mb-2">Created On</p>

              <div className="fw-semibold">
                {new Date(task.createdAt).toLocaleDateString("en-US", {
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

export default TaskDetail;