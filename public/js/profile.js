document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = '/';
    return;
  }

  const profileForm = document.getElementById('profileForm');
  const msgDiv = document.getElementById('profileMsg');

  // Fetch current user profile
  fetch('/api/auth/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      if (data.user) {
        document.getElementById('profileUsername').value = data.user.username || '';
        document.getElementById('profileEmail').value = data.user.email || '';
        document.getElementById('profilePhone').value = data.user.phone_number || '';
        // Set avatar preview and selected radio
        if (data.user.avatar) {
          const avatarFile = data.user.avatar.replace('/avatars/', '');
          const preview = document.getElementById('avatarPreview');
          if (preview) preview.src = '/avatars/' + avatarFile;
          const radio = document.querySelector(`input[name='avatar'][value='${avatarFile}']`);
          if (radio) {
            radio.checked = true;
            document.querySelectorAll('.avatar-thumb').forEach(img => img.classList.remove('selected'));
            if (radio.nextElementSibling) radio.nextElementSibling.classList.add('selected');
          }
        }
      } else {
        msgDiv.textContent = data.error || 'Failed to load profile.';
        msgDiv.className = 'alert alert-danger';
      }
    })
    .catch(() => {
      msgDiv.textContent = 'Network error. Please try again.';
      msgDiv.className = 'alert alert-danger';
    });

  // Handle profile update
  profileForm.addEventListener('submit', function(e) {
    e.preventDefault();
    msgDiv.textContent = '';
    msgDiv.className = '';
    const username = document.getElementById('profileUsername').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const phone_number = document.getElementById('profilePhone').value.trim();

    fetch('/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ username, email, phone_number })
    })
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          msgDiv.textContent = data.message;
          msgDiv.className = 'alert alert-success';
        } else {
          msgDiv.textContent = data.error || 'Update failed.';
          msgDiv.className = 'alert alert-danger';
        }
      })
      .catch(() => {
        msgDiv.textContent = 'Network error. Please try again.';
        msgDiv.className = 'alert alert-danger';
      });
  });

  // Handle password change
  const passwordForm = document.getElementById('passwordForm');
  const passwordMsg = document.getElementById('passwordMsg');
  if (passwordForm) {
    passwordForm.addEventListener('submit', function(e) {
      e.preventDefault();
      passwordMsg.textContent = '';
      passwordMsg.className = '';
      const currentPassword = document.getElementById('currentPassword').value.trim();
      const newPassword = document.getElementById('newPassword').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();
      if (!currentPassword || !newPassword || !confirmPassword) {
        passwordMsg.textContent = 'All fields are required.';
        passwordMsg.className = 'alert alert-danger';
        return;
      }
      if (newPassword.length < 6) {
        passwordMsg.textContent = 'New password must be at least 6 characters.';
        passwordMsg.className = 'alert alert-danger';
        return;
      }
      if (newPassword !== confirmPassword) {
        passwordMsg.textContent = 'New passwords do not match.';
        passwordMsg.className = 'alert alert-danger';
        return;
      }
      fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ currentPassword, newPassword })
      })
        .then(res => res.json())
        .then(data => {
          if (data.message) {
            passwordMsg.textContent = data.message;
            passwordMsg.className = 'alert alert-success';
            passwordForm.reset();
          } else {
            passwordMsg.textContent = data.error || 'Password change failed.';
            passwordMsg.className = 'alert alert-danger';
          }
        })
        .catch(() => {
          passwordMsg.textContent = 'Network error. Please try again.';
          passwordMsg.className = 'alert alert-danger';
        });
    });
  }

  // Avatar selection and save
  const avatarForm = document.getElementById('avatarForm');
  const avatarPreview = document.getElementById('avatarPreview');
  const avatarMsg = document.getElementById('avatarMsg');
  const avatarOptions = document.getElementById('avatarOptions');

  if (avatarOptions && avatarPreview) {
    avatarOptions.addEventListener('change', function(e) {
      if (e.target && e.target.name === 'avatar') {
        avatarPreview.src = '/avatars/' + e.target.value;
        // Highlight selected
        document.querySelectorAll('.avatar-thumb').forEach(img => img.classList.remove('selected'));
        e.target.nextElementSibling.classList.add('selected');
      }
    });
  }

  if (avatarForm) {
    avatarForm.addEventListener('submit', function(e) {
      e.preventDefault();
      avatarMsg.textContent = '';
      avatarMsg.className = '';
      const selected = avatarForm.querySelector('input[name="avatar"]:checked');
      if (!selected) {
        avatarMsg.textContent = 'Please select an avatar.';
        avatarMsg.className = 'alert alert-danger';
        return;
      }
      fetch('/api/auth/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ avatar: selected.value })
      })
        .then(res => res.json())
        .then(data => {
          if (data.avatarUrl) {
            avatarPreview.src = data.avatarUrl + '?t=' + Date.now();
            avatarMsg.textContent = 'Avatar updated!';
            avatarMsg.className = 'alert alert-success';
          } else {
            avatarMsg.textContent = data.error || 'Update failed.';
            avatarMsg.className = 'alert alert-danger';
          }
        })
        .catch(() => {
          avatarMsg.textContent = 'Network error. Please try again.';
          avatarMsg.className = 'alert alert-danger';
        });
    });
  }
}); 