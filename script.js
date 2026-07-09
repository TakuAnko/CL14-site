document.querySelectorAll('.butterfly').forEach(function (el) {
    el.addEventListener('click', function () {
       el.style.left = Math.floor(Math.random() * 880)  + "px";
        el.style.top = Math.floor(Math.random() * 464)  + "px";
});
});
document.querySelectorAll('.foo').forEach(function (el) {
    el.addEventListener('click', function () {
       el.style.left = 360+Math.floor(Math.random() * 430) + "px";
        el.style.top = 190+Math.floor(Math.random() * 95)  + "px";
});
});