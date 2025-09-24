<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>شركة الصدارة للمقاولات</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap" rel="stylesheet">
    <style>
        /* CSS من الإجابة السابقة - مختصر للتركيز على JavaScript */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --primary-color: #d4af37; --primary-dark: #b8941f; --secondary-color: #1a3a5f;
            --secondary-light: #2a4a6f; --dark-color: #333; --light-color: #f8f9fa;
            --gray-color: #6c757d; --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --shadow: 0 5px 15px rgba(0, 0, 0, 0.08); --shadow-hover: 0 15px 30px rgba(0, 0, 0, 0.15);
        }
        html { scroll-behavior: smooth; font-size: 16px; }
        body { font-family: 'Tajawal', sans-serif; background-color: #fff; color: var(--dark-color); line-height: 1.7; overflow-x: hidden; }
        .container { width: 90%; max-width: 1200px; margin: 0 auto; padding: 0 15px; }
        section { padding: 100px 0; position: relative; }
        h1, h2, h3, h4, h5, h6 { margin-bottom: 1rem; color: var(--secondary-color); font-weight: 700; line-height: 1.3; }
        h1 { font-size: 3.5rem; margin-bottom: 1.5rem; }
        h2 { font-size: 2.5rem; text-align: center; margin-bottom: 3rem; position: relative; padding-bottom: 1rem; }
        h2::after { content: ''; position: absolute; bottom: 0; right: 50%; transform: translateX(50%); width: 100px; height: 4px; background: linear-gradient(to right, var(--primary-color), var(--primary-dark)); border-radius: 2px; }
        p { margin-bottom: 1.5rem; font-size: 1.1rem; color: var(--gray-color); }
        .btn { display: inline-flex; align-items: center; justify-content: center; padding: 14px 32px; background: linear-gradient(135deg, var(--primary-color), var(--primary-dark)); color: white; border: none; border-radius: 50px; text-decoration: none; font-weight: 600; font-size: 1.1rem; transition: var(--transition); cursor: pointer; box-shadow: var(--shadow); position: relative; overflow: hidden; z-index: 1; }
        .btn::before { content: ''; position: absolute; top: 0; left: 0; width: 0%; height: 100%; background: linear-gradient(135deg, var(--secondary-color), var(--secondary-light)); transition: var(--transition); z-index: -1; }
        .btn:hover::before { width: 100%; }
        .btn:hover { transform: translateY(-5px); box-shadow: var(--shadow-hover); }
        
        /* الهيدر */
        header { position: fixed; top: 0; left: 0; width: 100%; background-color: rgba(255, 255, 255, 0.95); box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1); z-index: 1000; transition: var(--transition); backdrop-filter: blur(10px); }
        header.scrolled { padding: 5px 0; background-color: rgba(255, 255, 255, 0.98); }
        .header-container { display: flex; justify-content: space-between; align-items: center; padding: 15px 0; }
        .logo { display: flex; align-items: center; font-size: 1.8rem; font-weight: 800; color: var(--secondary-color); text-decoration: none; transition: var(--transition); }
        .logo span { color: var(--primary-color); margin-right: 5px; }
        nav ul { display: flex; list-style: none; }
        nav ul li { margin-left: 30px; }
        nav ul li a { text-decoration: none; color: var(--dark-color); font-weight: 600; font-size: 1.1rem; transition: var(--transition); position: relative; padding: 5px 0; }
        nav ul li a::after { content: ''; position: absolute; bottom: 0; right: 0; width: 0; height: 3px; background: linear-gradient(to right, var(--primary-color), var(--primary-dark)); border-radius: 3px; transition: var(--transition); }
        nav ul li a:hover::after, nav ul li a.active::after { width: 100%; }
        .mobile-menu { display: none; font-size: 1.8rem; cursor: pointer; color: var(--secondary-color); transition: var(--transition); }
        
        /* القسم الرئيسي */
        .hero { height: 100vh; min-height: 700px; background: linear-gradient(rgba(26, 58, 95, 0.8), rgba(26, 58, 95, 0.9)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80'); background-size: cover; background-position: center; background-attachment: fixed; display: flex; align-items: center; text-align: center; color: white; position: relative; overflow: hidden; }
        .hero-content { max-width: 900px; margin: 0 auto; position: relative; z-index: 1; }
        .hero h1 { font-size: 4rem; margin-bottom: 1.5rem; color: white; text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3); line-height: 1.2; }
        
        /* باقي CSS مختصر للتركيز على JavaScript */
        .about { background-color: var(--light-color); }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; }
        .service-card { background-color: white; border-radius: 15px; overflow: hidden; box-shadow: var(--shadow); transition: var(--transition); text-align: center; padding: 40px 30px; }
        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px; }
        .gallery-item { position: relative; border-radius: 10px; overflow: hidden; height: 280px; box-shadow: var(--shadow); transition: var(--transition); }
        footer { background: linear-gradient(to bottom, var(--secondary-color), #0f2a47); color: white; padding: 80px 0 20px; }
        
        /* تأثيرات الحركة */
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        .animate-on-scroll { opacity: 0; transform: translateY(50px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .animate-on-scroll.animated { opacity: 1; transform: translateY(0); }
        
        /* التجاوب مع الشاشات الصغيرة */
        @media (max-width: 768px) {
            nav ul { display: none; position: absolute; top: 100%; right: 0; width: 100%; background-color: white; flex-direction: column; text-align: center; box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1); }
            nav ul.show { display: flex; }
            nav ul li { margin: 0; padding: 15px; border-bottom: 1px solid #eee; }
            .mobile-menu { display: block; }
            .hero h1 { font-size: 2.5rem; }
        }
    </style>
</head>
<body>
    <!-- الهيدر -->
    <header id="header">
        <div class="container header-container">
            <a href="#" class="logo"><span>الصدارة</span> للمقاولات</a>
            <div class="mobile-menu">
                <i class="fas fa-bars"></i>
            </div>
            <nav>
                <ul>
                    <li><a href="#home" class="active">الرئيسية</a></li>
                    <li><a href="#about">من نحن</a></li>
                    <li><a href="#services">خدماتنا</a></li>
                    <li><a href="#gallery">المعرض</a></li>
                    <li><a href="#contact">تواصل معنا</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- القسم الرئيسي -->
    <section id="home" class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>شركة الصدارة للمقاولات</h1>
                <p>نحن متخصصون في تنفيذ جميع أعمال الأسفلت بأعلى جودة واحترافية، مع خبرة واسعة في سفلتة الطرق، المواقف، والساحات. هدفنا تقديم حلول متكاملة ترضي عملاءنا وتضمن متانة العمل لسنوات طويلة.</p>
                <div class="hero-btns">
                    <a href="#contact" class="btn">اطلب عرض سعر</a>
                    <a href="#about" class="btn btn-secondary">تعرف علينا</a>
                </div>
            </div>
        </div>
    </section>

    <!-- قسم من نحن -->
    <section id="about" class="about">
        <div class="container">
            <div class="section-title">
                <h2>من نحن</h2>
                <p>شركة الصدارة للمقاولات من الشركات الرائدة في مجال أعمال الأسفلت والبنية التحتية. نعمل وفق أعلى معايير الجودة باستخدام أفضل المعدات وفريق عمل محترف</p>
            </div>
            <div class="about-content">
                <div class="about-text">
                    <p>نفخر بتقديم خدماتنا لعملائنا الكرام منذ سنوات طويلة، حيث نلتزم بمعايير الجودة العالمية ونستخدم أحدث التقنيات في مجال المقاولات والأسفلت.</p>
                    <a href="#contact" class="btn">تواصل معنا</a>
                </div>
                <div class="about-image">
                    <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" alt="من نحن">
                </div>
            </div>
        </div>
    </section>

    <!-- قسم الخدمات -->
    <section id="services" class="services">
        <div class="container">
            <div class="section-title">
                <h2>خدماتنا</h2>
                <p>نقدم مجموعة متكاملة من خدمات الأسفلت والبنية التحتية بأعلى معايير الجودة والكفاءة</p>
            </div>
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-icon">
                        <i class="fas fa-road"></i>
                    </div>
                    <h3>سفلتة الطرق والشوارع</h3>
                    <p>نقوم بتنفيذ أعمال سفلتة الطرق والشوارع بأحدث التقنيات وأعلى معايير الجودة.</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">
                        <i class="fas fa-parking"></i>
                    </div>
                    <h3>إنشاء وتوسعة المواقف</h3>
                    <p>تصميم وتنفيذ مواقف السيارات بمساحات مختلفة تلبي احتياجات العملاء.</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">
                        <i class="fas fa-tools"></i>
                    </div>
                    <h3>صيانة وإعادة سفلتة</h3>
                    <p>نقدم خدمات الصيانة الدورية وإعادة السفلتة للحفاظ على جودة الطرق والمواقف.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- قسم المعرض -->
    <section id="gallery" class="gallery">
        <div class="container">
            <div class="section-title">
                <h2>معرض أعمالنا</h2>
                <p>إليكم بعضًا من مشاريعنا الناجحة التي نفخر بها ونعتز بها</p>
            </div>
            <div class="gallery-grid">
                <div class="gallery-item">
                    <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" alt="مشروع 1">
                    <div class="gallery-overlay">
                        <h3>سفلتة طريق رئيسي</h3>
                    </div>
                </div>
                <div class="gallery-item">
                    <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" alt="مشروع 2">
                    <div class="gallery-overlay">
                        <h3>موقف سيارات تجاري</h3>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- قسم التواصل -->
    <section id="contact" class="contact">
        <div class="container">
            <div class="section-title">
                <h2>تواصل معنا</h2>
                <p>مرحباً بكم، يسعدنا خدمتك وتقديم أفضل العروض</p>
            </div>
            <div class="contact-content">
                <div class="contact-info">
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="contact-details">
                            <h3>اتصل بنا</h3>
                            <p>0558848154</p>
                        </div>
                    </div>
                    <a href="https://wa.me/966558848154?text=مرحباً، أود الحصول على عرض سعر لخدمات الأسفلت" class="whatsapp-btn" target="_blank">
                        <i class="fab fa-whatsapp"></i> طلب عرض سعر عبر واتساب
                    </a>
                </div>
                <div class="contact-form">
                    <form id="contactForm">
                        <div class="form-group">
                            <label for="name">الاسم الكامل</label>
                            <input type="text" id="name" required>
                        </div>
                        <div class="form-group">
                            <label for="phone">رقم الهاتف</label>
                            <input type="tel" id="phone" required>
                        </div>
                        <div class="form-group">
                            <label for="message">الرسالة</label>
                            <textarea id="message" required></textarea>
                        </div>
                        <button type="submit" class="btn">إرسال الرسالة</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- الفوتر -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>شركة الصدارة للمقاولات</h3>
                    <p>نحن متخصصون في تنفيذ جميع أعمال الأسفلت بأعلى جودة واحترافية، مع خبرة واسعة في سفلتة الطرق، المواقف، والساحات.</p>
                </div>
            </div>
            <div class="copyright">
                <p>جميع الحقوق محفوظة &copy; 2023 شركة الصدارة للمقاولات</p>
            </div>
        </div>
    </footer>

    <script>
        // كائن التطبيق الرئيسي
        const App = {
            // تهيئة التطبيق
            init() {
                this.setupEventListeners();
                this.setupScrollAnimations();
                this.setupMobileMenu();
                this.setupSmoothScrolling();
                this.setupActiveNav();
                this.setupFormValidation();
                this.setupCounterAnimation();
                console.log('تم تحميل موقع شركة الصدارة للمقاولات بنجاح');
            },

            // إعداد مستمعي الأحداث
            setupEventListeners() {
                // تغيير الهيدر عند التمرير
                window.addEventListener('scroll', () => {
                    this.handleHeaderScroll();
                    this.handleActiveNav();
                });

                // إعادة حساب العناصر عند تغيير حجم النافذة
                window.addEventListener('resize', () => {
                    this.handleResize();
                });

                // منع الإجراء الافتراضي للنماذج
                document.addEventListener('submit', (e) => {
                    if (e.target.matches('form')) {
                        e.preventDefault();
                    }
                });
            },

            // إعداد قائمة الجوال
            setupMobileMenu() {
                const mobileMenu = document.querySelector('.mobile-menu');
                const navMenu = document.querySelector('nav ul');
                
                if (mobileMenu) {
                    mobileMenu.addEventListener('click', () => {
                        navMenu.classList.toggle('show');
                        const icon = mobileMenu.querySelector('i');
                        icon.classList.toggle('fa-bars');
                        icon.classList.toggle('fa-times');
                        
                        // إضافة تأثير انزلاقي للقائمة
                        if (navMenu.classList.contains('show')) {
                            this.slideDown(navMenu);
                        } else {
                            this.slideUp(navMenu);
                        }
                    });

                    // إغلاق القائمة عند النقر على رابط
                    document.querySelectorAll('nav ul li a').forEach(link => {
                        link.addEventListener('click', () => {
                            navMenu.classList.remove('show');
                            mobileMenu.querySelector('i').classList.add('fa-bars');
                            mobileMenu.querySelector('i').classList.remove('fa-times');
                            this.slideUp(navMenu);
                        });
                    });
                }
            },

            // تأثير انزلاق للعناصر
            slideDown(element) {
                element.style.maxHeight = element.scrollHeight + 'px';
            },

            slideUp(element) {
                element.style.maxHeight = '0';
            },

            // التعامل مع تمرير الهيدر
            handleHeaderScroll() {
                const header = document.getElementById('header');
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            },

            // إعداد التمرير السلس
            setupSmoothScrolling() {
                document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                    anchor.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetId = anchor.getAttribute('href');
                        
                        if (targetId === '#') return;
                        
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            const offsetTop = targetElement.offsetTop - 80;
                            
                            window.scrollTo({
                                top: offsetTop,
                                behavior: 'smooth'
                            });
                        }
                    });
                });
            },

            // إعداد التنقل النشط
            setupActiveNav() {
                this.handleActiveNav();
            },

            handleActiveNav() {
                const sections = document.querySelectorAll('section');
                const navLinks = document.querySelectorAll('nav ul li a');
                
                let currentSection = '';
                const scrollPos = window.scrollY + 100;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                        currentSection = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
            },

            // إعداد تأثيرات التمرير
            setupScrollAnimations() {
                const animateElements = document.querySelectorAll('.service-card, .gallery-item, .about-image, .contact-item');
                
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('animated');
                            
                            // تأثيرات إضافية حسب نوع العنصر
                            if (entry.target.classList.contains('service-card')) {
                                this.animateServiceCard(entry.target);
                            } else if (entry.target.classList.contains('gallery-item')) {
                                this.animateGalleryItem(entry.target);
                            }
                        }
                    });
                }, { 
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });
                
                animateElements.forEach(el => {
                    el.classList.add('animate-on-scroll');
                    observer.observe(el);
                });
            },

            // تأثيرات خاصة لبطاقات الخدمات
            animateServiceCard(card) {
                const icon = card.querySelector('.service-icon i');
                if (icon) {
                    icon.style.transform = 'rotateY(0deg)';
                    setTimeout(() => {
                        icon.style.transform = 'rotateY(360deg)';
                    }, 300);
                }
            },

            // تأثيرات خاصة لعناصر المعرض
            animateGalleryItem(item) {
                const overlay = item.querySelector('.gallery-overlay');
                if (overlay) {
                    overlay.style.opacity = '0';
                    setTimeout(() => {
                        overlay.style.opacity = '1';
                    }, 500);
                }
            },

            // التعامل مع تغيير حجم النافذة
            handleResize() {
                // إعادة ضبط القائمة المتنقلة
                const navMenu = document.querySelector('nav ul');
                const mobileMenu = document.querySelector('.mobile-menu');
                
                if (window.innerWidth > 768) {
                    navMenu.classList.remove('show');
                    navMenu.style.maxHeight = '';
                    if (mobileMenu) {
                        mobileMenu.querySelector('i').classList.add('fa-bars');
                        mobileMenu.querySelector('i').classList.remove('fa-times');
                    }
                }
            },

            // إعداد التحقق من صحة النماذج
            setupFormValidation() {
                const contactForm = document.getElementById('contactForm');
                
                if (contactForm) {
                    contactForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        
                        if (this.validateForm(contactForm)) {
                            this.handleFormSubmit(contactForm);
                        }
                    });
                    
                    // التحقق أثناء الكتابة
                    contactForm.querySelectorAll('input, textarea').forEach(input => {
                        input.addEventListener('blur', () => {
                            this.validateField(input);
                        });
                        
                        input.addEventListener('input', () => {
                            this.clearFieldError(input);
                        });
                    });
                }
            },

            // التحقق من حقل فردي
            validateField(field) {
                let isValid = true;
                let errorMessage = '';
                
                // مسح أي أخطاء سابقة
                this.clearFieldError(field);
                
                // التحقق من الحقول المطلوبة
                if (field.hasAttribute('required') && !field.value.trim()) {
                    isValid = false;
                    errorMessage = 'هذا الحقل مطلوب';
                }
                
                // التحقق من صحة البريد الإلكتروني
                if (field.type === 'email' && field.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        errorMessage = 'البريد الإلكتروني غير صحيح';
                    }
                }
                
                // التحقق من رقم الهاتف
                if (field.type === 'tel' && field.value.trim()) {
                    const phoneRegex = /^[\+]?[0-9]{10,15}$/;
                    if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
                        isValid = false;
                        errorMessage = 'رقم الهاتف غير صحيح';
                    }
                }
                
                if (!isValid) {
                    this.showFieldError(field, errorMessage);
                }
                
                return isValid;
            },

            // التحقق من النموذج كامل
            validateForm(form) {
                let isValid = true;
                const fields = form.querySelectorAll('input, textarea');
                
                fields.forEach(field => {
                    if (!this.validateField(field)) {
                        isValid = false;
                    }
                });
                
                return isValid;
            },

            // عرض خطأ في الحقل
            showFieldError(field, message) {
                // إزالة أي رسالة خطأ موجودة
                this.clearFieldError(field);
                
                // إضافة فئة الخطأ
                field.classList.add('error');
                
                // إنشاء عنصر رسالة الخطأ
                const errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                errorElement.textContent = message;
                errorElement.style.color = '#e74c3c';
                errorElement.style.fontSize = '0.9rem';
                errorElement.style.marginTop = '5px';
                
                field.parentNode.appendChild(errorElement);
            },

            // مسح خطأ الحقل
            clearFieldError(field) {
                field.classList.remove('error');
                const existingError = field.parentNode.querySelector('.error-message');
                if (existingError) {
                    existingError.remove();
                }
            },

            // معالجة إرسال النموذج
            handleFormSubmit(form) {
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                // عرض حالة التحميل
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
                submitBtn.disabled = true;
                
                // محاكاة إرسال النموذج (في الواقع سيكون طلب AJAX)
                setTimeout(() => {
                    // نجاح الإرسال
                    this.showNotification('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً', 'success');
                    form.reset();
                    
                    // إعادة تعيين الزر
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            },

            // عرض الإشعارات
            showNotification(message, type = 'info') {
                // إنشاء عنصر الإشعار
                const notification = document.createElement('div');
                notification.className = `notification ${type}`;
                notification.innerHTML = `
                    <div class="notification-content">
                        <i class="fas fa-${type === 'success' ? 'check' : 'info'}"></i>
                        <span>${message}</span>
                        <button class="notification-close"><i class="fas fa-times"></i></button>
                    </div>
                `;
                
                // إضافة الأنماط
                notification.style.position = 'fixed';
                notification.style.top = '20px';
                notification.style.left = '50%';
                notification.style.transform = 'translateX(-50%)';
                notification.style.zIndex = '10000';
                notification.style.backgroundColor = type === 'success' ? '#2ecc71' : '#3498db';
                notification.style.color = 'white';
                notification.style.padding = '15px 20px';
                notification.style.borderRadius = '5px';
                notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                notification.style.minWidth = '300px';
                notification.style.textAlign = 'center';
                notification.style.opacity = '0';
                notification.style.transition = 'opacity 0.3s, transform 0.3s';
                
                document.body.appendChild(notification);
                
                // تأثير الظهور
                setTimeout(() => {
                    notification.style.opacity = '1';
                    notification.style.transform = 'translateX(-50%) translateY(0)';
                }, 100);
                
                // إغلاق الإشعار
                const closeBtn = notification.querySelector('.notification-close');
                closeBtn.addEventListener('click', () => {
                    this.hideNotification(notification);
                });
                
                // إغلاق تلقائي بعد 5 ثوان
                setTimeout(() => {
                    this.hideNotification(notification);
                }, 5000);
            },

            // إخفاء الإشعار
            hideNotification(notification) {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(-50%) translateY(-20px)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            },

            // إعداد تأثيرات العد (للاعتماديات المستقبلية)
            setupCounterAnimation() {
                // يمكن استخدام هذا لإضافة عدادات متحركة للإحصائيات
                console.log('جاهز لتأثيرات العد');
            },

            // تأثير كتابة النص (للشعارات)
            typeWriter(element, text, speed = 100) {
                let i = 0;
                element.innerHTML = '';
                
                function type() {
                    if (i < text.length) {
                        element.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(type, speed);
                    }
                }
                
                type();
            }
        };

        // تهيئة التطبيق عند تحميل الصفحة
        document.addEventListener('DOMContentLoaded', () => {
            App.init();
            
            // تأثير كتابة للنص الترحيبي (اختياري)
            const heroTitle = document.querySelector('.hero h1');
            if (heroTitle) {
                const originalText = heroTitle.textContent;
                heroTitle.textContent = '';
                setTimeout(() => {
                    App.typeWriter(heroTitle, originalText, 80);
                }, 500);
            }
        });

        // تحميل سلس للصور
        document.addEventListener('DOMContentLoaded', function() {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                // إضافة تأثير تحميل سلس للصور
                img.addEventListener('load', function() {
                    this.style.opacity = '0';
                    this.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        this.style.opacity = '1';
                    }, 100);
                });
            });
        });
    </script>
</body>
</html>