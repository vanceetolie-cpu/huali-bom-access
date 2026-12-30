"use strict";
const el=(id)=>document.getElementById(id);
const html=(value)=>String(value??"—").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const normalize=(value)=>String(value??"").normalize("NFKC").toLowerCase().replace(/[\s‐‑‒–—−-]/g,"");
const normalizeSearch=value=>normalize(String(value??"").normalize("NFKC").toLowerCase().replace(/[µμ]/g,"u").replace(/[×*]/g,"x").replace(/ω/g,"ohm").normalize("NFD").replace(/\p{M}/gu,"").replace(/[đ]/g,"d").replace(/[,，;；]/g,""));
function matchesSearch(row,terms,mode){
  return terms.every(raw=>{
    const term=normalizeSearch(raw);
    const code=normalize(raw);
    const partMatch=row.kind!=="personal"&&/^\d{10}$/.test(code)?row.partKey===code:row.partKey.startsWith(code);
    if(mode==="part")return partMatch;
    if(mode==="spec")return row.specSearch.includes(term);
    if(mode==="maker")return row.makerSearch.includes(term);
    if(numeric.test(raw)&&code.length===10)return partMatch||row.makerSearch.includes(term);
    return partMatch||row.search.includes(term)||row.specSearch.includes(term)||row.makerSearch.includes(term);
  });
}
const numeric=/^\d+(?:[-‐‑‒–—−]\d*)*$/;
const pageSize=14;
const locales=["zh-CN","en","vi"];
const text={
  catalogPhoto:["供应商参考图","Supplier reference image","Ảnh tham khảo từ nhà cung cấp"],
  addPhoto:["补拍实物照片","Add material photo","Bổ sung ảnh thực tế"],
  replacePhoto:["更换照片","Replace photo","Thay ảnh"],
  appendPhoto:["添加照片","Add another photo","Thêm ảnh"],
  prevPhoto:["上一张","Previous photo","Ảnh trước"],
  nextPhoto:["下一张","Next photo","Ảnh sau"],
  photoCount:["共 {n} 张照片","{n} photos","{n} ảnh"],
  photo_changed:["照片已更新，请刷新后再更换。","The photo has changed. Refresh before replacing it.","Ảnh đã thay đổi. Hãy tải lại trang trước khi thay ảnh."],
  makerChoice:["厂家料号","Manufacturer part number","Mã linh kiện của nhà sản xuất"],
  takePhoto:["拍照","Take photo","Chụp ảnh"],
  choosePhoto:["从相册选择","Choose from gallery","Chọn từ thư viện ảnh"],
  photoPreview:["照片预览","Photo preview","Xem trước ảnh"],
  savePhoto:["保存照片","Save photo","Lưu ảnh"],
  photo_denied:["请从电脑显示的局域网地址重新打开查询页。","Reopen the query page using the LAN address shown on the host computer.","Mở lại trang tra cứu bằng địa chỉ mạng nội bộ hiển thị trên máy chủ."],
  preparingPhoto:["正在处理照片…","Preparing photo…","Đang xử lý ảnh…"],
  savingPhoto:["正在保存…","Saving…","Đang lưu…"],
  photoSaved:["已保存到电脑：{file}","Saved to the computer: {file}","Đã lưu vào máy tính: {file}"],
  photo_exists:["已有同事补图，请刷新查看。","A photo has already been added. Refresh to see it.","Ảnh đã được bổ sung. Hãy tải lại trang để xem."],
  photo_size:["照片需小于 1.5 MB。","The photo must be under 1.5 MB.","Ảnh phải nhỏ hơn 1,5 MB."],
  photo_part:["物料规格已变更，请刷新后重试。","The material specification changed. Refresh and try again.","Quy cách vật liệu đã thay đổi. Hãy tải lại và thử lại."],
  photo_format:["无法读取这张照片，请重拍或从相册选择另一张。","Could not read this photo. Retake it or choose another image.","Không đọc được ảnh. Hãy chụp lại hoặc chọn ảnh khác."],
  photo_maker:["请检查厂家料号。","Check the manufacturer part number.","Hãy kiểm tra mã linh kiện của nhà sản xuất."],
  photo_failed:["保存失败，请检查电脑连接后重试。","Could not save. Check the connection to the computer and try again.","Không lưu được. Hãy kiểm tra kết nối với máy tính và thử lại."],
  brand:["桦力科技","Huali Technology","Công nghệ Huali"],
  title:["桦力 BOM","Huali BOM","BOM Huali"],
  language:["语言","Language","Ngôn ngữ"],
  stats:["目录统计","Catalog totals","Thống kê danh mục"],
  models:["机型","Models","Dòng máy"],
  list:["物料清单","Materials","Danh sách vật tư"],
  modelCount:["机型 BOM","Model BOMs","BOM theo dòng máy"],
  partCount:["工程料号","Engineering part numbers","Mã vật tư kỹ thuật"],
  all:["全部工程 BOM","All engineering BOMs","Tất cả BOM kỹ thuật"],
  personal:["自用物料","Supplementary materials","Vật tư bổ sung"],
  smtIssue:["SMT 发料单","SMT issue list","Phiếu xuất vật tư SMT"],
  issue:["生产发料单","Production issue list","Phiếu xuất vật tư sản xuất"],
  component:["组件","Assembly","Cụm lắp ráp"],
  components:["全部组件","All assemblies","Tất cả cụm lắp ráp"],
  componentFilter:["筛选组件","Filter by assembly","Lọc theo cụm lắp ráp"],
  finished:["成品","Finished unit","Thành phẩm"],
  system:["整机","System assembly","Cụm máy hoàn chỉnh"],
  modelNumber:["机种号","Model number","Mã dòng máy"],
  searchMode:["搜索范围","Search field","Phạm vi tìm kiếm"],
  searchModeAll:["全部字段","All fields","Tất cả"],
  searchModePart:["料号","Part number","Mã vật tư"],
  searchModeSpec:["规格 / 描述","Specification / description","Quy cách / mô tả"],
  searchModeMaker:["厂家 / 厂家型号","Manufacturer / MPN","Hãng / mã hãng"],
  searchLabel:["搜索物料","Search materials","Tìm vật tư"],
  search:["搜索料号、规格、厂家或厂家型号","Part number, specification, manufacturer or MPN","Mã vật tư, quy cách, hãng hoặc mã hãng"],
  searchAll:["搜索料号、规格、厂家、厂家型号或文件名","Part number, specification, manufacturer, MPN or filename","Mã vật tư, quy cách, hãng, mã hãng hoặc tên tệp"],
  searchPersonal:["搜索文件名或备注","Filename or note","Tên tệp hoặc ghi chú"],
  part:["料号与描述","Part number and description","Mã và mô tả vật tư"],
  file:["文件名与备注","Filename and note","Tên tệp và ghi chú"],
  photo:["照片","Photo","Ảnh"],
  rev:["REV","Rev.","Phiên bản"],
  quantity:["用量","Quantity","Định mức"],
  requested:["要求数量","Requested quantity","Số lượng yêu cầu"],
  actual:["实际数量","Actual quantity","Số lượng thực tế"],
  level:["层级","Level","Cấp BOM"],
  parent:["父件","Parent assembly","Cụm cha"],
  reference:["位号","Ref. designator","Vị trí linh kiện"],
  note:["备注","Note","Ghi chú"],
  previous:["上一页","Previous","Trang trước"],
  next:["下一页","Next","Trang sau"],
  range:["第 {from}–{to} 条，共 {total} 条","{from}–{to} of {total} results","{from}–{to} trên {total} kết quả"],
  zero:["共 0 条","0 results","0 kết quả"],
  empty:["没有符合条件的物料。","No matching materials.","Không tìm thấy vật tư phù hợp."],
  detail:["物料详情","Material details","Chi tiết vật tư"],
  select:["请选择物料。","Select a material.","Chọn một vật tư."],
  realPhoto:["实物照片","Material photo","Ảnh thực tế"],
  noPhoto:["暂无实物照片","No photo available","Chưa có ảnh thực tế"],
  zoom:["放大照片","Enlarge photo","Phóng to ảnh"],
  close:["关闭","Close","Đóng"],
  manufacturers:["制造商与厂家料号","Manufacturers and part numbers","Nhà sản xuất và mã linh kiện"],
  whereUsed:["查同料号的机型","Find models using this part","Xem dòng máy dùng mã này"],
  loadError:["暂时无法读取物料，请刷新重试。","Materials could not load. Refresh to try again.","Chưa thể tải dữ liệu vật tư. Hãy tải lại trang."],
  黑色:["黑色","Black","Đen"],
  白色:["白色","White","Trắng"],
  粉色:["粉色","Pink","Hồng"],
  紫色:["紫色","Purple","Tím"],
  绿色:["绿色","Green","Xanh lá"]
};
const languageKey="huali-bom-language";
let language=locales[0];
try{
  const saved=localStorage.getItem(languageKey);
  if(locales.includes(saved))language=saved;
}catch{}
const t=(key)=>text[key][locales.indexOf(language)];
let vietnameseRemarks={};
function vietnameseRemark(value){
  if(!value)return value;
  const normalized=value.trim().replace(/\s+/g," ");
  if(Object.hasOwn(vietnameseRemarks,normalized))return vietnameseRemarks[normalized];
  const ratio=normalized.match(/^(\d+)\s*(set\s+)?per\s+(\d+)(?:\s+(units?|handsets?|linx))?(?:\s*\(length:\s*([\d.]+)\s*m\s*\))?$/i);
  if(!ratio)return value;
  const [,count,set,total,unit,length]=ratio;
  const unitName=/^handset/i.test(unit)?" tay nghe":/^linx$/i.test(unit)?" thiết bị LINX":unit?" đơn vị":"";
  return count+(set?" bộ":"")+" trên mỗi "+total+unitName+
    (length?" (chiều dài: "+length.replace(".",",")+" m)":"");
}
const displayRemark=(value)=>language==="vi"?vietnameseRemark(value):value;
let state;
let rows=[];
let selectedModel="all";
let selectedSection="";
let selectedPart="";
let page=0;
let loadFailed=false;
function drawLanguage(){
  document.documentElement.lang=language;
  document.title=t("title");
  el("language").value=language;
  for(const button of el("mobile-languages").children){
    button.setAttribute("aria-pressed",String(button.lang===language));
  }
  for(const node of document.querySelectorAll("[data-text]"))node.textContent=t(node.dataset.text);
  for(const node of document.querySelectorAll("[data-label]"))node.setAttribute("aria-label",t(node.dataset.label));
  for(const node of document.querySelectorAll("[data-alt]"))node.alt=t(node.dataset.alt);
  if(loadFailed)message(t("loadError"),true);
}
function modelTitle(book){
  if(book.kind==="issue"){
    if(book.model==="smt-issue")return t("smtIssue");
    return book.model==="issue"?t("issue"):book.title;
  }
  return book.title.replace(/ (黑色|白色|粉色|紫色|绿色)$/,(_,color)=>" "+t(color));
}
function message(text,error=false){
  el("message").textContent=text;
  el("message").hidden=!text;
  el("message").classList.toggle("error",error);
}
function componentLabel(group){
  if(group.type==="issue")return group.id;
  return (group.id.startsWith("850-")?t("finished"):group.id.startsWith("110-")?t("system"):"PCBA")+" "+group.id;
}
function scope(model,section=""){
  selectedModel=model;selectedSection=section;selectedPart="";page=0;
  el("search").value="";el("search-mode").value="all";
  drawModels();drawRows();
}
function drawModels(){
  const openFamilies=new Set(Array.from(el("models").querySelectorAll("details[open]"),node=>node.dataset.family));
  const modelButton=book=>'<button type="button" data-model="'+html(book.model)+
    '" aria-current="'+(book.model===selectedModel)+'">'+html(book.title)+
    (book.root?'<small class="mono">'+html(book.root)+'</small>':"")+'</button>';
  const familyNames=[...new Set(state.books.filter(book=>book.kind==="bom").map(book=>book.family))];
  const view=familyNames.map((family,index)=>{
    const books=state.books.filter(book=>book.family===family);
    const open=openFamilies.has(family)||books.some(book=>book.model===selectedModel)||(!el("models").children.length&&index===0);
    return '<details class="family" data-family="'+html(family)+'"'+(open?" open":"")+
      '><summary>'+html(family)+'</summary>'+books.map(book=>modelButton({...book,title:modelTitle(book)})).join("")+'</details>';
  });
  const issues=state.books.filter(item=>item.kind==="issue");
  const personal={model:"personal",title:t("personal")};
  el("models").innerHTML=modelButton({model:"all",title:t("all")})+
    (state.personal?.length?modelButton(personal):"")+view.join("")+issues.map(issue=>modelButton({...issue,title:modelTitle(issue)})).join("");
  const book=state.books.find(item=>item.model===selectedModel);
  const personalView=selectedModel===personal.model;
  el("list-title").textContent=personalView?personal.title:book?modelTitle(book):t("all");
  el("search").placeholder=t(personalView?"searchPersonal":selectedModel==="all"?"searchAll":"search");
  el("rev-heading").textContent=t(book?.kind==="issue"?"modelNumber":"rev");
  el("component-heading").textContent=t(book?.kind==="issue"?"issue":"component");
  el("sections").innerHTML='<option value="">'+html(t("components"))+'</option>'+(book?.groups??[]).map(group=>
    '<option value="'+html(group.id)+'">'+html(componentLabel(group))+'</option>').join("");
  el("sections").value=selectedSection;
  el("sections").hidden=!book;
}

function drawCatalog(){
  el("metrics").innerHTML=[[state.stats.models,t("modelCount")],[state.stats.parts,t("partCount")]]
    .map(([v,label])=>"<div><dd>"+html(v)+"</dd><dt>"+html(label)+"</dt></div>").join("");
  drawModels();
  drawRows();
}

function showUnlocked(data){state=data;vietnameseRemarks=data.remarks;
  rows=state.books.flatMap(book=>book.groups.flatMap(group=>group.rows.map(row=>({
    ...row,uid:book.model+"|"+group.id+"|"+row.key, model:book.model, modelTitle:book.title,
    section:group.id, partKey:normalize(row.part), kind:group.type,
    specSearch:normalizeSearch([row.desc,row.label,row.note].join(" ")),
    makerSearch:normalizeSearch((row.mfr??[]).flatMap(x=>x.slice(0,2)).join(" ")),
    search:normalizeSearch([row.part,row.label,vietnameseRemark(row.label),row.note,vietnameseRemark(row.note),row.desc,
      row.ref,row.issue_model,group.id,...row.mfr.flatMap(x=>x.slice(0,3))].join(" ")),
  }))));
  rows.push(...(state.personal??[]).map(item=>({
    uid:"personal|"+item.name,model:"personal",kind:"personal",part:item.name,label:item.label,partKey:normalize(item.name),
    specSearch:normalizeSearch(item.label),makerSearch:"",search:normalizeSearch([item.name,item.label,vietnameseRemark(item.label)].join(" ")),photo:{url:item.url}
  })));
  drawCatalog();
}
const bomIconLabels = {
  "020": ["电路原理图图纸","Circuit schematic drawing","Bản vẽ sơ đồ nguyên lý"],
  "021": ["PCBA 装配资料包","PCBA assembly files","Bộ tài liệu lắp ráp PCBA"],
  "025": ["原理图设计源档","Schematic design source","Tệp nguồn thiết kế sơ đồ nguyên lý"],
  "080": ["安规认证资料","Safety and compliance documents","Tài liệu chứng nhận an toàn và tuân thủ"],
  "700": ["说明书与快速入门指南","Manual and quick start guide","Sách hướng dẫn và hướng dẫn nhanh"]
};

function bomIcon(row, detail=false) {
  const prefix = /^\d{3}(?=-)/.exec(row.kind==="personal"?"":row.part)?.[0];
  const labels = bomIconLabels[prefix];
  if (!labels) return "";
  const label = html(labels[locales.indexOf(language)]);
  const image = '<img src="./bom-icons/'+prefix+'.png" alt="'+(detail?"":label)+'">';
  return detail?'<div class="photo bom-doc">'+image+'<span>'+label+'</span></div>':
    '<span class="tn bom-doc">'+image+'</span>';
}

function drawRows(){
  const terms=el("search").value.normalize("NFKC").trim().split(/\s+/)
    .filter(raw=>normalizeSearch(raw));
  const mode=el("search-mode").value;
  const includePersonal=selectedModel==="all"&&terms.length>0;
  const filtered=rows.filter(row=>(selectedModel==="all"?
    row.kind==="bom"||(includePersonal&&row.kind==="personal"):row.model===selectedModel)&&
    (!selectedSection||row.section===selectedSection)&&
    matchesSearch(row,terms,mode));
  const personalColumns=selectedModel==="personal"||
    (filtered.length>0&&filtered.every(row=>row.kind==="personal"));
  el("part-heading").textContent=t(personalColumns?"file":"part");
  for(const id of ["rev-heading","qty-heading","component-heading"])el(id).hidden=personalColumns;
  el("rows").closest("table").classList.toggle("personal-list",personalColumns);
  const last=Math.max(0,Math.ceil(filtered.length/pageSize)-1);
  page=Math.min(last,page);
  const offset=page*pageSize;
  const visible=filtered.slice(offset,offset+pageSize);
  el("rows").innerHTML=visible.map(row=>'<tr data-row="'+html(row.uid)+'"><td>'+
    ((row.photo||row.catalogPhoto)?'<button type="button" class="tn" data-zoom aria-label="'+html(t(row.photo?"zoom":"catalogPhoto")+' · '+row.part)+'"><img data-sealed="'+html((row.photo??row.catalogPhoto).url)+'" alt=""></button>':bomIcon(row)||'<span class="none">—</span>')+
    '</td><td'+(row.kind==="personal"&&!personalColumns?' colspan="4"':"")+'><button class="part" type="button">'+html(row.part)+'</button>'+
    (row.kind==="personal"?(row.label?'<span class="describe">'+html(displayRemark(row.label))+'</span>':"")+'</td>':
    (row.label?' <span class="row-label">'+html(displayRemark(row.label))+'</span>':"")+'<span class="describe">'+html(row.desc)+'</span></td>'+
    '<td class="mono">'+html(row.kind==="issue"?row.issue_model:row.rev||"—")+'</td><td class="mono row-qty">'+html(row.qty)+'</td><td class="'+(row.kind==="issue"?"":"mono")+'">'+html(row.section)+
    (selectedModel==="all"?'<span class="describe">'+html(modelTitle({kind:row.kind,title:row.modelTitle}))+'</span>':"")+'</td>')+'</tr>').join("")
    ||'<tr><td class="empty muted" colspan="'+(personalColumns?2:5)+'">'+html(t("empty"))+'</td></tr>';
  el("page-status").textContent=visible.length?t("range").replace("{from}",offset+1)
    .replace("{to}",offset+visible.length).replace("{total}",filtered.length):t("zero");
  el("previous").disabled=page===0;
  el("next").disabled=page>=last;
  showDetail(visible.find(row=>row.uid===selectedPart)??visible[0]);
}

function showDetail(row,scroll=false){
  selectedPart=row?.uid??"";
  for(const element of el("rows").querySelectorAll("[data-row]"))element.classList.toggle("selected",element.dataset.row===selectedPart);
  const heading='<h2>'+html(t("detail"))+'</h2>';
  if(!row){el("detail").innerHTML=heading+'<p class="muted">'+html(t("select"))+'</p>';return;}
  const photo=row.photo??row.catalogPhoto;
  const photoButton=photo?'<button type="button" class="photo" id="enlarge" aria-label="'+html(t(row.photo?"zoom":"catalogPhoto"))+
    '"><img data-sealed="'+html(photo.url)+'" alt=""></button>':bomIcon(row,true)||'<div class="photo">'+html(t("noPhoto"))+'</div>';
  const name='<p class="mono part-id">'+html(row.part)+'</p>'+(row.label?'<h3>'+html(displayRemark(row.label))+'</h3>':"");
  if(row.kind==="personal"){
    el("detail").innerHTML=heading+photoButton+name;
    el("enlarge").addEventListener("click",()=>zoom(row));
    if(scroll&&matchMedia("(max-width:1120px)").matches)el("detail").scrollIntoView({block:"start"});
    return;
  }
  const fields=[["quantity",row.qty],["requested",row.request_qty],["actual",row.actual_qty],["modelNumber",row.issue_model],
    ["rev",row.rev],["level",row.level],["parent",row.parent],["reference",row.ref],["note",displayRemark(row.note)]];
  el("detail").innerHTML=heading+photoButton+
    (row.photo?.gallery?.length?'<p class="caption">'+html(t("photoCount").replace("{n}",row.photo.gallery.length+1))+'</p>':"")+
    (!row.photo&&row.catalogPhoto?'<p class="caption">'+html(t("catalogPhoto"))+' · <a target="_blank" rel="noopener noreferrer" href="'+
      html(photo.product_url)+'">'+html(photo.source)+'</a> · '+html(photo.mpn)+'</p>':"")+
    (row.photo?.mpn?'<p class="caption">'+html(row.photo.mpn)+'</p>':"")+
    name+'<p class="describe">'+html(row.desc)+'</p>'+
    '<dl class="kv">'+fields.filter(([,v])=>v!==""&&v!=null).map(([k,v])=>"<dt>"+html(t(k))+"</dt><dd>"+html(v)+"</dd>").join("")+"</dl>"+
    (row.mfr.length?'<h3>'+html(t("manufacturers"))+'</h3><ul>'+row.mfr.map(([maker,mpn,status,,ref,note])=>
      "<li>"+[maker,mpn,status,ref,displayRemark(note)].filter(Boolean).map(html).join(" · ")+"</li>").join("")+"</ul>":"")+
    '<div class="actions">'+
    (uploadsAvailable&&(row.kind==="bom"||!row.photo)&&/^\d{3}-\d{4}-\d{3}$/.test(row.part)?
      '<button type="button" id="add-mobile-photo" class="primary">'+html(t(row.photo?"replacePhoto":"addPhoto"))+'</button>':"")+
    (uploadsAvailable&&row.kind==="bom"&&row.photo&&/^\d{3}-\d{4}-\d{3}$/.test(row.part)?
      '<button type="button" id="append-mobile-photo">'+html(t("appendPhoto"))+'</button>':"")+
    (numeric.test(row.part)?'<button type="button" id="find-part">'+html(t("whereUsed"))+'</button>':"")+'</div>';
  el("enlarge")?.addEventListener("click",()=>zoom(row));
  el("add-mobile-photo")?.addEventListener("click",()=>openMobilePhoto(row));
  el("append-mobile-photo")?.addEventListener("click",()=>openMobilePhoto(row,true));
  el("find-part")?.addEventListener("click",()=>{
    scope("all");
    el("search").value=row.part;
    drawRows();
  });
  if(scroll&&matchMedia("(max-width:1120px)").matches)el("detail").scrollIntoView({block:"start"});
}

let galleryUrls=[],galleryIndex=0;
function displayGallery(){
  el("large-image").removeAttribute("src");el("large-image").dataset.sealed=galleryUrls[galleryIndex];
  el("gallery-controls").hidden=galleryUrls.length<2;
  el("gallery-position").textContent=(galleryIndex+1)+" / "+galleryUrls.length;
  el("gallery-prev").disabled=galleryIndex===0;
  el("gallery-next").disabled=galleryIndex===galleryUrls.length-1;
}
el("gallery-prev").addEventListener("click",()=>{if(galleryIndex>0){galleryIndex--;displayGallery();}});
el("gallery-next").addEventListener("click",()=>{if(galleryIndex+1<galleryUrls.length){galleryIndex++;displayGallery();}});
function zoom(row){
  el("image-title").textContent=row.part+" · "+t(row.photo?"realPhoto":"catalogPhoto");
  const photo=row.photo??row.catalogPhoto;
  galleryUrls=[photo.url,...(photo.gallery??[])];
  galleryIndex=0;
  displayGallery();
  el("image-dialog").showModal();
}

const uploadsAvailable=false;
el("models").addEventListener("click",event=>{
  const button=event.target.closest("[data-model]");
  if(button)scope(button.dataset.model);
});
el("sections").addEventListener("change",()=>{selectedSection=el("sections").value;page=0;drawRows();});
el("search").addEventListener("input",()=>{page=0;drawRows();});
el("search-mode").addEventListener("change",()=>{page=0;drawRows();});
el("previous").addEventListener("click",()=>{page--;drawRows();});
el("next").addEventListener("click",()=>{page++;drawRows();});
let lastRowClick=null;
el("rows").addEventListener("click",event=>{
  const tr=event.target.closest("[data-row]");
  if(!tr)return;
  const row=rows.find(item=>item.uid===tr.dataset.row);
  if(event.target.closest("[data-zoom]")){
    lastRowClick=null;
    zoom(row);
    return;
  }
  const doubleTap=lastRowClick?.element===tr && event.timeStamp-lastRowClick.time<400;
  lastRowClick=doubleTap?null:{element:tr,time:event.timeStamp};
  showDetail(row,doubleTap);
});
for(const button of document.querySelectorAll("dialog .close")){
  button.addEventListener("click",()=>button.closest("dialog").close());
}
el("mobile-languages").addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button||button.lang===language)return;
  el("language").value=button.lang;
  el("language").dispatchEvent(new Event("change"));
});
el("language").addEventListener("change",event=>{
  if(!locales.includes(event.target.value))return;
  language=event.target.value;
  try{localStorage.setItem(languageKey,language);}catch{}
  drawLanguage();
  if(state)drawCatalog();
});
Object.assign(text,{
  loginTitle:["BOM 物料查询","BOM lookup","Tra cứu vật tư BOM"],
  loginUser:["账号","Username","Tài khoản"],
  loginPassword:["密码","Password","Mật khẩu"],
  revealPass:["显示","Show","Hiện"],maskPass:["隐藏","Hide","Ẩn"],
  signIn:["登录查询","Sign in","Đăng nhập"],signOut:["退出","Sign out","Thoát"],
  signingIn:["正在验证…","Signing in…","Đang xác thực…"],
  loginHelp:["忘记密码请联系管理员。","Forgot your password? Contact your administrator.","Quên mật khẩu? Hãy liên hệ quản trị viên."],
  invalidAccess:["账号或密码有误，或账号未启用。","Invalid credentials or inactive account.","Sai tài khoản, mật khẩu hoặc tài khoản chưa được bật."],
  unsupported:["请用新版浏览器通过 HTTPS 打开。","Open this page in a current browser using HTTPS.","Hãy dùng trình duyệt mới và mở trang qua HTTPS."],
  noAccounts:["管理员尚未启用任何网页账号。","No accounts have been enabled yet.","Chưa có tài khoản nào được kích hoạt."],
  loginError:["暂时无法加载，请检查网络后重试。","Unable to load. Check the connection and try again.","Không thể tải. Kiểm tra mạng rồi thử lại."],
  photoError:["照片加载失败","Photo unavailable","Không thể tải ảnh"]
});
drawLanguage();
el("login-language").value=language;
el("login-language").addEventListener("change",event=>{
  el("language").value=event.target.value;
  el("language").dispatchEvent(new Event("change"));
  el("login-feedback").hidden=true;
});
const passField=el("login-password");
function setMask(mask){
  passField.type=mask?"password":"text";
  const toggle=el("show-password");
  toggle.dataset.text=mask?"revealPass":"maskPass";
  toggle.textContent=t(toggle.dataset.text);
  toggle.setAttribute("aria-pressed",String(!mask));
}
el("show-password").addEventListener("click",()=>setMask(passField.type!=="password"));
const encoder=new TextEncoder(),decode64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const decryptKey=raw=>crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
async function unseal(key,bytes,type){
  return crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.subarray(0,12),
    additionalData:encoder.encode("Huali/"+type+"/v1")},key,bytes.subarray(12));
}
async function getEnvelope(){
  const response=await fetch("./access.json?ts="+Date.now(),{cache:"no-store",credentials:"omit",redirect:"error"});
  if(!response.ok)throw Error();
  const info=await response.json();
  if(info.format!==1||info.iterations!==900000||!Array.isArray(info.slots))throw Error();
  return info;
}
async function readSealed(file,key,type){
  if(!/^[0-9a-f]{64}\.bin$/.test(file))throw Error();
  const response=await fetch("./sealed/"+file,{credentials:"omit",redirect:"error",cache:"no-store"});
  if(!response.ok)throw Error();
  return unseal(key,new Uint8Array(await response.arrayBuffer()),type);
}
async function accountKey(info,user,password){
  if(!user||!password)return null;
  const base=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveKey"]);
  const prefix=decode64(info.salt),name=encoder.encode(user);
  const salt=new Uint8Array(prefix.length+1+name.length);
  salt.set(prefix);salt.set(name,prefix.length+1);
  const wrapping=await crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:info.iterations,hash:"SHA-256"},
    base,{name:"AES-GCM",length:256},false,["decrypt"]);
  for(const slot of info.slots){
    try{return await decryptKey(await unseal(wrapping,decode64(slot),"account"));}
    catch(error){if(error.name!=="OperationError")throw error;}
  }
  return null;
}

let activePayload=null,lastSeen=0,checking=false;
const photos=new Map();
async function loadPhoto(path){
  const [file,encodedKey]=state.assets[path];
  const data=await readSealed(file,await decryptKey(decode64(encodedKey)),"photo");
  if(!activePayload)throw Error();
  const type=path.endsWith(".png")?"image/png":path.endsWith(".webp")?"image/webp":"image/jpeg";
  return URL.createObjectURL(new Blob([data],{type}));
}
async function bindPhoto(node){
  const path=node.dataset.sealed;
  if(!activePayload||!state||!Object.hasOwn(state.assets,path))return;
  if(!photos.has(path))photos.set(path,loadPhoto(path));
  const task=photos.get(path);
  try{
    const url=await task;
    if(node.isConnected&&node.dataset.sealed===path&&activePayload)node.src=url;
    if(photos.size>60){
      const inUse=new Set(Array.from(document.querySelectorAll("[data-sealed]"),el=>el.dataset.sealed));
      for(const [name,promise] of photos){
        if(photos.size<=45)break;
        if(inUse.has(name))continue;
        photos.delete(name);
        promise.then(blob=>URL.revokeObjectURL(blob)).catch(()=>{});
      }
    }
  }catch{
    if(photos.get(path)===task)photos.delete(path);
    if(node.dataset.sealed===path)node.alt=t("photoError");
  }
}
const imageUpdates=new MutationObserver(changes=>{
  for(const change of changes){
    if(change.type==="attributes")bindPhoto(change.target);
    for(const node of change.addedNodes){
      if(node.nodeType!==1)continue;
      if(node.matches("img[data-sealed]"))bindPhoto(node);
      for(const image of node.querySelectorAll("img[data-sealed]"))bindPhoto(image);
    }
  }
});
imageUpdates.observe(el("private-view"),{childList:true,subtree:true,attributes:true,attributeFilter:["data-sealed"]});
function lockView(){
  activePayload=null;
  imageUpdates.disconnect();
  el("private-view").hidden=true;
  if(el("image-dialog").open)el("image-dialog").close();
  el("private-view").replaceChildren();
  state=undefined;rows=[];vietnameseRemarks={};galleryUrls=[];lastRowClick=null;
  for(const task of photos.values())task.then(url=>URL.revokeObjectURL(url)).catch(()=>{});
  photos.clear();
}
function signOut(){lockView();location.reload();}
el("sign-out").addEventListener("click",signOut);
window.addEventListener("pagehide",()=>{if(activePayload)lockView();});
window.addEventListener("pageshow",event=>{if(event.persisted)location.reload();});
const idleLimit=20*60*1000;
function expire(){
  if(activePayload&&Date.now()-lastSeen>=idleLimit){signOut();return true;}
  return false;
}
for(const name of ["pointerdown","keydown","scroll","touchstart"]){
  document.addEventListener(name,()=>{if(!expire()&&activePayload)lastSeen=Date.now();},{passive:true,capture:true});
}
async function checkPublication(){
  if(!activePayload||expire()||checking||document.hidden)return;
  checking=true;
  try{
    const current=await getEnvelope();
    if(activePayload&&current.payload!==activePayload)signOut();
  }catch{}finally{checking=false;}
}
setInterval(expire,15000);
setInterval(checkPublication,90000);
document.addEventListener("visibilitychange",checkPublication);
function loginFeedback(key){
  el("login-feedback").textContent=t(key);el("login-feedback").hidden=false;
}
async function offerCredential(id,password){
  if(window.top!==window||!window.PasswordCredential||!navigator.credentials?.store)return;
  try{
    await navigator.credentials.store(new PasswordCredential({id,password}));
  }catch{}
}
el("login-form").addEventListener("submit",async event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const button=el("sign-in");
  if(button.disabled)return;
  if(!window.isSecureContext||!window.crypto?.subtle)return loginFeedback("unsupported");
  el("login-feedback").hidden=true;
  setMask(true);
  button.disabled=true;button.textContent=t("signingIn");
  el("login-language").disabled=true;
  const username=el("login-user").value.trim(),password=passField.value;
  try{
    const info=await getEnvelope();
    if(!info.slots.length)return loginFeedback("noAccounts");
    const key=await accountKey(info,username.toLowerCase(),password);
    if(!key)return loginFeedback("invalidAccess");
    const data=JSON.parse(new TextDecoder().decode(await readSealed(info.payload,key,"catalog")));
    showUnlocked(data);
    lastSeen=Date.now();activePayload=info.payload;
    void offerCredential(username,password);
    try{history.replaceState({view:"catalog"},"");}catch{}
    form.remove();
    form.reset();
    el("gate").hidden=true;
    el("private-view").hidden=false;
    window.scrollTo(0,0);
  }catch{loginFeedback("loginError");}
  finally{
    passField.value="";
    button.disabled=false;button.textContent=t("signIn");el("login-language").disabled=false;
  }
});
