var rows=[], shown=0, S={};
function tab(i){
  document.getElementById('p1').className=i==1?'':'hidden';
  document.getElementById('p2').className=i==2?'':'hidden';
  document.getElementById('t1').className=i==1?'on':'';
  document.getElementById('t2').className=i==2?'on':'';
}
function bin(x,n){return (x&((1<<n)-1)).toString(2).padStart(n,'0');}
function sgn(x,n){x&=(1<<n)-1;return x>=(1<<(n-1))?x-(1<<n):x;}
function start(){
  var n=+document.getElementById('n').value, m=+document.getElementById('m').value, q=+document.getElementById('q').value;
  var lo=-(1<<(n-1)), hi=(1<<(n-1))-1, e=document.getElementById('err');
  if(!Number.isInteger(m)||!Number.isInteger(q)){e.textContent='Please enter whole numbers.';return;}
  if(m<lo||m>hi||q<lo||q>hi){e.textContent='With '+n+' bits the numbers must be between '+lo+' and '+hi+'.';return;}
  e.textContent='';
  // Use an (n+1)-bit accumulator to safely handle the minimum negative input.
  // M is sign-extended to n+1 bits; Q remains n bits.
  var aMask=(1<<(n+1))-1, qMask=(1<<n)-1;
  var M=m&aMask, A=0, Q=q&qMask, Qm=0;
  rows=[{c:'-',p:'-',op:'Initial',A:bin(A,n+1),Q:bin(Q,n),Qm:Qm,note:'A = 0 ('+(n+1)+' bits), Q-1 = 0, count = '+n}];
  for(var i=1;i<=n;i++){
    var q0=Q&1, pair=''+q0+Qm, op='No operation';
    if(pair=='10'){
      A=(A-M)&aMask; op='A = A - M';
      rows.push({c:i,p:pair,op:op,A:bin(A,n+1),Q:bin(Q,n),Qm:Qm,note:'Q0 Q-1 = 10, so subtract sign-extended M ('+bin(M,n+1)+') from A.'});
    }
    else if(pair=='01'){
      A=(A+M)&aMask; op='A = A + M';
      rows.push({c:i,p:pair,op:op,A:bin(A,n+1),Q:bin(Q,n),Qm:Qm,note:'Q0 Q-1 = 01, so add sign-extended M ('+bin(M,n+1)+') to A.'});
    }
    var sign=(A>>n)&1;
    Qm=Q&1;
    Q=((Q>>1)|((A&1)<<(n-1)))&qMask;
    A=((A>>1)|(sign<<n))&aMask;
    rows.push({c:i,p:pair,op:'Arithmetic shift right',A:bin(A,n+1),Q:bin(Q,n),Qm:Qm,note:(pair=='00'||pair=='11'?'Q0 Q-1 = '+pair+', no add/subtract. ':'')+'Arithmetic shift right across A ('+(n+1)+' bits), Q and Q-1.'});
  }
  // A:Q is 2n+1 bits; its top bit is sign extension.
  // The actual signed 2n-bit product is the lower 2n bits.
  var combined=(A<<n)|Q, productBits=combined&((1<<(2*n))-1);
  var val=sgn(productBits,2*n);
  S={n:n,m:m,q:q,M:bin(M,n+1),negM:bin((-M)&aMask,n+1),Q:bin(q&qMask,n),full:bin(productBits,2*n),val:val};
  shown=1;
  document.getElementById('work').className='card';
  document.getElementById('init').innerHTML='M = '+m+' = '+S.M+' &nbsp; -M = '+S.negM+' &nbsp; Q = '+q+' = '+S.Q;
  draw();
}
function draw(){
  var h='';
  for(var i=0;i<shown;i++){var r=rows[i];
    h+='<tr'+(i==shown-1?' class="cur"':'')+'><td>'+r.c+'</td><td>'+r.p+'</td><td class="l">'+r.op+'</td><td>'+r.A+'</td><td>'+r.Q+'</td><td>'+r.Qm+'</td></tr>';}
  document.getElementById('tb').innerHTML=h;
  document.getElementById('note').textContent=rows[shown-1].note;
  var done=shown==rows.length;
  document.getElementById('bn').disabled=done;
  document.getElementById('ba').disabled=done;
  document.getElementById('bp').disabled=shown<=1;
  var r=document.getElementById('result');
  if(done){
    r.className='res';
    r.innerHTML='<b>Result:</b> A:Q = <span class="mono">'+S.full+'</span><br>Product = <b>'+S.val+'</b> &nbsp; (check: '+S.m+' x '+S.q+' = '+(S.m*S.q)+')';
  } else r.className='res hidden';
}
function next(){if(shown<rows.length){shown++;draw();}}
function prev(){if(shown>1){shown--;draw();}}
function showAll(){if(rows.length){shown=rows.length;draw();}}
start();
