# Admin Panel

Trang quản trị riêng cho admin (port **3002**).

## Chạy

```bash
cd admin
npm install
npm start
```

Mở http://localhost:3002/login

## Tài khoản admin

Cần user có `role = admin` trong database. Có thể cập nhật trực tiếp trong MySQL:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

## API sử dụng

- `POST /auth/admin/login` — đăng nhập admin
- `GET /admin/dashboard/stats` — thống kê dashboard
- `GET/POST/PUT/DELETE /admin/users` — CRUD user (admin only)
- `GET/POST/PUT/DELETE /products` — CRUD sản phẩm (POST/PUT/DELETE admin only)
