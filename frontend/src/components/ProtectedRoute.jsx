const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : window.location.replace("/");
};

export default ProtectedRoute;
