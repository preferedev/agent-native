// Run with a local copy of the Agent Native kit. The illustrations live in assets/readme/art.
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright-core')

const root = path.resolve(__dirname, '..')
const kit = path.resolve(process.argv[2] || path.join(root, '../branding-kits/agent-native/kit'))
const asset = name => pathToFileURL(path.join(kit, name)).href
const { Ink, Cream, Paper, Moss, Graphite, Fog } = require(path.join(kit, 'tokens.json')).colors
const fonts = ['Newsreader', 'InterTight', 'IBMPlexMono'].map(family =>
  `@font-face{font-family:${family};src:url("${asset('fonts/'+family+'.woff2')}");font-weight:100 900}`
).join('')
const css = `${fonts}
*{box-sizing:border-box}
body{margin:0;font:450 24px/1.32 InterTight;color:${Ink};overflow:hidden;background:${Cream}}
main{position:relative;width:100vw;height:100vh;overflow:hidden}
.label{font:580 23px/1.25 InterTight;letter-spacing:-.02em}
.row{display:flex;justify-content:space-between;align-items:center}
.figure{padding:34px 40px;background:${Paper}}
.big{font:620 42px/1.06 InterTight;letter-spacing:-.045em}
.note{font-size:21px;line-height:1.3;color:${Graphite}}
`
const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
async function render(){
  const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium'})
  try{
    const page=await browser.newPage({deviceScaleFactor:2})
    await page.goto(pathToFileURL(__filename).href)
    async function save(name,w,h,html){
      await page.setViewportSize({width:w,height:h})
      await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${html}`)
      await page.evaluate(async()=>{
        await Promise.all([...document.images].map(x=>x.decode()))
        await document.fonts.ready
        if ([...document.fonts].some(face=>face.status==='error')) throw Error("Check kit fonts")
        const main = document.querySelector('main')
        if (main.scrollHeight > innerHeight || main.scrollWidth > innerWidth) throw Error(main.scrollHeight+" × "+main.scrollWidth+" "+main.innerText)
      })
      await page.screenshot({path:path.join(root,'assets',name+'.png')})
    }
    await frontPage(save)
    await figures(save)
  }finally{await browser.close()}
}
render().catch(e=>{console.error(e);process.exitCode=1})

async function figures(save){
  const card = (price,detail,wrong)=>`
     <div style="width:45%;padding-top:6px">
       <div style="font:630 35px/1.1 InterTight;letter-spacing:-.035em">Sketch night</div>
       <div class="note" style="margin:6px 0 29px">Williamsburg &nbsp; · &nbsp; Friday, 6 pm</div>
       <div style="font:620 42px/1.1 InterTight;color:${Moss};letter-spacing:-.045em">${price}</div>
       <div style="font-size:${wrong?16:21}px;margin-top:${wrong?23:7}px;color:${wrong?Graphite:Ink}">${detail}</div>
     </div>`
  await save('figures/hierarchy',850,269,`<main class="figure">
    <div class="row" style="align-items:flex-start">${card('Free','Required materials cost $30.',true)}
    ${card('$30 total','Free entry · $30 materials',false)}</div></main>`)
  const stages=(items)=>items.map(([label,value,desc],i)=>`
      <div style="width:31%;padding-top:4px">
        <div class="label">${label}</div>
        <div class="big" style="margin:16px 0;color:${i===1?Moss:Ink}">${value}</div>
        <div class="note">${desc}</div>
      </div>`).join('')
  await save('figures/calendar',850,251,`<main class="figure">
    <div class="row" style="align-items:flex-start">${stages([['New York in July','6 pm','The venue is four hours behind UTC.'],['Exported file','11 pm UTC','The exporter adds five hours instead of four.'],['Visitor’s calendar','7 pm','The calendar subtracts four hours correctly.']])}</div></main>`)
  const dots=(free,paid)=>`<div style="display:grid;min-height:86px;align-content:start;grid-template-columns:repeat(6, 39px);gap:8px;margin:20px 0 21px">${seq(free+paid,i=>
    `<div style="height:39px;border-radius:50%;background:${i<free?Moss:Ink};color:${Cream};font-size:29px;line-height:37px;text-align:center">${i<free?'':'×'}</div>`)}</div>`
  const results=(name,free,paid,summary)=>`
    <div style="width:48%">
      <div class="label">${name} recommends ${free+paid} events</div>
      ${dots(free,paid)}
      <div class="note">${summary}</div>
    </div>`
  await save('figures/evaluation',850,290,`<main class="figure">
    <div class="row" style="align-items:start">
      ${results('A',10,2,'All 10 free events appear. The two marked × require payment.')}
      ${results('B',6,0,'All six are free, but four other free events are missing.')}
    </div></main>`)
  const exchange=(action,state,price,background)=>`<div style="padding:24px 26px;width:48.7%;background:${background};color:${background===Moss?Paper:Ink}">
    <div class="label">${action}</div>
    <div style="font:400 55px/1 Newsreader;letter-spacing:-.045em;margin:24px 0 8px">${price}</div>
    <div style="font-size:23px">${state}</div></div>`
  await save('figures/request',850,266,`<main class="figure">
    <div class="row">${exchange('Editor · PATCH','Draft · revision 42','$20',Moss)}
    ${exchange('Visitor · GET','Published · revision 41','$30',Fog)}</div></main>`)
  const timeline=(label,items)=>`<div class="label" style="margin:12px 0 13px">${label}</div>
    ${items.map(([name,start,length])=>`<div class="row" style="height:42px;">
      <div style="font-size:22px;width:160px">${name}</div>
      <div style="flex:1;display:grid;grid-template-columns:repeat(8,1fr);background:repeating-linear-gradient(to right,${Fog} 0 1px, transparent 1px 12.5%)">
        <div style="background:${name==='Events'?Ink:Moss};grid-column:${start+1} / span ${length};height:33px;font:500 18px/33px IBMPlexMono;text-align:center;color:${Paper}">${length}s</div>
      </div></div>`).join('')}`
  await save('figures/waiting',850,478,`<main class="figure">
    ${timeline('One after another · 8 seconds',[['Events',0,3],['Access',3,4],['Parking',7,1]])}
    ${timeline('Overlapping · 4 seconds',[['Events',0,3],['Access',0,4],['Parking',3,1]])}
    <div class="note" style="margin-top:17px">Parking needs the venue ID. It can start the moment Events finishes.</div></main>`)
  await save('figures/delivery',850,270,`<main class="figure">
    <div class="row" style="align-items:flex-start">${stages([['10:00:00','Request','The studio asks the provider to send a reminder.'],['10:00:02','Accepted','The provider accepts the job. Its reply is lost.'],['10:00:10','Timeout','The studio stops waiting. A retry could send a second email.']])}</div></main>`)
}

const drawing = name => pathToFileURL(path.join(root,'assets/readme/art',name+'.svg')).href

async function frontPage(save){
  for(const dark of [false,true]){
    const bg = dark ? Moss : Cream
    const fg = dark ? Cream : Ink
    await save(dark?'readme/cover-dark':'cover',1040,414,`<main style="background:${bg};color:${fg}">
      <div style="position:absolute;left:55px;top:143px;font:460 97px/1 Newsreader;word-spacing:.018em;letter-spacing:-.061em">Agent Native</div>
      <div style="position:absolute;top:253px;left:59px;font:500 34px/1 InterTight;letter-spacing:-.037em">Build software with AI agents.</div>
      <img src="${drawing('terminal')}" style="position:absolute;width:444px;right:29px;top:21px">
    </main>`)
  }
  for(const [name,art,bg,fg,title] of [
    ['debug','clock',Cream,Ink,'An hour late'],
    ['privacy','mic',Moss,Cream,'Who gets the audio?'],
    ['seats','chair',Fog,Ink,'One seat, two tickets']
  ]){
    await save('readme/'+name,400,324,`<main style="background:${bg};color:${fg};text-align:center">
      <img src="${drawing(art)}" style="height:221px;margin:18px auto 7px;display:block">
      <div style="font:580 34px/1.1 InterTight;letter-spacing:-.035em">${title}</div>
    </main>`)
  }
}
