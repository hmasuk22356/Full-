(function(){
    var moniteg_link = "https://otieu.com/4/9792479"; // আপনার Moniteg Direct Link দিন
    var delay = 2000; // 2000 = 2 সেকেন্ড পরে Redirect হবে

    // === Impression Track ===
    var iframe = document.createElement("iframe");
    iframe.style.width = "1px";
    iframe.style.height = "1px";
    iframe.style.visibility = "hidden";
    iframe.style.border = "0";
    iframe.src = moniteg_link;
    document.body.appendChild(iframe);

    // === Redirect ===
    setTimeout(function(){
        window.location.href = moniteg_link;
    }, delay);
})();
