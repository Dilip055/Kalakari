import { Navigate } from "react-router"


export const ShowonLogin = ({children}) => {
    if(sessionStorage.getItem("user") != null) {
        return children
    }
    else return null
}

export const ShowonLogout = ({children}) => {
    if(sessionStorage.getItem("user") === null) {
        return children
    }
    else return null
}
const ProtectedRoute = ({ children }) => {
    const user = sessionStorage.getItem('user');
    const parsedUser = user ? JSON.parse(user) : null;
  
    if (parsedUser) {
      return children;
    }
    
    return <Navigate to="/login" replace />;
  };

  export default ProtectedRoute;