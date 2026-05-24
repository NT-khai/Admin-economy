import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getUsers, createUser, updateUser, deleteUser } from "../api/users";
import { getStoredAdmin } from "../api/auth";

const emptyForm = {
  full_name: "",
  email: "",
  password: "",
  role: "user",
  active: true,
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const currentAdmin = getStoredAdmin();

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUsers(page, 10, search);
      setUsers(data.data ?? []);
      setPagination({
        totalPages: data.totalPages ?? 1,
        total: data.total ?? 0,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (user) => {
    setEditingId(user.id);
    setForm({
      full_name: user.full_name ?? "",
      email: user.email ?? "",
      password: "",
      role: user.role ?? "user",
      active: user.active ?? true,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        role: form.role,
        active: form.active,
      };
      if (form.password) {
        payload.password = form.password;
      }

      if (editingId) {
        await updateUser(editingId, payload);
        toast.success("Cập nhật người dùng thành công");
      } else {
        if (!form.password) {
          throw new Error("Mật khẩu là bắt buộc khi tạo user");
        }
        await createUser({ ...payload, password: form.password });
        toast.success("Thêm người dùng thành công");
      }
      setShowModal(false);
      loadUsers();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa người dùng này?")) return;
    try {
      await deleteUser(id);
      toast.success("Đã xóa người dùng");
      loadUsers();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="mb-0">Quản lý người dùng</h2>
        <button type="button" className="btn btn-dark" onClick={openCreate}>
          + Thêm người dùng
        </button>
      </div>

      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Tìm theo tên hoặc email..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-outline-dark">
            Tìm
          </button>
        </div>
      </form>

      <div className="card stat-card">
        <div className="card-body p-0">
          {loading ? (
            <p className="p-4 mb-0">Đang tải...</p>
          ) : (
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Active</th>
                  <th className="text-end">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.full_name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`badge ${u.role === "admin" ? "bg-dark" : "bg-secondary"}`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td>{u.active ? "✓" : "✗"}</td>
                    <td className="text-end table-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => openEdit(u)}
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        disabled={u.id === currentAdmin?.id}
                        onClick={() => handleDelete(u.id)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <span className="text-muted small">
          Tổng {pagination.total} người dùng — Trang {page}/{pagination.totalPages}
        </span>
        <div>
          <button
            type="button"
            className="btn btn-sm btn-outline-dark me-2"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Trước
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-dark"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Sau
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingId ? "Sửa người dùng" : "Thêm người dùng"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Họ tên *</label>
                    <input
                      className="form-control"
                      value={form.full_name}
                      onChange={(e) =>
                        setForm({ ...form, full_name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">
                      Mật khẩu {editingId ? "(để trống nếu không đổi)" : "*"}
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      required={!editingId}
                      minLength={6}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select
                      className="form-select"
                      value={form.role}
                      onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                      }
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={form.active}
                      onChange={(e) =>
                        setForm({ ...form, active: e.target.checked })
                      }
                      id="activeCheck"
                    />
                    <label className="form-check-label" htmlFor="activeCheck">
                      Tài khoản active
                    </label>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn btn-dark" disabled={saving}>
                    {saving ? "Đang lưu..." : "Lưu"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Users;
