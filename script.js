let notes = JSON.parse(localStorage.getItem("notes")) || [];

// display notes on the page load
window.onload = function () {
    displayNotes();
};

// use to add notes
function addNote() {
    const noteInput = document.getElementById("noteInput");

    const noteText = noteInput.value.trim();

    if (noteText === "") return;

    notes.push(noteText);

    localStorage.setItem("notes", JSON.stringify(notes));

    noteInput.value = "";

    displayNotes();
}

// to display notes
function displayNotes(filteredNotes = notes) {
    const container = document.getElementById("notesContainer");

    container.innerHTML ="";

    filteredNotes.forEach((note, index) => {
        const noteDiv = document.createElement("div");

        noteDiv.classList.add("note");

        noteDiv.innerHTML = `
      <p>${note}</p>

      <div class="note-buttons">

        <button onclick="editNote(${index})">
          Edit
        </button>

        <button onclick="deleteNote(${index})">
          Delete
        </button>

      </div>
    `;

    container.appendChild(noteDiv);

    });

}

// to delete notes
function deleteNote(index) {
    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();
}

// to edit notes
function editNote(index){

    const newNote = prompt(
        "Edit your note:",
        notes[index]
    );

    if (newNote !== null){

        notes[index] = newNote;

        localStorage.setItem("notes", JSON.stringify(notes));

        displayNotes();
    }
}

// to search notes
document
    .getElementById("searchInput")
    .addEventListener("input", function () {
        const searchText = this.value.toLowerCase();

        const filtered = notes.filter(note =>
            note.toLowerCase().includes(searchText)
        );

        displayNotes(filtered);
    });