// รอให้หน้าจอโหลดเสร็จก่อน
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. หาปุ่ม หรือ ตัวหนังสือที่อยากให้กดแล้วไปหน้าถัดไป
    // ในที่นี้ผมจะเลือกตัว 'back-link' ที่คุณเขียนไว้ (หรือสร้างปุ่มใหม่ก็ได้)
    const nextBtn = document.querySelector(".back-link"); 

    if (nextBtn) {
        nextBtn.innerHTML = "ไปหน้าถัดไป👈"; // เปลี่ยนคำแสดงผล (ถ้าต้องการ)
        
        nextBtn.onclick = function() {
            // ย้ายไปหน้าที่เราต้องการ
            // เช็คให้ชัวร์ว่าชื่อไฟล์คือ thankyou.html (ตัวเล็กทั้งหมด)
            window.location.href = "thankyou.html"; 
        };
    }
});

// ฟังก์ชันย้อนกลับ (เอาไว้เผื่อเรียกใช้)
function goBack() {
    window.history.back();
}