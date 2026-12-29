const states = {
  PN:'Maharashtra', MR:'Maharashtra', ME:'Maharashtra', TZ:'Tamil Nadu',
  UW:'Uttar Pradesh', UT:'Uttarakhand', DC:'Delhi', WR:'West Bengal', LH:'Ladakh',
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh',
  AS:'Assam', BR:'Bihar', CH:'Chandigarh', CT:'Chhattisgarh', CG:'Chhattisgarh',
  DN:'Dadra and Nagar Haveli', DD:'Daman and Diu', DL:'Delhi', GA:'Goa',
  GJ:'Gujarat', HR:'Haryana', HP:'Himachal Pradesh', JK:'Jammu and Kashmir',
  JH:'Jharkhand', KA:'Karnataka', KL:'Kerala', LA:'Ladakh', LD:'Lakshadweep',
  MP:'Madhya Pradesh', MH:'Maharashtra', MN:'Manipur', ML:'Meghalaya',
  MZ:'Mizoram', NL:'Nagaland', OR:'Odisha', OD:'Odisha', PY:'Puducherry',
  PB:'Punjab', RJ:'Rajasthan', SK:'Sikkim', TN:'Tamil Nadu', TG:'Telangana',
  TS:'Telangana', TR:'Tripura', UP:'Uttar Pradesh', UR:'Uttarakhand',
  UK:'Uttarakhand', UA:'Uttarakhand', WB:'West Bengal'
}
const types = {
  PLN:'Nidhi company',
  PLC:'Public limited', PTC:'Private limited', OPC:'One-person company',
  GOI:'Central government', SGC:'State government', NPL:'Non-profit',
  FLC:'Foreign-owned public', FTC:'Foreign-owned private',
  ULL:'Unlimited public', ULT:'Unlimited private',
  GAP:'Public limited by guarantee', GAT:'Private limited by guarantee'
}

function validate(value) {
  const raw = value.trim()
  if (raw.length > 64) return {id:raw,entity:'—',fields:[],errors:[
    `Received ${raw.length} characters. Enter one 21-character CIN or 8-character LLPIN per line.`]}
  const id = raw.replace(/[a-z]/g, c => c.toUpperCase())
  const errors = []
  if (/\s/.test(id)) return {id,errors:['Remove spaces within a number. Put separate numbers on separate lines.'],entity:'—',fields:[]}
  if (/^[A-Z]{3}\d{4}$/.test(id)) {
    errors.push(`Add a hyphen: ${id.slice(0,3)}-${id.slice(3)}`)
    return {id, errors, entity:'LLP', fields:['—','—','—','—']}
  }
  if (id.length <= 14 && !id.includes('-') && !/^[LU]\d/.test(id) && !/^[A-Z]{2,}\d/.test(id) && id.length !== 8)
    return {id, errors:[`Unrecognized format (${id.length} characters). Use a 21-character CIN or an LLPIN like AAA-1234.`],entity:'—',fields:[]}
  if (id.length < 15 && (id.includes('-') || /^[A-Z]{2,}/.test(id) || (id.length === 8 && !/^[LU]\d{5}/.test(id)))) {
    const parts = id.split('-')
    const prefix = parts.length > 1 ? parts[0] : id.slice(0,3)
    const suffix = parts.length > 1 ? parts.at(-1) : id.slice(id.length === 7 ? 3 : 4)
    if (!/^[A-Z]{3}$/.test(prefix)) errors.push('LLPIN must start with exactly 3 letters (A–Z).')
    if (parts.length !== 2 || prefix.length !== 3) errors.push('LLPIN requires one hyphen at position 4.')
    if (!/^\d{4}$/.test(suffix)) errors.push('LLPIN must end with exactly 4 digits.')
    return {id, errors, entity:'LLP', fields:['—','—','—','—']}
  }
  if (id.length !== 21)
    errors.push(`CIN requires 21 characters (received ${id.length}). Check for missing or extra characters.`)
  const state = id.slice(6,8), year = id.slice(8,12), type = id.slice(12,15)
  const now = new Date().getFullYear()
  if (!/^[LU]/.test(id)) errors.push('Position 1 must be L (listed) or U (unlisted).')
  if (id.length >= 6 && !/^\d{5}$/.test(id.slice(1,6))) errors.push('Industry code (2–6) must be 5 digits.')
  if (state.length === 2 && !states[state]) errors.push(`Unknown state code “${state}”. Use the two-letter state code at positions 7–8, such as MH for Maharashtra.`)
  if (year.length === 4 && (!/^\d{4}$/.test(year) || +year < 1000 || +year > now))
    errors.push(`Incorporation year (9–12) must be a four-digit year from 1000 to ${now}.`)
  if (type.length === 3 && !types[type]) errors.push(`Unknown company type “${type}”. Check positions 13–15 against the registered type, such as PLC for public or PTC for private.`)
  if (id.length >= 15 && !/^\d{6}$/.test(id.slice(15))) errors.push('Registration number (16–21) must be 6 digits.')
  return {id, errors, entity:id.length >= 15 || /^[LU]\d/.test(id) ? 'Company' : '—',
    fields:[id[0] === 'L' ? 'Listed' : id[0] === 'U' ? 'Unlisted' : '—',
      states[state] || '—', /^\d{4}$/.test(year) && +year >= 1000 && +year <= now ? year : '—',types[type] || '—']}
}

const select = selector => document.querySelector(selector)
const input = select('#cin'), output = select('#output'), cards = select('#cards')
const copy = select('#copy'), manual = select('#manual')
const filters = ['all','valid','invalid']
const labels = ['Entity','Listing status','State','Year of incorporation','Company type']
let groups, visible = [], timer, shown = 0

function refresh() {
  const count = input.value.split('\n').reduce((n,line) => n + Number(/\S/.test(line)),0)
  select('#count').textContent = count + (count === 1 ? ' number' : ' numbers')
  select('#check').disabled = !count
  visible = []
  groups = null
  cards.replaceChildren()
  output.hidden = true
  select('#empty').hidden = false
  select('#warning').textContent = ''
  input.removeAttribute('aria-invalid')
  resetCopy()
}

function check() {
  refresh()
  const all = input.value.split('\n').filter(line => line.trim()).map(validate)
  if (!all.length) {
    select('#warning').textContent = 'Enter at least one CIN or LLPIN.'
    input.setAttribute('aria-invalid','true')
    input.focus()
    return
  }
  groups = {all,valid:[],invalid:[]}
  for (const item of all) groups[item.errors.length ? 'invalid' : 'valid'].push(item)
  output.hidden = false
  select('#empty').hidden = true
  render('all')
  if (window.matchMedia('(max-width:850px)').matches) select('.results').scrollIntoView()
}

function element(tag, text, cls) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (cls) node.className = cls
  return node
}

function card({id, errors, entity, fields}) {
  const article = element('article')
  const title = element('div', undefined, 'cardTitle')
  const bad = errors.length > 0
  const number = element('code', id.length > 64 ? id.slice(0,48) + '…' + id.slice(-8) : id)
  title.append(element('h3', bad ? 'Not valid' : 'Valid format', bad ? 'bad' : 'good'), number)
  article.append(title)
  if (bad) {
    const list = element('ul', undefined, 'error')
    for (const error of errors) list.append(element('li',error))
    article.append(list)
  } else if (entity === 'Company') {
    const tiles = element('div', undefined, 'tiles')
    const parts = [['Listing',0,1],['Industry code',1,6],['State',6,8],['Year',8,12],
      ['Type',12,15],['Registration number',15,21]]
    for (const [label,start,end] of parts) {
      const tile = element('div')
      tile.append(element('strong',id.slice(start,end)), element('span',label))
      tiles.append(tile)
    }
    article.append(tiles)
  } else {
    article.append(element('p','State and year of incorporation are not available from an LLPIN.','note'))
  }
  const details = element('dl')
  const values = bad ? [entity] : [entity,...fields]
  labels.forEach((label,i) => {
    const pair = element('div')
    pair.append(element('dt',label), element('dd',values[i] || '—'))
    details.append(pair)
  })
  article.append(details)
  return article
}

function showMore() {
  const end = Math.min(shown + 25, visible.length)
  while (shown < end) cards.append(card(visible[shown++]))
  select('#more').hidden = shown >= visible.length
  select('#summary').textContent = visible.length
    ? `Showing ${shown} of ${visible.length}`
    : 'No numbers in this group.'
}

function render(active) {
  for (const key of filters) {
    select('#'+key).setAttribute('aria-pressed', String(active === key))
    select('#'+key+' span').textContent = groups[key].length
  }
  visible = groups[active]
  resetCopy()
  cards.replaceChildren()
  shown = 0
  showMore()
  cards.scrollTop = 0
}

select('#more').onclick = showMore
for (const key of filters) select('#'+key).onclick = () => render(key)

function csvCell(value) {
  // Keep pasted identifiers from being interpreted as spreadsheet formulas.
  const safe = /^[=+@-]/.test(value) ? "'" + value : value
  return '"' + safe.replaceAll('"','""') + '"'
}

function makeCSV(data) {
  const headers = ['CIN / LLPIN','Validity',...labels]
  const output = [[...headers, 'Errors']]
  for (const {id, entity, errors, fields} of data) {
    const details = errors.length ? ['','','',''] : fields.map(v => v === '—' ? '' : v)
    output.push([id, errors.length ? 'Not valid' : 'Valid', entity, ...details, errors.join(' ')])
  }
  return output.map(row => row.map(csvCell).join(',')).join('\r\n')
}

function resetCopy() {
  clearTimeout(timer)
  copy.disabled = !visible.length
  select('#copy span').textContent = 'Copy as CSV'
  manual.hidden = true
  manual.value = ''
}

copy.onclick = async () => {
  const data = visible
  const csv = makeCSV(data)
  try {
    await navigator.clipboard.writeText(csv)
  } catch {
    if (data !== visible) return
    manual.hidden = false
    manual.value = csv
    manual.select()
    if (!document.execCommand?.('copy')) {
      select('#copy span').textContent = 'Press Ctrl+C'
      return
    }
    manual.hidden = true
    copy.focus()
  }
  if (data !== visible) return
  select('#copy span').textContent = 'Copied!'
  clearTimeout(timer)
  timer = setTimeout(resetCopy, 2000)
}
input.oninput = refresh
input.onkeydown = event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    check()
  }
}
const tabs = [select('#companyTab'), select('#llpTab')]
function switchGuide(active) {
  for (const tab of tabs) {
    tab.setAttribute('aria-selected', String(tab === active))
    tab.tabIndex = tab === active ? 0 : -1
    select('#' + tab.getAttribute('aria-controls')).hidden = tab !== active
  }
}
tabs.forEach((tab,index) => {
  tab.onclick = () => switchGuide(tab)
  tab.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return
    event.preventDefault()
    const next = tabs[event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1-index]
    switchGuide(next)
    next.focus()
  }
})
select('#check').onclick = check
select('#clear').onclick = () => {
  input.value = ''
  refresh()
  input.focus()
}
refresh()
