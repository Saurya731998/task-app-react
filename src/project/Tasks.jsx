import { useEffect, useState } from "react";
import api from "../api/interceptor";
import { Link } from "react-router-dom";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [role, setRole] = useState("");

  const limit = 10;

  const fetchTasks = async () => {
    try {
      const res = await api.get(`task?page=${page}&limit=${limit}`);
      setTasks(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    setRole(localStorage.getItem("role") || "");

    const handleUserUpdated = () => {
      setRole(localStorage.getItem("role") || "");
    };

    window.addEventListener("userUpdated", handleUserUpdated);
    return () => window.removeEventListener("userUpdated", handleUserUpdated);
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`task/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleStatus = async (status, id) => {
    try {
      await api.patch(`task/${id}/status`, { status });
      setTasks(prev =>
        prev.map(t => t._id === id ? { ...t, status } : t)
      );
    } catch (error) {
      alert("Update failed");
    }
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-3">
        <h4>Tasks</h4>
        {role !== "employee" && (
          <Link to="/save-task" className="btn btn-primary">
            + Add Task
          </Link>
        )}
      </div>

      <div className="card shadow-sm rounded-4 border-0">
        <div className="card-body p-0">

          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th className="ps-4">#</th>
                <th>Title</th>
                <th>Employee</th>
                <th>Project</th>
                <th>Type</th>
                <th>{role !== "employee" ? "Status": "Completed"}</th>
                <th>Deadline</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-3">
                    No Tasks Found
                  </td>
                </tr>
              ) : (
                tasks.map((task, index) => (
                  <tr key={task._id}>
                    <td className="ps-4">
                      {(page - 1) * limit + index + 1}
                    </td>

                    <td className="text-capitalize">{task.title}</td>

                    <td className="text-capitalize">
                      {task.employee?.name || "-"}
                    </td>

                    <td>{task.project?.name || "-"}</td>

                    <td>{task.types?.name || "-"}</td>

                    <td>
                      {role === "employee" ? (
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            checked={task.status === "completed"}
                            onChange={(e) =>
                              handleStatus(e.target.checked ? "completed" : "pending", task._id)
                            }
                          />
                        </div>
                      ) : (
                        <select
                          className="form-control"
                          value={task.status}
                          onChange={(e) => handleStatus(e.target.value, task._id)}
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      )}
                    </td>

                    <td>
                      {task.deadline
                        ? new Date(task.deadline).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="text-end pe-4">
                      <Link
                        to={`/task-details/${task._id}`}
                        className="btn btn-sm btn-outline-primary rounded-3 me-2"
                        title="View Detail"
                      >
                        <i className="fa fa-circle-info"></i>
                      </Link>

                      {role !== "employee" && (
                        <>
                          <Link
                            to={`/save-task/${task._id}`}
                            className="btn btn-sm btn-outline-primary me-2"
                          >
                            <i className="fa fa-edit"></i>
                          </Link>

                          <button
                            onClick={() => handleDelete(task._id)}
                            className="btn btn-sm btn-outline-danger"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center p-3">
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={page === 1}
              onClick={() => setPage(prev => prev - 1)}
            >
              Prev
            </button>

            <span>Page {page} of {totalPages}</span>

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

export default Tasks;