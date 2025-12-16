const video = document.getElementById('myVideo');
      const tabStatus = document.getElementById('tabStatus');
      const videoStatus = document.getElementById('videoStatus');
      const autoPauseStatus = document.getElementById('autoPauseStatus');
      const playBtn = document.getElementById('playBtn');
      const pauseBtn = document.getElementById('pauseBtn');
      const toggleAutoBtn = document.getElementById('toggleAutoBtn');
      const fileInput = document.getElementById('fileInput');
      const filename = document.getElementById('filename');

      let autoPauseEnabled = true;
      let wasPlayingBeforeBlur = false;

      // Update video status display
      function updateVideoStatus() {
        if (video.paused) {
          videoStatus.textContent = 'Paused';
          videoStatus.className = 'status-value inactive';
        } else {
          videoStatus.textContent = 'Playing';
          videoStatus.className = 'status-value active';
        }
      }

      // When user switches away from the tab
      window.addEventListener('blur', function() {
        tabStatus.textContent = 'Inactive';
        tabStatus.className = 'status-value inactive';
        
        if (autoPauseEnabled && !video.paused) {
          wasPlayingBeforeBlur = true;
          video.pause();
        }
      });

      // When user returns to the tab
      window.addEventListener('focus', function() {
        tabStatus.textContent = 'Active';
        tabStatus.className = 'status-value active';
        
        if (autoPauseEnabled && wasPlayingBeforeBlur) {
          video.play().catch(err => {
            console.log('Auto-play prevented:', err);
          });
          wasPlayingBeforeBlur = false;
        }
      });

      // Video event listeners
      video.addEventListener('play', updateVideoStatus);
      video.addEventListener('pause', updateVideoStatus);

      // Manual controls
      playBtn.addEventListener('click', function() {
        video.play();
      });

      pauseBtn.addEventListener('click', function() {
        video.pause();
        wasPlayingBeforeBlur = false;
      });

      // Toggle auto-pause feature
      toggleAutoBtn.addEventListener('click', function() {
        autoPauseEnabled = !autoPauseEnabled;
        
        if (autoPauseEnabled) {
          toggleAutoBtn.textContent = 'Disable Auto-Pause';
          autoPauseStatus.textContent = 'Enabled';
          autoPauseStatus.className = 'status-value active';
        } else {
          toggleAutoBtn.textContent = 'Enable Auto-Pause';
          autoPauseStatus.textContent = 'Disabled';
          autoPauseStatus.className = 'status-value inactive';
          wasPlayingBeforeBlur = false;
        }
      });

      // File input handler
      fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
          const url = URL.createObjectURL(file);
          video.src = url;
          filename.textContent = `Loaded: ${file.name}`;
          video.load();
        }
      });

      // Initial status
      updateVideoStatus();