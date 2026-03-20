// ===== 移动端导航菜单 =====
document.addEventListener('DOMContentLoaded', function () {
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // 点击导航链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== 导航栏滚动效果 =====
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        navbar.style.background = 'rgba(11, 17, 32, 0.95)';
      } else {
        navbar.style.background = 'rgba(11, 17, 32, 0.85)';
      }
    });
  }

  // ===== 留资表单提交 =====
  var contactForm = document.getElementById('contactForm');
  var formMessage = document.getElementById('formMessage');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var company = document.getElementById('company').value.trim();

      // 清除之前的消息
      formMessage.className = 'form-message';
      formMessage.textContent = '';

      // 校验
      if (!name) {
        showMessage('error', '请输入您的姓名');
        return;
      }

      if (!phone) {
        showMessage('error', '请输入您的联系电话');
        return;
      }

      // 简单的手机号格式校验
      var phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(phone)) {
        showMessage('error', '请输入正确的手机号码（11位）');
        return;
      }

      if (!company) {
        showMessage('error', '请输入公司名称');
        return;
      }

      // 收集表单数据
      var formData = {
        name: name,
        phone: phone,
        company: company,
        product: document.getElementById('product').value,
        message: document.getElementById('message').value.trim()
      };

      // 模拟提交（本地演示：输出到控制台 + 显示成功提示）
      console.log('表单提交数据：', formData);

      // 保存到 localStorage 作为本地演示
      var submissions = JSON.parse(localStorage.getItem('nexatech_submissions') || '[]');
      formData.submitTime = new Date().toLocaleString('zh-CN');
      submissions.push(formData);
      localStorage.setItem('nexatech_submissions', JSON.stringify(submissions));

      showMessage('success', '提交成功！我们的顾问将在 24 小时内与您联系。');
      contactForm.reset();
    });
  }

  function showMessage(type, text) {
    if (!formMessage) return;
    formMessage.className = 'form-message ' + type;
    formMessage.textContent = text;

    // 5 秒后自动隐藏
    setTimeout(function () {
      formMessage.className = 'form-message';
      formMessage.textContent = '';
    }, 5000);
  }

  // ===== 滚动动画（卡片进入视口时淡入） =====
  var cards = document.querySelectorAll('.feature-card, .product-card');
  if (cards.length > 0 && 'IntersectionObserver' in window) {
    cards.forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(function (card) {
      observer.observe(card);
    });
  }
});
