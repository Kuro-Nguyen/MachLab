// Numerical cross-checks independent of the strings used by the answer renderer.
// Each row contains three results in the units requested in the corresponding exercise.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const root=process.env.WEB_ROOT||'dist/'
const tasks=Function('const papers=Array(12);'+fs.readFileSync(root+'paper-bank.js','utf8')+';return papers.slice(13)')()
const pi=Math.PI,s=Math.SQRT2,par=(...r)=>1/r.reduce((g,x)=>g+1/x,0)
const v=100*par(102.5,10)/(5+par(102.5,10))/1.025,ib=2.3/107.5,z=500/pi
const expected=[
 // Diode
 [1,.3,11/2],[6,5.3,5.3/1.06],[11,11*s-.7,(11*s-.7)/2.2],[12*s,12*s-.7,24*s-.7],
 [15*s-1.4,8e4/80,15*s-1.8],[12/.07,6/.03,144/180],[15/2,9/.02,9*10],[.12/.15,13.8/s,12.4*60/61],
 // Transistor
 [2*10,5/2,2.5/.02],[3*1000/150,15-2*3,.7+150*.025],[10-1.6*2,9.8/2,.7+4.9*40/80],[3000/149,300/149,12-3*298/149],
 [12-2*2,2000/100,5900/200],[8800/440,1.2,9*.6+.2*.4],[.7+60*2.3/72,60*2.3/72,20],[11300/450,12-200*11.3/450,199*11.3/650],
 // BJT
 [25/1.25,120*.02,-1000/20],[-3000/25,-2000/25,100/3],[par(3,6),9*2/3,-6*40],[500/525,105*500/525,par(52.5,10.5)],
 [2000/16-25,1000-100,100*.125],[-1000/12.5,120/3,40*80],[100*ib,12-ib*298,-4000*ib],[200/7,v,(v/(200/7))**2],
 // FET
 [-1.37,1.65*.315**2,1.65*.315],[8/4,16-2*3,-2*3*15],[4/2,2-4,-2/.5],[4,18-2*4,4*.75**2],
 [2,15-2*3,4*.5],[3-4,par(3,60),-3*par(3,60,12)*par(5,1)/(par(5,1)+.1)],[.5,12-3*2,10/2],[16/2,2/2,6/2],
 // OpAmp
 [16,12000/80000,24],[-8,750/5,10/8],[18,.4/2,9/10],[120,-40*(.12-.04),-20*.12],
 [180/51,-180/51,360/51],[1,2-4,-2+3],[-.5*4,6,(-2+1.5)/1.25],[2000/10,500/(16*pi),500/(40*pi)],
 // Filters
 [5000/pi,s,-Math.atan(2)*180/pi],[500/pi,.2*pi/Math.hypot(1,.2*pi),90-Math.atan(.2*pi)*180/pi],
 [1.5,25000/pi,1/1.5],[1000,450,1000/450],[1e6/(2*pi*4.7*5000),(2-s)*10,1e6/(2*pi*4.7*6.8)],
 [.5,10000/pi,s],[z,z/4,z/96],[Math.hypot(2000,200)-200,Math.hypot(2000,200)+200,2000/1.1]
]
assert.equal(tasks.length,expected.length)
tasks.forEach((p,i)=>p[5].forEach(([name,,answer],k)=>{
 const value=expected[i][k]
 assert.ok(Math.abs(answer/value-1)<.0002,p[0]+' · '+name+' expected '+value+', received '+answer)
}))
console.log('PASS: 144 numerical checks across the six chapters')
