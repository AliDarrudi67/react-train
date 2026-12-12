import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  useEffect(() => {
    if (!isLogin) {
      navigate("/");
    }
  }, []);
  return children;
};
export default PrivateRoute;
