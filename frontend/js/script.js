const form = document.querySelector('form');
const tBody = document.querySelector('#lista-chamados tbody');
let nextID = 3;

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const idFormat = String(nextID).padStart(3, '0');
    const name = document.getElementById('ticket-requester').value.trim();
    const category = document.getElementById('ticket-category').value.trim();
    const priority = document.getElementById('ticket-priority').value.trim();
    const description = document.getElementById('ticket-description').value.trim();
    const newLine = document.createElement('tr');
    const currentID = document.getElementById('current-id');
    const currentIdFormat = Number(currentID);
    while(currentIdFormat > nextID){
        nextID++
    }
    newLine.innerHTML = `
        <th id="${idFormat}" scope="row">${idFormat}</th>
        <td>${name}</td>
        <td>${category}</td>
        <td>${priority}</td>
        <td>${description}</td>
    `;
    tBody.appendChild(newLine);
})