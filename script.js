document.addEventListener("DOMContentLoaded", () => {
    const row = document.querySelector(".row");
    const urlParams = new URLSearchParams(window.location.search);
    const kurs = urlParams.get('kurs');
    

    let filteredStudents = Students;
    if (kurs) {
        filteredStudents = Students.filter(student => 
            student.kurs.toLowerCase().includes(kurs.toLowerCase())
        );
    }
    

    filteredStudents.forEach(Student => {
        let col3 = document.createElement("div")
        col3.classList.add("col-3", "mt-4")
        col3.innerHTML = `
        <div class="card" style="width: 100%;">
            <img src="${Student.rasm}" class="card-img-top" alt="${Student.fio}">
            <div class="card-body">
                <h5 class="card-title">${Student.fio}</h5>
                <p class="card-text">${Student.kurs}</p>
                <a href="singlPage.html?id=${Student.id}" class="btn btn-primary">Batafsil ma'lumot</a>
            </div>
        </div>
        `
        row.append(col3)
    })
    

    const toliqRoyxatBtn = document.querySelector(".toliq-royxat-btn");
    toliqRoyxatBtn.addEventListener("click", function() {
        alert("To'liq ro'yxat sahifasi tez orada qo'shiladi!");
    });


    const searchInput = document.querySelector(".search-box input");
    searchInput.addEventListener("input", function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll(".card");
        
        cards.forEach(card => {
            const title = card.querySelector(".card-title").textContent.toLowerCase();
            const text = card.querySelector(".card-text").textContent.toLowerCase();
            
            if (title.includes(searchTerm) || text.includes(searchTerm)) {
                card.parentElement.style.display = "block";
            } else {
                card.parentElement.style.display = "none";
            }
        });
    });
})