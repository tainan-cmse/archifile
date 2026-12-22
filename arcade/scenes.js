/* 檔案國家隊：場景、題目小圖、日期時間天氣
 * - 每個關卡有自己的像素場景（大廳、收件、庫房、修護室、閱覽室、總決賽）
 * - 天色跟著裝置時間，天氣跟著玩家所在地（Open-Meteo，免金鑰）；不允許定位就用新北市林口（國家檔案館所在地）
 * - 題目小圖：questions.js 每題的 pic 欄位；沒寫 pic 時依說明文字的關鍵字自動配圖
 * - 位置只用來向 Open-Meteo 查天氣，不存、不傳到別處
 */
(function(){
const PAL={k:'#1b1714',w:'#ffffff',p:'#f3ead3',P:'#e2c98f',y:'#f4e64b',Y:'#e0a82e',r:'#d2392b',R:'#8e2018',b:'#2f5fb0',l:'#7fb6e0',c:'#bfe9f5',
  g:'#6fb06f',G:'#3e7d3e',n:'#a0673a',N:'#5b3a1a',e:'#9a9a9a',E:'#555555',s:'#dcdcdc',o:'#f08a24',m:'#f2a7b8',f:'#f6cfa4',v:'#7a4fb0',h:'#2a1d14'};
const G=s=>s.trim().split(/\s+/);
const PROPS={
doc:G(`.kkkkkkkk... .kppppppkk.. .kppppppPkk. .kpEEEEppPk. .kppppppppk. .kpEEEEEEpk. .kppppppppk. .kpEEEEEEpk. .kppppppppk. .kpEEEppppk. .kpppprrppk. .kkkkkkkkkk.`),
diploma:G(`............ .NkkkkkkkkN. kNPpppppppNk kNpEEEEEEpNk kNppppppppNk kNpEEEEEEpNk kNppppppppNk kNppppprrpNk kNPpppprrpNk .NkkkkkrrkN. .......r.r.. ............`),
blueprint:G(`............ .kkkkkkkkkk. .kbbbbbbbbk. .kblllllbbk. .kblbbblbbk. .kblbbblllk. .kblllllblk. .kbbblbbblk. .kbbblllllk. .kbbbbbbbbk. .kkkkkkkkkk. ............`),
bridge:G(`............ ............ ..k......k.. ..kk....kk.. ..kNk..kNk.. kkkkkkkkkkkk kNNNNNNNNNNk kk.k....k.kk .k.k....k.k. lllllllllll. llbllllllbll llllllllllll`),
photo:G(`............ .kkkkkkkkkk. .kwwwwwwwwk. .kwllllllwk. .kwlllyllwk. .kwllllllwk. .kwlgglllwk. .kwggggGgwk. .kwGGgGGGwk. .kwwwwwwwwk. .kkkkkkkkkk. ............`),
contract:G(`.kkkkkkkkk.. .kPPPPPPPkk. .kPEEEEEPPk. .kPPPPPPPPk. .kPEEEEEEPk. .kPPPPPPPPk. .kPEEEEEEPk. .kPPPPPPPPk. .kPEEEPrrPk. .kPPPPrrrPk. .kPPPPPrPPk. .kkkkkkkkkk.`),
torn:G(`.kkkkkkkkk.. .kPPPPPPPk.. .kPEEE.PPk.. .kPPP...Pk.. .kPEE..kPk.. ..kP.k.PPk.. .kPPk..kPk.. .kP..kPPPk.. .kPPPPk.Pk.. .kPP..PPPk.. .kPPPPPPPk.. .kkk.kkkkk..`),
map:G(`............ .kkkkkkkkkk. .kPPPllPPPk. .kPggllPPPk. .kPgggllPPk. .kPPggPllPk. .kPPPPPPllk. .kPrPPggPlk. .kPPPgggPPk. .kPPPPPPPPk. .kkkkkkkkkk. ............`),
film:G(`....kkkk.... ..kkEEEEkk.. .kEEsEEsEEk. .kEsssEEssk. kEEssEEEEEEk kEEEEkkEEEEk kEsEEkkEEsEk kEssEEEEsssk .kEEEsEEEEk. .kEEsssEEEk. ..kkEEEEkk.. ....kkkk....`),
tape:G(`............ kkkkkkkkkkkk kEEEEEEEEEEk kEyyyyyyyyEk kEyywwwwyyEk kEkkwEEwkkEk kEkkwEEwkkEk kEyywwwwyyEk kEEEEEEEEEEk kEEkkkkkkEEk kkkkkkkkkkkk ............`),
disk:G(`....kkkk.... ..kkcclskk.. .kccllssssk. .kcllssssmk. kcllsskksmmk kllssk..kmmk kllssk..kmvk kclsssksmmvk .kcssssmmvk. .kcssmmmvvk. ..kkmmvvkk.. ....kkkk....`),
seal:G(`....NNNN.... ....NnnN.... ....NnnN.... ...NNnnNN... ..kkkkkkkk.. .krrrrrrrrk. .krwwrrwwrk. .krwrrrrwrk. .krwwrrwwrk. .krrrrrrrrk. ..kkkkkkkk.. ............`),
magnifier:G(`............ ..kkkk...... .kccclk..... kcclllck.... kclllllk.... kclllllk.... .kcllck..... ..kkkkNN.... ......NNN... .......NNN.. ........NN.. ............`),
box:G(`............ .kkkkkkkkkk. .kPPPPPPPPk. .kkkkkkkkkk. .knnnnnnnnk. .knnwwwwnnk. .knnwEEwnnk. .knnwwwwnnk. .knnnnnnnnk. .knnnnnnnnk. .kkkkkkkkkk. ............`),
bag:G(`............ .kkkkkkkkkk. .krrrrrrrrk. .kcwcccccck. .kcwcPPPcck. .kcccPPPcck. .kcccPPPcck. .kccccccwck. .kccccccwck. .kcccccccck. .kkkkkkkkkk. ............`),
freezer:G(`.kkkkkkkkkk. .kssssssssk. .kslcccccsk. .ksccccccsk. .kssssssEsk. .kkkkkkkkkk. .kssssssssk. .ksccccccsk. .kscccccEsk. .ksccccccsk. .kkkkkkkkkk. ..kk....kk..`),
bug:G(`............ ...k....k... ....k..k.... ...kkkkkk... ..kNNkkNNk.. .k.kNNNNk.k. ..kNNNNNNk.. .k.kNNNNk.k. ..kNNNNNNk.. .k..kNNk..k. ....kkkk.... ............`),
snow:G(`............ .....l...... ...l.l.l.... ....lll..... .l..lcl..l.. ..lllclll... .l..lcl..l.. ....lll..... ...l.l.l.... .....l...... ............ ............`),
thermo:G(`.....kk..... ....kwwk.... ....kwwk.... ....kwwkk... ....kwwk.... ....krrkk... ....krrk.... ....krrk.... ...krrrrk... ...krrrrk... ...krrrrk... ....kkkk....`),
drop:G(`............ .....kk..... ....kllk.... ....kllk.... ...kcllbk... ..kcllllbk.. ..kclllllk.. ..kllllllk.. ..kllllllk.. ...kllllk... ....kkkk.... ............`),
ring:G(`............ ....kkkk.... ...kccclk... ....kkkk.... ...kYYYYk... ..kY....Yk.. ..kY....Yk.. ..kY....Yk.. ...kYYYYk... ....kkkk.... ............ ............`),
watch:G(`....kkkk.... ....kEEk.... ...kkkkkk... ..kwwwwwwk.. ..kwwkwwwk.. ..kwwkwwwk.. ..kwwwkkwk.. ..kwwwwwwk.. ...kkkkkk... ....kEEk.... ....kkkk.... ............`),
cream:G(`............ ............ ...kkkkkk... ..kmmmmmmk.. ..kkkkkkkk.. ..kwwwwwwk.. ..kwmmmmwk.. ..kwmwwmwk.. ..kwmmmmwk.. ..kwwwwwwk.. ...kkkkkk... ............`),
suit:G(`...kk..kk... ..kwwkkwwk.. .kwwwkkwwwk. .kwwkwwkwwk. .kwwkwwkwwk. kwwwkwwkwwwk kwwwkwwkwwwk kfwwkwwkwwfk .kwwkwwkwwk. .kwwwwwwwwk. .kwwwwwwwwk. .kkkkkkkkkk.`),
cabinet:G(`kkkkkkkkkkkk kEnnEnnEnnEk kEnnEnnEnnEk kEEEEEEEEEEk kEnnEnnEnnEk kEnnEnnEnnEk kEEEEEEEEEEk kEnnEnnEnnEk kEnnEnnEnnEk kEEEEEEEEEEk kk........kk ............`),
building:G(`..kkkkkkkk.. ..kssssssk.. ..kslslslk.. ..kssssssk.. ..kslslslk.. ..kssssssk.. ..kslslslk.. ..kssssssk.. ..kslslslk.. ..kssssssk.. ..kssNNssk.. kkkkkkkkkkkk`),
fire:G(`.....r...... ....rr...... ....rrr..r.. ...rroor.r.. ..rrooorrr.. ..rooyoorr.. .rroyyyoorr. .rooyyyyoor. .royyywyyor. .rooyyyyoor. ..rrooooor.. ...rrrrrr...`),
door:G(`..kkkkkkkk.. ..kNNNNNNk.. ..kNnnnnNk.. ..kNnnnnNk.. ..kNNNNNNk.. ..kNnnnnNk.. ..kNnnnYNk.. ..kNnnnnNk.. ..kNNNNNNk.. ..kNnnnnNk.. ..kNNNNNNk.. .kkkkkkkkkk.`),
clock:G(`...kkkkkk... ..kwwwwwwk.. .kwwwkwwwwk. .kwwwkwwwwk. .kwwwkwwwwk. .kwwwkkkkwk. .kwwwwwwwwk. .kwwwwwwwwk. ..kwwwwwwk.. ...kkkkkk... ..kk....kk.. ............`),
bulb:G(`....kkkk.... ...kyyyyk... ..kyywyyyk.. ..kywyyyyk.. ..kyyyyyyk.. ...kyyyyk... ....kyyk.... ....keek.... ....kEEk.... ....keek.... .....kk..... ............`),
needle:G(`..........kk .........kwk ........kwk. .......kwk.. ......kwk... .....kwk.... ....kwk..... ..rrkk...... .r..r....... r..r........ .rr......... ............`),
book:G(`............ ............ .kkkk..kkkk. kwwwwkkwwwwk kwEEwkkwEEwk kwwwwkkwwwwk kwEEwkkwEEwk kwwwwkkwwwwk kwEEwkkwEEwk kkkkkNNkkkkk ....kkkk.... ............`),
camera:G(`............ ...kkk...... .kkkkkkkkkk. .kEEEEEEEEk. .kEEkkkkEEk. .kEkllllkEk. .kEklwllkEk. .kEkllllkEk. .kEEkkkkEEk. .kEEEEEEEEk. .kkkkkkkkkk. ............`),
computer:G(`kkkkkkkkkkkk kbbbbbbbbbbk kbcccbbbbbbk kbbbbbbbbbbk kbccccccbbbk kbbbbbbbbbbk kkkkkkkkkkkk ....kEEk.... ..kkkkkkkk.. .kssssssssk. kssEsEsEsssk kkkkkkkkkkkk`),
mail:G(`............ ............ kkkkkkkkkkkk kkwwwwwwwwkk kwkwwwwwwkwk kwwkwwwwkwwk kwwwkwwkwwwk kwwwwkkwwwwk kwwwwwwwwwwk kkkkkkkkkkkk ............ ............`),
pen:G(`..........kk .........kYk ........kyk. .......kyk.. ......kyk... .....kyk.... ....kyk..... ...kyk...... ..kfk....... ..kk........ .k.......... ............`),
kid:G(`...hhhhhh... ..hhhhhhhh.. ..hffffffh.. ..fkffffkf.. ..ffffffff.. ...ffmmff... ..bbbbbbbb.. .fbbbwwbbbf. .fbbbwwbbbf. ..bbbbbbbb.. ..EE....EE.. ..kk....kk..`),
globe:G(`...kkkkkk... ..kllggllk.. .kllgggllgk. .klggggllgk. .kllggllllk. .klllggglgk. .kllllgggllk .kgllllglllk .kggllllllk. ..kglllllk.. ...kkkkkk... ............`),
robot:G(`.....k...... .....y...... ..kkkkkkkk.. ..kssssssk.. ..kslsslsk.. ..kssssssk.. ..kskkkksk.. ..kkkkkkkk.. .kkeeeeeekk. .kekeyyekek. ..keeeeeek.. ..kk....kk..`),
question:G(`...kkkkkk... ..kyyyyyyk.. .kyykkkkyyk. .kykk..kkyk. ..kk..kyyk.. .....kyyk... ....kyyk.... ....kyyk.... .....kk..... ....kyyk.... ....kyyk.... .....kk.....`),
warn:G(`.....kk..... ....kyyk.... ...kyyyyk... ...kykkyk... ..kyykkyyk.. ..kyykkyyk.. .kyyykkyyyk. .kyyyyyyyyk. kyyyykkyyyyk kyyyyyyyyyyk kkkkkkkkkkkk ............`),
house:G(`.....kk..... ....krrk.... ...krrrrk... ..krrrrrrk.. .krrrrrrrrk. kkkkkkkkkkkk .kppppppppk. .kllpppNNpk. .kllpppNNpk. .kppppNNNpk. .kppppNNNpk. .kkkkkkkkkk.`),
tree:G(`....gggg.... ..gggggGgg.. .ggGggggggg. .gggggGgggg. .gGgggggGgg. ..ggggggggg. ...gggGgg... .....NN..... .....NN..... .....NN..... ....NNNN.... ............`),
eye:G(`............ ............ ...kkkkkk... ..kwwwwwwk.. .kwwwkkwwwk. kwwwkbbkwwwk kwwwkbbkwwwk .kwwwkkwwwk. ..kwwwwwwk.. ...kkkkkk... ............ ............`),
lock:G(`............ ...kkkkkk... ..kE....Ek.. ..kE....Ek.. ..kE....Ek.. .kkkkkkkkkk. .kYYYYYYYYk. .kYYYkkYYYk. .kYYYkkYYYk. .kYYYYYYYYk. .kkkkkkkkkk. ............`),
passport:G(`.kkkkkkkkk.. .kGGGGGGGk.. .kGGYYYGGk.. .kGYGGGYGk.. .kGYGYGYGk.. .kGYGGGYGk.. .kGGYYYGGk.. .kGGGGGGGk.. .kGYYYYYGk.. .kGGGGGGGk.. .kkkkkkkkk.. ............`),
check:G(`............ .........kk. ........kgGk .......kgGk. ......kgGk.. .kk..kgGk... kgGkkgGk.... .kgGgGk..... ..kgGk...... ...kk....... ............ ............`),
cross:G(`............ .rr......rr. .rRr....rRr. ..rRr..rRr.. ...rRrrRr... ....rRRr.... ....rRRr.... ...rRrrRr... ..rRr..rRr.. .rRr....rRr. .rr......rr. ............`),
star:G(`.....kk..... ....kyyk.... ....kyyk.... kkkkkyykkkkk kyyyyyyyyyyk .kyyyyyyyyk. ..kyyyyyyk.. ..kyyyyyyk.. .kyyykkyyyk. .kyyk..kyyk. kkkk....kkkk ............`),
heart:G(`............ .kkk...kkk.. krrrk.krrrk. krwrrkrrrrk. krrrrrrrrrk. krrrrrrrrrk. .krrrrrrrk.. ..krrrrrk... ...krrrk.... ....krk..... .....k...... ............`),
megaphone:G(`.........kk. .......kkrk. .....kkrrrk. kkkkkrrrrrk. kwwkrrrrrrk. kwwkrrrrrrk. kkkkkrrrrrk. ...k.kkrrrk. ...k...kkrk. ...k.....kk. ...kk....... ............`),
bolt:G(`......kkkk.. .....kyyk... ....kyyk.... ...kyyk..... ..kyyyyyyk.. ..kkkkyyk... .....kyk.... ....kyk..... ....kk...... ...kk....... ............ ............`),
calendar:G(`..k....k.... .kkkkkkkkkk. .krrrrrrrrk. .kkkkkkkkkk. .kwwwwwwwwk. .kwEwEwEwwk. .kwwwwwwwwk. .kwEwEwrrwk. .kwwwwwrrwk. .kwEwEwwwwk. .kkkkkkkkkk. ............`),
sun:G(`.....y...... .y...y...y.. ..y.yyy.y... ...yyyyy.... ..yyyyyyy... yyyyyyyyyyy. ..yyyyyyy... ...yyyyy.... ..y.yyy.y... .y...y...y.. .....y...... ............`),
cloud:G(`............ ............ ....www..... ...wwwww.... ..wwwwwwww.. .wwwwwwwwww. wwwwwwwwwwww wssssssssssw .ssssssssss. ............ ............ ............`),
rain:G(`....sss..... ..sssssss... .eeeeeeeee.. eeeeeeeeeee. .eeeeeeeee.. ............ .l..l..l..l. l..l..l..l.. ............ .l..l..l..l. l..l..l..l.. ............`),
storm:G(`....sss..... ..sssssss... .EEEEEEEEE.. EEEEEEEEEEE. .EEEEEEEEE.. .....yy..... ....yy...l.. ...yyyy.l... .....yy..... ....yy..l... ...y...l.... ............`),
fog:G(`............ ............ .ssssssss... ............ ...sssssssss ............ .ssssssss... ............ ...sssssssss ............ ............ ............`),
moon:G(`....yyy..... ..yyyy...... .yyyy....... .yyy........ yyyy........ yyyy........ yyyy........ .yyyy....... .yyyyy...y.. ..yyyyyyy... ....yyy..... ............`),
trophy:G(`..kkkkkkkk.. kkYyyyyyyYkk kYkYyyyyYkYk kYkYyyyyYkYk .kkYyyyyYkk. ...kYyyYk... ....kYYk.... .....YY..... ....kYYk.... ...kNNNNk... ...kkkkkk... ............`),
paste:G(`.......kk... .......kN... .......kN... ..kkkkkkNkk. ..kwwwwwwwk. .kkkkkkkkkkk .kssssssssk. .kswwwwwwsk. .kswwwwwwsk. .kssssssssk. ..kkkkkkkk.. ............`),
strip:G(`............ ..kkkkkkkk.. ..kppppppk.. ...kppppppk. ...kppppppk. ..kppppppk.. ..kppppppk.. ...kppppppk. ...kppppppk. ..kppppppk.. ..kkkkkkkk.. ............`),
clip:G(`............ ...kkkkkk... ..ke....ek.. ..ke.kk.ek.. ..ke.ke.ek.. ..ke.ke.ek.. ..ke.ke.ek.. ..ke.ke.ek.. ..ke....ek.. ..ke....ek.. ...keeeek... ............`),
tapeRoll:G(`............ ...kkkkkk... ..kyyyyyyk.. .kyykkkkyyk. .kyk....kyk. .kyk....kyk. .kyykkkkyyk. ..kyyyyyykkk ...kkkkkkyyk .........kkk ............ ............`),
brush:G(`.........kk. ........kNk. .......kNk.. ......kNk... .....kNk.... ....kEk..... ...kEEk..... ..kwwk...... .kwwk....... .kwk........ .kk......... ............`),
cart:G(`............ .k.......... .kk......... ..k.kkkkkk.. ..kknnnnnk.. ..k.knnnnk.. ..k.kkkkkk.. ..kkkkkkkkk. ..k.......k. ..kkkkkkkkk. ...kk...kk.. ...kk...kk..`)
};
for(const k in PROPS){const a=PROPS[k];while(a.length<12)a.push('............');PROPS[k]=a.map(r=>(r+'............').slice(0,12))}
const cache={};
function propImg(name){if(cache[name])return cache[name];const g=PROPS[name];if(!g)return null;const cv=document.createElement('canvas');cv.width=cv.height=12;const c=cv.getContext('2d');
  g.forEach((row,y)=>{for(let x=0;x<12;x++){const ch=row[x];if(ch!=='.'&&PAL[ch]){c.fillStyle=PAL[ch];c.fillRect(x,y,1,1)}}});return cache[name]=cv}
function prop(name,size=44){const cv=document.createElement('canvas');cv.width=cv.height=12;cv.className='spr pp';cv.style.width=cv.style.height=size+'px';
  const im=propImg(name);if(im)cv.getContext('2d').drawImage(im,0,0);return cv}

/* 說明文字 → 小圖（依出現順序，最多 5 個） */
const KW=[[/國家檔案|國手|國家隊/,'star'],[/紙本|紙質|公文|文書|文件/,'doc'],[/影片|錄影|影像|底片|膠卷/,'film'],[/錄音/,'tape'],[/電子|光碟|磁片|硬碟/,'disk'],
 [/印信|大印|官章|關防|印章/,'seal'],[/契約|地契|合約/,'contract'],[/地圖/,'map'],[/照片|相片|攝影/,'photo'],[/藍圖|藍晒圖|設計圖|工程/,'blueprint'],[/橋/,'bridge'],
 [/畢業證書|證書|獎狀/,'diploma'],[/庫房|檔案櫃|檔案架|密集架/,'cabinet'],[/冷凍|冰箱/,'freezer'],[/蟲|蛀|黴|霉/,'bug'],[/溫度|℃|攝氏/,'thermo'],[/濕度|水分|潮濕|淹水|濕式|溶出/,'drop'],
 [/戒指|首飾|手錶|飾品/,'ring'],[/護手霜|乳液|油脂/,'cream'],[/防塵衣|實驗衣|手套|口罩/,'suit'],[/火災|消防|防火|撒水/,'fire'],[/防火門/,'door'],[/燈|照明|紫外線/,'bulb'],
 [/修護|修復|破損|破洞|斷裂|缺口/,'torn'],[/澱粉糊|漿糊|黏合|糊/,'paste'],[/楮皮紙|典具帖|補紙|薄紙/,'strip'],[/綴訂|棉線|穿線|裝訂/,'needle'],[/迴紋針|釘書針/,'clip'],[/膠帶/,'tapeRoll'],
 [/毛刷|刷/,'brush'],[/拍照|掃描|翻拍/,'camera'],[/數位|系統|網站|資訊網|線上|電腦|檔案車/,'computer'],[/電子郵件|郵件|寄/,'mail'],[/申請|簽名|填寫/,'pen'],
 [/學生|學校|同學|小朋友/,'kid'],[/國外|外國|海外|世界/,'globe'],[/AI|人工智慧|模型/,'robot'],[/戶籍|家人|家鄉/,'house'],[/護照|國籍/,'passport'],[/不見|消失|失蹤|遺失/,'question'],
 [/線索|查詢|搜尋|調閱|檢索|鑑定/,'magnifier'],[/閱覽|閱讀/,'book'],[/宣傳|推廣/,'megaphone'],[/管控|保密|機密|權力/,'lock'],[/危險|風險|小心/,'warn'],[/地震|用電|電機/,'bolt'],
 [/天數|日期|日曆/,'calendar'],[/小時|時效|時間/,'clock'],[/移轉|徵集|裝箱|箱/,'box'],[/樹|林/,'tree'],[/對照|觀察|詮釋|解讀/,'eye'],[/珍惜|愛護/,'heart'],[/冠軍|勝出|獎盃/,'trophy'],[/大樓|建築/,'building']];
function fromText(t,max){max=max||(innerWidth<640?4:5);const hits=[];for(const [re,p] of KW){const m=re.exec(t||'');if(m&&!hits.some(h=>h.p===p))hits.push({p,i:m.index})}
  return hits.sort((a,b)=>a.i-b.i).slice(0,max).map(h=>({t:'prop',p:h.p}))}
/* pic 欄位：用空白分隔。doc、doc:bob（動畫）、doc/說明（圖下小字）、>（箭頭）、"?"（文字泡泡） */
function parse(s){const out=[];(String(s||'').match(/"[^"]*"|\S+/g)||[]).forEach(tok=>{
  if(tok==='>'){out.push({t:'arrow'});return}
  if(tok[0]==='"'){out.push({t:'chip',s:tok.slice(1,-1)});return}
  let [a,cap]=tok.split('/');let [p,anim]=a.split(':');if(PROPS[p])out.push({t:'prop',p,anim,cap});else out.push({t:'chip',s:tok})});return out}
const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
function render(el,items,size){if(!el)return;el.innerHTML='';const mob=innerWidth<640;size=size||(mob?36:46);
  items.forEach((it,i)=>{let n;
    if(it.t==='prop'){n=document.createElement('span');n.className='sp-i';const cv=prop(it.p,size);if(it.anim)cv.classList.add('a-'+it.anim);n.appendChild(cv);if(it.cap){const c=document.createElement('i');c.textContent=it.cap;n.appendChild(c)}}
    else if(it.t==='arrow'){n=document.createElement('span');n.className='sp-a';n.textContent='▶'}
    else{n=document.createElement('span');n.className='sp-c';n.textContent=it.s}
    n.style.animationDelay=(i*.16)+'s';el.appendChild(n)})}

/* ---------- 時間、天氣 ---------- */
const TAIPEI={lat:25.08,lon:121.38,name:'林口'};
const WX={code:null,temp:null,place:TAIPEI.name,here:false,t:0};
const GEO_KEY='archiquiz_geo';   // 只記「問過了沒、答應了沒」，不記位置
let wxBusy=false,asked=false;
function kind(code){if(code==null)return 'clear';if(code===0)return 'clear';if(code<=2)return 'part';if(code===3)return 'cloud';if(code===45||code===48)return 'fog';
  if(code>=95)return 'storm';if((code>=51&&code<=67)||(code>=80&&code<=82))return 'rain';if((code>=71&&code<=77)||code===85||code===86)return 'snow';return 'cloud'}
function phase(d){const h=d.getHours()+d.getMinutes()/60;if(h>=5&&h<7)return 'dawn';if(h>=7&&h<16.5)return 'day';if(h>=16.5&&h<18)return 'dusk';if(h>=18&&h<19)return 'twi';return 'night'}
async function fetchWx(lat,lon,here){try{const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(2)}&longitude=${lon.toFixed(2)}&current=temperature_2m,weather_code&timezone=auto`;
  const r=await fetch(u);if(!r.ok)throw 0;const j=await r.json();const c=j.current||{};
  WX.code=c.weather_code;WX.temp=c.temperature_2m;WX.here=here;WX.place=here?'':TAIPEI.name;WX.t=Date.now();all.forEach(s=>s.paint(true))}catch(e){/* 抓不到就只顯示日期時間、晴天 */}}
function useTaipei(){return fetchWx(TAIPEI.lat,TAIPEI.lon,false)}
function locate(){return new Promise(res=>{if(!navigator.geolocation)return res(null);
  navigator.geolocation.getCurrentPosition(p=>res(p.coords),()=>res(null),{enableHighAccuracy:false,maximumAge:30*60e3,timeout:12000})})}
async function weather(friendly,noAsk){if(wxBusy)return;if(WX.t&&Date.now()-WX.t<30*60e3&&!(WX.soft&&!noAsk))return;wxBusy=true;
  try{let st=null;try{st=localStorage.getItem(GEO_KEY)}catch(e){}
    let perm=null;try{if(navigator.permissions)perm=(await navigator.permissions.query({name:'geolocation'})).state}catch(e){}
    let co=null;
    if(perm==='granted'||(perm==null&&st==='ok'))co=await locate();
    else if(noAsk&&perm!=='denied'&&st==null){await useTaipei();WX.soft=true;return}
    else if(perm!=='denied'&&st==null&&!asked){asked=true;friendly&&friendly('卷卷想看看你那裡今天的天氣，手機會問一次能不能用位置。不想給也沒關係，就看林口的天氣（國家檔案館在新北市林口）。');
      co=await locate();try{localStorage.setItem(GEO_KEY,co?'ok':'no')}catch(e){}}
    WX.soft=false;if(co)await fetchWx(co.latitude,co.longitude,true);else await useTaipei()}
  finally{wxBusy=false}}

/* ---------- 場景 ---------- */
const SKY={dawn:['#7d8fc9','#f3b38a','#fbd9a0'],day:['#4f9fe0','#86c3ee','#c3e6fa'],dusk:['#5b4a8c','#e2795a','#f6b86b'],twi:['#2c2f6b','#5b4a8c','#b0708a'],night:['#0d1230','#18204a','#263063']};
function mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const r=(A>>16)*(1-t)+(B>>16)*t,g=(A>>8&255)*(1-t)+(B>>8&255)*t,bl=(A&255)*(1-t)+(B&255)*t;
  return '#'+((1<<24)+(Math.round(r)<<16)+(Math.round(g)<<8)+Math.round(bl)).toString(16).slice(1)}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function sky(c,x,y,w,h,env){const ph=env.ph,k=env.k;let cols=SKY[ph];const grey=k==='cloud'?.55:k==='rain'||k==='fog'||k==='snow'?.65:k==='storm'?.75:k==='part'?.15:0;
  if(grey)cols=cols.map(cl=>mix(cl,ph==='night'?'#1c2028':'#8d96a0',grey));
  for(let j=0;j<h;j++){const t=j/(h-1||1);c.fillStyle=t<.5?mix(cols[0],cols[1],t*2):mix(cols[1],cols[2],(t-.5)*2);c.fillRect(x,y+j,w,1)}
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  if(ph==='night'&&(k==='clear'||k==='part')){for(let i=0;i<w*h/40;i++){if(rnd(i+500)>.5){c.fillStyle=((env.f+i)%17===0)?'#fff7c0':'#ffffff';c.fillRect(x+Math.floor(rnd(i)*w),y+Math.floor(rnd(i+99)*h*.8),1,1)}}}
  const sx=x+Math.floor(w*.7),sy=y+Math.floor(h*.18);
  if(k==='clear'||k==='part'){const img=propImg(ph==='night'||ph==='twi'?'moon':'sun');c.drawImage(img,sx,sy+(ph==='dawn'||ph==='dusk'?Math.floor(h*.35):0))}
  const clouds=k==='clear'?0:k==='part'?2:k==='fog'?0:4;const cl=propImg('cloud');
  for(let i=0;i<clouds;i++){const cx=Math.floor(((rnd(i+5)*w+env.f*(.25+rnd(i)*.2))%(w+16))-14);c.globalAlpha=k==='part'?.95:.85;c.drawImage(cl,x+cx,y+Math.floor(rnd(i+2)*h*.45))}
  c.globalAlpha=1;
  if(k==='rain'||k==='storm'){c.fillStyle='#cfe3f5';for(let i=0;i<w*h/22;i++){const rx=Math.floor((rnd(i)*w+env.f*2)%w),ry=Math.floor((rnd(i+7)*h+env.f*5)%h);c.fillRect(x+rx,y+ry,1,2)}}
  if(k==='snow'){c.fillStyle='#fff';for(let i=0;i<w*h/30;i++){const rx=Math.floor((rnd(i)*w+Math.sin(env.f/4+i)*2)%w),ry=Math.floor((rnd(i+7)*h+env.f)%h);c.fillRect(x+rx,y+ry,1,1)}}
  if(k==='fog'){c.fillStyle='rgba(230,232,236,.55)';for(let j=2;j<h;j+=4)c.fillRect(x+((j*3+env.f)%6)-3,y+j,w+6,2)}
  if(k==='storm'&&env.f%37<2){c.fillStyle='rgba(255,255,220,.7)';c.fillRect(x,y,w,h)}
  c.restore()}
function win(c,x,y,w,h,env,frame='#5b3a1a',bars=true){c.fillStyle=frame;c.fillRect(x-1,y-1,w+2,h+2);sky(c,x,y,w,h,env);if(bars){c.fillStyle=frame;c.fillRect(x+Math.floor(w/2),y,1,h);c.fillRect(x,y+Math.floor(h*.45),w,1)}
  c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x-1,y+h+1,w+2,1)}
function light(c,w,h,env){const ph=env.ph;const a=ph==='night'?.32:ph==='twi'?.22:ph==='dusk'?.1:ph==='dawn'?.08:0;const t=env.k==='rain'||env.k==='storm'||env.k==='cloud'?.06:0;
  if(a+t>0){c.fillStyle=`rgba(20,18,50,${a+t})`;c.fillRect(0,0,w,h)}}
function floor(c,w,h,fy,a,b,step=6){c.fillStyle=a;c.fillRect(0,fy,w,h-fy);c.fillStyle=b;for(let y=fy;y<h;y+=step)for(let x=(((y-fy)/step)%2)*step;x<w;x+=step*2)c.fillRect(x,y,step,step)}
function boxes(c,x,y,n,cols){for(let i=0;i<n;i++){c.fillStyle='#1b1714';c.fillRect(x+i*7-1,y-1,8,7);c.fillStyle=cols[i%cols.length];c.fillRect(x+i*7,y,6,5);c.fillStyle='#fff';c.fillRect(x+i*7+2,y+2,2,1)}}
function plant(c,x,fy){c.fillStyle='#8e2018';c.fillRect(x,fy-6,6,6);c.fillStyle='#3e7d3e';c.fillRect(x-1,fy-14,8,8);c.fillStyle='#6fb06f';c.fillRect(x+1,fy-16,4,6);c.fillRect(x-2,fy-11,3,3);c.fillRect(x+5,fy-12,3,3)}
const PAINT={
title(c,w,h,env){/* 首頁：國家檔案館外觀（依 ewen 給的照片簡化成像素）：白色方塊大樓＋紅粉像素波浪窗格、右側深色玻璃樓、前方白色平頂玻璃大廳、紅色基座 */
  const gy=Math.min(h-6,Math.max(Math.floor(h*.35),Math.floor(h*(env.gy||.6))));const night=env.ph==='night'||env.ph==='twi';
  sky(c,0,0,w,gy,env);
  for(let i=0;i<Math.ceil(w/9);i++){const bw=6+Math.floor(rnd(i+40)*6),bh=Math.floor(gy*(.15+rnd(i+60)*.25));c.fillStyle=night?'#2a3050':'#9fb2c4';c.fillRect(i*9-2,gy-bh,bw,bh)}
  const top=Math.max(3,Math.floor(gy*.08)),cx=Math.floor(w*.04),cw=Math.max(24,Math.floor(w*.33)),sw=Math.max(3,Math.floor(w*.05));
  /* 右邊深色玻璃樓 */
  const tx=cx+cw+sw-1,tw=Math.max(8,Math.floor(w*.13)),tt=top+Math.floor((gy-top)*.18);
  c.fillStyle='#1b1714';c.fillRect(tx-1,tt-1,tw+2,gy-tt+1);c.fillStyle=night?'#262d45':'#4a5870';c.fillRect(tx,tt,tw,gy-tt);
  c.fillStyle=night?'#39415e':'#6f80a0';for(let x=tx+1;x<tx+tw;x+=3)c.fillRect(x,tt,1,gy-tt);
  if(night){c.fillStyle='#f3d98a';for(let y=tt+3;y<gy-6;y+=4)for(let x=tx+2;x<tx+tw-1;x+=3)if(rnd(x*3+y)>.7)c.fillRect(x,y,1,2)}
  /* 白色方塊＋像素波浪 */
  c.fillStyle='#1b1714';c.fillRect(cx-1,top-1,cw+sw+2,gy-top+1);
  const H=gy-top,cell=3;
  const col=(x,y,side)=>{const t=(y-top)/H+Math.sin((x-cx)*.09+1.2)*.06+Math.sin((x-cx)*.031)*.05;
    let k;if(t<.3)k=0;else if(t<.36)k=1;else if(t<.44)k=2;else if(t<.5)k=3;else if(t<.56)k=1;else if(t<.62)k=0;else if(t<.7)k=2;else if(t<.8)k=3;else k=4;
    const pal=[['#f4f4f2','#e2e4e6'],['#f4c3c3','#e9aeb0'],['#e9817c','#de6f6c'],['#d6463a','#c63b30'],['#b8322a','#a82c25']][k];return pal[side?1:0]};
  for(let y=top;y<gy;y++)for(let x=cx;x<cx+cw+sw;x++){const side=x>=cx+cw;c.fillStyle=col(x,y,side);c.fillRect(x,y,1,1)}
  c.fillStyle='rgba(0,0,0,.16)';for(let y=top+1;y<gy;y+=cell)c.fillRect(cx,y,cw+sw,1);for(let x=cx+1;x<cx+cw+sw;x+=cell)c.fillRect(x,top,1,H);
  c.fillStyle='rgba(0,0,0,.12)';c.fillRect(cx+cw,top,sw,H);c.fillStyle='#1b1714';c.fillRect(cx+cw,top,1,H);
  c.fillStyle='#2e3a52';for(let x=cx+2;x<cx+cw-2;x+=cell*2)c.fillRect(x,top+2,2,2);
  if(night){c.fillStyle='rgba(18,16,48,.38)';c.fillRect(cx,top,cw+sw,H);c.fillStyle='#fff1a8';for(let y=top+3;y<gy;y+=cell)for(let x=cx+2;x<cx+cw+sw;x+=cell)if(rnd(x*7+y*13)>.86)c.fillRect(x-1,y-1,2,2)}
  /* 前方白色平頂玻璃大廳＋紅色基座＋階梯 */
  const px=Math.max(0,Math.floor(w*.02)),pw=Math.min(w-px,Math.floor(w*.8)),ph=Math.max(9,Math.floor((gy-top)*.26)),py=gy-ph;
  c.fillStyle=night?'#f3d98a':'#a9c3d4';c.fillRect(px,py+2,pw,ph-5);
  if(!night){c.fillStyle='rgba(255,255,255,.35)';for(let x=px+2;x<px+pw;x+=7)c.fillRect(x,py+2,2,ph-5)}
  c.fillStyle='#f6f6f4';for(let x=px+1;x<px+pw;x+=6)c.fillRect(x,py+2,1,ph-5);
  c.fillStyle='#1b1714';c.fillRect(px-1,py-1,pw+2,4);c.fillStyle='#f4f4f2';c.fillRect(px-1,py,pw+2,2);c.fillStyle='#b9bdc0';c.fillRect(px-1,py+2,pw+2,1);
  c.fillStyle='#c8412f';c.fillRect(px,gy-3,pw,3);c.fillStyle='#9e2f22';c.fillRect(px,gy-3,pw,1);
  c.fillStyle='#e9e6df';for(let i=0;i<4;i++)c.fillRect(px+2+i,gy-3-i,7,1);
  c.fillStyle='#1b1714';c.fillRect(Math.floor(px+pw*.55),gy-3,3,1);
  /* 地面、樹 */
  c.fillStyle='#4f8a3c';c.fillRect(0,gy,w,h-gy);c.fillStyle='#c8c1b0';c.fillRect(0,gy+1,w,h-gy-1);c.fillStyle='#bdb5a3';for(let y=gy+3;y<h;y+=8){c.fillRect(0,y,w,1);for(let x=((y-gy)/8%2)*6;x<w;x+=12)c.fillRect(x,y,1,8)}
  const tree=(x,s)=>{c.fillStyle='#5b3a1a';c.fillRect(x+3*s,gy-6*s,2,6*s+1);c.fillStyle='#2f6a34';c.fillRect(x,gy-15*s,8*s,10*s);c.fillStyle='#4f9a52';c.fillRect(x+s,gy-17*s,5*s,5*s);c.fillRect(x-s,gy-12*s,3*s,4*s)};
  tree(Math.min(w-10,px+pw-2),1);tree(Math.min(w-8,px+pw+7),1);tree(Math.floor(w*.93),1);
  if(night){c.fillStyle='rgba(20,18,50,.18)';c.fillRect(0,gy,w,h-gy)}},
gate(c,w,h,env){PAINT.title(c,w,h,Object.assign({},env,{gy:.8}))},
mapbg(c,w,h,env){PAINT.title(c,w,h,Object.assign({},env,{gy:.9}));c.fillStyle='rgba(243,234,211,.72)';c.fillRect(0,0,w,h)},
endgate(c,w,h,env){PAINT.title(c,w,h,env);const conf=['#f4e64b','#d2392b','#7fb6e0','#6fb06f','#f2a7b8'];for(let i=0;i<Math.floor(w/2);i++){c.fillStyle=conf[i%5];c.fillRect(Math.floor((rnd(i)*w+Math.sin(env.f/3+i)*2+w)%w),Math.floor((rnd(i+3)*h+env.f*(.6+rnd(i)*.6))%h),1,2)}},
hall(c,w,h,env){const fy=Math.floor(h*.74);c.fillStyle='#efe3c4';c.fillRect(0,0,w,fy);c.fillStyle='#e4d4ad';for(let x=0;x<w;x+=10)c.fillRect(x,0,1,fy);
  const ww=Math.max(14,Math.floor(w*.16)),wh=Math.floor(fy*.58),wy=Math.floor(fy*.12);win(c,Math.floor(w*.08),wy,ww,wh,env);win(c,w-Math.floor(w*.08)-ww,wy,ww,wh,env);
  const bx=Math.floor(w/2)-9;c.fillStyle='#1b1714';c.fillRect(bx-1,2,20,Math.floor(fy*.42)+2);c.fillStyle='#d2392b';c.fillRect(bx,3,18,Math.floor(fy*.42));c.fillStyle='#f4e64b';c.fillRect(bx,3+Math.floor(fy*.42)-4,18,2);c.drawImage(propImg('star'),bx+3,6);
  c.fillStyle='#c9a56a';c.fillRect(0,fy-5,w,5);c.fillStyle='#a07a3a';c.fillRect(0,fy-5,w,1);floor(c,w,h,fy,'#d9c79c','#c7b384');plant(c,Math.floor(w*.08)+ww+4,fy);plant(c,w-Math.floor(w*.08)-ww-10,fy);light(c,w,h,env)},
box1(c,w,h,env){const fy=Math.floor(h*.74);c.fillStyle='#e6ebee';c.fillRect(0,0,w,fy);c.fillStyle='#d3dbe0';c.fillRect(0,fy-8,w,8);
  const ww=Math.max(16,Math.floor(w*.2)),wh=Math.floor(fy*.5);win(c,Math.floor(w*.06),Math.floor(fy*.12),ww,wh,env,'#555');
  const dw=Math.max(20,Math.floor(w*.24)),dx=w-dw-Math.floor(w*.05),dy=Math.floor(fy*.18);c.fillStyle='#555';c.fillRect(dx-1,dy-1,dw+2,fy-dy+1);sky(c,dx,dy,dw,fy-dy,env);
  c.fillStyle='#9aa3a8';const shut=Math.floor((fy-dy)*.45);c.fillRect(dx,dy,dw,shut);c.fillStyle='#7d868b';for(let y=dy+1;y<dy+shut;y+=2)c.fillRect(dx,y,dw,1);
  c.fillStyle='#f4e64b';for(let x=dx;x<dx+dw;x+=4)c.fillRect(x,fy-1,2,1);
  floor(c,w,h,fy,'#b9c1c6','#aeb6bb',8);boxes(c,Math.floor(w*.06),fy-6,4,['#a0673a','#c9a56a']);boxes(c,Math.floor(w*.06)+3,fy-12,3,['#c9a56a','#a0673a']);boxes(c,Math.floor(w*.06)+7,fy-18,1,['#a0673a']);
  c.drawImage(propImg('cart'),dx-16,fy-11);light(c,w,h,env)},
box2(c,w,h,env){const fy=Math.floor(h*.76);c.fillStyle='#cfd6da';c.fillRect(0,0,w,fy);c.fillStyle='#b7c0c5';c.fillRect(0,0,w,3);
  c.fillStyle='#f6f7f2';for(let x=6;x<w;x+=Math.max(18,Math.floor(w/5)))c.fillRect(x,3,10,1);
  const n=Math.max(3,Math.floor(w/22)),sw=Math.floor((w-8)/n);for(let i=0;i<n;i++){const x=4+i*sw;c.fillStyle='#7d868b';c.fillRect(x,8,sw-2,fy-8);c.fillStyle='#9aa3a8';c.fillRect(x+1,9,sw-4,fy-10);
    for(let y=12;y<fy-4;y+=7){c.fillStyle='#6b7479';c.fillRect(x+1,y+5,sw-4,1);for(let b=x+2;b<x+sw-4;b+=4){c.fillStyle=(b+y)%3?'#c9a56a':'#a0673a';c.fillRect(b,y,3,5)}}
    c.fillStyle='#2f5fb0';c.fillRect(x+Math.floor(sw/2)-2,fy-6,3,2)}
  const px=Math.floor(w*.5)-10;c.fillStyle='#1b1714';c.fillRect(px-1,10,22,14);c.fillStyle='#0f2a1a';c.fillRect(px,11,20,12);
  const k=env.k,ic=k==='rain'?'rain':k==='storm'?'storm':k==='cloud'||k==='fog'?'cloud':env.ph==='night'?'moon':'sun';const ii=propImg(ic);c.drawImage(ii,0,0,12,12,px+1,12,10,10);
  c.fillStyle='#6fef8f';c.fillRect(px+12,13,6,1);c.fillRect(px+12,16,4,1);c.fillRect(px+12,19,6,1);
  floor(c,w,h,fy,'#9aa3a8','#8d969b',8);c.fillStyle='#f4e64b';c.fillRect(0,fy,w,1);
  const a=env.ph==='night'?.12:0;if(a){c.fillStyle=`rgba(20,18,50,${a})`;c.fillRect(0,0,w,h)}},
box3(c,w,h,env){const fy=Math.floor(h*.74);c.fillStyle='#f2ede1';c.fillRect(0,0,w,fy);
  const ww=Math.max(18,Math.floor(w*.26)),wh=Math.floor(fy*.55);win(c,Math.floor(w*.08),Math.floor(fy*.1),ww,wh,env,'#7d868b');
  const pw=Math.max(18,Math.floor(w*.24)),px=w-pw-Math.floor(w*.06),py=Math.floor(fy*.12),ph=Math.floor(fy*.45);c.fillStyle='#c9a56a';c.fillRect(px,py,pw,ph);c.fillStyle='#a07a3a';
  for(let y=py+2;y<py+ph;y+=3)for(let x=px+2;x<px+pw;x+=3)c.fillRect(x,y,1,1);
  [['brush',0],['paste',13],['needle',26]].forEach(([n,o])=>{if(o+12<pw)c.drawImage(propImg(n),px+2+o,py+Math.floor((ph-12)/2))});
  const ty=fy-7;c.fillStyle='#5b3a1a';c.fillRect(0,ty,w,3);c.fillStyle='#3e7d3e';c.fillRect(Math.floor(w*.15),ty-1,Math.floor(w*.7),2);c.fillStyle='#6fb06f';for(let x=Math.floor(w*.15);x<Math.floor(w*.85);x+=4)c.fillRect(x,ty-1,1,1);
  c.fillStyle='#1b1714';const lx=Math.floor(w*.78);c.fillRect(lx,ty-14,1,13);c.fillRect(lx-6,ty-14,7,1);c.fillStyle='#d2392b';c.fillRect(lx-8,ty-14,4,3);
  if(env.ph==='night'||env.ph==='twi'){c.fillStyle='rgba(255,240,170,.25)';c.fillRect(lx-12,ty-11,12,10)}
  c.fillStyle='#5b3a1a';c.fillRect(Math.floor(w*.12),ty+3,2,fy-ty-3);c.fillRect(Math.floor(w*.86),ty+3,2,fy-ty-3);
  floor(c,w,h,fy,'#c99a62','#b88a55',6);light(c,w,h,env)},
box4(c,w,h,env){const fy=Math.floor(h*.74);c.fillStyle='#e9e0cc';c.fillRect(0,0,w,fy);
  const sh=(x,sw)=>{c.fillStyle='#5b3a1a';c.fillRect(x,4,sw,fy-4);for(let y=7;y<fy-3;y+=8){c.fillStyle='#3d2610';c.fillRect(x+1,y+6,sw-2,1);for(let b=x+1;b<x+sw-1;b+=2){c.fillStyle=['#d2392b','#2f5fb0','#3e7d3e','#e0a82e','#7a4fb0','#f3ead3'][(b*7+y)%6];c.fillRect(b,y+1+((b+y)%3===0?1:0),1,5-((b+y)%3===0?1:0))}}};
  const sw=Math.max(14,Math.floor(w*.2));sh(2,sw);sh(w-sw-2,sw);
  const ww=Math.max(18,Math.floor(w*.34)),wh=Math.floor(fy*.62);win(c,Math.floor((w-ww)/2),Math.floor(fy*.08),ww,wh,env,'#5b3a1a');
  c.fillStyle='#3e7d3e';c.fillRect(Math.floor(w/2)-1,fy-9,3,2);c.fillStyle='#f4e64b';c.fillRect(Math.floor(w/2),fy-7,1,1);
  c.fillStyle='#8a5a2a';c.fillRect(Math.floor(w*.25),fy-6,Math.floor(w*.5),2);
  floor(c,w,h,fy,'#7a3a3a','#6d3232',6);light(c,w,h,env)},
final(c,w,h,env){const fy=Math.floor(h*.74);c.fillStyle='#2a1d45';c.fillRect(0,0,w,fy);
  const ww=Math.max(18,Math.floor(w*.3)),wh=Math.floor(fy*.55);win(c,Math.floor((w-ww)/2),Math.floor(fy*.12),ww,wh,env,'#e0a82e');
  const cw=Math.max(10,Math.floor(w*.18));for(const s of [0,1]){const x0=s?w-cw:0;for(let x=0;x<cw;x++){c.fillStyle=(x%4<2)?'#d2392b':'#8e2018';c.fillRect(x0+x,0,1,fy+2)}}
  c.fillStyle='#8e2018';c.fillRect(0,0,w,5);c.fillStyle='#e0a82e';c.fillRect(0,5,w,1);
  c.globalAlpha=.18;c.fillStyle='#fff7c0';for(const sx of [.3,.7]){const x=Math.floor(w*sx);for(let y=6;y<h;y++){const s=Math.floor((y-6)*.35);c.fillRect(x-s,y,s*2+2,1)}}c.globalAlpha=1;
  floor(c,w,h,fy,'#5b3a1a','#4a2e14',6);c.fillStyle='#e0a82e';c.fillRect(0,fy,w,1);
  const conf=['#f4e64b','#d2392b','#7fb6e0','#6fb06f','#f2a7b8'];for(let i=0;i<Math.floor(w/3);i++){c.fillStyle=conf[i%5];c.fillRect(Math.floor((rnd(i)*w+Math.sin(env.f/3+i)*2+w)%w),Math.floor((rnd(i+3)*h+env.f*(.6+rnd(i)*.6))%fy),1,1)}}
};
const all=new Set();
function pad(n){return String(n).padStart(2,'0')}
const WK='日一二三四五六';
class Scene{constructor(host,opt={}){this.host=host;this.key='hall';this.f=0;
    this.cv=document.createElement('canvas');this.cv.className='scnbg';this.cv.setAttribute('aria-hidden','true');host.prepend(this.cv);
    this.pics=document.createElement('div');this.pics.className='pics';this.pics.setAttribute('aria-hidden','true');host.appendChild(this.pics);
    this.hud=document.createElement('div');this.hud.className='scnhud';host.appendChild(this.hud);this.opt=opt;
    all.add(this);if(window.ResizeObserver)new ResizeObserver(()=>this.paint(true)).observe(host);}
  set(key){if(!PAINT[key])key='hall';if(key!==this.key){this.key=key}this.paint(true);weather(this.opt.noAsk?null:toastFn,!!this.opt.noAsk)}
  visible(){return this.host.offsetParent!==null}
  env(){const d=new Date();let gy=null;try{gy=this.opt.ground?this.opt.ground():null}catch(e){}return {d,ph:phase(d),k:kind(WX.code),f:this.f,gy}}
  paint(force){if(!this.visible()&&!force)return;const r=this.host.getBoundingClientRect();const w=Math.max(40,Math.ceil(r.width/4)),h=Math.max(20,Math.ceil(r.height/4));
    if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}const c=this.cv.getContext('2d');c.imageSmoothingEnabled=false;
    const e=this.env();PAINT[this.key](c,w,h,e);this.hudText(e)}
  hudText(e){const d=e.d;const date=`${d.getFullYear()-1911}.${pad(d.getMonth()+1)}.${pad(d.getDate())}（${WK[d.getDay()]}）`,tm=`${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const s=`${date} ${tm}`+(WX.temp!=null?` ${Math.round(WX.temp)}°`:'')+(WX.temp!=null&&WX.place?` ${WX.place}`:'');if(this._h===s+e.k+e.ph)return;this._h=s+e.k+e.ph;
    this.hud.innerHTML='';const ic=e.k==='rain'?'rain':e.k==='storm'?'storm':e.k==='snow'?'snow':e.k==='fog'?'fog':e.k==='cloud'||e.k==='part'?'cloud':(e.ph==='night'||e.ph==='twi')?'moon':'sun';
    const t1=document.createElement('span');t1.textContent=date+' '+tm;this.hud.appendChild(t1);this.hud.appendChild(prop(ic,14));
    if(WX.temp!=null){const t2=document.createElement('span');t2.textContent=Math.round(WX.temp)+'°'+(WX.place?' '+WX.place:'');this.hud.appendChild(t2)}
    this.hud.setAttribute('aria-label',`民國${date} ${tm}`+(WX.temp!=null?`，${WX.place||'你那裡'} ${Math.round(WX.temp)} 度`:''))}
  show(items){render(this.pics,items,this.opt.size&&this.opt.size())}
  pic(str){this.show(parse(str))}
  text(t,pre){const it=fromText(t);this.show(pre?[...parse(pre),...it]:it)}
  clear(){this.pics.innerHTML=''}
  attach(host){if(this.cv.parentNode!==host){host.prepend(this.cv);host.appendChild(this.pics);host.appendChild(this.hud)}}}
let toastFn=null;
/* 動畫：只有雲、雨、雪、彩帶會動；每秒 8 格，畫面看不到時不畫 */
setInterval(()=>{if(RM.matches||document.hidden)return;for(const s of all){if(!s.visible())continue;const k=kind(WX.code);if(k==='clear'&&s.key!=='final'&&s.key!=='endgate')continue;s.f++;s.paint()}},125);
setInterval(()=>{for(const s of all)if(s.visible())s.paint();if(WX.t&&Date.now()-WX.t>30*60e3)weather(null,true)},20000);
window.SCN={Scene,prop,parse,fromText,render,PROPS,WX,setToast:f=>toastFn=f,_kind:kind,_phase:phase,_paint:PAINT,_propImg:propImg};
})();
