// Link Tracker Application
class LinkTracker {
    constructor() {
        this.links = this.loadLinks();
        this.init();
        this.updateStats();
        this.renderLinks();
        this.handleUrlParams();
    }

    // Initialize event listeners
    init() {
        document.getElementById('generateBtn').addEventListener('click', () => this.generateLink());
        document.getElementById('copyBtn').addEventListener('click', () => this.copyToClipboard());
        
        // Handle enter key in form fields
        document.getElementById('originalUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.generateLink();
        });
        document.getElementById('linkName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.generateLink();
        });
    }

    // Generate a unique tracking link
    generateLink() {
        const originalUrl = document.getElementById('originalUrl').value.trim();
        const linkName = document.getElementById('linkName').value.trim() || 'Untitled Link';

        // Validation
        if (!originalUrl) {
            this.showToast('Please enter a valid URL', 'error');
            return;
        }

        if (!this.isValidUrl(originalUrl)) {
            this.showToast('Please enter a valid URL format', 'error');
            return;
        }

        // Generate unique ID
        const linkId = this.generateId();
        const currentDate = new Date().toISOString();

        // Create link object
        const linkData = {
            id: linkId,
            name: linkName,
            originalUrl: originalUrl,
            clicks: 0,
            createdAt: currentDate,
            lastClicked: null
        };

        // Save to storage
        this.links.push(linkData);
        this.saveLinks();

        // Generate tracking URL
        const baseUrl = window.location.origin + window.location.pathname;
        const trackingUrl = `${baseUrl}?track=${linkId}`;

        // Display result
        this.displayGeneratedLink(linkData, trackingUrl);
        
        // Update UI
        this.updateStats();
        this.renderLinks();
        this.clearForm();
        
        this.showToast('Tracking link generated successfully!', 'success');
    }

    // Display the generated link
    displayGeneratedLink(linkData, trackingUrl) {
        document.getElementById('generatedLink').value = trackingUrl;
        document.getElementById('linkId').textContent = linkData.id;
        document.getElementById('createdDate').textContent = new Date(linkData.createdAt).toLocaleString();
        document.getElementById('resultSection').style.display = 'block';
        
        // Scroll to result
        document.getElementById('resultSection').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }

    // Copy link to clipboard
    async copyToClipboard() {
        const linkInput = document.getElementById('generatedLink');
        
        try {
            await navigator.clipboard.writeText(linkInput.value);
            this.showToast('Link copied to clipboard!', 'success');
            
            // Visual feedback
            const copyBtn = document.getElementById('copyBtn');
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = '#48bb78';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = '';
            }, 2000);
            
        } catch (err) {
            // Fallback for older browsers
            linkInput.select();
            document.execCommand('copy');
            this.showToast('Link copied to clipboard!', 'success');
        }
    }

    // Handle URL parameters for tracking
    handleUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const trackId = urlParams.get('track');
        
        if (trackId) {
            this.trackClick(trackId);
        }
    }

    // Track a click and redirect
    trackClick(linkId) {
        const link = this.links.find(l => l.id === linkId);
        
        if (link) {
            // Update click count
            link.clicks++;
            link.lastClicked = new Date().toISOString();
            this.saveLinks();
            
            // Show tracking page
            this.showClickPage(link.originalUrl);
            
            // Update stats in real-time
            this.updateStats();
            this.renderLinks();
        } else {
            this.showToast('Invalid tracking link', 'error');
        }
    }

    // Show click tracking page and redirect
    showClickPage(originalUrl) {
        // Hide main content
        document.querySelector('main').style.display = 'none';
        
        // Show click page
        const clickPage = document.getElementById('clickPage');
        clickPage.style.display = 'block';
        
        // Redirect after animation
        setTimeout(() => {
            window.location.href = originalUrl;
        }, 3000);
    }

    // Update statistics
    updateStats() {
        const totalLinks = this.links.length;
        const totalClicks = this.links.reduce((sum, link) => sum + link.clicks, 0);
        const avgClicks = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : 0;

        document.getElementById('totalLinks').textContent = totalLinks;
        document.getElementById('totalClicks').textContent = totalClicks;
        document.getElementById('avgClicks').textContent = avgClicks;
    }

    // Render links table
    renderLinks() {
        const tbody = document.getElementById('linksTableBody');
        tbody.innerHTML = '';

        if (this.links.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px; color: #718096;">
                        <i class="fas fa-link" style="font-size: 2em; margin-bottom: 10px; display: block;"></i>
                        No links created yet. Generate your first tracking link above!
                    </td>
                </tr>
            `;
            return;
        }

        // Sort links by creation date (newest first)
        const sortedLinks = [...this.links].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        sortedLinks.forEach(link => {
            const row = document.createElement('tr');
            const baseUrl = window.location.origin + window.location.pathname;
            const trackingUrl = `${baseUrl}?track=${link.id}`;
            
            row.innerHTML = `
                <td><strong>${this.escapeHtml(link.name)}</strong></td>
                <td>
                    <a href="${this.escapeHtml(link.originalUrl)}" target="_blank" style="color: #667eea; text-decoration: none;">
                        ${this.truncateUrl(link.originalUrl, 40)}
                    </a>
                </td>
                <td>
                    <div class="tracking-link">${this.truncateUrl(trackingUrl, 35)}</div>
                </td>
                <td>
                    <span class="clicks-count">${link.clicks}</span>
                    ${link.lastClicked ? `<br><small style="color: #718096;">Last: ${new Date(link.lastClicked).toLocaleString()}</small>` : ''}
                </td>
                <td>${new Date(link.createdAt).toLocaleDateString()}</td>
                <td>
                    <button onclick="linkTracker.copyLinkToClipboard('${trackingUrl}')" class="btn btn-secondary" style="margin-right: 5px; padding: 6px 12px; font-size: 12px;">
                        <i class="fas fa-copy"></i>
                    </button>
                    <button onclick="linkTracker.deleteLink('${link.id}')" class="btn btn-danger">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // Copy specific link to clipboard
    async copyLinkToClipboard(url) {
        try {
            await navigator.clipboard.writeText(url);
            this.showToast('Link copied to clipboard!', 'success');
        } catch (err) {
            this.showToast('Failed to copy link', 'error');
        }
    }

    // Delete a link
    deleteLink(linkId) {
        if (confirm('Are you sure you want to delete this link? This action cannot be undone.')) {
            this.links = this.links.filter(link => link.id !== linkId);
            this.saveLinks();
            this.updateStats();
            this.renderLinks();
            this.showToast('Link deleted successfully', 'success');
        }
    }

    // Utility functions
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    truncateUrl(url, maxLength) {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength - 3) + '...';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    clearForm() {
        document.getElementById('originalUrl').value = '';
        document.getElementById('linkName').value = '';
    }

    // Toast notification
    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        
        // Set color based on type
        switch(type) {
            case 'success':
                toast.style.background = '#48bb78';
                break;
            case 'error':
                toast.style.background = '#f56565';
                break;
            default:
                toast.style.background = '#4299e1';
        }
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Local storage functions
    saveLinks() {
        localStorage.setItem('linkTracker_links', JSON.stringify(this.links));
    }

    loadLinks() {
        const stored = localStorage.getItem('linkTracker_links');
        return stored ? JSON.parse(stored) : [];
    }

    // Export data
    exportData() {
        const dataStr = JSON.stringify(this.links, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'link_tracker_data.json';
        link.click();
        
        this.showToast('Data exported successfully!', 'success');
    }

    // Clear all data
    clearAllData() {
        if (confirm('Are you sure you want to delete ALL tracking data? This action cannot be undone.')) {
            this.links = [];
            this.saveLinks();
            this.updateStats();
            this.renderLinks();
            document.getElementById('resultSection').style.display = 'none';
            this.showToast('All data cleared', 'success');
        }
    }
}

// Initialize the application
let linkTracker;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    linkTracker = new LinkTracker();
});

// Add some useful global functions for console debugging
window.linkTrackerDebug = {
    exportData: () => linkTracker.exportData(),
    clearData: () => linkTracker.clearAllData(),
    getLinks: () => linkTracker.links,
    addTestData: () => {
        const testLinks = [
            {
                id: 'test1',
                name: 'Google Homepage',
                originalUrl: 'https://google.com',
                clicks: 15,
                createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
                lastClicked: new Date(Date.now() - 3600000).toISOString()
            },
            {
                id: 'test2', 
                name: 'GitHub',
                originalUrl: 'https://github.com',
                clicks: 8,
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                lastClicked: new Date(Date.now() - 7200000).toISOString()
            }
        ];
        linkTracker.links.push(...testLinks);
        linkTracker.saveLinks();
        linkTracker.updateStats();
        linkTracker.renderLinks();
        linkTracker.showToast('Test data added!', 'success');
    }
};
