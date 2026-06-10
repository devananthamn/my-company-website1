document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. HERO CANVAS PARTICLE SYSTEM
  // ==========================================
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const numberOfParticles = 75;
    
    // Mouse interaction state
    const mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Resize handler
    function resizeCanvas() {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      initParticles();
    }
    
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.color = Math.random() > 0.5 ? '#8b5cf6' : '#06b6d4';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off bounds
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        // Mouse attraction/repulsion interaction
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            // Apply a slight pull force
            const force = (mouse.radius - distance) / mouse.radius;
            this.x += (dx / distance) * force * 1.5;
            this.y += (dy / distance) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    // Connect particles with lines
    function connectParticles() {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            opacityValue = 1 - (distance / 110);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacityValue * 0.18})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    // Animation Loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animate);
    }

    // Initialize
    resizeCanvas();
    animate();
  }

  // ==========================================
  // 2. STICKY HEADER & MOBILE NAV
  // ==========================================
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = navMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      icon.className = isExpanded ? 'ri-close-line' : 'ri-menu-4-line';
    });

    // Close menu when clicking a link or button
    navMenu.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove('active');
          const icon = mobileMenuBtn.querySelector('i');
          icon.className = 'ri-menu-4-line';
        }
      });
    });
  }

  // ==========================================
  // 3. PORTFOLIO CARDS FILTERING
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 4. MULTI-STEP LEAD QUESTIONNAIRE FORM
  // ==========================================
  const form = document.getElementById('project-form');
  const steps = document.querySelectorAll('.form-step-panel');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const formProgress = document.getElementById('form-progress');
  const nextBtn = document.getElementById('form-next-btn');
  const prevBtn = document.getElementById('form-prev-btn');
  const successMessage = document.getElementById('form-success');
  
  let currentStep = 1;

  function updateFormSteps() {
    // Toggle active panel
    steps.forEach(panel => {
      panel.classList.remove('active');
      if (parseInt(panel.getAttribute('data-step')) === currentStep) {
        panel.classList.add('active');
      }
    });

    // Update indicators class list
    stepIndicators.forEach(indicator => {
      const stepNum = parseInt(indicator.getAttribute('data-step'));
      indicator.classList.remove('active', 'completed');
      
      if (stepNum === currentStep) {
        indicator.classList.add('active');
      } else if (stepNum < currentStep) {
        indicator.classList.add('completed');
      }
    });

    // Progress bar width
    const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;
    formProgress.style.width = `${progressPercent}%`;

    // Navigation buttons styling
    if (currentStep === 1) {
      prevBtn.style.visibility = 'hidden';
      nextBtn.innerHTML = `Next Step <i class="ri-arrow-right-line"></i>`;
    } else {
      prevBtn.style.visibility = 'visible';
      if (currentStep === steps.length) {
        nextBtn.innerHTML = `Submit Brief <i class="ri-checkbox-circle-line"></i>`;
      } else {
        nextBtn.innerHTML = `Next Step <i class="ri-arrow-right-line"></i>`;
      }
    }
  }

  function validateStep(stepNum) {
    if (stepNum === 2) {
      const notesInput = document.getElementById('details-notes');
      notesInput.style.borderColor = '';
      
      if (!notesInput.value.trim()) {
        notesInput.style.borderColor = '#ef4444';
        return false;
      }
      return true;
    }

    if (stepNum === 3) {
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      
      let isValid = true;

      // Clean indicators
      nameInput.style.borderColor = '';
      emailInput.style.borderColor = '';

      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = '#ef4444';
        isValid = false;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
        emailInput.style.borderColor = '#ef4444';
        isValid = false;
      }

      return isValid;
    }
    return true;
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      if (!validateStep(currentStep)) return;

      if (currentStep < steps.length) {
        currentStep++;
        updateFormSteps();
      } else {
        // Handle Form Submission Simulation
        submitProjectBrief();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateFormSteps();
      }
    });

    // Clicking step indicators directly
    stepIndicators.forEach(indicator => {
      indicator.addEventListener('click', () => {
        const targetStep = parseInt(indicator.getAttribute('data-step'));
        if (targetStep < currentStep) {
          currentStep = targetStep;
          updateFormSteps();
        } else if (targetStep > currentStep) {
          // Check validations sequentially
          for (let step = currentStep; step < targetStep; step++) {
            if (!validateStep(step)) return;
          }
          currentStep = targetStep;
          updateFormSteps();
        }
      });
    });
  }

  // API Key configuration. Users can obtain a free key at https://web3forms.com
  // Once configured, project briefs are sent to aurocraft10@gmail.com with spam protection
  const WEB3FORMS_ACCESS_KEY = '4fb14f7a-ea88-4054-bf20-2219ea8d1909';

  async function submitProjectBrief() {
    nextBtn.disabled = true;
    const originalBtnHTML = nextBtn.innerHTML;
    nextBtn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> Submitting...`;

    const type = document.getElementById('concept-type').value;
    const scale = document.getElementById('concept-scale').value;
    const timeline = document.getElementById('details-timeline').value;
    const budget = document.getElementById('details-budget').value;
    const notes = document.getElementById('details-notes').value || 'N/A';
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const company = document.getElementById('contact-company').value || 'N/A';

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      subject: `[AuroCraft Project Brief] New Project Inquiry from ${name.trim()}`,
      message: `Project Type: ${type}
Scale of Website: ${scale}
Ideal Timeline: ${timeline}
Budget Range: ${budget}
Company: ${company}

Client Notes:
${notes.trim()}`,
      from_name: 'AuroCraft Project Portal',
      replyto: email.trim()
    };

    const isSimulated = !WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY.startsWith('YOUR_');

    if (isSimulated) {
      console.log("Web3Forms Key not set. Running in Simulation Mode.");
      setTimeout(() => {
        form.style.display = 'none';
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 1200);
    } else {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.status === 200 && result.success) {
          form.style.display = 'none';
          successMessage.style.display = 'block';
          successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          throw new Error(result.message || 'Submission failed.');
        }
      } catch (err) {
        console.error("Submission error:", err);
        nextBtn.disabled = false;
        nextBtn.innerHTML = originalBtnHTML;
        alert(`Oops! Something went wrong. ${err.message || 'Please try again.'}`);
      }
    }
  }

  // ==========================================
  // 5. SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is unsupported
    revealElements.forEach(el => el.classList.add('active'));
  }

  // ==========================================
  // 6. FAQ ACCORDION TOGGLES
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        // Smoothly expand using actual scrollHeight height
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

});
