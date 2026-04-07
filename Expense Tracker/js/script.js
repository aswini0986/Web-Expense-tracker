// ===== User Authentication =====
function isValidEmail(email) { return email && email.trim().endsWith('@gce.edu'); }
function getUsers() { return JSON.parse(localStorage.getItem('expense_tracker_users')||'[]'); }
function saveUsers(users) { localStorage.setItem('expense_tracker_users', JSON.stringify(users)); }
function registerUser(username,dob,email,password){
  if(!username) return {success:false,message:'Username is required'};
  if(!isValidEmail(email)) return {success:false,message:'Email must end with @gce.edu'};
  if(!password) return {success:false,message:'Password cannot be empty'};
  const users=getUsers();
  if(users.find(u=>u.email===email)) return {success:false,message:'Email already registered'};
  users.push({username,email,password,dob});
  saveUsers(users);
  return {success:true,message:'Registration successful',username};
}
function loginUser(email,password){
  const users=getUsers();
  const user=users.find(u=>u.email===email&&u.password===password);
  return user ? {success:true,message:'Login successful',username:user.username} : {success:false,message:'Invalid email or password'};
}
function setSession(email,username){ localStorage.setItem('loggedInUser',email); localStorage.setItem('userName',username); window.location.href='home.html'; }

// ===== Expenses Handling =====
function getExpenses(){ return JSON.parse(localStorage.getItem('expense_tracker_expenses')||'[]'); }
function saveExpenses(exps){ localStorage.setItem('expense_tracker_expenses',JSON.stringify(exps)); }
function getTotalExpensesAll(){ return getExpenses().reduce((sum,e)=>sum+parseFloat(e.amount||0),0); }

// ===== Populate Categories from XML =====
async function loadCategoriesXML(){
  const response=await fetch('data/expenses.xml');
  const xmlText=await response.text();
  const parser=new DOMParser();
  const xmlDoc=parser.parseFromString(xmlText,"text/xml");
  const cats=[...xmlDoc.getElementsByTagName('category')].map(c=>c.textContent);
  const selects=document.querySelectorAll('select#expCategory,select#editCategory');
  selects.forEach(sel=>{ sel.innerHTML=''; cats.forEach(cat=>{ sel.innerHTML+=`<option>${cat}</option>`; }); });
}
document.addEventListener('DOMContentLoaded',loadCategoriesXML);

// ===== Dark/Light Mode =====
document.getElementById('darkModeToggleNav')?.addEventListener('click',()=>{
  document.body.classList.toggle('dark-mode');
});

// ===== Logout =====
document.getElementById('logoutNav')?.addEventListener('click',()=>{
  localStorage.removeItem('loggedInUser'); localStorage.removeItem('userName'); window.location.href='index.html';
});// --- Helper Functions ---
function isValidEmail(email) {
  return email && email.trim().toLowerCase().endsWith('@gce.edu');
}

function getUsers() {
  return JSON.parse(localStorage.getItem('expense_tracker_users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('expense_tracker_users', JSON.stringify(users));
}

// --- Register ---
function registerUser(username, email, password, dob) {
  if (!username) return { success: false, message: 'Username is required' };
  if (!isValidEmail(email)) return { success: false, message: 'Email must end with @gce.edu' };
  if (!password) return { success: false, message: 'Password is required' };
  
  const users = getUsers();
  if (users.find(u => u.email === email)) return { success: false, message: 'Email already registered. Please login.' };
  
  users.push({ username, email, password, dob: dob || '' });
  saveUsers(users);
  return { success: true, message: 'Registration successful! Redirecting...', username };
}

// --- Login ---
function loginUser(email, password) {
  if (!isValidEmail(email)) return { success: false, message: 'Email must end with @gce.edu' };
  
  const user = getUsers().find(u => u.email === email && u.password === password);
  if (user) return { success: true, message: 'Login successful! Redirecting...', username: user.username };
  
  return { success: false, message: 'Invalid email or password. Please register first.' };
}

// --- Set Session ---
function setSession(email, username) {
  localStorage.setItem('loggedInUser', email);
  localStorage.setItem('userName', username);
  setTimeout(() => window.location.href = 'home.html', 1000);
}

// --- DOM Elements ---
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const loginMsg = document.getElementById('loginMessage');
const registerMsg = document.getElementById('registerMessage');

// --- Event Listeners ---
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const result = loginUser(email, password);

  loginMsg.innerHTML = `<span class="${result.success ? 'success' : 'error'}">${result.message}</span>`;
  if (result.success) setSession(email, result.username);
});

registerForm.addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const dob = document.getElementById('regDob').value;
  
  const result = registerUser(username, email, password, dob);
  registerMsg.innerHTML = `<span class="${result.success ? 'success' : 'error'}">${result.message}</span>`;
  if (result.success) setSession(email, result.username);
});

// --- Auto Redirect if already logged in ---
if (localStorage.getItem('loggedInUser')) window.location.href = 'home.html';