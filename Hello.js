// 1. ฟังก์ชันเมื่อกดปุ่มใหญ่ในหน้าเว็บ
function goToGallery() {
    // แสดงกล่องข้อความ (เปลี่ยนจาก alert)
    document.getElementById('customAlert').style.display = 'flex';
}

// 2. ฟังก์ชันเมื่อกด "ยังก่อน"
function closeModal() {
    document.getElementById('customAlert').style.display = 'none';
}

// 3. ฟังก์ชันเมื่อกด "พร้อมแล้ว!"
function confirmGo() {
    // ปิดกล่องก่อนไป
    document.getElementById('customAlert').style.display = 'none';
    // เปลี่ยนหน้า
    window.location.href = "index2.html";
}