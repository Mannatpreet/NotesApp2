let addBtn = document.getElementById("addNoteBtn");
let notesArea = document.querySelector(".notesArea");
let delBar = document.getElementById("delBar");
let delBtn = document.getElementById("delUnderControls");

let noteCount = 1;

let arrOfData = JSON.parse(localStorage.getItem("allNotes")) || [];

function createNote(id) {
    let note = document.createElement("div");

    note.classList.add("note", `noteNo${id}`);
    note.innerHTML = `
        <div class="noteHeader">
            <h3>${id}</h3>
            <input type="text" id="noteHeading${id}" placeholder="Heading goes here" autocomplete="off"/>
        </div>

        <div class="main">
            <textarea id="TA${id}" placeholder="Content goes here..." autocomplete="off"></textarea>
            <div class="noteControls">
                <button onclick="saveNote(${id})"><i class="fa-solid fa-check"></i></button>
                <button onclick="editNote(${id})"><i class="fa-solid fa-pen"></i></button>
                <button onclick="removeNote(${id})"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>

        <div class="timeDetail">
            <h3 class="timeArea${id}"></h3>
        </div>
    `;

    return note;
}

addBtn.addEventListener("click", () => {
    const newNote = createNote(noteCount);
    notesArea.appendChild(newNote);
    noteCount++;
});

function fetchDate() {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const time = date.toLocaleTimeString('en-GB');
    return `${day}-${month}-${year} ${time}`;
}

function saveNote(id) {
    const heading = document.getElementById(`noteHeading${id}`);
    const content = document.getElementById(`TA${id}`);
    const time = fetchDate();
    document.querySelector(`.timeArea${id}`).innerText = time;

    const obj = {
        id: id,
        heading: heading.value,
        content: content.value,
        time: time
    };

    arrOfData = arrOfData.filter(n => n.id !== id); // remove old
    arrOfData.push(obj); // add updated
    localStorage.setItem("allNotes", JSON.stringify(arrOfData));
}

function editNote(id) {
    document.getElementById(`TA${id}`).focus();
}

function removeNote(id) {
    const note = document.querySelector(`.noteNo${id}`);
    if (note){
        notesArea.removeChild(note);
        arrOfData = arrOfData.filter(n => n.id !== id);
        localStorage.setItem("allNotes", JSON.stringify(arrOfData));
    }
}

function fillPreviousContent(id, headingText, contentText, timeText) {
    document.getElementById(`noteHeading${id}`).value = headingText;
    document.getElementById(`TA${id}`).value = contentText;
    document.querySelector(`.timeArea${id}`).innerText = timeText;
}

delBtn.addEventListener('click', () => {
    const value = Number(delBar.value);
    if (!isNaN(value)) {
        removeNote(value);
    }
});

if (arrOfData.length > 0) {
    for (let obj of arrOfData) {
        const restoredNote = createNote(obj.id);
        notesArea.appendChild(restoredNote);
        fillPreviousContent(obj.id, obj.heading, obj.content, obj.time);
    }
    noteCount = Math.max(...arrOfData.map(n => n.id)) + 1;
}
