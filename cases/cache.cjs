// Reproduce the HTTP cache observations in lessons/stale-release.md.
const assert = require('node:assert/strict')
const http = require('node:http')
const { once } = require('node:events')
const { chromium } = require('playwright-core')

async function experiment() {
  let version = 'A'
  const requests = []
  const origin = http.createServer((req, res) => {
    if (req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' })
      res.end('<!doctype html><title>Cache experiment</title><link rel="icon" href="data:,">')
      return
    }
    requests.push(req.url)
    if (req.url === '/cover.txt' || req.url === '/cover-b.txt') {
      res.writeHead(200, { 'Content-Type': 'text/plain', 'Cache-Control': 'max-age=300' })
      res.end(version)
    } else {
      res.writeHead(404, { 'Cache-Control': 'no-store' })
      res.end('Missing')
    }
  })

  let browser
  try {
    origin.listen(0, '127.0.0.1')
    await once(origin, 'listening')
    const base = 'http://127.0.0.1:' + origin.address().port
    browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium' })
    console.log('Chromium ' + browser.version())
    const page = await browser.newPage()
    await page.goto(base)
    async function check(path, cache, expected) {
      const before = requests.length
      const result = await page.evaluate(async ({ path, cache }) => {
        const response = await fetch(path, { cache })
        return [response.status, await response.text()]
      }, { path, cache })
      const hits = requests.slice(before).filter(url => url === path).length
      console.log(path, cache, ...result, 'origin requests:', hits)
      assert.deepEqual([...result, hits], expected)
    }
    await check('/cover.txt', 'default', [200, 'A', 1])
    version = 'B'
    await check('/cover.txt', 'default', [200, 'A', 0])
    await check('/cover.txt', 'no-store', [200, 'B', 1])
    await check('/cover.txt', 'default', [200, 'A', 0])
    await check('/cover-b.txt', 'default', [200, 'B', 1])
    await check('/missing.txt', 'default', [404, 'Missing', 1])
    version = 'A'
    await check('/cover.txt', 'no-store', [200, 'A', 1])
  } finally {
    try {
      if (browser) await browser.close()
    } finally {
      origin.close()
    }
  }
}

experiment().catch(error => {
  console.error(error)
  process.exitCode = 1
})
