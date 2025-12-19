// assets/main.js
// Warning Banner Handler
document.addEventListener('DOMContentLoaded', () => {
  const warningBanner = document.querySelector('.warning-banner')
  const warningClose = document.querySelector('.warning-close')
  
  if (warningClose) {
    warningClose.addEventListener('click', () => {
      if (warningBanner) {
        warningClose.disabled = true
        warningBanner.classList.add('hidden')
        
        // Wait for animation to complete before updating localStorage
        setTimeout(() => {
          localStorage.setItem('warningBannerDismissed', 'true')
        }, 600)
      }
    })
  }
})

// Highlight.js initialization
if (typeof hljs !== 'undefined') {
  hljs.highlightAll()
}

// Copy Code Function
function copyCode(button) {
  const codeBlock = button.parentElement.nextElementSibling
  const code = codeBlock.querySelector('code').textContent
  
  navigator.clipboard.writeText(code).then(() => {
    const originalText = button.textContent
    button.textContent = '✓ Скопійовано'
    button.style.background = '#10b981'
    
    setTimeout(() => {
      button.textContent = originalText
      button.style.background = ''
    }, 1500)
  }).catch(err => {
    console.error('Помилка копіювання:', err)
    button.textContent = '✗ Помилка'
  })
}

// Smooth Scroll for hash links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  })
})

// Active Link Highlighting
function highlightActiveLink() {
  const currentLocation = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active')
    if (link.href.includes(currentLocation)) {
      link.classList.add('active')
    }
  })
}

highlightActiveLink()

// Scroll Animation - Fade In Elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.addEventListener('DOMContentLoaded', () => {
  console.log('📚 DocsSite — Посібник з управління документацією завантажений!')
  
  const animateElements = document.querySelectorAll(
    '.card, .feature-item, .step-section, .tip-card, .api-section, .policy-section'
  )
  
  animateElements.forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    el.style.transition = 'all 0.6s ease'
    observer.observe(el)
  })

  createBackToTopButton()
})

// Back to Top Button
function createBackToTopButton() {
  const button = document.createElement('button')
  button.id = 'back-to-top'
  button.innerHTML = '⬆️'
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--primary);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 20px;
    cursor: pointer;
    display: none;
    z-index: 99;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
  `
  
  document.body.appendChild(button)
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      button.style.display = 'flex'
      button.style.alignItems = 'center'
      button.style.justifyContent = 'center'
    } else {
      button.style.display = 'none'
    }
  })
  
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
}

// Performance Monitoring
if (window.performance && window.performance.timing) {
  window.addEventListener('load', () => {
    const perfData = window.performance.timing
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
    console.log('⏱️ Час завантаження: ' + pageLoadTime + 'ms')
  })
}