import { useNavigate } from "react-router-dom";
import { setAuthToken } from "../../api";
import { MdDashboard } from "react-icons/md";
import { LuLogOut } from "react-icons/lu";
import './Header.css'

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuthToken(null); // 🔥 remove token from axios
    navigate("/");
  };

  return (
    <div className="header">
      <h2 className="companyTitle">Skill Academy</h2>

      <div className="headerBtnContainer">
        <button onClick={() => navigate("/dashboard")} className="headerBtn">
          <MdDashboard className="headerIcon" />
          Dashboard
        </button>

        <button onClick={handleLogout} className="headerBtn">
          <LuLogOut className="headerIcon" />

          Logout
        </button>
      </div>
    </div>
  );
}