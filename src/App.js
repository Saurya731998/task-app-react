import { BrowserRouter, Routes, Route } from "react-router-dom";


import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/auth/Login";

import ProtectedRoute from "./components/ProtectedRoute";
import SaveUser from "./pages/users/SaveUser";
import Users from "./pages/users/Users";
import SaveProjects from "./project/SaveProjects";
import Project from "./project/Project";
import SaveTask from "./project/SaveTask";
import Tasks from "./project/Tasks";
import ProjectDetail from "./project/ProjectDetail";
import TaskDetail from "./project/TaskDetail";
import Types from "./project/Types";
import NotFound from "./errors/NotFound";


function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Dashbaoard Routes */}
        <Route element={<MainLayout />}>
          <Route 
            path="/" 
            element={
              <ProtectedRoute roles={["admin", "manager", "employee"]}>
                <Dashboard />
              </ProtectedRoute> 
            } 
          />
        </Route>
        {/* Users Routes */}
        <Route element={<MainLayout />}>
          <Route 
            path="/users" 
            element={
              <ProtectedRoute roles={["admin", "manager"]}>
                  <Users />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Save User Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/save-user/:id?" 
            element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <SaveUser />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* project Routes */}
        <Route element={<MainLayout />}>
          <Route 
            path="/projects" 
            element={
              <ProtectedRoute roles={["admin", "manager"]}>
                  <Project/>
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Save Project Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/save-projects/:id?" 
            element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <SaveProjects />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Project Detail Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/project-details/:id" 
            element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <ProjectDetail />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Task Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/tasks" 
            element={
                <ProtectedRoute roles={["admin", "manager", "employee"]}>
                  <Tasks />
                </ProtectedRoute>
            } 
          />
        </Route>
         {/* Save Task Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/save-task/:id?" 
            element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <SaveTask />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Task Detail Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/task-details/:id" 
            element={
                <ProtectedRoute roles={["admin", "manager", "employee"]}>
                  <TaskDetail />
                </ProtectedRoute>
            } 
          />
        </Route>
        {/* Type Route */}
        <Route element={<MainLayout />}>
          <Route 
            path="/task-types" 
            element={
               <ProtectedRoute roles={["admin", "manager"]}>
                  <Types />
                </ProtectedRoute>
            } 
          />
        </Route>
        
          
        <Route path="*" element={<NotFound/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;