import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout, clearAdminSession, getStoredAdmin } from "../api/auth";
import toast from "react-hot-toast";

const AdminLayout = () => {
  const navigate = useNavigate();
  const admin = getStoredAdmin();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      /* cookie may already be cleared */
    }
    clearAdminSession();
    toast.success("Đã đăng xuất");
    navigate("/login");
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <aside className="col-md-3 col-lg-2 admin-sidebar text-white p-3">
          <h4 className="mb-4">Admin Panel</h4>
          <p className="small text-secondary mb-4">
            Xin chào, <strong className="text-white">{admin?.full_name}</strong>
          </p>
          <nav className="nav flex-column">
            <NavLink to="/dashboard" className="nav-link">
              Dashboard
            </NavLink>
            <NavLink to="/products" className="nav-link">
              Quản lý sản phẩm
            </NavLink>
            <NavLink to="/users" className="nav-link">
              Quản lý người dùng
            </NavLink>
          </nav>
          <button
            type="button"
            className="btn btn-outline-light btn-sm mt-4 w-100"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </aside>
        <main className="col-md-9 col-lg-10 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
