// usage: node tools/filing/print_pdf.js IN.html OUT.pdf [page header text]
const {chromium}=require('playwright'),path=require('path')
;(async()=>{const b=await chromium.launch(),p=await b.newPage()
  await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(800)
  const header=process.argv[4]
  await p.pdf({path:process.argv[3],format:'A4',preferCSSPageSize:true,printBackground:true,...(header?{displayHeaderFooter:true,
    headerTemplate:'<div style="font-size:9pt;width:100%;margin:0 18mm;display:flex;justify-content:space-between;border-bottom:.6pt solid #000;padding-bottom:1mm;font-family:WenQuanYi Zen Hei"><span>'+header+'</span><span>第 <span class="pageNumber"></span> 页 共 <span class="totalPages"></span> 页</span></div>',
    footerTemplate:'<div></div>'}:{})});await b.close()})()
