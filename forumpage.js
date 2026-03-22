// Handle new post form submission
document.getElementById('new-post-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    // Create new topic card
    const newTopic = document.createElement('article');
    newTopic.className = 'topic-card';
    newTopic.innerHTML = `
        <div class="topic-meta">
            <span class="topic-author">You</span>
            <span class="topic-date">Just now</span>
        </div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(content)}</p>
        <div class="topic-footer">
            <span class="reply-count">0 replies</span>
            <button class="reply-btn">Reply</button>
        </div>
    `;

    // Add to top of forum topics
    const forumTopics = document.querySelector('.forum-topics');
    const firstTopic = forumTopics.querySelector('.topic-card');
    forumTopics.insertBefore(newTopic, firstTopic);

    // Clear form
    this.reset();

    // Add reply button listener
    newTopic.querySelector('.reply-btn').addEventListener('click', handleReply);
});

// Handle reply buttons
document.querySelectorAll('.reply-btn').forEach(btn => {
    btn.addEventListener('click', handleReply);
});

function handleReply(e) {
    const card = e.target.closest('.topic-card');
    const title = card.querySelector('h3').textContent;
    alert(`Reply feature coming soon!\n\nReplying to: "${title}"`);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}