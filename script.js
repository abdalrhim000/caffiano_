let searchBox = document.getElementById("searshbox");
let items = document.querySelectorAll("#list li");

// الفلترة
searchBox.addEventListener("keyup", function () {
    let value = searchBox.value.toLowerCase().trim();

    items.forEach(function (item) {
        let text = item.textContent.toLowerCase();

        if (text.includes(value) && value !== "") {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});

// الهايلايت + الانتقال
items.forEach(function (item) {
    item.addEventListener("click", function () {

        // نشيل أي هايلايت قديم
        items.forEach(i => i.classList.remove("highlight"));

        // نضيف الجديد
        item.classList.add("highlight");

        // نروح له
        item.scrollIntoView({
            behavior: "smooth",
            block: "center"
            
        });
            if (text.includes(value) && value !== "") {
            item.style.display = "flex";
            item.classList.add("highlight"); // تلوين الكارت
        } else {
            item.style.display = "none";
        }

    });
    function openPopup(title, desc) {
  document.getElementById("popup").style.display = "block";
  document.getElementById("popup-title").innerText = title;
  document.getElementById("popup-desc").innerText = desc;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
    // Highlight link لما تدوس عليه
const links = document.querySelectorAll(".footer a");

links.forEach(link => {
  link.addEventListener("click", function () {
    links.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});
    });
