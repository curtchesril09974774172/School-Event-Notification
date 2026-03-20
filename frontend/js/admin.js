// Admin dashboard functionality
import { createEvent, getEvents, deleteEvent, logout, isAuthenticated, isAdmin } from './api';
// Check authentication and role
if (!isAuthenticated()) {
    window.location.href = '/login.html';
}
if (!isAdmin()) {
    window.location.href = '/events.html';
}
const createEventForm = document.getElementById('createEventForm');
const logoutBtn = document.getElementById('logoutBtn');
const manageEventsList = document.getElementById('manageEventsList');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const createMessage = document.getElementById('createMessage');
// Navigation items
const navItems = document.querySelectorAll('.nav-item');
const adminSections = document.querySelectorAll('.admin-section');
function clearMessages() {
    errorMessage.textContent = '';
    successMessage.textContent = '';
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
    createMessage.textContent = '';
    createMessage.className = 'message';
}
function showError(message) {
    clearMessages();
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}
function showSuccess(message) {
    clearMessages();
    successMessage.textContent = message;
    successMessage.style.display = 'block';
}
function showCreateMessage(message, type) {
    createMessage.textContent = message;
    createMessage.className = `message ${type}`;
}
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}
// Section navigation
navItems.forEach((item) => {
    item.addEventListener('click', () => {
        navItems.forEach((i) => i.classList.remove('active'));
        item.classList.add('active');
        adminSections.forEach((section) => {
            section.classList.remove('active');
        });
        const sectionId = item.getAttribute('data-section');
        if (sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
            }
            if (sectionId === 'manage-events') {
                loadManageEvents();
            }
        }
    });
});
// Create event handler
createEventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessages();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('date').value;
    const location = document.getElementById('location').value;
    try {
        await createEvent(title, description, date, location);
        showCreateMessage('Event created successfully!', 'success');
        createEventForm.reset();
        // Reload manage events if visible
        if (document.getElementById('manage-events')?.classList.contains('active')) {
            loadManageEvents();
        }
    }
    catch (error) {
        showCreateMessage(error.message || 'Failed to create event', 'error');
    }
});
async function loadManageEvents() {
    try {
        const response = await getEvents();
        const events = response;
        if (events.length === 0) {
            manageEventsList.innerHTML = '<p class="no-events">No events created yet.</p>';
            return;
        }
        manageEventsList.innerHTML = events
            .map((event) => `
        <div class="event-card">
          <div class="event-header">
            <h3>${event.title}</h3>
            <span class="event-date">${formatDate(event.date)}</span>
          </div>
          <p class="event-description">${event.description}</p>
          <div class="event-location">
            <strong>Location:</strong> ${event.location}
          </div>
          <div class="event-actions">
            <button class="btn btn-secondary btn-edit" data-id="${event._id}">Edit</button>
            <button class="btn btn-danger btn-delete" data-id="${event._id}">Delete</button>
          </div>
        </div>
      `)
            .join('');
        // Attach event listeners to buttons
        document.querySelectorAll('.btn-delete').forEach((btn) => {
            btn.addEventListener('click', async (e) => {
                const eventId = e.target.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this event?')) {
                    try {
                        await deleteEvent(eventId);
                        showSuccess('Event deleted successfully!');
                        loadManageEvents();
                    }
                    catch (error) {
                        showError(error.message || 'Failed to delete event');
                    }
                }
            });
        });
        document.querySelectorAll('.btn-edit').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const eventId = e.target.getAttribute('data-id');
                // TODO: Implement edit functionality in modal
                alert('Edit functionality can be implemented with a modal dialog');
            });
        });
    }
    catch (error) {
        manageEventsList.innerHTML = `<p class="error">Error loading events: ${error.message}</p>`;
    }
}
logoutBtn.addEventListener('click', () => {
    logout();
});
