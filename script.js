document.addEventListener('DOMContentLoaded', function() { // يضمن تحميل الصفحة قبل تشغيل الكود
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (navToggle) { // تحقق من وجود الزر
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show'); // تبديل الفئة 'show'
        });
    }
});