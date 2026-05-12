const topics = [
    {
        id: "start-shutdown",
        category: "Basics",
        title: "Starting and Shutting Down PC",
        content: `
            <h3>How to Start and Shut Down Your PC</h3>
            <p><strong>To Start your PC:</strong></p>
            <ol>
                <li>Find the Power button on your laptop or PC cabinet (it usually has a circle with a small line at the top).</li>
                <li>Press it once. The screen will light up in a few seconds.</li>
            </ol>
            <p><strong>To Shut Down safely (Don't just press the power button!):</strong></p>
            <div class="warning-box">Always shut down properly to avoid losing your files.</div>
            <ol>
                <li>Move your mouse to the bottom-left corner of the screen and click the <strong>Start</strong> button (Windows logo).</li>
                <li>Click on the <strong>Power</strong> icon.</li>
                <li>Click <strong>Shut down</strong>. Wait for the computer to turn off completely.</li>
            </ol>
        `
    },
    {
        id: "create-folder",
        category: "Basics",
        title: "Creating Folders & Files",
        content: `
            <h3>How to Create a Folder</h3>
            <div class="visual-aid">
                <img src="assets/folder_creation.png" alt="How to create a folder illustration">
            </div>
            <p>Folders help you organize your files, just like folders in a filing cabinet!</p>
            <ol>
                <li>Go to your Desktop or open the Documents folder.</li>
                <li>Right-click on an empty space.</li>
                <li>Move your mouse over <strong>New</strong>.</li>
                <li>Click on <strong>Folder</strong>.</li>
                <li>Type a name for your folder (e.g., "Family Photos") and press <span class="keyboard-key">Enter</span>.</li>
            </ol>
        `
    },
    {
        id: "keyboard-shortcuts",
        category: "Basics",
        title: "Keyboard Shortcuts",
        content: `
            <h3>Useful Keyboard Shortcuts</h3>
            <p>Shortcuts make using the computer much faster! Here are the most common ones:</p>
            <ul>
                <li><span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">C</span> : <strong>Copy</strong> (Copies selected text or files)</li>
                <li><span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">V</span> : <strong>Paste</strong> (Pastes what you copied)</li>
                <li><span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">X</span> : <strong>Cut</strong> (Moves and removes the original)</li>
                <li><span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">Z</span> : <strong>Undo</strong> (Oops! Fixes your last mistake)</li>
                <li><span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">S</span> : <strong>Save</strong> (Saves your current document so you don't lose it)</li>
            </ul>
        `
    },
    {
        id: "set-wallpaper",
        category: "Basics",
        title: "Setting Wallpapers",
        content: `
            <h3>How to Set a Background Wallpaper</h3>
            <p>Let's make your computer look beautiful!</p>
            <ol>
                <li>Right-click on an empty space on your Desktop.</li>
                <li>Click on <strong>Personalize</strong> (usually at the very bottom of the menu).</li>
                <li>Click on <strong>Background</strong> on the left menu.</li>
                <li>Choose a picture from the list, or click <strong>Browse</strong> to choose your own photo.</li>
            </ol>
        `
    },
    {
        id: "refresh-pc",
        category: "Basics",
        title: "Refreshing Windows PC",
        content: `
            <h3>How to Refresh Your PC</h3>
            <p>If your computer is running a little slow, refreshing the desktop might help slightly.</p>
            <ol>
                <li>Go to your Desktop.</li>
                <li>Right-click on any empty space.</li>
                <li>Click <strong>Refresh</strong> in the menu.</li>
            </ol>
            <p><strong>Shortcut:</strong> You can just press the <span class="keyboard-key">F5</span> key on your keyboard while on the desktop!</p>
        `
    },
    {
        id: "chrome-tabs",
        category: "Internet",
        title: "Opening Tabs in Chrome",
        content: `
            <h3>Using Tabs in Google Chrome</h3>
            <p>Tabs let you keep multiple websites open at the same time.</p>
            <ol>
                <li>To open a new tab, click the small <strong>+ (plus)</strong> icon at the very top of the Chrome window, right next to your current tab.</li>
                <li>Alternatively, press <span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">T</span> on your keyboard.</li>
                <li>To close a tab, click the small <strong>X</strong> on the tab itself.</li>
            </ol>
            <p>You can switch between websites by clicking on the different tabs at the top!</p>
        `
    },
    {
        id: "create-email",
        category: "Internet",
        title: "Creating Email Accounts",
        content: `
            <h3>How to Create a Gmail Account</h3>
            <p>An email account is like your digital mailbox.</p>
            <ol>
                <li>Open Google Chrome.</li>
                <li>Type <strong>gmail.com</strong> in the search bar and press <span class="keyboard-key">Enter</span>.</li>
                <li>Click on <strong>Create account</strong>.</li>
                <li>Choose <strong>For my personal use</strong>.</li>
                <li>Type your First and Last name, and choose a username (like <em>johnsmith123@gmail.com</em>).</li>
                <li>Create a strong password (mix letters, numbers, and symbols). Write it down on a piece of paper!</li>
            </ol>
        `
    },
    {
        id: "send-email",
        category: "Internet",
        title: "Sending and Checking Emails",
        content: `
            <h3>How to Send an Email</h3>
            <ol>
                <li>Open <strong>gmail.com</strong> and log in.</li>
                <li>Click the big button that says <strong>Compose</strong> on the top left.</li>
                <li>In the "To" field, type the email address of your friend.</li>
                <li>In the "Subject" field, write what the email is about (e.g., "Hello!").</li>
                <li>Type your message in the large white space.</li>
                <li>Click the blue <strong>Send</strong> button at the bottom.</li>
            </ol>
        `
    },
    {
        id: "use-chatgpt",
        category: "Internet",
        title: "Using ChatGPT",
        content: `
            <h3>How to use ChatGPT</h3>
            <p>ChatGPT is like a smart robot friend you can talk to.</p>
            <ol>
                <li>Open Google Chrome.</li>
                <li>Type <strong>chatgpt.com</strong> in the address bar at the top and press <span class="keyboard-key">Enter</span>.</li>
                <li>At the bottom of the screen, you will see a text box. Type your question there, like "Write a poem about dogs."</li>
                <li>Press <span class="keyboard-key">Enter</span> and watch it respond!</li>
            </ol>
        `
    },
    {
        id: "whatsapp-web",
        category: "Internet",
        title: "Using WhatsApp Web",
        content: `
            <h3>How to use WhatsApp on your PC</h3>
            <p>You can type messages from your phone using your computer keyboard!</p>
            <ol>
                <li>Open Google Chrome and type <strong>web.whatsapp.com</strong>. Press <span class="keyboard-key">Enter</span>.</li>
                <li>You will see a square barcode (QR code) on the screen.</li>
                <li>Open WhatsApp on your mobile phone. Tap <strong>Linked devices</strong>, then <strong>Link a device</strong>.</li>
                <li>Point your phone's camera at the computer screen to scan the square barcode.</li>
            </ol>
        `
    },
    {
        id: "mobile-hotspot",
        category: "Advanced",
        title: "Connecting Mobile Internet to PC",
        content: `
            <h3>How to Connect Mobile Hotspot to PC</h3>
            <ol>
                <li>On your Android phone, swipe down from the top and tap <strong>Mobile Hotspot</strong> to turn it on.</li>
                <li>On your computer, click the <strong>Wi-Fi icon</strong> at the bottom-right.</li>
                <li>Find your phone's name, click <strong>Connect</strong>, and type your hotspot password.</li>
            </ol>
        `
    },
    {
        id: "create-pdf",
        category: "Advanced",
        title: "Creating & Saving PDFs",
        content: `
            <h3>How to Create a PDF (from Word)</h3>
            <ol>
                <li>Open your document in Microsoft Word.</li>
                <li>Click <strong>File</strong> > <strong>Save As</strong>.</li>
                <li>In the "Save as type" dropdown, choose <strong>PDF (*.pdf)</strong>.</li>
                <li>Click <strong>Save</strong>.</li>
            </ol>
        `
    },
    {
        id: "scan-print",
        category: "Advanced",
        title: "Scanning and Printing",
        content: `
            <h3>How to Print a Document</h3>
            <ol>
                <li>Open the document and press <span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">P</span>.</li>
                <li>Make sure your printer is selected and click <strong>Print</strong>.</li>
            </ol>
        `
    },
    {
        id: "switch-apps",
        category: "Advanced",
        title: "Switching Between Apps",
        content: `
            <h3>How to Switch Between Applications</h3>
            <ol>
                <li>Click on the app icon in the bottom Taskbar.</li>
                <li><strong>Shortcut:</strong> Hold <span class="keyboard-key">Alt</span> and press <span class="keyboard-key">Tab</span> repeatedly to choose a window.</li>
            </ol>
        `
    },
    {
        id: "troubleshoot",
        category: "Advanced",
        title: "Basic Troubleshooting",
        content: `
            <h3>Basic Troubleshooting</h3>
            <ol>
                <li><strong>Frozen?</strong> Press <span class="keyboard-key">Ctrl</span> + <span class="keyboard-key">Alt</span> + <span class="keyboard-key">Delete</span> > Task Manager > End Task.</li>
                <li><strong>Golden Rule:</strong> If something is not working, just <strong>Restart your computer</strong>. This fixes most problems!</li>
            </ol>
        `
    },
    {
        id: "online-safety",
        category: "Internet",
        title: "Online Safety & Phishing",
        content: `
            <h3>How to Stay Safe Online</h3>
            <p><strong>Watch out for "Phishing" (Fake Emails):</strong></p>
            <ul>
                <li>Don't click links in emails from people you don't know.</li>
                <li>If an email asks for your password or bank details, it's likely a scam.</li>
                <li>Check the sender's email address carefully (e.g., <em>service@amz-support.com</em> is not the real Amazon).</li>
            </ul>
            <div class="warning-box">Never share your OTP or passwords with anyone over the phone or email.</div>
        `
    },
    {
        id: "zoom-meet",
        category: "Internet",
        title: "Video Calls (Zoom/Meet)",
        content: `
            <h3>Starting a Video Call</h3>
            <ol>
                <li>Open the link sent to you by your friend or colleague.</li>
                <li>Click <strong>Join with Video</strong> and <strong>Join with Computer Audio</strong>.</li>
                <li><strong>Mute:</strong> Use the microphone icon at the bottom to turn off your sound when not speaking.</li>
                <li><strong>Video:</strong> Use the camera icon to turn your camera on or off.</li>
            </ol>
        `
    },
    {
        id: "usb-drive",
        category: "Basics",
        title: "Using a USB Drive (Pen Drive)",
        content: `
            <h3>How to use a USB Flash Drive</h3>
            <ol>
                <li>Plug the USB drive into the rectangular slot on your PC or Laptop.</li>
                <li>A folder will usually pop up showing your files.</li>
                <li>To copy files <strong>to</strong> the USB: Drag and drop the file into the USB folder.</li>
                <li><strong>Safe Eject:</strong> Right-click the USB icon at the bottom-right of your taskbar and click <strong>Eject</strong> before pulling it out.</li>
            </ol>
        `
    },
    {
        id: "brightness-volume",
        category: "Basics",
        title: "Brightness & Volume Settings",
        content: `
            <h3>Adjusting Your Screen and Sound</h3>
            <ol>
                <li>Look for icons with a <strong>Sun (Brightness)</strong> or <strong>Speaker (Volume)</strong> on the top row of your keyboard.</li>
                <li>Press them to change settings. (On some laptops, hold the <span class="keyboard-key">Fn</span> key while pressing them).</li>
                <li>Alternatively, click the icons in the bottom-right corner of your screen (Taskbar) and use the sliders.</li>
            </ol>
        `
    },
    {
        id: "online-shopping",
        category: "Internet",
        title: "Online Shopping (Amazon)",
        content: `
            <h3>How to Shop Securely</h3>
            <ol>
                <li>Type <strong>amazon.in</strong> (or your region's site) in Chrome.</li>
                <li>Use the search bar at the top to find what you want.</li>
                <li>Look for products with <strong>4 stars or more</strong> and read some reviews.</li>
                <li>Check the "Sold by" section – items "Fulfilled by Amazon" are generally safer.</li>
                <li>When paying, ensure the address bar starts with <strong>https://</strong> (the 's' stands for secure).</li>
            </ol>
        `
    },
    {
        id: "recycle-bin",
        category: "Basics",
        title: "Using the Recycle Bin",
        content: `
            <h3>How to Restore Deleted Files</h3>
            <p>If you deleted a file by mistake, it's not gone yet! It's in the Recycle Bin.</p>
            <ol>
                <li>Find the <strong>Recycle Bin</strong> icon on your Desktop and double-click it.</li>
                <li>Find your file, right-click it, and click <strong>Restore</strong>. The file will go back to where it was!</li>
                <li><strong>To delete forever:</strong> Right-click the Recycle Bin and choose <strong>Empty Recycle Bin</strong>.</li>
            </ol>
        `
    },
    {
        id: "chrome-bookmarks",
        category: "Internet",
        title: "Saving Favorite Websites (Bookmarks)",
        content: `
            <h3>How to Save a Website for Later</h3>
            <ol>
                <li>Open the website you want to save in Google Chrome.</li>
                <li>Click the <strong>Star icon</strong> at the right end of the address bar.</li>
                <li>Give it a name and click <strong>Done</strong>.</li>
                <li><strong>To find your bookmarks:</strong> Click the three dots menu at the top-right > <strong>Bookmarks</strong>.</li>
            </ol>
        `
    },
    {
        id: "use-notepad",
        category: "Basics",
        title: "Writing Quick Notes (Notepad)",
        content: `
            <h3>How to use Notepad</h3>
            <ol>
                <li>Click the <strong>Start</strong> button and type "Notepad". Press <span class="keyboard-key">Enter</span>.</li>
                <li>Type your notes (like a shopping list or phone number).</li>
                <li>To save: Click <strong>File</strong> > <strong>Save</strong>. Choose a name and click <strong>Save</strong>.</li>
            </ol>
        `
    },
    {
        id: "windows-security",
        category: "Advanced",
        title: "Checking Computer Security",
        content: `
            <h3>How to Run a Security Scan</h3>
            <ol>
                <li>Click the <strong>Start</strong> button and type "Windows Security". Press <span class="keyboard-key">Enter</span>.</li>
                <li>Click on <strong>Virus & threat protection</strong>.</li>
                <li>Click <strong>Quick scan</strong>. Windows will check for any harmful programs.</li>
            </ol>
        `
    },
    {
        id: "accessibility-tools",
        category: "Basics",
        title: "Accessibility (Magnifier/Keyboard)",
        content: `
            <h3>Tools to Help You See and Type</h3>
            <ul>
                <li><strong>Magnifier:</strong> Press the <span class="keyboard-key">Windows logo key</span> + <span class="keyboard-key">+ (plus sign)</span> to zoom in on any part of the screen.</li>
                <li><strong>On-Screen Keyboard:</strong> If your physical keyboard is broken, type "On-Screen Keyboard" in the Start menu to use a mouse to type.</li>
                <li><strong>Text Size:</strong> Go to Settings > Accessibility > Text size to make all writing larger and easier to read.</li>
            </ul>
        `
    }
];

// Initialize DOM Elements
const topicList = document.getElementById('topic-list');
const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const searchInput = document.getElementById('topic-search');
const themeToggle = document.getElementById('theme-toggle');

// Helper to check for dark mode preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark' && themeToggle) {
        themeToggle.checked = true;
    }
}

// Render Topics in Sidebar with Categories and Search Filter
function renderTopics(searchTerm = '') {
    topicList.innerHTML = '';

    // Group topics by category
    const categories = [...new Set(topics.map(t => t.category))];

    categories.forEach(category => {
        const filteredTopics = topics.filter(t =>
            t.category === category &&
            t.title.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredTopics.length > 0) {
            const catDiv = document.createElement('div');
            catDiv.className = 'category-group';
            catDiv.innerHTML = `<h3 class="category-title">${category}</h3>`;

            filteredTopics.forEach(topic => {
                const btn = document.createElement('button');
                btn.className = 'topic-btn';
                btn.innerHTML = `<span class="topic-icon">📘</span> ${topic.title}`;
                btn.onclick = () => handleTopicClick(topic, btn);
                catDiv.appendChild(btn);
            });

            topicList.appendChild(catDiv);
        }
    });

    if (topicList.innerHTML === '') {
        topicList.innerHTML = '<p class="no-results">No topics found...</p>';
    }
}

// Handle Topic Click
function handleTopicClick(topic, btnElement) {
    document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    addUserMessage(`How do I do this: ${topic.title}?`);
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        addAIMessage(topic.content);
    }, 1000);
}

// Add User Message to Chat
function addUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message user-message';
    msgDiv.innerHTML = `
        <div class="message-avatar">👤</div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    chatWindow.appendChild(msgDiv);
    scrollToBottom();
}

// Add AI Message to Chat with subtle typing effect
function addAIMessage(htmlContent) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ai-message';
    msgDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="typing-text"></div>
        </div>
    `;
    chatWindow.appendChild(msgDiv);

    const container = msgDiv.querySelector('.typing-text');
    // For simplicity, we inject HTML but we could do character by character for plain text
    container.innerHTML = htmlContent;

    scrollToBottom();
}

// Typing Indicator logic
let typingDiv = null;
function showTypingIndicator() {
    typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message id-typing';
    typingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content" style="padding: 10px 16px;">
            <div class="typing-indicator">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>
    `;
    chatWindow.appendChild(typingDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    if (typingDiv && typingDiv.parentNode) {
        typingDiv.parentNode.removeChild(typingDiv);
    }
}

function scrollToBottom() {
    chatWindow.scrollTo({
        top: chatWindow.scrollHeight,
        behavior: 'smooth'
    });
}

// Search interaction
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        renderTopics(e.target.value);
    });
}

// Theme toggle interaction
if (themeToggle) {
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Handle Custom Chat Input
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    addUserMessage(text);
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        addAIMessage(`
            <p>That's a great question!</p>
            <p>I am your specialized <strong>Computer Guide</strong>. To help you best, please select one of the topics from the sidebar on the left.</p>
            <p>If your question isn't there, try searching for it using the search bar above the topics!</p>
        `);
    }, 1500);
});

// Init
window.onload = () => {
    renderTopics();
};
