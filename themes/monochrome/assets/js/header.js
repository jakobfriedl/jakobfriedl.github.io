window.addEventListener("DOMContentLoaded", function () {
    const dark_mode_btn = document.getElementById("dark_mode_btn");
    const light_mode_btn = document.getElementById("light_mode_btn");

    dark_mode_btn.addEventListener('click', function () {
        dark_mode_btn.classList.add('blurring');
        setTimeout(function () {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.theme = 'dark';
            dark_mode_btn.classList.remove('blurring');
        }, 200);
    });

    light_mode_btn.addEventListener('click', function () {
        light_mode_btn.classList.add('blurring');
        setTimeout(function () {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.theme = 'light';
            light_mode_btn.classList.remove('blurring');
        }, 200);
    });
});
