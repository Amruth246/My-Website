document.getElementById('year').textContent = new Date().getFullYear();

var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal:not(.in), .stamp-reveal:not(.in)').forEach(function(el){
  io.observe(el);
});
