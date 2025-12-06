// الكود بيشتغل بعد ما الصفحة تفتح بالكامل
document.addEventListener("DOMContentLoaded", function() {

    // 1️⃣ عند الضغط على زرار "Get Started" يظهر رسالة ترحيب
    const startButton = document.querySelector("button");
    if (startButton) {
        startButton.addEventListener("click", function() {
            alert("Welcome to Programming Courses! Let's start learning 🚀");
        });
    }

    // 2️⃣ عند إرسال نموذج التواصل يظهر تأكيد بالإرسال
    const contactForm = document.querySelector("form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault(); // يمنع إعادة تحميل الصفحة
            const name = document.querySelector("input[type='text']").value;
            const email = document.querySelector("input[type='email']").value;
            const message = document.querySelector("textarea").value;

            if (name && email && message) {
                alert(`Thank you ${name}! Your message has been sent successfully.`);
                contactForm.reset(); // يمسح البيانات بعد الإرسال
            } else {
                alert("Please fill in all fields before sending.");
            }
        });
    }

    // 3️⃣ تأثير بسيط عند تمرير الماوس على الكورسات
    const courses = document.querySelectorAll(".course");
    courses.forEach(course => {
        course.addEventListener("mouseover", () => {
            course.style.transform = "scale(1.05)";
            course.style.transition = "0.3s";
        });
        course.addEventListener("mouseout", () => {
            course.style.transform = "scale(1)";
        });
    });
});
