// Sample Blog Data
const blogData = [
    {
        id: 1,
        title: "The Art of Minimalist Design",
        category: "Design",
        author: "John Doe",
        date: "2024-01-15",
        image: "https://via.placeholder.com/400x300?text=Minimalist+Design",
        excerpt: "Discover how minimalism can transform your digital presence into a powerful tool.",
        content: "Minimalist design is more than just aesthetics. It's a philosophy that focuses on clarity, purpose, and user experience. In this comprehensive guide, we'll explore the principles of minimalism and how they can be applied to modern web design...",
        likes: 234,
        comments: 45,
        featured: true
    },
    {
        id: 2,
        title: "Web Development Trends 2024",
        category: "Technology",
        author: "Jane Smith",
        date: "2024-01-12",
        image: "https://via.placeholder.com/400x300?text=Web+Development",
        excerpt: "Stay ahead with the latest web development trends and technologies.",
        content: "The web development landscape is constantly evolving. From AI-powered tools to new frameworks, here are the top trends you should watch in 2024. We'll cover everything from serverless architecture to edge computing...",
        likes: 456,
        comments: 78,
        featured: true
    },
    {
        id: 3,
        title: "The Future of AI in Business",
        category: "Technology",
        author: "Mike Johnson",
        date: "2024-01-10",
        image: "https://via.placeholder.com/400x300?text=AI+Business",
        excerpt: "Explore how artificial intelligence is revolutionizing the business world.",
        content: "Artificial intelligence is no longer a distant future concept. It's transforming businesses today. From customer service to data analysis, AI is becoming integral to business operations...",
        likes: 567,
        comments: 92,
        featured: true
    },
    {
        id: 4,
        title: "Digital Marketing Strategies",
        category: "Marketing",
        author: "Sarah Wilson",
        date: "2024-01-08",
        image: "https://via.placeholder.com/400x300?text=Digital+Marketing",
        excerpt: "Master the art of reaching your audience in the digital age.",
        content: "Digital marketing has evolved significantly in recent years. With new platforms and algorithms changing constantly, it's important to stay updated with the latest strategies...",
        likes: 345,
        comments: 56,
        featured: false
    },
    {
        id: 5,
        title: "Content Creation Tips",
        category: "Content",
        author: "Alex Brown",
        date: "2024-01-05",
        image: "https://via.placeholder.com/400x300?text=Content+Creation",
        excerpt: "Learn how to create engaging content that resonates with your audience.",
        content: "Content is king in the digital world. Whether you're writing blog posts, creating videos, or designing graphics, these tips will help you create content that stands out...",
        likes: 289,
        comments: 34,
        featured: false
    },
    {
        id: 6,
        title: "SEO Best Practices",
        category: "SEO",
        author: "Emily Davis",
        date: "2024-01-02",
        image: "https://via.placeholder.com/400x300?text=SEO+Tips",
        excerpt: "Improve your search engine rankings with proven SEO techniques.",
        content: "Search engine optimization is essential for online visibility. In this guide, we'll cover on-page optimization, backlink building, and technical SEO...",
        likes: 412,
        comments: 67,
        featured: false
    }
];

// Categories
const categories = [
    { id: 1, name: "Technology", icon: "fas fa-laptop", count: 24 },
    { id: 2, name: "Design", icon: "fas fa-palette", count: 18 },
    { id: 3, name: "Marketing", icon: "fas fa-chart-bar", count: 15 },
    { id: 4, name: "Content", icon: "fas fa-pen", count: 12 },
    { id: 5, name: "SEO", icon: "fas fa-search", count: 10 },
    { id: 6, name: "Business", icon: "fas fa-briefcase", count: 20 }
];

// Local Storage for users
let currentUser = localStorage.getItem('currentUser') ? JSON.parse(localStorage.getItem('currentUser')) : null;
let users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
let userLikes = localStorage.getItem('userLikes') ? JSON.parse(localStorage.getItem('userLikes')) : {};
let newsletter = localStorage.getItem('newsletter') ? JSON.parse(localStorage.getItem('newsletter')) : [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadBlogs();
    loadFeaturedArticles();
    loadCategories();
    updateUIBasedOnUser();
});

// Load Featured Articles
function loadFeaturedArticles() {
    const featuredBlogs = blogData.filter(blog => blog.featured);
    const featuredGrid = document.getElementById('featuredGrid');
    featuredGrid.innerHTML = featuredBlogs.map(blog => createBlogCard(blog)).join('');
    
    document.querySelectorAll('.featured-grid .blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const blogId = parseInt(this.dataset.blogId);
            showBlogDetail(blogId);
        });
    });
}

// Load All Blogs
function loadBlogs() {
    const blogsGrid = document.getElementById('blogsGrid');
    blogsGrid.innerHTML = blogData.map(blog => createBlogCard(blog)).join('');
    
    document.querySelectorAll('.blogs-grid .blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const blogId = parseInt(this.dataset.blogId);
            showBlogDetail(blogId);
        });
    });
}

// Create Blog Card HTML
function createBlogCard(blog) {
    return `
        <div class="blog-card" data-blog-id="${blog.id}">
            <div class="blog-image">
                <img src="${blog.image}" alt="${blog.title}">
                ${blog.featured ? '<div class="blog-badge">Featured</div>' : ''}
            </div>
            <div class="blog-content">
                <div class="blog-category">${blog.category}</div>
                <h3 class="blog-title">${blog.title}</h3>
                <p class="blog-excerpt">${blog.excerpt}</p>
                <div class="blog-meta">
                    <div class="blog-author">
                        <div class="blog-author-avatar"></div>
                        <span>${blog.author}</span>
                    </div>
                    <div class="blog-likes">
                        <i class="fas fa-heart"></i>
                        <span>${blog.likes}</span>
                    </div>
                    <div class="blog-date">
                        <i class="fas fa-calendar"></i>
                        <span>${formatDate(blog.date)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Load Categories
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${category.count} articles</div>
        </div>
    `).join('');
}

// Show Blog Detail
function showBlogDetail(blogId) {
    const blog = blogData.find(b => b.id === blogId);
    if (!blog) return;
    
    const modal = document.getElementById('blogDetailModal');
    const content = document.getElementById('blogDetailContent');
    
    content.innerHTML = `
        <div class="blog-detail-header">
            <h1 class="blog-detail-title">${blog.title}</h1>
            <div class="blog-detail-meta">
                <span><strong>By:</strong> ${blog.author}</span>
                <span><strong>Category:</strong> ${blog.category}</span>
                <span><strong>Date:</strong> ${formatDate(blog.date)}</span>
            </div>
        </div>
        <img src="${blog.image}" alt="${blog.title}" class="blog-detail-image">
        <div class="blog-detail-content">
            <p>${blog.content}</p>
            <p>This is a comprehensive article about ${blog.title.toLowerCase()}. Continue reading to discover more insights and information that will help you understand this topic better.</p>
        </div>
        <div class="blog-detail-actions">
            <button class="blog-detail-btn" onclick="likeBlog(${blog.id})">
                <i class="fas fa-heart"></i> Like (${blog.likes})
            </button>
            <button class="blog-detail-btn" onclick="shareBlog('${blog.title}')">
                <i class="fas fa-share"></i> Share
            </button>
            <button class="blog-detail-btn" onclick="saveBlog(${blog.id})">
                <i class="fas fa-bookmark"></i> Save
            </button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Search Blogs
function searchBlogs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = blogData.filter(blog => 
        blog.title.toLowerCase().includes(searchTerm) ||
        blog.excerpt.toLowerCase().includes(searchTerm) ||
        blog.category.toLowerCase().includes(searchTerm)
    );
    
    const blogsGrid = document.getElementById('blogsGrid');
    blogsGrid.innerHTML = filtered.length > 0 
        ? filtered.map(blog => createBlogCard(blog)).join('')
        : '<p style="text-align: center; grid-column: 1/-1;">No blogs found.</p>';
    
    document.querySelectorAll('.blogs-grid .blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const blogId = parseInt(this.dataset.blogId);
            showBlogDetail(blogId);
        });
    });
}

// Filter by Category
function filterByCategory(category) {
    const filtered = blogData.filter(blog => blog.category === category);
    const blogsGrid = document.getElementById('blogsGrid');
    blogsGrid.innerHTML = filtered.map(blog => createBlogCard(blog)).join('');
    
    document.querySelectorAll('.blogs-grid .blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const blogId = parseInt(this.dataset.blogId);
            showBlogDetail(blogId);
        });
    });
    
    scrollToSection('blogs');
}

// Sort Blogs
function sortBlogs() {
    const sortValue = document.getElementById('sortSelect').value;
    let sorted = [...blogData];
    
    if (sortValue === 'latest') {
        sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortValue === 'oldest') {
        sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortValue === 'popular') {
        sorted.sort((a, b) => b.likes - a.likes);
    }
    
    const blogsGrid = document.getElementById('blogsGrid');
    blogsGrid.innerHTML = sorted.map(blog => createBlogCard(blog)).join('');
    
    document.querySelectorAll('.blogs-grid .blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const blogId = parseInt(this.dataset.blogId);
            showBlogDetail(blogId);
        });
    });
}

// Toggle Search Bar
function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    searchBar.classList.toggle('active');
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function openSignupModal() {
    closeLoginModal();
    document.getElementById('signupModal').classList.add('active');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('active');
}

function closeBlogDetail() {
    document.getElementById('blogDetailModal').classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const blogDetailModal = document.getElementById('blogDetailModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === signupModal) {
        closeSignupModal();
    }
    if (event.target === blogDetailModal) {
        closeBlogDetail();
    }
});

// Login User
function loginUser(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Login successful!');
        closeLoginModal();
        updateUIBasedOnUser();
        event.target.reset();
    } else {
        alert('Invalid email or password!');
    }
}

// Signup User
function signupUser(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelectorAll('input[type="email"]')[0].value;
    const password = event.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = event.target.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('Email already exists!');
        return;
    }
    
    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Account created successfully! Please login.');
    closeSignupModal();
    openLoginModal();
    event.target.reset();
}

// Update UI Based on User
function updateUIBasedOnUser() {
    const loginBtn = document.querySelector('.login-btn');
    if (currentUser) {
        loginBtn.textContent = `${currentUser.name} (Logout)`;
        loginBtn.onclick = logoutUser;
    } else {
        loginBtn.textContent = 'Login';
        loginBtn.onclick = openLoginModal;
    }
}

// Logout User
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIBasedOnUser();
    alert('Logged out successfully!');
}

// Subscribe to Newsletter
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (!newsletter.includes(email)) {
        newsletter.push(email);
        localStorage.setItem('newsletter', JSON.stringify(newsletter));
        alert('Thank you for subscribing!');
        event.target.reset();
    } else {
        alert('You are already subscribed!');
    }
}

// Send Message
function sendMessage(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Like Blog
function likeBlog(blogId) {
    if (!currentUser) {
        alert('Please login to like blogs!');
        openLoginModal();
        return;
    }
    
    const key = `blog_${blogId}`;
    if (!userLikes[key]) {
        userLikes[key] = true;
        const blog = blogData.find(b => b.id === blogId);
        if (blog) {
            blog.likes++;
            alert('Blog liked!');
        }
    } else {
        delete userLikes[key];
        const blog = blogData.find(b => b.id === blogId);
        if (blog) {
            blog.likes--;
            alert('Like removed!');
        }
    }
    
    localStorage.setItem('userLikes', JSON.stringify(userLikes));
}

// Share Blog
function shareBlog(title) {
    const text = `Check out this interesting article: "${title}" on Premium Blog!`;
    
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: window.location.href
        });
    } else {
        alert(`Share: ${text}`);
    }
}

// Save Blog
function saveBlog(blogId) {
    if (!currentUser) {
        alert('Please login to save blogs!');
        openLoginModal();
        return;
    }
    
    alert('Blog saved to your collection!');
}

// Initialize on page load
loadBlogs();
loadFeaturedArticles();
loadCategories();