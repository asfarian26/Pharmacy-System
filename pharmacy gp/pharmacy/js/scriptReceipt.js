function toggleBanks() {
    const list = document.getElementById("bankList");
    list.style.display = (list.style.display === "block") ? "none" : "block";
}

document.getElementById("payBtn").addEventListener("click", function(){
    // Normally here you'd send payment info to your server
    // We'll simulate by redirecting to PHP confirmation page
    window.location.href = "confirm.php?txid=" + Math.floor(Math.random()*1000000);
});
