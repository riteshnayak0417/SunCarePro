const form = document.getElementById("assessmentForm");

form.addEventListener("submit", function(e){
    e.preventDefault();
    const modal = document.getElementById("successModal");
    modal.style.display = "flex";
    setTimeout(function() {
    modal.style.display = "none";
    form.reset();
    }, 15000);
});

function closeModal(){
    document.getElementById("successModal").style.display = "none";
    form.reset();
}
