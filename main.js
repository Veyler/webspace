
fetch('data.json')
    .then(response => {
        return response.json();
    })
    .then(data => {
        const container = document.getElementById("updates");
        container.classList.add('update-container')

        data.updates.forEach(update => {
            const entry = document.createElement('div');
            entry.classList.add('update-entry');

            const date = document.createElement('span');
            date.classList.add('update-date');

            const parsedDate = new Date(update.date + 'T00:00:00');
            date.textContent = parsedDate.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });

            const message = document.createElement('p');
            message.classList.add('update-message');
            message.textContent = update.message;

            entry.appendChild(date);
            entry.appendChild(message);

            container.appendChild(entry);
        });
    })