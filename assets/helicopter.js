(() => {
  const canFollowPointer = window.matchMedia('(any-pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!canFollowPointer || prefersReducedMotion) return;

  const helicopter = document.createElement('div');
  helicopter.className = 'helicopter-cursor';
  helicopter.setAttribute('aria-hidden', 'true');
  helicopter.innerHTML = `
    <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 30 7 25l-3 3 14 6" fill="#315caf"/>
      <path d="m8 25 1-7 3 1 1 8M7 25l-4 2 4 2" fill="#20a895"/>
      <path d="M49 18v-8" stroke="#263445" stroke-width="2.5"/>
      <g class="helicopter-cursor__rotor">
        <path d="M20 8h60" stroke="#20a895" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="8" r="3" fill="#263445"/>
      </g>
      <path d="M21 32h57c5 0 8-3 8-8s-3-8-8-8H41c-9 0-15 4-20 11l-4 5h4Z" fill="#315caf"/>
      <path d="M48 19h14v8H42c1-3 3-6 6-8Z" fill="#b9ece3"/>
      <path d="M37 33v4h27v-4M41 37h-8m34 0h8" fill="none" stroke="#263445" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `;
  document.body.appendChild(helicopter);

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animationFrame = null;

  const followPointer = () => {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;

    const left = Math.min(Math.max(4, currentX + 16), Math.max(4, window.innerWidth - 72));
    const top = Math.min(Math.max(4, currentY + 16), Math.max(4, window.innerHeight - 46));
    helicopter.style.transform = `translate3d(${left}px, ${top}px, 0)`;

    if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
      animationFrame = window.requestAnimationFrame(followPointer);
    } else {
      animationFrame = null;
    }
  };

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    targetX = event.clientX;
    targetY = event.clientY;
    helicopter.classList.add('is-visible');

    if (animationFrame === null) {
      animationFrame = window.requestAnimationFrame(followPointer);
    }
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    helicopter.classList.remove('is-visible');
  });
})();
