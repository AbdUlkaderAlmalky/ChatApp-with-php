// Dark Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme on page load
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Create theme toggle button if it doesn't exist
    createToggleButton();
    
    // Update button icon based on current theme
    updateToggleButtonIcon(currentTheme);
});

function createToggleButton() {
    // Check if button already exists
    if (document.querySelector('.theme-toggle')) {
        return;
    }
    
    const toggleButton = document.createElement('button');
    toggleButton.className = 'theme-toggle';
    toggleButton.id = 'theme-toggle';
    toggleButton.innerHTML = '<i class="fas fa-moon"></i> <span>Dark Mode</span>';
    toggleButton.onclick = toggleTheme;
    
    document.body.appendChild(toggleButton);
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Set the new theme
    if (newTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
    } else {
        html.removeAttribute('data-theme');
    }
    
    // Save preference to localStorage
    localStorage.setItem('theme', newTheme);
    
    // Update button icon
    updateToggleButtonIcon(newTheme);
}

function updateToggleButtonIcon(theme) {
    const toggleButton = document.querySelector('.theme-toggle');
    if (!toggleButton) return;
    
    const icon = toggleButton.querySelector('i');
    const textSpan = toggleButton.querySelector('span');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        textSpan.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        textSpan.textContent = 'Dark Mode';
    }
}
