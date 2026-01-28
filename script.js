// Global State
let currentCategory = 'security';
let images = {};
let currentSort = 'date';
let uploading = false;

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const categories = {
    security: { name: 'SECURITY', icon: '🔒' },
    personnel: { name: 'PERSONNEL', icon: '👤' },
    surveillance: { name: 'SURVEILLANCE', icon: '📹' },
    archive: { name: 'ARCHIVE', icon: '📁' },
    classified: { name: 'CLASSIFIED', icon: '⚠️' }
};

// Matrix Rain Effect
function initMatrixRain() {
    const canvas = document.getElementById('matrix-rain');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const char = chars[Math.floor(Math.random() * chars.length)];
            
            // Leading character (bright white)
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#00ff41';
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);

            // Trail characters (green with fade)
            ctx.fillStyle = '#00ff41';
            ctx.shadowBlur = 10;
            for (let j = 1; j < 10; j++) {
                const trailY = (drops[i] - j) * fontSize;
                if (trailY > 0) {
                    ctx.globalAlpha = 1 - (j / 10);
                    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, trailY);
                }
            }
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 50);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Local Storage Functions
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Storage error:', e);
        return false;
    }
}

function loadFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Storage error:', e);
        return null;
    }
}

function getAllImages() {
    const allImages = {};
    for (let category in categories) {
        const key = `matrix_images_${category}`;
        allImages[category] = loadFromStorage(key) || [];
    }
    return allImages;
}

// Initialize
function init() {
    initMatrixRain();
    loadImages();
    setupEventListeners();
}

// Load Images
function loadImages() {
    images = getAllImages();
    renderGallery();
    updateUI();
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            currentCategory = link.dataset.category;
            updateCategoryBadge();
            renderGallery();
            updateUI();
        });
    });

    // Upload Button
    const uploadButton = document.getElementById('uploadButton');
    const fileInput = document.getElementById('fileInput');
    
    uploadButton.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
        fileInput.value = ''; // Reset input
    });

    // Drag and Drop
    const uploadZone = document.getElementById('uploadZone');
    
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadZone.classList.add('drag-active');
        });
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadZone.classList.remove('drag-active');
        });
    });

    uploadZone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    // Sort Buttons
    const sortButtons = document.querySelectorAll('.sort-button');
    sortButtons.forEach(button => {
        button.addEventListener('click', () => {
            sortButtons.forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            currentSort = button.dataset.sort;
            renderGallery();
        });
    });

    // Modal
    const modal = document.getElementById('modal');
    const closeButton = document.getElementById('closeButton');
    
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Handle File Upload
async function handleFiles(files) {
    if (uploading) return;

    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
        // Validate file type
        if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
            alert(`${file.name} is not a supported image format (JPG, PNG, WEBP only)`);
            continue;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            alert(`${file.name} exceeds the maximum file size of 10MB`);
            continue;
        }

        uploading = true;
        updateUploadUI(true);

        try {
            const base64 = await fileToBase64(file);
            
            const imageData = {
                id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                fileName: file.name,
                fileSize: file.size,
                uploadTime: new Date().toISOString(),
                base64: base64,
                category: currentCategory
            };

            // Add to images array
            if (!images[currentCategory]) {
                images[currentCategory] = [];
            }
            images[currentCategory].unshift(imageData);

            // Save to storage
            const key = `matrix_images_${currentCategory}`;
            saveToStorage(key, images[currentCategory]);

            renderGallery();
            updateUI();
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to upload image');
        } finally {
            uploading = false;
            updateUploadUI(false);
        }
    }
}

// Convert File to Base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Update Upload UI
function updateUploadUI(isUploading) {
    const uploadText = document.getElementById('uploadText');
    const uploadButton = document.getElementById('uploadButton');
    
    if (isUploading) {
        uploadText.innerHTML = '<div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px; margin: 0 auto 10px;"></div>UPLOADING...';
        uploadButton.disabled = true;
    } else {
        uploadText.textContent = 'DROP FILES OR CLICK TO UPLOAD';
        uploadButton.disabled = false;
    }
}

// Update Category Badge
function updateCategoryBadge() {
    const badge = document.getElementById('categoryBadge');
    const category = categories[currentCategory];
    badge.textContent = `${category.icon} ${category.name} SECTOR`;
}

// Render Gallery
function renderGallery() {
    const gallery = document.getElementById('gallery');
    const emptyState = document.getElementById('emptyState');
    const controls = document.getElementById('controls');
    
    const categoryImages = images[currentCategory] || [];
    
    if (categoryImages.length === 0) {
        gallery.innerHTML = '';
        emptyState.style.display = 'block';
        controls.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    controls.style.display = 'flex';

    // Sort images
    const sortedImages = [...categoryImages];
    if (currentSort === 'date') {
        sortedImages.sort((a, b) => new Date(b.uploadTime) - new Date(a.uploadTime));
    } else {
        sortedImages.sort((a, b) => b.fileSize - a.fileSize);
    }

    // Render cards
    gallery.innerHTML = sortedImages.map((img, index) => `
        <div class="image-card" data-image-id="${img.id}" style="animation-delay: ${index * 0.1}s">
            <img src="${img.base64}" alt="${img.fileName}">
            <div class="image-overlay">
                <div class="image-meta">
                    <div class="meta-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${formatDate(img.uploadTime)}</span>
                    </div>
                    <div class="meta-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="9" x2="15" y2="9"></line>
                            <line x1="9" y1="15" x2="15" y2="15"></line>
                        </svg>
                        <span>${formatFileSize(img.fileSize)}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add click listeners
    gallery.querySelectorAll('.image-card').forEach(card => {
        card.addEventListener('click', () => {
            const imageId = card.dataset.imageId;
            const image = sortedImages.find(img => img.id === imageId);
            openModal(image);
        });
    });
}

// Update UI
function updateUI() {
    const categoryImages = images[currentCategory] || [];
    const countText = document.getElementById('countText');
    const count = categoryImages.length;
    countText.textContent = `${count} ${count === 1 ? 'IMAGE' : 'IMAGES'} ARCHIVED`;
}

// Open Modal
function openModal(image) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    const modalDate = document.getElementById('modalDate');
    const modalSize = document.getElementById('modalSize');
    const modalName = document.getElementById('modalName');

    modalImage.src = image.base64;
    modalImage.alt = image.fileName;
    modalDate.textContent = formatDate(image.uploadTime);
    modalSize.textContent = formatFileSize(image.fileSize);
    modalName.textContent = image.fileName;

    modal.style.display = 'flex';
}

// Format File Size
function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// Format Date
function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);
