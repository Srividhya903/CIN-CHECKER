const downloadButton = document.querySelector('#download')
const formats = document.querySelector('#formats')
const downloadStatus = document.querySelector('#downloadStatus')

function closeDownloads() {
  formats.hidden = true
  downloadButton.setAttribute('aria-expanded','false')
  downloadStatus.textContent = ''
}

downloadButton.onclick = () => {
  if (!formats.hidden) return closeDownloads()
  formats.hidden = false
  downloadButton.setAttribute('aria-expanded','true')
  formats.querySelector('button').focus({preventScroll:true})
}
for (const event of ['click','focusin']) document.addEventListener(event, e => {
  if (!formats.hidden && !e.target.closest('.downloads')) closeDownloads()
})
document.addEventListener('keydown', e => {
  if (!formats.hidden && e.key === 'Escape') {
    closeDownloads()
    downloadButton.focus()
  }
})

// Always build from the original batch, independently of filters and pagination.
function report(batch) {
  const columns = ['CIN / LLPIN','Format','Entity','Listing','State','Year of incorporation','Company type','Errors']
  const totals = 'Valid: ' + batch.valid.length + '     |     Not valid: ' + batch.invalid.length + '     |     Total: ' + batch.all.length
  const rows = batch.all.map(({id,entity,errors,fields}) => [
    id, errors.length ? 'Not valid' : 'Valid', entity,
    ...(errors.length ? ['—','—','—','—'] : fields), errors.join(' ')
  ])
  return {columns, totals, rows}
}

function csvReport({columns,rows}) {
  function cell(value) {
    // Neutralize spreadsheet formulas in malformed input.
    const safe = /^[=+@-]/.test(value) ? "'" + value : value
    return '"' + safe.replaceAll('"','""') + '"'
  }
  return '\uFEFF' + [columns,...rows].map(row => row.map(cell).join(',')).join('\r\n')
}

function textReport({totals,rows}) {
  return ['CIN Checker',totals,'',...rows.map(([id,status,entity,listing,state,year,type,error],i) =>
    [(i+1) + '. ' + id, 'Format: ' + status, 'Entity: ' + entity,
      'Listing: ' + listing, 'State: ' + state, 'Year of incorporation: ' + year,
      'Company type: ' + type, ...(error ? ['Errors: ' + error] : []),''].join('\r\n')
  )].join('\r\n')
}

// Landscape table widths in points, shared by the two paginated formats.
const widths = [146,58,61,56,86,79,95,189]
function pdfReport({columns,totals,rows}) {
  const pdf = new window.jspdf.jsPDF({orientation:'landscape',unit:'pt',format:'a4',compress:true})
  pdf.setFont('helvetica','bold').setFontSize(19).setTextColor('#142944').text('CIN Checker',30,37)
  pdf.setFontSize(11).setTextColor('#245ED9').text(totals,30,58)
  // Escape unsupported characters in malformed identifiers instead of losing them.
  const printable = s => s.replace(/[^\x20-\x7e\xa0-\xff–—“”]/gu,
    c => '[U+' + c.codePointAt(0).toString(16).toUpperCase() + ']')
  const body = []
  for (const row of rows) {
    const [id,...rest] = row.map(printable)
    // Bound row height even for an accidentally pasted paragraph.
    body.push([id.slice(0,540),...rest])
    for (let i=540;i<id.length;i+=540) {
      body.push([{content:'Identifier continued: ' + id.slice(i,i+540),colSpan:8}])
    }
  }
  pdf.autoTable({
    head:[columns],body,startY:74,tableWidth:widths.reduce((sum,w) => sum+w,0),
    margin:{left:30,right:30,top:30,bottom:36},
    columnStyles:widths.map(cellWidth => ({cellWidth})),
    styles:{fontSize:9,cellPadding:6,textColor:'#203958',overflow:'linebreak'},
    headStyles:{fillColor:'#203958',textColor:'#FFFFFF'},
    alternateRowStyles:{fillColor:'#F1F5FB'},rowPageBreak:'avoid',
    didDrawPage:({pageNumber}) => pdf.setFontSize(9).setTextColor('#52657D')
      .text('CIN Checker     /     ' + pageNumber,30,576)
  })
  return pdf.output('arraybuffer')
}

function wordReport({columns,totals,rows}) {
  const xml = s => s.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g,'�')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  function paragraph(text,size,color,bold=false) {
    return '<w:p><w:pPr><w:spacing w:after="90"/></w:pPr><w:r><w:rPr>' +
      '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>' + (bold ? '<w:b/>' : '') +
      '<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/></w:rPr>' +
      '<w:t xml:space="preserve">'+xml(text)+'</w:t></w:r></w:p>'
  }
  function row(values,index) {
    const header = index === -1
    const fill = header ? '203958' : index%2 ? 'F1F5FB' : 'FFFFFF'
    const settings = header ? '<w:tblHeader/>' : ''
    const keep = values[0].length < 400 ? '<w:cantSplit/>' : ''
    return '<w:tr><w:trPr>'+keep+settings+'</w:trPr>'+values.map((text,i) =>
      '<w:tc><w:tcPr><w:tcW w:w="'+widths[i]*20+'" w:type="dxa"/><w:shd w:fill="'+fill+'"/></w:tcPr>'+
      paragraph(text,19,header ? 'FFFFFF' : '203958',header)+'</w:tc>'
    ).join('')+'</w:tr>'
  }
  const ns = 'http://schemas.openxmlformats.org/'
  const doc = '<w:document xmlns:w="'+ns+'wordprocessingml/2006/main"><w:body>'+
    paragraph('CIN Checker',36,'142944',true)+paragraph(totals,23,'245ED9',true)+
    '<w:tbl><w:tblPr><w:tblW w:w="15400" w:type="dxa"/><w:tblLayout w:type="fixed"/>'+
    '<w:tblCellMar><w:top w:w="80" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr>'+
    '<w:tblGrid>'+widths.map(w=>'<w:gridCol w:w="'+w*20+'"/>').join('')+'</w:tblGrid>'+
    row(columns,-1)+rows.map(row).join('')+'</w:tbl>'+
    '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>'+
    '<w:pgMar w:top="720" w:right="600" w:bottom="720" w:left="600" w:header="360" w:footer="360" w:gutter="0"/></w:sectPr></w:body></w:document>'
  return fflate.zipSync({
    '[Content_Types].xml':fflate.strToU8('<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    '_rels/.rels':fflate.strToU8('<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+ns+'officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'),
    'word/document.xml':fflate.strToU8(doc)
  })
}

const exporters = {
  csv:['text/csv;charset=utf-8',csvReport],
  txt:['text/plain;charset=utf-8',textReport],
  docx:['application/vnd.openxmlformats-officedocument.wordprocessingml.document',wordReport],
  pdf:['application/pdf',pdfReport]
}
formats.onclick = event => {
  const format = event.target.closest('button')?.dataset.format
  if (!format || !groups) return
  closeDownloads()
  downloadButton.focus({preventScroll:true})
  try {
    const [type,build] = exporters[format]
    const blob = new Blob([build(report(groups))],{type})
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'CIN-results.' + format
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href),60000)
  } catch (error) {
    console.error(error)
    downloadStatus.textContent = 'Could not create the file. Try another format.'
  }
}
