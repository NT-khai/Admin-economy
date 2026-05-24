import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";

const emptyForm = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
  rating_rate: "",
  rating_count: "",
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts(page, 10);
      setProducts(data.data ?? []);
      setPagination({
        totalPages: data.totalPages ?? 1,
        total: data.total ?? 0,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      title: product.title ?? "",
      price: String(product.price ?? ""),
      description: product.description ?? "",
      category: product.category ?? "",
      image: product.image ?? "",
      rating_rate:
        product.rating_rate != null ? String(product.rating_rate) : "",
      rating_count:
        product.rating_count != null ? String(product.rating_count) : "",
    });
    setShowModal(true);
  };

  const buildPayload = () => {
    const payload = {
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim() || undefined,
      category: form.category.trim() || undefined,
      image: form.image.trim() || undefined,
    };
    if (form.rating_rate !== "") {
      payload.rating_rate = Number(form.rating_rate);
    }
    if (form.rating_count !== "") {
      payload.rating_count = Number(form.rating_count);
    }
    return payload;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = buildPayload();
      if (editingId) {
        await updateProduct(editingId, payload);
        toast.success("Cập nhật sản phẩm thành công");
      } else {
        await createProduct(payload);
        toast.success("Thêm sản phẩm thành công");
      }
      setShowModal(false);
      loadProducts();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id);
      toast.success("Đã xóa sản phẩm");
      loadProducts();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Quản lý sản phẩm</h2>
        <button type="button" className="btn btn-dark" onClick={openCreate}>
          + Thêm sản phẩm
        </button>
      </div>

      <div className="card stat-card">
        <div className="card-body p-0">
          {loading ? (
            <p className="p-4 mb-0">Đang tải...</p>
          ) : (
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Ảnh</th>
                  <th>Tên</th>
                  <th>Giá</th>
                  <th>Danh mục</th>
                  <th className="text-end">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      {p.image ? (
                        <img
                          src={p.image}
                          alt=""
                          width={48}
                          height={48}
                          style={{ objectFit: "cover" }}
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>{p.title}</td>
                    <td>${Number(p.price)}</td>
                    <td>{p.category ?? "—"}</td>
                    <td className="text-end table-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => openEdit(p)}
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(p.id)}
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
          Tổng {pagination.total} sản phẩm — Trang {page}/{pagination.totalPages}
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
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingId ? "Sửa sản phẩm" : "Thêm sản phẩm"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  />
                </div>
                <div className="modal-body row g-3">
                  <div className="col-md-8">
                    <label className="form-label">Tên *</label>
                    <input
                      className="form-control"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Giá *</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="form-control"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Danh mục</label>
                    <input
                      className="form-control"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">URL ảnh</label>
                    <input
                      className="form-control"
                      value={form.image}
                      onChange={(e) =>
                        setForm({ ...form, image: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Mô tả</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Rating</label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      className="form-control"
                      value={form.rating_rate}
                      onChange={(e) =>
                        setForm({ ...form, rating_rate: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Số đánh giá</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control"
                      value={form.rating_count}
                      onChange={(e) =>
                        setForm({ ...form, rating_count: e.target.value })
                      }
                    />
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

export default Products;
