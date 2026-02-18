// Simulated bot detection logic (In production, this would connect to X API)

const analyzeBtn = document.getElementById('analyzeBtn');
const handleInput = document.getElementById('handle');
const loading = document.getElementById('loading');
const results = document.getElementById('results');

// Bot detection patterns
const botPatterns = [
  { name: 'High follower-to-following ratio', severity: 'medium', detected: false },
  { name: 'Repetitive posting patterns', severity: 'high', detected: false },
  { name: 'Unusual engagement spikes', severity: 'high', detected: false },
  { name: 'Generic profile information', severity: 'low', detected: false },
  { name: 'Recent account creation', severity: 'medium', detected: false },
  { name: 'Coordinated engagement timing', severity: 'high', detected: false },
  { name: 'Low-quality content', severity: 'low', detected: false },
  { name: 'Automated reply patterns', severity: 'medium', detected: false }
];

// Sample bot accounts
const sampleBotAccounts = [
  { username: 'user_bot_123', botScore: 87, reason: 'Automated replies, created recently' },
  { username: 'crypto_gain_now', botScore: 92, reason: 'Spam patterns, coordinated activity' },
  { username: 'follow_back_888', botScore: 78, reason: 'Generic profile, repetitive posts' },
  { username: 'win_prize_click', botScore: 95, reason: 'Phishing attempts, mass following' },
  { username: 'auto_reply_bot', botScore: 89, reason: 'Automated responses, no original content' }
];

// Sample posts
const samplePosts = [
  { 
    content: 'Just launched our new product! Check it out 🚀', 
    likes: 1250, 
    retweets: 340, 
    replies: 89,
    botEngagement: 23
  },
  { 
    content: 'Excited to share my latest blog post about AI...', 
    likes: 890, 
    retweets: 156, 
    replies: 45,
    botEngagement: 67
  },
  { 
    content: 'Great discussion at the conference today!', 
    likes: 2100, 
    retweets: 523, 
    replies: 134,
    botEngagement: 15
  }
];

analyzeBtn.addEventListener('click', analyzeHandle);
handleInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') analyzeHandle();
});

function analyzeHandle() {
  const handle = handleInput.value.trim();
  
  if (!handle) {
    alert('Please enter a valid X handle');
    return;
  }

  // Show loading
  results.classList.add('hidden');
  loading.classList.remove('hidden');

  // Simulate API call delay
  setTimeout(() => {
    displayResults(handle);
  }, 2000);
}

function displayResults(handle) {
  // Hide loading, show results
  loading.classList.add('hidden');
  results.classList.remove('hidden');

  // Generate simulated data
  const botScore = Math.floor(Math.random() * 60) + 20; // 20-80%
  const followers = Math.floor(Math.random() * 50000) + 5000;
  const following = Math.floor(Math.random() * 2000) + 500;
  const posts = Math.floor(Math.random() * 5000) + 1000;
  const engagementRate = (Math.random() * 5 + 1).toFixed(2);

  const genuineEngagement = 100 - botScore;
  const suspiciousEngagement = Math.floor(botScore * 0.6);
  const botEngagement = Math.floor(botScore * 0.4);

  // Update profile
  document.getElementById('profileInitial').textContent = handle[0].toUpperCase();
  document.getElementById('profileName').textContent = `@${handle}`;
  document.getElementById('profileBio').textContent = 'Analyzing engagement patterns and follower behavior...';
  
  // Update bot score
  const botScoreBadge = document.getElementById('botScoreBadge');
  const botScoreText = document.getElementById('botScoreText');
  botScoreText.textContent = `Bot Score: ${botScore}%`;
  
  if (botScore < 30) {
    botScoreBadge.className = 'px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-800';
  } else if (botScore < 60) {
    botScoreBadge.className = 'px-4 py-2 rounded-full text-sm font-semibold bg-orange-100 text-orange-800';
  } else {
    botScoreBadge.className = 'px-4 py-2 rounded-full text-sm font-semibold bg-red-100 text-red-800';
  }

  // Update stats
  document.getElementById('followers').textContent = formatNumber(followers);
  document.getElementById('following').textContent = formatNumber(following);
  document.getElementById('posts').textContent = formatNumber(posts);
  document.getElementById('engagementRate').textContent = `${engagementRate}%`;

  // Update engagement bars
  document.getElementById('genuinePercent').textContent = `${genuineEngagement}%`;
  document.getElementById('genuineBar').style.width = `${genuineEngagement}%`;
  
  document.getElementById('suspiciousPercent').textContent = `${suspiciousEngagement}%`;
  document.getElementById('suspiciousBar').style.width = `${suspiciousEngagement}%`;
  
  document.getElementById('botPercent').textContent = `${botEngagement}%`;
  document.getElementById('botBar').style.width = `${botEngagement}%`;

  // Display suspicious patterns
  displaySuspiciousPatterns(botScore);

  // Display recent posts
  displayRecentPosts();

  // Display bot accounts
  displayBotAccounts(botScore);

  // Scroll to results
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displaySuspiciousPatterns(botScore) {
  const container = document.getElementById('suspiciousPatterns');
  container.innerHTML = '';

  // Randomly select patterns based on bot score
  const numPatterns = Math.floor((botScore / 100) * botPatterns.length) + 1;
  const selectedPatterns = [...botPatterns]
    .sort(() => Math.random() - 0.5)
    .slice(0, numPatterns);

  selectedPatterns.forEach(pattern => {
    const severity = pattern.severity;
    let severityColor = 'text-yellow-600 bg-yellow-50';
    
    if (severity === 'high') severityColor = 'text-red-600 bg-red-50';
    else if (severity === 'low') severityColor = 'text-gray-600 bg-gray-50';

    const li = document.createElement('li');
    li.className = 'flex items-start space-x-3';
    li.innerHTML = `
      <div class="flex-shrink-0 w-6 h-6 rounded-full ${severityColor} flex items-center justify-center mt-0.5">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
        </svg>
      </div>
      <div class="flex-1">
        <p class="text-sm font-medium text-gray-900">${pattern.name}</p>
        <p class="text-xs text-gray-500 mt-1">Severity: <span class="capitalize">${pattern.severity}</span></p>
      </div>
    `;
    container.appendChild(li);
  });
}

function displayRecentPosts() {
  const container = document.getElementById('recentPosts');
  container.innerHTML = '';

  samplePosts.forEach(post => {
    const totalEngagement = post.likes + post.retweets + post.replies;
    const botEngagementPercent = post.botEngagement;

    const div = document.createElement('div');
    div.className = 'border border-gray-200 rounded-xl p-4';
    div.innerHTML = `
      <p class="text-gray-900 mb-3">${post.content}</p>
      <div class="flex items-center justify-between text-sm">
        <div class="flex items-center space-x-4 text-gray-600">
          <span>❤️ ${formatNumber(post.likes)}</span>
          <span>🔄 ${formatNumber(post.retweets)}</span>
          <span>💬 ${formatNumber(post.replies)}</span>
        </div>
        <div class="flex items-center space-x-2">
          <span class="text-xs ${botEngagementPercent > 50 ? 'text-red-600' : 'text-green-600'} font-semibold">
            ${botEngagementPercent}% bot engagement
          </span>
          ${botEngagementPercent > 50 ? 
            '<svg class="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>' : 
            '<svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
          }
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

function displayBotAccounts(botScore) {
  const container = document.getElementById('botAccounts');
  container.innerHTML = '';

  // Show more bots if higher bot score
  const numBotsToShow = Math.min(Math.floor((botScore / 20)) + 1, sampleBotAccounts.length);
  const botsToDisplay = sampleBotAccounts.slice(0, numBotsToShow);

  if (botsToDisplay.length === 0) {
    container.innerHTML = '<p class="text-gray-500 text-sm">No significant bot accounts detected</p>';
    return;
  }

  botsToDisplay.forEach(bot => {
    const div = document.createElement('div');
    div.className = 'flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl';
    div.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-red-300 rounded-full flex items-center justify-center text-red-800 font-bold">
          ${bot.username[0].toUpperCase()}
        </div>
        <div>
          <p class="font-medium text-gray-900">@${bot.username}</p>
          <p class="text-xs text-gray-600">${bot.reason}</p>
        </div>
      </div>
      <div class="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full">
        ${bot.botScore}% Bot
      </div>
    `;
    container.appendChild(div);
  });
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}