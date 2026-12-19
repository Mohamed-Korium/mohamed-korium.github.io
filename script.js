// Получаем элементы меню и разделы сайта
const navLinks = document.querySelectorAll(".navigation a");
const sections = document.querySelectorAll(".main-content > section");

// Переключение разделов
navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (!target) {
            return;
        }

        // Убираем активный класс у всех ссылок
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Скрываем все разделы
        sections.forEach(function(section) {
            section.classList.remove("active");
        });

        // Показываем выбранный раздел
        link.classList.add("active");
        target.classList.add("active");

        // Плавная прокрутка к основному содержимому
        document.querySelector(".main-content").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});