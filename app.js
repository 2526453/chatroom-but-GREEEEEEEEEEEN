// 1. Setup - Use a unique name like 'supabaseClient'
const _supabaseUrl = 'https://zmrssrvnckzitazellaj.supabase.co';
const _supabaseKey = 'sb_publishable_USdXvOBZ-cmnEK02EXuv4A_aFn7K-NN';

// The 'supabase' object is provided by the CDN script.
// We use it to create our specific client.
const supabaseClient = supabase.createClient(_supabaseUrl, _supabaseKey);

const chatBox = document.getElementById('chat-box');
const contentInput = document.getElementById('content');
const usernameInput = document.getElementById('username');

// 2. Now, update all your function calls to use 'supabaseClient'
async function fetchMessages() {
  const { data, error } = await supabaseClient // Updated name
    .from('messages')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) console.error('Error fetching:', error);
  else data.forEach(appendMessage);
}

async function sendMessage() {
  const content = contentInput.value;
  const username = usernameInput.value || 'STALKER';

  if (!content) return;

  const { error } = await supabaseClient // Updated name
    .from('messages')
    .insert([{ username, content }]);

  if (error) console.error('Error sending:', error);
  contentInput.value = '';
}

// Update the channel too
const messageSubscription = supabaseClient // Updated name
  .channel('public:messages')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'messages' },
    (payload) => {
      appendMessage(payload.new);
    }
  )
  .subscribe();

// Helper to add message to DOM
function appendMessage(msg) {
  const div = document.createElement('div');
  div.className = 'msg';
  div.innerHTML = `<span class="user">${msg.username}:</span> ${msg.content}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to bottom
}

fetchMessages();

const mainContainer = document.querySelector('.main-container');

function appendMessage(msg) {
  const div = document.createElement('div');
  div.className = 'msg';

  // Add a temporary "glitch" look to the username
  div.innerHTML = `<span class="user glitch-text">${msg.username}:</span> ${msg.content}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;

  // Trigger the screen shake
  triggerGlitch();
}

function triggerGlitch() {
  mainContainer.classList.add('shake-trigger');

  // Remove the class after 300ms so it can be reused
  setTimeout(() => {
    mainContainer.classList.remove('shake-trigger');
  }, 300);
}
