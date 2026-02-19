let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes() {

    const notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    notes.forEach((note, index) => {

        const div = document.createElement("div");

        div.className = "note";

        div.innerHTML = `
            ${note}
            <button class="delete-btn" onclick="deleteNote(${index})">
                Delete
            </button>
        `;

        notesList.appendChild(div);
    });
}

function addNote() {

    const input = document.getElementById("noteInput");

    const text = input.value.trim();

    if (text === "") {
        alert("Write something");
        return;
    }

    notes.push(text);

    saveNotes();

    displayNotes();

    input.value = "";
}

function deleteNote(index) {

    notes.splice(index, 1);

    saveNotes();

    displayNotes();
}

displayNotes();
