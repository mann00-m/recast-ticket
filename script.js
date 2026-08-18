// Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:0.15});
  revealEls.forEach(el=>io.observe(el));

  // Demo interaction
  const input = document.getElementById('recipientInput');
  const sendBtn = document.getElementById('sendBtn');
  const status = document.getElementById('demoStatus');
  const visual = document.getElementById('demoVisual');
  const rightAvatar = document.getElementById('rightAvatar');
  const miniTicket = document.getElementById('miniTicket');

  function initials(name){
    return name.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase() || '?';
  }

  sendBtn.addEventListener('click', ()=>{
    const name = input.value.trim();
    if(!name){
      status.textContent = 'Enter a buyer name first.';
      status.classList.remove('sent');
      return;
    }
    status.textContent = 'Listing…';
    status.classList.remove('sent');
    visual.classList.remove('sent');
    visual.classList.add('sending');
    rightAvatar.textContent = initials(name);

    setTimeout(()=>{
      visual.classList.remove('sending');
      visual.classList.add('sent');
      rightAvatar.classList.add('filled');
      status.textContent = 'Sold to ' + name + ' — payout minus our 5% platform charge is on the way.';
      status.classList.add('sent');
      miniTicket.style.transform = 'translateX(0) scale(1)';
      miniTicket.style.opacity = '1';
    }, 950);
  });

  input.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter') sendBtn.click();
  });

  // Browse listings — buy button
  document.querySelectorAll('.buy-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(btn.classList.contains('sold')) return;
      const originalText = btn.textContent;
      btn.textContent = 'Confirming…';
      setTimeout(()=>{
        btn.textContent = 'Sold ✓';
        btn.classList.add('sold');
      }, 700);
    });
  });

  // Easter egg: Konami code
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let progress = 0;
  window.addEventListener('keydown', (e)=>{
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if(key === konami[progress]){
      progress++;
      if(progress === konami.length){
        document.getElementById('eggOverlay').classList.add('show');
        progress = 0;
      }
    } else {
      progress = (key === konami[0]) ? 1 : 0;
    }
  });