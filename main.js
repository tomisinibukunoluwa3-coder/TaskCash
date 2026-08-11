import { createClient } from '@supabase/supabase-js'
import './style.css'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL,SUPABASE_KEY) : null

const demoTasks=[
 {id:1,title:'Complete a short survey',desc:'Answer a genuine market-research survey.',reward:150},
 {id:2,title:'Try a product feedback task',desc:'Give honest feedback on a supplied product page.',reward:250},
 {id:3,title:'Data verification',desc:'Verify a small set of public information.',reward:100}
]

let state={tab:'home',balance:1250,tasks:demoTasks,history:[
 {text:'Welcome bonus',amount:500},
 {text:'Survey reward',amount:150},
 {text:'Referral reward',amount:600}
]}

function money(n){return '₦'+Number(n).toLocaleString('en-NG')}
function render(){
 document.querySelector('#root').innerHTML=`
 <div class="app">
  <header><div><span class="logo">₦</span><strong>TaskCash NG</strong></div><button class="avatar">T</button></header>
  <main>
   ${state.tab==='home'?home():state.tab==='tasks'?tasks():state.tab==='wallet'?wallet():state.tab==='referrals'?referrals():profile()}
  </main>
  <nav>
   ${nav('home','Home','⌂')}${nav('tasks','Tasks','✓')}${nav('wallet','Wallet','₦')}${nav('referrals','Refer','↗')}${nav('profile','Profile','☻')}
  </nav>
 </div>`
 document.querySelectorAll('[data-nav]').forEach(x=>x.onclick=()=>{state.tab=x.dataset.nav;render()})
 document.querySelectorAll('[data-task]').forEach(x=>x.onclick=()=>complete(+x.dataset.task))
 document.querySelector('#withdraw')?.addEventListener('click',withdraw)
}
function nav(id,label,icon){return `<button data-nav="${id}" class="${state.tab===id?'active':''}"><span>${icon}</span>${label}</button>`}
function home(){return `
 <section class="hero"><p>Good day, Tomisin 👋</p><h1>${money(state.balance)}</h1><small>Available balance</small><button class="primary" data-nav="tasks">Earn more</button></section>
 <div class="grid"><div class="stat"><b>${state.tasks.length}</b><span>Tasks today</span></div><div class="stat"><b>${money(1250)}</b><span>Earned this week</span></div></div>
 <h2>Quick tasks</h2>${state.tasks.slice(0,2).map(taskCard).join('')}`}
function taskCard(t){return `<article class="task"><div><b>${t.title}</b><p>${t.desc}</p></div><strong>${money(t.reward)}</strong><button data-task="${t.id}">Start</button></article>`}
function tasks(){return `<h1>Available tasks</h1><p class="muted">Only complete tasks you are genuinely eligible for.</p>${state.tasks.map(taskCard).join('')}`}
function wallet(){return `<h1>Wallet</h1><div class="balance"><span>Current balance</span><b>${money(state.balance)}</b><button id="withdraw" class="primary">Request withdrawal</button></div><h2>Recent activity</h2>${state.history.map(h=>`<div class="row"><span>${h.text}</span><b>+${money(h.amount)}</b></div>`).join('')}`}
function referrals(){return `<h1>Refer & earn</h1><div class="refbox"><div class="big">₦500</div><p>Earn ₦500 when an eligible friend joins through your link and completes the qualifying task.</p><div class="code">TASK-REF-001</div><button class="primary" onclick="navigator.clipboard?.writeText('TASK-REF-001')">Copy referral code</button></div>`}
function profile(){return `<h1>Profile</h1><div class="profile"><div class="avatar bigavatar">T</div><h2>Tomisin</h2><p>TaskCash NG member</p></div><div class="row"><span>Account status</span><b>Active</b></div><div class="row"><span>Currency</span><b>NGN (₦)</b></div>`}
function complete(id){let t=state.tasks.find(x=>x.id===id);if(!t)return;state.balance+=t.reward;state.history.unshift({text:t.title,amount:t.reward});alert(`Task completed. ${money(t.reward)} added to your demo balance.`);render()}
function withdraw(){if(state.balance<1000)return alert('Minimum withdrawal is ₦1,000.');alert('Withdrawal request UI is ready. Connect a verified payout provider before real-money withdrawals are enabled.')}
render()
