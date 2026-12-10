document.getElementById('year').textContent = new Date().getFullYear();

// Load projects from backend (MongoDB)
async function loadProjects() {
  const box = document.getElementById('project-list');
  try {
    const res = await fetch('/api/projects');
    const projects = await res.json();

    if (!projects.length) {
      box.innerHTML = '<p>No projects yet.</p>';
      return;
    }

    box.innerHTML = projects.map(p => `
      <div class="card">
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.description)}</p>
        <div class="tags">${(p.tech || []).map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
        <div class="links">
          ${p.github ? `<a href="${encodeURI(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}
          ${p.live ? `<a href="${encodeURI(p.live)}" target="_blank" rel="noopener">Live Demo</a>` : ''}
        </div>
      </div>
    `).join('');
  } catch (err) {
    box.innerHTML = '<p>Could not load projects.</p>';
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

// Contact form
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (res.ok) {
      status.style.color = '#047857';
      status.textContent = 'Message sent successfully!';
      e.target.reset();
    } else {
      status.style.color = '#b91c1c';
      status.textContent = result.error || 'Something went wrong.';
    }
  } catch (err) {
    status.style.color = '#b91c1c';
    status.textContent = 'Server error. Try again later.';
  }
});

loadProjects();
