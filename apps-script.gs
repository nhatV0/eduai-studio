/**
 * Lưu đơn hàng từ website vào Google Sheets.
 *
 * Cách cài (khoảng 3 phút):
 * 1. Tạo một Google Sheet mới, đặt tên ví dụ "Đơn hàng EduAI".
 * 2. Menu Tiện ích mở rộng → Apps Script. Xóa code mẫu, dán toàn bộ file này vào, bấm Lưu.
 * 3. Bấm Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web.
 *      - Thực thi với tư cách: Tôi
 *      - Người có quyền truy cập: Bất kỳ ai
 *    Bấm Triển khai, cấp quyền, rồi sao chép "URL ứng dụng web" (kết thúc bằng /exec).
 * 4. Mở index.html, dán URL đó vào CONFIG.sheetEndpoint.
 *
 * Mỗi đơn mới sẽ thành một dòng trong trang tính "Don hang".
 * Bỏ dấu // ở dòng MailApp bên dưới nếu muốn nhận email báo đơn mới.
 */
const SHEET_NAME = "Don hang";
const COLUMNS = ["thoigian","ma","loai","ten","sdt","email","donvi","mon","lop","goi",
  "bosach","mau","sobai","kemtheo","theloai","thietbi","ai",
  "thoiluong","tile","phongcach","kichban","mota","han","ngansach","thamkhao","trangthai"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(COLUMNS);
      sh.setFrozenRows(1);
    }
    data.thoigian = new Date();
    data.trangthai = "Mới";
    sh.appendRow(COLUMNS.map(c => data[c] !== undefined ? String(data[c]).slice(0, 5000) : ""));
    // MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Đơn hàng mới " + data.ma, JSON.stringify(data, null, 2));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
