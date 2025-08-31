// script.js

// Function to load HTML content into a target element by class name
function loadContent(url, targetClass) {
    fetch(url)
        .then(response => response.text())
        .then(html => {
            const target = document.querySelector(`.${targetClass}`);
            if (target) {
                target.innerHTML = html;
                attachMenu1Events();
            }
        })
        .catch(err => console.error('Error loading content:', err));
}

// Menu navigation click handler for index.html
document.querySelectorAll('.nav .menulist').forEach((menuLink, idx) => {
    menuLink.addEventListener('click', function(e) {
        e.preventDefault();
        // Remove active class from all menu links
        document.querySelectorAll('.nav .menulist').forEach(link => {
            link.classList.remove('menu-actv', 'active');
        });
        // Add active class to clicked menu
        this.classList.add('menu-actv', 'active');
        // Load corresponding menu page
        loadContent(`views/menu${idx + 1}.html`, 'menus');
    });
});

// Example usage: load menu1.html into element with class "menu1"
loadContent('views/menu1.html', 'menus');


// Reload the page when the refresh icon is clicked
document.querySelector('.refresh-icon').addEventListener('click', function() {
    location.reload();
});


// Show email ID in a popup when the email icon is clicked
document.querySelector('.email-icon').addEventListener('click', function() {
    alert('Email: darshan@webmotion.tech');
});


// Show ribbon menu below menu when menu icon is clicked
document.querySelector('.menu-icon').addEventListener('click', function() {
    const ribbonMenu = document.querySelector('.ribbon-menu');
    if (ribbonMenu) {
        ribbonMenu.style.display = ribbonMenu.style.display === 'block' ? 'none' : 'block';
    }
});


// Show profile popup when the profile name icon is clicked
document.querySelector('.profile-name').addEventListener('click', function() {
    const profileDetails = document.querySelector('.profile-details');
    
    if (profileDetails) {
        profileDetails.style.display = profileDetails.style.display === 'block' ? 'none' : 'block';
    }   
});


// Show notification popup when the notification icon is clicked
document.querySelector('.noti').addEventListener('click', function() {
    const notification = document.querySelector('.notification-message');
    if (notification) {
        notification.style.display = notification.style.display === 'block' ? 'none' : 'block';
    }
});


function attachMenu1Events() {
    // Timer functionality
    const timer1Btn = document.querySelector('.timer-1');
    const timer2Btn = document.querySelector('.timer-2');
    if (timer1Btn && timer2Btn) {
        let timerInterval;
        let seconds = 0, minutes = 0, hours = 0;

        function updateTimerDisplay() {
            const hh = String(hours).padStart(2, '0');
            const mm = String(minutes).padStart(2, '0');
            const ss = String(seconds).padStart(2, '0');
            timer2Btn.textContent = `${hh}:${mm}:${ss}`;
        }

        timer1Btn.addEventListener('click', function() {
            this.style.display = 'none';
            timer2Btn.style.display = 'inline-block';
            updateTimerDisplay();
            timerInterval = setInterval(() => {
                seconds++;
                if (seconds === 60) {
                    seconds = 0;
                    minutes++;
                }
                if (minutes === 60) {
                    minutes = 0;
                    hours++;
                }
                updateTimerDisplay();
            }, 1000);
        });

        timer2Btn.addEventListener('click', function() {
            clearInterval(timerInterval);
            seconds = 0;
            minutes = 0;
            hours = 0;
            updateTimerDisplay();
            this.style.display = 'none';
            timer1Btn.style.display = 'inline-block';
        });
    }

    // To-Do List functionality
    const optionToDoBtn = document.querySelector('.option-to-do');
    if (optionToDoBtn) {
        optionToDoBtn.addEventListener('click', function() {
            showToDoModal();
        });
    }


    // Tab switching functionality
    function activateTab(tabId) {
        for (let i = 1; i <= 6; i++) {
            const tab = document.querySelector(`#tab${i} .nav-link`);
            const content = document.getElementById(`tab${i}-content`);
            if (tab) tab.classList.remove('tab-actv', 'active');
            if (content) content.style.display = 'none';
        }
        const activeTab = document.querySelector(`#${tabId} .nav-link`);
        const activeContent = document.getElementById(`${tabId}-content`);
        if (activeTab) activeTab.classList.add('tab-actv', 'active');
        if (activeContent) activeContent.style.display = 'block';
    }

    for (let i = 1; i <= 6; i++) {
        const tabElement = document.getElementById(`tab${i}`);
        if (tabElement) {
            tabElement.addEventListener('click', function(e) {
                e.preventDefault();
                activateTab(`tab${i}`);
            });
        }
    }

    // Show tab1 by default
    activateTab('tab1');
}



// function showToDoModal(action = 'add', toDoItem = null) {
//     let modal = document.querySelector('.to-do-modal');
//     if (!modal) {
//         modal = document.createElement('div');
//         modal.className = 'to-do-modal';
//         modal.style.position = 'fixed';
//         modal.style.top = '50%';
//         modal.style.left = '50%';
//         modal.style.transform = 'translate(-50%, -50%)';
//         modal.style.background = '#fff';
//         modal.style.padding = '20px';
//         modal.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
//         modal.style.zIndex = '1000';
//         modal.innerHTML = `
//             <h3>${action.charAt(0).toUpperCase() + action.slice(1)} To-Do</h3>
//             <input type="text" class="to-do-input" value="${toDoItem ? toDoItem.text : ''}" placeholder="Enter to-do">
//             <div style="margin-top:10px;">
//                 <button class="to-do-save">${action === 'delete' ? 'Delete' : 'Save'}</button>
//                 <button class="to-do-cancel">Cancel</button>
//             </div>
//         `;
//         document.body.appendChild(modal);

//         modal.querySelector('.to-do-cancel').addEventListener('click', function() {
//             modal.remove();
//         });

//         modal.querySelector('.to-do-save').addEventListener('click', function() {
//             const input = modal.querySelector('.to-do-input').value.trim();
//             if (action === 'add' && input) {
//                 addToDo(input);
//             } else if (action === 'edit' && toDoItem && input) {
//                 editToDo(toDoItem, input);
//             } else if (action === 'delete' && toDoItem) {
//                 deleteToDo(toDoItem);
//             }
//             modal.remove();
//         });
//     }
// }

// function addToDo(text) {
//     const list = document.querySelector('.to-do');
//     if (list) {
//         const item = document.createElement('div');
//         item.className = 'to-do-item';
//         item.textContent = text;
//         item.style.cursor = 'pointer';
//         item.addEventListener('click', function() {
//             showToDoModal('edit', { element: item, text });
//         });
//         const delBtn = document.createElement('button');
//         delBtn.textContent = 'Delete';
//         delBtn.style.marginLeft = '10px';
//         delBtn.addEventListener('click', function(e) {
//             e.stopPropagation();
//             showToDoModal('delete', { element: item, text });
//         });
//         item.appendChild(delBtn);
//         list.appendChild(item);
//     }
// }

// function editToDo(toDoItem, newText) {
//     if (toDoItem && toDoItem.element) {
//         toDoItem.element.firstChild.textContent = newText;
//     }
// }

// function deleteToDo(toDoItem) {
//     if (toDoItem && toDoItem.element) {
//         toDoItem.element.remove();
//     }
// }
function showToDoModal() {
    let modal = document.querySelector('.to-do-modal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.className = 'to-do-modal';
    modal.classList.add('shadow-lg', 'p-3', 'mb-5', 'bg-body', 'rounded');
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.transform = 'translate(-50%, -50%)';
    modal.style.background = '#fff';
    modal.style.padding = '20px';
    modal.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
    modal.style.zIndex = '1000';
    modal.innerHTML = `
        <div style="cursor:pointer;padding:10px 0;">ADD</div>
        <hr>
        <div style="cursor:pointer;padding:10px 0;">EDIT</div>
        <hr>
        <div style="cursor:pointer;padding:10px 0;">DELETE</div>
        <div style="margin-top:15px;text-align:right;">
            <button class="to-do-cancel">Cancel</button>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.to-do-cancel').addEventListener('click', function() {
        modal.remove();
    });
}

// // Tab switching functionality for menu1.html
// document.addEventListener('DOMContentLoaded', function() {
//     function activateTab(tabId) {
//         // Remove tab-actv from all tabs and hide all tab contents
//         for (let i = 1; i <= 6; i++) {
//             document.querySelector(`#tab${i} .nav-link`).classList.remove('tab-actv', 'active');
//             document.getElementById(`tab${i}-content`).style.display = 'none';
//         }
//         // Add tab-actv and active to selected tab, show its content
//         document.querySelector(`#${tabId} .nav-link`).classList.add('tab-actv', 'active');
//         document.getElementById(`${tabId}-content`).style.display = 'block';
//     }

//     // Attach click listeners to tabs
//     for (let i = 1; i <= 6; i++) {
//         document.getElementById(`tab${i}`).addEventListener('click', function(e) {
//             e.preventDefault();
//             activateTab(`tab${i}`);
//         });
//     }

//     // Show tab1 by default
//     activateTab('tab1');
// });


