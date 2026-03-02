const fs = require('fs')
const { browser } = require('vibium/sync')

// Launch a browser (you'll see it open!)
const bro = browser.launch()
const vibe = bro.page()

// Go to a website
vibe.go('https://example.com')
console.log('Loaded example.com')

// Take a screenshot
const png = vibe.screenshot()
fs.writeFileSync('screenshot.png', png)
console.log('Saved screenshot.png')

// Find and click the link
const link = vibe.find('a')
console.log('Found link:', link.text())
link.click()
console.log('Clicked!')

// Close the browser
bro.close()
console.log('Done!')