document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
var f=b.dataset.f;document.querySelectorAll('#items .card').forEach(function(c){c.style.display=(f==='all'||c.dataset.c===f)?'':'none'})})});
var form=document.getElementById('enq');
if(form){form.addEventListener('submit',function(e){e.preventDefault();var m=document.getElementById('msg');
m.style.display='block';m.textContent='Thank you, '+document.getElementById('n').value+'! We will call you soon about your '+document.getElementById('t').value.toLowerCase()+' enquiry.';form.reset()})}
