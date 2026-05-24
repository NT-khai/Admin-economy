import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../api/dashboard";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return <p>Đang tải dashboard...</p>;
  }

  if (!stats) {
    return <p className="text-danger">Không tải được dữ liệu dashboard.</p>;
  }

  const cards = [
    { label: "Người dùng", value: stats.totalUsers, color: "primary" },
    { label: "Sản phẩm", value: stats.totalProducts, color: "success" },
    { label: "Giỏ hàng", value: stats.totalCarts, color: "warning" },
    { label: "Mục trong giỏ", value: stats.totalCartItems, color: "info" },
    { label: "Admin", value: stats.adminCount, color: "dark" },
    { label: "User active", value: stats.activeUsers, color: "secondary" },
  ];

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row g-3 mb-4">
        {cards.map((card) => (
          <div key={card.label} className="col-md-4 col-lg-2">
            <div className={`card stat-card border-${card.color}`}>
              <div className="card-body text-center">
                <h3 className={`text-${card.color}`}>{card.value}</h3>
                <p className="mb-0 small text-muted">{card.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card stat-card">
            <div className="card-header bg-white d-flex justify-content-between">
              <strong>Sản phẩm mới</strong>
              <Link to="/products">Xem tất cả</Link>
            </div>
            <div className="card-body p-0">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Giá</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentProducts?.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.title}</td>
                      <td>${Number(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card stat-card">
            <div className="card-header bg-white d-flex justify-content-between">
              <strong>Người dùng mới</strong>
              <Link to="/users">Xem tất cả</Link>
            </div>
            <div className="card-body p-0">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentUsers?.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td>{u.full_name}</td>
                      <td>
                        <span className="badge bg-secondary">{u.role}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
