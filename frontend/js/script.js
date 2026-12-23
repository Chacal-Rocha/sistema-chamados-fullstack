const form = document.querySelector('form');
const tBody = document.querySelector('#lista-chamados tbody');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const currentIDs = document.querySelectorAll('#lista-chamados tbody th');
    let nextID = 1;
    if (currentIDs.length > 0) {
        const lastElement = currentIDs[currentIDs.length - 1];
        const lastNumber = Number(lastElement.textContent);
        nextID = lastNumber + 1;
    }
    const idFormat = String(nextID).padStart(3, '0');
    const name = document.getElementById('ticket-requester').value.trim();
    const category = document.getElementById('ticket-category').value.trim();
    const priority = document.getElementById('ticket-priority').value.trim();
    const newLine = document.createElement('tr');
    newLine.innerHTML = `
        <th scope="row">${idFormat}</th>
        <td>${name}</td>
        <td>${category}</td>
        <td>${priority}</td>
        <td>Aberto</td>
    `;
    tBody.appendChild(newLine);
    form.reset();
});