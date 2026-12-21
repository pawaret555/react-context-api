import { useContext } from "react";
import { userContext } from "../context/userContext.jsx";

function AppHeader() {
  const userData = useContext(userContext);
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {userData.username}</h2>
    </div>
  );
}

export default AppHeader;
