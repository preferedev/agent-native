// Run with a local copy of the Agent Native kit. Only the rendered PNGs ship.
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright-core')

const root = path.resolve(__dirname, '..')
const kit = path.resolve(process.argv[2] || path.join(root, '../branding-kits/agent-native/kit'))
const asset = name => pathToFileURL(path.join(kit, name)).href
const { Ink, Cream, Paper, Moss, Graphite, Fog, Stone } = require(path.join(kit, 'tokens.json')).colors
const fonts = ['Newsreader', 'InterTight', 'IBMPlexMono'].map(family =>
  `@font-face{font-family:${family};src:url("${asset('fonts/'+family+'.woff2')}");font-weight:100 900}`
).join('')
const css = `${fonts}
*{box-sizing:border-box}
body{margin:0;font:450 24px/1.32 InterTight;color:${Ink};overflow:hidden;background:${Cream}}
main{position:relative;width:100vw;height:100vh;overflow:hidden}
strong{font-weight:650}
.label{font:500 17px/1.25 IBMPlexMono;text-transform:uppercase;letter-spacing:.045em}
.serif{font:400 68px/.98 Newsreader;letter-spacing:-.05em}
.row{display:flex;justify-content:space-between;align-items:center}
.rule{border-bottom:1.5px solid currentColor;padding-bottom:15px;margin-bottom:27px}
.figure{padding:34px 40px;background:${Paper}}
.big{font:620 42px/1.06 InterTight;letter-spacing:-.045em}
.note{font-size:21px;line-height:1.3;color:${Graphite}}
`
const two = n => String(n).padStart(2,'0')
const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const topics = {
  'hour-late':'Debugging', problem:'Product research', spec:'Specifications',
  'model-agent':'Agent anatomy', learning:'Machine learning', 'decode-a-launch':'AI ecosystem', evaluation:'Evaluation',
  brief:'Context and cost', context:'Session handoffs', tools:'Tools and permissions', delegate:'Parallel work',
  'follow-data':'Data and state', request:'HTTP and caching', architecture:'System design', checkpoint:'Version control',
  hierarchy:'Visual hierarchy', design:'Interaction design', review:'Code review', verification:'Testing',
  waiting:'Async work', 'last-seat':'Concurrency', delivery:'Reliable delivery', permissions:'Access control',
  release:'Deployment', signals:'Monitoring', ownership:'Incident response', studio:'Release review',
}
const palettes = [[Cream,Ink],[Ink,Cream],[Moss,Paper],[Fog,Ink],[Cream,Moss],[Ink,Paper],[Moss,Cream]]
function study(part, variant) {
  const p = part-1
  const k = variant
  const paths = seq(20,i=>{
    const t=i/19
    const angle=5*k + (p%2===0 ? 52*t : -32*t)
    if(p===0 || p===3 || p===5){
      const a=22+k*8
      const b=22+t*77
      const lift = (p===0?1:p===3?-1:0.6)*a
      return `<path d="M8 60 C80 ${b+lift},88 ${b-lift*2.1},165 ${b-lift*.65} S257 ${b+lift*1.8},350 ${b-12-k*7}"/>`
    }
    const r=27+70*t
    const x=111+56*t
    const y=58+9*Math.sin(k+t*3)
    if(p===1 || p===4) return `<ellipse cx="${x}" cy="${y}" rx="${r*1.56}" ry="${29+k*3+t*14}" transform="rotate(${angle} ${x} ${y})"/>`
    return `<rect x="${x-r}" y="${y-44}" width="${2*r}" height="88" rx="${4+3*k}" transform="rotate(${angle} ${x} ${y})"/>`
  })
  return `<svg width="375" height="144" viewBox="0 0 320 120" fill="none" stroke="currentColor" stroke-width=".95">${paths}</svg>`
}
const head=(n,label)=>`<div class="row label rule"><span>Agent Native</span><span>Fig. ${n} &nbsp; / &nbsp; ${label}</span></div>`
async function render(){
  const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium'})
  try{
    const page=await browser.newPage({deviceScaleFactor:2})
    await page.goto(asset('artwork/plates.js'))
    async function save(name,w,h,html){
      await page.setViewportSize({width:w,height:h})
      await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${html}`)
      await page.evaluate(async()=>{
        await Promise.all([...document.images].map(x=>x.decode()))
        await document.fonts.ready
        if ([...document.fonts].some(face=>face.status==='error')) throw Error("Check kit fonts")
        for (const el of document.querySelectorAll('.fit')){
          if (el.scrollWidth>el.clientWidth || el.getBoundingClientRect().height>60) throw Error(el.innerText)
        }
      })
      await page.screenshot({path:path.join(root,'assets',name+'.png')})
    }
    await frontPage(save)
    const map=fs.readFileSync(path.join(root,'CURRICULUM.md'),'utf8')
    let part=0, position=0, variant=0
    for(const line of map.split('\n')){
      if(/^## \d+ · /.test(line)){part++;variant=0}
      const id = line.match(/^\| \[.*?\]\(lessons\/(.+?)\.md\)/)?.[1]
      if(!id) continue
      const [bg,fg]=palettes[part-1]
      const color = fg===Ink||fg===Moss ? 'ink' : 'cream'
      if(!topics[id]) throw Error(id)
      await save('lessons/'+id,1040,144,`
        <main style="display:flex;background:${bg};color:${fg};align-items:center">
          <img width="64" style="margin:0 36px 0 40px" src="${asset('logos/mark-'+color+'.svg')}">
          <div style="width:500px"><div class="label" style="margin-bottom:6px">Part ${two(part)} &nbsp; / &nbsp; Lesson ${two(++position)}</div>
          <div class="fit" style="font:560 43px/1.15 InterTight;letter-spacing:-.04em">${topics[id]}</div></div>
          <div style="position:absolute;right:0;top:0">${study(part,variant++)}</div>
        </main>`)
    }
    await figures(save)
  }finally{await browser.close()}
}
render().catch(e=>{console.error(e);process.exitCode=1})

async function figures(save){
  const card = (label,price,detail,wrong)=>`
     <div style="width:45%;padding-top:6px">
       <div class="label" style="color:${Graphite};margin-bottom:16px">${label}</div>
       <div style="border-top:2px solid;padding-top:22px;font:630 35px/1.1 InterTight;letter-spacing:-.035em">Sketch night</div>
       <div class="note" style="margin:6px 0 29px">Williamsburg &nbsp; · &nbsp; Friday, 6 pm</div>
       <div style="font:620 42px/1.1 InterTight;color:${Moss};letter-spacing:-.045em">${price}</div>
       <div style="font-size:${wrong?16:21}px;margin-top:${wrong?23:7}px;color:${wrong?Graphite:Ink}">${detail}</div>
     </div>`
  await save('figures/hierarchy',850,382,`<main class="figure">${head('04','Price hierarchy')}
    <div class="row" style="align-items:flex-start">${card('A  /  Admission','Free','Required materials cost $30.',true)}
    ${card('B  /  Total cost','$30 total','Free entry · $30 materials',false)}</div></main>`)
  const stages=(items)=>items.map(([label,value,desc],i)=>`
      <div style="width:31%;border-top:3px solid ${i===1?Moss:Ink};padding-top:13px">
        <div class="label">${label}</div>
        <div class="big" style="margin:16px 0;color:${i===1?Moss:Ink}">${value}</div>
        <div class="note">${desc}</div>
      </div>`).join('')
  await save('figures/calendar',850,394,`<main class="figure">${head('01','July in New York')}
    <div class="row" style="align-items:flex-start">${stages([['Saved event','6 pm','Four hours behind UTC in July.'],['Exported file','11 pm','The file adds five hours. It should add four.'],['Local calendar','7 pm','The phone converts the file back correctly.']])}</div>
    <div style="position:absolute;bottom:34px;background:${Moss};color:${Paper};padding:16px 20px;width:770px">The extra hour appears during export.</div></main>`)
  const dots=(a,b)=>`<div style="display:grid;grid-template-columns:repeat(6, 39px);gap:8px;margin:20px 0 21px">${seq(12,i=>
    `<div style="height:39px;border-radius:50%;background:${i<a?Moss:i<a+b?Ink:'transparent'};border:2px solid ${i<a?Moss:i<a+b?Ink:Stone};color:${Cream};font-size:26px;line-height:34px;text-align:center">${i>=a&&i<a+b?'×':''}</div>`)}</div>`
  await save('figures/evaluation',850,480,`<main class="figure">${head('02','Recommendation errors')}
    <div class="big" style="font-size:36px">Which Free labels can a visitor trust?</div>
    <div class="row" style="align-items:start;margin-top:28px">
      <div style="width:48%"><div class="label">A &nbsp; / &nbsp; 12 published</div>${dots(10,2)}10 correct · 2 paid<br><span class="note">Found all 10 free events.</span></div>
      <div style="width:48%"><div class="label">B &nbsp; / &nbsp; 6 published</div>${dots(6,0)}6 correct · 0 paid<br><span class="note">Missed 4 free events.</span></div>
    </div>
    <div class="note" style="border-top:1px solid;margin-top:25px;padding-top:15px">A cross marks a false promise. An outline is an unused display slot.</div></main>`)
  const exchange=(action,state,price,caption,background)=>`<div style="padding:20px 26px;width:48.7%;background:${background};color:${background===Moss?Paper:Ink}">
    <div class="label">${action}</div><div style="font:400 53px/1 Newsreader;letter-spacing:-.045em;margin:26px 0 7px">${price}</div>
    <div style="font-size:23px">${state}</div><div style="margin:23px 0 2px;border-top:1px solid;padding-top:13px;font-size:20px">${caption}</div></div>`
  await save('figures/request',850,405,`<main class="figure">${head('03','Two successful requests')}
    <div class="row">${exchange('Editor · PATCH','Draft · revision 42','$20','Saved in the editor',Moss)}
    ${exchange('Visitor · GET','Published · revision 41','$30','Still visible to visitors',Fog)}</div>
    <div class="note" style="margin-top:19px">Both responses say 200 OK. Each one describes a different revision.</div></main>`)
  const timeline=(label,items)=>`<div class="label" style="margin:24px 0 13px">${label}</div>
    ${items.map(([name,start,length])=>`<div class="row" style="height:42px;border-top:1px solid ${Stone}">
      <div style="font-size:22px;width:160px">${name}</div>
      <div style="flex:1;display:grid;grid-template-columns:repeat(8,1fr);background:repeating-linear-gradient(to right,${Fog} 0 1px, transparent 1px 12.5%)">
        <div style="background:${name==='Events'?Ink:Moss};grid-column:${start+1} / span ${length};height:33px;font:500 18px/33px IBMPlexMono;text-align:center;color:${Paper}">${length}s</div>
      </div></div>`).join('')}`
  await save('figures/waiting',850,533,`<main class="figure">${head('05','The order of requests')}
    ${timeline('One after another · 8 seconds',[['Events',0,3],['Access',3,4],['Parking',7,1]])}
    ${timeline('Overlapping · 4 seconds',[['Events',0,3],['Access',0,4],['Parking',3,1]])}
    <div class="note" style="margin-top:17px">Parking needs the venue ID. It can start the moment Events finishes.</div></main>`)
  await save('figures/delivery',850,428,`<main class="figure">${head('06','A lost reply')}
    <div class="row" style="align-items:flex-start">${stages([['10:00:00','Request','The studio asks the provider to send a reminder.'],['10:00:02','Accepted','The provider accepts the job. Its reply never arrives.'],['10:00:10','Timeout','The studio stops waiting. It cannot tell what happened.']])}</div>
    <div style="position:absolute;bottom:31px;background:${Moss};color:${Paper};padding:16px 20px;width:770px">A new send could produce a second email.</div></main>`)
}

async function frontPage(save){
  for(const dark of [false,true]){
    const bg=dark?Moss:Cream, fg=dark?Cream:Ink
    await save(dark?'readme/cover-dark':'cover',1040,426,`<main style="padding:44px 50px;background:${bg};color:${fg}">
      <img src="${asset('artwork/field-guide.webp')}" style="width:462px;position:absolute;right:9px;top:-19px">
      <img src="${asset('logos/horizontal-'+(dark?'cream':'ink')+'.svg')}" width="256">
      <div class="serif" style="position:absolute;left:48px;top:147px;font-size:83px;line-height:.96">Build software<br>with AI agents.</div>
      <div class="label" style="position:absolute;bottom:39px;left:51px;width:485px;border-top:1.5px solid;padding-top:15px;display:flex;justify-content:space-between;font-size:18px"><span>Field guide &nbsp; / &nbsp; 01</span><span>Self-paced</span></div></main>`)
  }
  for(const [name,plate,bg,fg,topic,line] of [
    ['debug','rise',Cream,Ink,'Debugging','The tests<br>passed.'],
    ['privacy','turn',Ink,Cream,'Privacy','Who gets<br>the audio?'],
    ['seats','step',Moss,Cream,'Concurrency','One seat,<br>two tickets.']
  ]){
    await save('readme/'+name,400,435,`<main style="background:${bg};color:${fg};padding:26px 28px">
      <div class="row label rule" style="font-size:21px;margin-bottom:21px">${topic}<span style="font:500 28px/.85 InterTight">↗</span></div>
      <div style="font:620 60px/.96 InterTight;letter-spacing:-.055em">${line}</div>
      <img style="width:169px;position:absolute;bottom:22px;left:115px" src="${asset('artwork/'+plate+'.svg')}">
    </main>`)
  }
  await save('readme/colophon',1040,155,`<main style="background:center/100% 100% no-repeat url('${asset('artwork/strata.webp')}');display:grid;place-items:center">
    <img src="${asset('logos/mark-ink.svg')}" width="57"></main>`)
}
