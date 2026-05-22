import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import NotAllowed from "./NotAllowed";
import React from "react";
import api from "../api/interceptor";

const ProtectedRoute = ({children, roles = []}) => {
  const [user, setUser] = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("user/profile/me");

        setUser(res.data.data);
        localStorage.clear();
        localStorage.setItem("uname", res.data.data.name);
        localStorage.setItem("role", res.data.data.role);

        window.dispatchEvent(new Event("userUpdated"));

      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  useEffect(()=>{
    console.log(user)
  },[user])

  if(loading) return <Loading/>

  if (user === undefined) return <Loading/>;

  if (user == null) return <Navigate to="/login" replace />;

  if (!roles.includes(user.role))  return <NotAllowed />;

  return React.cloneElement(children, { user });
};

export default ProtectedRoute;