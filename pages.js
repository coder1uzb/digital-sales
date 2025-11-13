class PageManager {
  constructor() {
    this.currentPage = 'home';
    this.pages = {
      home: this.renderHome,
      about: this.renderAbout,
      services: this.renderServices,
      blog: this.renderBlog,
      register: this.renderRegister
    };
  }

  navigate(pageName) {
    if (this.pages[pageName]) {
      this.currentPage = pageName;
      this.render();
      window.scrollTo(0, 0);
    }
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = this.pages[this.currentPage].call(this);
    this.attachEventListeners();
  }

  renderHome() {
    return `
      <section class="hero">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Digital Solutions for Your<span> Business</span></h1>
            <p class="hero-subtitle">Expert marketing & digital services to grow your brand</p>
            <button class="btn btn-primary" onclick="pageManager.navigate('services')">Get Started</button>
            <button class="btn btn-secondary" onclick="pageManager.navigate('register')">Sign Up</button>
          </div>
          <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1460925895917-adf4198c868f?w=500&h=400&fit=crop" alt="Digital Marketing">
          </div>
        </div>
      </section>
      <section id="features" class="features">
        <h2>Why Choose Us?</h2>
        <div class="feature-grid">
          <div class="feature-card">
            <img src="https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=250&h=150&fit=crop" alt="Social Media Marketing">
            <h3>Social Media Marketing</h3>
            <p>Boost your brand visibility across all social platforms</p>
            <button class="feature-btn" data-feature="1">Learn More</button>
          </div>
          <div class="feature-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=250&h=150&fit=crop" alt="SEO Optimization">
            <h3>SEO Optimization</h3>
            <p>Rank higher and drive organic traffic to your site</p>
            <button class="feature-btn" data-feature="2">Learn More</button>
          </div>
          <div class="feature-card">
            <img src="https://images.unsplash.com/photo-1634942537411-eb4f21b1ca1d?w=250&h=150&fit=crop" alt="Content Marketing">
            <h3>Content Marketing</h3>
            <p>Engaging content that converts visitors into customers</p>
            <button class="feature-btn" data-feature="3">Learn More</button>
          </div>
        </div>
      </section>
    `;
  }

  renderAbout() {
    return `
      <section class="about-page">
        <h1>About DigiFlow Marketing</h1>
        <div class="about-content">
          <div class="about-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" alt="Mission">
            <h2>Our Mission</h2>
            <p>We empower businesses to succeed in the digital world through innovative marketing strategies and cutting-edge digital solutions. Since 2020, we've helped 500+ companies transform their online presence.</p>
          </div>
          <div class="about-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" alt="Team">
            <h2>Expert Team</h2>
            <p>Our team of 50+ digital specialists brings 15+ years of combined experience. We stay ahead of industry trends to deliver results that exceed expectations.</p>
          </div>
        </div>
        <div class="about-stats">
          <div class="stat">
            <h3>500+</h3>
            <p>Happy Clients</p>
          </div>
          <div class="stat">
            <h3>1000+</h3>
            <p>Projects Completed</p>
          </div>
          <div class="stat">
            <h3>95%</h3>
            <p>Client Retention Rate</p>
          </div>
        </div>
        <button class="btn btn-primary" onclick="pageManager.navigate('services')">View Our Services</button>
      </section>
    `;
  }

  renderServices() {
    return `
      <section class="services-page">
        <h1>Our Digital Services</h1>
        <p class="services-intro">Comprehensive solutions tailored to your business needs</p>
        <div class="services-grid">
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=200&fit=crop" alt="Social Media">
            <h3>📱 Social Media Management</h3>
            <p>Content creation, scheduling, and community engagement across all platforms including Instagram, Facebook, TikTok, and LinkedIn.</p>
            <button class="service-btn" data-price="499">Starting at $499/month</button>
          </div>
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" alt="SEO">
            <h3>🔍 SEO Services</h3>
            <p>On-page and off-page optimization to boost your search rankings and drive qualified organic traffic to your website.</p>
            <button class="service-btn" data-price="799">Starting at $799/month</button>
          </div>
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1634942537411-eb4f21b1ca1d?w=300&h=200&fit=crop" alt="Content">
            <h3>📝 Content Marketing</h3>
            <p>Blog posts, articles, videos, and infographics designed to engage your audience and establish thought leadership.</p>
            <button class="service-btn" data-price="599">Starting at $599/month</button>
          </div>
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1460925895917-adf4198c868f?w=300&h=200&fit=crop" alt="Web Design">
            <h3>🎨 Web Design & Development</h3>
            <p>Custom, responsive websites built with the latest technologies to showcase your brand professionally.</p>
            <button class="service-btn" data-price="1500">Starting at $1500</button>
          </div>
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" alt="PPC">
            <h3>📊 PPC Advertising</h3>
            <p>Google Ads, Facebook Ads, and LinkedIn campaigns optimized for maximum ROI and conversions.</p>
            <button class="service-btn" data-price="999">Starting at $999/month</button>
          </div>
          <div class="service-card">
            <img src="https://images.unsplash.com/photo-1557821552-17105176677c?w=300&h=200&fit=crop" alt="Email">
            <h3>📈 Email Marketing</h3>
            <p>Strategic email campaigns that nurture leads and drive sales with personalized messaging.</p>
            <button class="service-btn" data-price="399">Starting at $399/month</button>
          </div>
        </div>
        <button class="btn btn-primary" onclick="pageManager.navigate('blog')">Read Our Insights</button>
      </section>
    `;
  }

  renderBlog() {
    return `
      <section class="blog-page">
        <h1>Digital Marketing Blog</h1>
        <p class="blog-intro">Latest insights and trends in digital marketing</p>
        <div class="blog-grid">
          <article class="blog-card">
            <img src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=150&fit=crop" alt="Social Media Trends">
            <h2>2025 Social Media Marketing Trends</h2>
            <p class="blog-date">Published on Jan 15, 2025</p>
            <p>Discover the hottest social media trends that will dominate 2025. From AI-powered content to short-form video marketing...</p>
            <a href="#" class="read-more">Read More →</a>
          </article>
          <article class="blog-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=150&fit=crop" alt="SEO Strategy">
            <h2>Ultimate SEO Strategy Guide for 2025</h2>
            <p class="blog-date">Published on Jan 10, 2025</p>
            <p>Learn the advanced SEO techniques that will help you rank on the first page of Google and dominate your niche...</p>
            <a href="#" class="read-more">Read More →</a>
          </article>
          <article class="blog-card">
            <img src="https://images.unsplash.com/photo-1634942537411-eb4f21b1ca1d?w=300&h=150&fit=crop" alt="Content Marketing">
            <h2>Content Marketing That Converts</h2>
            <p class="blog-date">Published on Jan 5, 2025</p>
            <p>Master the art of creating content that not only attracts visitors but also converts them into loyal customers...</p>
            <a href="#" class="read-more">Read More →</a>
          </article>
        </div>
        <button class="btn btn-primary" onclick="pageManager.navigate('home')">Back to Home</button>
      </section>
    `;
  }

  renderRegister() {
    return `
      <section class="register-page">
        <div class="register-container">
          <h1>Join DigiFlow Marketing</h1>
          <p class="register-intro">Create your account and start growing your business today</p>
          
          <form id="registerForm">
            <div class="form-group">
              <label for="fullname">Full Name</label>
              <input type="text" id="fullname" placeholder="Enter your full name" required>
            </div>

            <div class="form-group">
              <label for="company">Company Name</label>
              <input type="text" id="company" placeholder="Enter your company name" required>
            </div>

            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" required>
            </div>

            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input type="tel" id="phone" placeholder="Enter your phone number" required>
            </div>

            <div class="form-group">
              <label for="service">Service Interest</label>
              <select id="service" required>
                <option value="">Select a service</option>
                <option value="social">Social Media Management</option>
                <option value="seo">SEO Services</option>
                <option value="content">Content Marketing</option>
                <option value="web">Web Design</option>
                <option value="ppc">PPC Advertising</option>
                <option value="email">Email Marketing</option>
              </select>
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input type="password" id="password" placeholder="Create a password" required>
            </div>

            <div class="form-group">
              <label for="confirm">Confirm Password</label>
              <input type="password" id="confirm" placeholder="Confirm your password" required>
            </div>

            <div class="form-group checkbox">
              <input type="checkbox" id="terms" required>
              <label for="terms">I agree to the Terms & Conditions</label>
            </div>

            <button type="submit" class="btn btn-primary">Create Account</button>
            <p class="login-link">Already have an account? <a href="#" onclick="pageManager.navigate('home'); return false;">Back to Home</a></p>
          </form>

          <div id="registerMessage" class="message"></div>
        </div>
      </section>
    `;
  }

  attachEventListeners() {
    document.querySelectorAll('.feature-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const features = {
          '1': 'Social Media Marketing - Grow your reach',
          '2': 'SEO Optimization - Rank higher on Google',
          '3': 'Content Marketing - Engage your audience'
        };
        alert(features[e.target.dataset.feature]);
      });
    });

    document.querySelectorAll('.service-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const price = btn.dataset.price;
        alert(`Service inquiry sent! Price: $${price}`);
      });
    });

    document.querySelectorAll('.read-more').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Opening full blog post...');
      });
    });

    // Register form handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = document.getElementById('password').value;
        const confirm = document.getElementById('confirm').value;
        
        if (password !== confirm) {
          alert('Passwords do not match!');
          return;
        }

        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('registerMessage');
        
        message.innerHTML = `<p class="success">Welcome ${fullname}! Account created successfully. Check your email at ${email} for confirmation.</p>`;
        registerForm.reset();
        
        setTimeout(() => {
          pageManager.navigate('home');
        }, 2000);
      });
    }
  }
}

const pageManager = new PageManager();