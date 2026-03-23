document.addEventListener("DOMContentLoaded", function() {
    const saveBtn = document.getElementById("saveBtn");
    const noteField = document.getElementById("note");
    const msg = document.getElementById("msg");

    // Load saved note
    if (typeof chrome !== "undefined" && chrome.storage) {
        // Extension
        chrome.storage.local.get("note", function(data){
            if(data.note) noteField.value = data.note;
        });
    } else {
        const savedNote = localStorage.getItem("note");
        if (savedNote) noteField.value = savedNote;
    }

    saveBtn.addEventListener("click", function() {
        if (typeof chrome !== "undefined" && chrome.storage) {
            chrome.storage.local.set({note: noteField.value}, function(){
                msg.textContent = "Note Saved!";
                setTimeout(() => msg.textContent = "", 2000);
            });
        } else {
            localStorage.setItem("note", noteField.value);
            msg.textContent = "Note Saved!";
            setTimeout(() => msg.textContent = "", 2000);
        }
    });
});