const express = require("express");
const sql = require("mssql"); // Dùng thư viện thuần JS
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Cấu hình kết nối qua TCP/IP (Cổng 1433)
const config = {
  user: "toan2", // Tên tài khoản SQL (thường là sa)
  password: "123456", // Nhập mật khẩu SQL của bạn vào đây
  server: "localhost",
  database: "QuanLySinhVien",
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};
// ... (Phần khai báo express, sql, config giữ nguyên như file cũ của bạn)

// API LẤY DỮ LIỆU
app.get("/get-students", async (req, res) => {
  try {
    let pool = await sql.connect(config);
    const result = await pool.request().query("SELECT * FROM SinhVien");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send("Lỗi SQL: " + err.message);
  }
});

// ... (Phần app.post và app.listen giữ nguyên)
app.post("/add-student", async (req, res) => {
  try {
    const s = req.body;
    let pool = await sql.connect(config);

    await pool
      .request()
      .input("MaSV", sql.Int, s.id)
      .input("HoTen", sql.NVarChar, s.name)
      .input("NgaySinh", sql.Date, s.dob || null)
      .input("NoiSinh", sql.NVarChar, s.address || null)
      .input("Nganh", sql.NVarChar, s.sector || null)
      .input("ChuyenNganh", sql.NVarChar, s.major || null)
      .input("NienKhoa", sql.Int, s.year ? parseInt(s.year) : null)
      .input("GPA", sql.Float, s.gpa ? parseFloat(s.gpa) : null)
      .input("GioiTinh", sql.NVarChar, s.gender || null)
      .query(`INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, NoiSinh, Nganh, ChuyenNganh, NienKhoa, GPA, GioiTinh) 
                    VALUES (@MaSV, @HoTen, @NgaySinh, @NoiSinh, @Nganh, @ChuyenNganh, @NienKhoa, @GPA, @GioiTinh)`);

    res.send("🎉 THÀNH CÔNG! Dữ liệu đã nằm trong SQL Server!");
  } catch (err) {
    console.error("Lỗi kết nối:", err.message);
    res.status(500).send("Lỗi: " + err.message);
  }
});

app.listen(3000, () => console.log("🚀 Server đang đợi ở cổng 3000..."));
