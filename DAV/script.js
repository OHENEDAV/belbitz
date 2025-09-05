
document.querySelectorAll('.nav-circle').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-circle').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});


     // Automatic Focus Container Effect
     let currentFocusIndex = 0;
     let focusInterval;
     let focusWords;

     function focusOnWord(index) {
         console.log('Focusing on word index:', index);
         
         // Remove active class from all words
         focusWords.forEach(word => {
             word.classList.remove('active');
         });

         // Add active class to current word
         const currentWord = focusWords[index];
         currentWord.classList.add('active');
         console.log('Focused on word:', currentWord.textContent);

         // Get or create focus frame
         let frame = document.querySelector('.focus-frame');
         if (!frame) {
             frame = document.createElement('div');
             frame.className = 'focus-frame';
             
             // Create corner elements
             const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
             corners.forEach(cornerClass => {
                 const corner = document.createElement('div');
                 corner.className = `corner ${cornerClass}`;
                 frame.appendChild(corner);
             });
             
             // Add frame to container
             currentWord.closest('.focus-container').appendChild(frame);
         }

         // Position the frame with smooth transition
         const rect = currentWord.getBoundingClientRect();
         const containerRect = currentWord.closest('.focus-container').getBoundingClientRect();

         frame.style.top = `${rect.top - containerRect.top}px`;
         frame.style.left = `${rect.left - containerRect.left}px`;
         frame.style.width = `${rect.width}px`;
         frame.style.height = `${rect.height}px`;

         // Store reference to frame
         currentWord.frame = frame;
     }

     function startFocusCycle() {
         focusInterval = setInterval(() => {
             focusOnWord(currentFocusIndex);
             currentFocusIndex = (currentFocusIndex + 1) % focusWords.length;
         }, 2000); // Change focus every 2 seconds
     }

     function stopFocusCycle() {
         if (focusInterval) {
             clearInterval(focusInterval);
         }
     }

     // Initialize the effect
     function initializeFocusEffect() {
         console.log('Automatic focus container effect loaded successfully!');
         
         // Get focus words after DOM is loaded
         focusWords = document.querySelectorAll('.focus-word');
         console.log('Found focus words:', focusWords.length);
         
         if (focusWords.length === 0) {
             console.error('No focus words found!');
             return;
         }
         
         // Add a subtle animation on page load
         focusWords.forEach((word, index) => {
             console.log('Setting up word:', word.textContent);
             word.style.opacity = '0';
             word.style.transform = 'translateY(20px)';
             
             setTimeout(() => {
                 word.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                 word.style.opacity = '1';
                 word.style.transform = 'translateY(0)';
             }, index * 200);
         });

         // Start the automatic focus cycle after initial animations
         setTimeout(() => {
             console.log('Starting focus cycle...');
             startFocusCycle();
         }, 1000);
     }

     // Try to initialize when DOM is ready
     if (document.readyState === 'loading') {
         document.addEventListener('DOMContentLoaded', initializeFocusEffect);
     } else {
         // DOM is already loaded
         initializeFocusEffect();
     }

     // Optional: Pause on hover (uncomment if you want this feature)
    
     document.querySelector('.focus-container').addEventListener('mouseenter', stopFocusCycle);
     document.querySelector('.focus-container').addEventListener('mouseleave', startFocusCycle);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

