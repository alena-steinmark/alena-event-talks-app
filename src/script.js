document.addEventListener('DOMContentLoaded', () => {
    const talksData = [
        // This will be replaced by the build script with actual data from data.json
    ];

    const scheduleContainer = document.getElementById('schedule-container');
    const categorySearchInput = document.getElementById('category-search');

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function renderSchedule(filterCategory = '') {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

        let talkIndex = 0;
        const totalTalks = talksData.length;
        const lunchBreakTalkIndex = Math.floor(totalTalks / 2); // Lunch after the third talk

        for (let i = 0; i < totalTalks; i++) {
            // Add a talk
            const talk = talksData[talkIndex];
            const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000);

            const talkElement = document.createElement('div');
            talkElement.classList.add('talk-card');

            let isFiltered = false;
            if (filterCategory && !talk.category.some(cat => cat.toLowerCase().includes(filterCategory.toLowerCase()))) {
                isFiltered = true;
                talkElement.classList.add('filtered');
            }

            talkElement.innerHTML = `
                <div class="time-slot">${formatTime(currentTime)} - ${formatTime(talkEndTime)}</div>
                <div class="talk-details">
                    <h3 class="talk-title">${talk.title}</h3>
                    <p class="talk-speakers">${talk.speakers.join(' and ')}</p>
                    <p class="talk-categories">${talk.category.map(cat => `<span class="talk-category">${cat}</span>`).join('')}</p>
                    <p class="talk-description">${talk.description}</p>
                </div>
            `;
            scheduleContainer.appendChild(talkElement);

            currentTime = talkEndTime; // Update current time for next event

            // Add 10-minute transition, except after the last talk
            if (talkIndex < totalTalks - 1) {
                const transitionEndTime = new Date(currentTime.getTime() + 10 * 60 * 1000);
                const transitionElement = document.createElement('div');
                transitionElement.classList.add('break-card'); // Using break-card for consistent styling
                transitionElement.innerHTML = `
                    <div class="time-slot">${formatTime(currentTime)} - ${formatTime(transitionEndTime)}</div>
                    <div class="talk-details">Transition</div>
                `;
                if (isFiltered) { // If previous talk was filtered, hide transition too
                    transitionElement.classList.add('filtered');
                }
                scheduleContainer.appendChild(transitionElement);
                currentTime = transitionEndTime;
            }


            // Add lunch break after the third talk
            if (talkIndex === lunchBreakTalkIndex) {
                const lunchEndTime = new Date(currentTime.getTime() + 60 * 60 * 1000); // 1 hour lunch
                const lunchElement = document.createElement('div');
                lunchElement.classList.add('break-card');
                lunchElement.innerHTML = `
                    <div class="time-slot">${formatTime(currentTime)} - ${formatTime(lunchEndTime)}</div>
                    <div class="talk-details">LUNCH BREAK</div>
                `;
                scheduleContainer.appendChild(lunchElement);
                currentTime = lunchEndTime;
                }
            talkIndex++;
        }
    }

    categorySearchInput.addEventListener('input', (event) => {
        renderSchedule(event.target.value);
    });

    // Initial render
    renderSchedule();
});
