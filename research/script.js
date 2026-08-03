(function () {
  var root = document.documentElement;
  var toggles = document.querySelectorAll('[data-language-toggle]');

  function setLanguage(language) {
    root.setAttribute('data-lang', language);
    root.setAttribute('lang', language === 'zh' ? 'zh-CN' : 'en');
    toggles.forEach(function (toggle) {
      toggle.textContent = language === 'zh' ? 'EN' : '中文';
    });
    try {
      localStorage.setItem('lang', language);
    } catch (error) {}
  }

  function detectLanguage() {
    try {
      var savedLanguage = localStorage.getItem('lang');
      if (savedLanguage === 'zh' || savedLanguage === 'en') return savedLanguage;
    } catch (error) {}

    var browserLanguage = navigator.language || '';
    return browserLanguage.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  setLanguage(detectLanguage());

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      setLanguage(root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh');
    });
  });

  var year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();

  var searchParams = new URLSearchParams(window.location.search);
  if (searchParams.get('feedback') === 'thanks') {
    document.querySelectorAll('[data-feedback-thanks]').forEach(function (message) {
      message.classList.add('visible');
    });
  }
})();
