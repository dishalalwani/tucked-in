/* the little world around each card: things that hang, things that grow, things that fall */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f,r2)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r2||r}" fill="${f}"/>`,R=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const leaf=(x,y,r,c,s=1)=>P('M0 0C10-14 30-14 40 0 30 10 10 10 0 0Z',c,`transform="translate(${x} ${y}) rotate(${r}) scale(${s})"`);
const flame=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${O(0,-14,30,'#ffdf9a40')}${O(0,-14,18,'#ffdf9a55')}<g class="fk">${P('M0-34C9-22 12-15 12-9A12 12 0 0 1-12-9C-12-16-5-20 0-34Z','#ffb347')}${P('M0-20C4-14 6-11 6-7A6 6 0 0 1-6-7C-6-11-3-13 0-20Z','#fff3c4')}</g></g>`;
const bloom=(x,y,s,a,b,c='#f4cf7a')=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,1,2,3,4,5].map(i=>O(+(Math.cos(i*1.047)*14).toFixed(1),+(Math.sin(i*1.047)*14).toFixed(1),12,i%2?a:b)).join('')}${O(0,0,8,c)}</g>`;
const rosy=(x,y,s,a,b,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,1,2,3,4].map(i=>O(+(Math.cos(i*1.257-1.57)*13).toFixed(1),+(Math.sin(i*1.257-1.57)*13).toFixed(1),14,i%2?a:b)).join('')}${O(0,0,14,c)}${L('M0 0q5-4 6 2t-7 6-9-9 11-11 12 10','#ffffff99',2)}</g>`;
const mari=(x,y,r,c)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4,5,6,7].map(i=>O(+(Math.cos(i*.785)*r*.62).toFixed(1),+(Math.sin(i*.785)*r*.62).toFixed(1),r*.45,c)).join('')}${O(0,0,r*.62,c)}${O(0,0,r*.34,'#ffffff40')}</g>`;
const G1='#7d9a63',G2='#5f7d4a';
/* grows from the ground: [width,height,scale,drawing] */
const EL={
 balloon:c=>[90,230,1.5,L('M45 106q-10 38 4 66t-4 58','#00000030',2)+P('M45 100l-7 10h14Z',c)+O(45,54,37,c,47)+O(31,36,8,'#ffffff88',14)],
 cupcake:c=>[110,120,.72,P('M20 66h70L80 116H30Z',c)+L('M38 70l5 42M55 70v42M72 70l-5 42','#ffffff66',3)+P('M12 68c-6-18 10-24 14-22 0-18 16-22 24-16 6-16 30-8 28 8 14-2 24 14 18 30Z','#fffaf3')+O(55,18,9,'#cf2340')+face(55,88,.9,'M-6 4q6 6 12 0','#4a1526')],
 present:(a,b)=>[110,110,.72,R(14,42,82,64,6,a)+R(8,28,94,22,5,a)+R(48,28,14,78,0,b)+L('M55 28C30 30 28 6 42 8q10 2 13 20C58 10 60 8 68 8c14-2 12 22-13 20Z',b,6)],
 tulip:(a,b)=>[80,190,1.05,L('M40 60q4 70 0 130',G2,5)+leaf(40,180,-120,G1,1.7)+leaf(40,186,-58,G1,1.5)+P('M16 62C6 36 14 20 20 12c10 8 16 20 20 36 4-16 10-28 20-36 6 8 14 24 4 50q-24 24-48 0Z',a)+P('M40 14c14 16 17 38 11 56q-11 7-22 0C23 52 26 30 40 14Z',b)],
 rose:(a,b,c)=>[90,190,1,L('M45 50q-6 70 0 140',G2,5)+leaf(43,120,-30,G1,1)+leaf(43,146,-150,G1,1)+rosy(45,42,1.35,a,b,c)],
 daisy:(p,c)=>[90,170,.9,L('M45 48q6 60 0 122',G2,4)+leaf(46,130,-35,G1,.9)+leaf(46,146,-145,G1,.9)+[0,1,2,3,4,5,6,7,8,9].map(i=>`<ellipse cx="45" cy="18" rx="8" ry="19" fill="${p}" transform="rotate(${i*36} 45 42)"/>`).join('')+O(45,42,12,c)],
 sprig:(c,b)=>[80,150,.85,L('M40 150Q36 80 44 10',c,3)+[30,54,78,102].map((y,i)=>leaf(41,y+14,-34,c,.75)+leaf(41,y+24,-146,c,.75)).join('')+(b?O(62,24,6,b)+O(20,46,6,b)+O(46,8,6,b):'')],
 hflower:(a)=>[70,170,1,L('M35 48q5 60 0 122',G2,4)+leaf(36,120,-35,G1,1)+leaf(36,140,-145,G1,1)+heart(35,34,1.05,a)],
 candle:(c,h=100)=>[70,h+60,.8,R(17,52,36,h+8,5,c)+R(22,56,6,h-4,3,'#ffffff66')+P(`M17 58q9 14 14 2t12 6 10-8v-6H17Z`,'#ffffff77')+L('M35 52v-8','#4a2a22',3)+flame(35,44)],
 diya:()=>[110,80,.55,P('M8 40q47 16 94 0-6 34-47 36Q14 74 8 40Z','#b5562f')+O(55,41,47,'#d9793f',8)+[26,45,64,83].map(x=>O(x,60,4,'#f7cf7a')).join('')+flame(55,38,.95)],
 fir:(a,b,sn)=>[130,200,1.25,R(56,170,18,30,3,'#7a5138')+[[104,178,62],[60,130,50],[12,80,38]].map(([t,bo,w],i)=>P(`M65 ${t} ${65+w} ${bo}Q65 ${bo+14} ${65-w} ${bo}Z`,i%2?b:a)+(sn?P(`M65 ${t} ${65+w*.5} ${t+(bo-t)*.5}q-${w*.17} 12-${w*.34} 0-${w*.16} 12-${w*.32} 0-${w*.17} 12-${w*.34} 0Z`,'#ffffffee'):'')).join('')],
 snowman:()=>[120,180,.95,O(60,136,44,'#fff')+O(60,136,44,'#cfe0e833')+O(60,70,32,'#fff')+R(30,34,60,9,4,'#33262a')+R(40,4,40,34,4,'#33262a')+R(40,26,40,8,0,'#b3202f')+P('M30 92q30 18 60 0l3 13q-33 18-66 0Z','#b3202f')+R(74,98,14,36,4,'#b3202f')+face(60,66,1.05,'M-8 9q8 6 16 0','#33262a')+P('M60 70l22 5-22 4Z','#ef8a3c')+O(60,124,4,'#33262a')+O(60,142,4,'#33262a')+L('M18 118-2 98M102 118l20-22','#7a5138',4)],
 cane:()=>[80,170,.95,L('M28 164V50a22 22 0 0 1 44 0v14','#fff',17)+`<path d="M28 164V50a22 22 0 0 1 44 0v14" fill="none" stroke="#c22a38" stroke-width="17" stroke-dasharray="13 13"/>`],
 house:(w,r)=>[120,130,.8,R(18,56,84,74,3,w)+P('M8 60 60 16l52 44Z',r)+R(82,20,12,28,2,r)+R(34,74,20,20,2,'#ffdf8f')+R(66,74,20,20,2,'#ffdf8f')+P('M50 130v-22a10 10 0 0 1 20 0v22Z',r)],
 tower:(c,h=170)=>[70,h,1,R(6,14,58,h,3,c)+R(30,0,10,20,2,c)+Array.from({length:Math.floor((h-34)/22)},(_,j)=>[16,32,48].map((x,i)=>R(x,28+j*22,8,11,1,(i*3+j*5)%4?'#ffdf8f':'#ffffff22')).join('')).join('')],
 flute:()=>[80,180,1.05,P('M22 10h36q4 60-18 74Q18 70 22 10Z','#ffffff40','stroke="#ffffffb0" stroke-width="2"')+P('M22.500 32h35q0 42-17.500 50-17.500-8-17.500-50Z','#f3cf7d')+O(34,50,3,'#fff9')+O(46,62,2.5,'#fff9')+O(42,42,2.500,'#fff9')+L('M40 84v80M20 172q20-14 40 0','#ffffffc0',4)],
 books:()=>[140,110,.62,R(10,82,120,24,4,'#7c3b33')+R(20,86,8,16,1,'#e8cf9b')+R(20,58,104,24,4,'#2f5270')+R(104,62,8,16,1,'#e8cf9b')+R(14,34,112,24,4,'#c9a063')+R(30,38,8,16,1,'#fff8')+R(46,10,44,24,5,'#fff')+L('M90 16q16 0 14 8t-14 6','#fff',5)+L('M60 2q-4-6 0-12M74 2q-4-6 0-12','#ffffffaa',3)],
 plant:(p)=>[110,170,1,[[-60,1.7],[-90,2],[-120,1.7],[-35,1.4],[-145,1.4]].map(([r,s])=>leaf(55,124,r,s>1.6?G2:G1,s)).join('')+P('M26 118h58l-8 50H34Z',p)+R(22,110,66,14,4,p)],
 ball:()=>[100,100,.5,O(50,54,44,'#fff')+P('M50 36l17 13-6 20H39l-6-20Z','#22333f')+L('M50 36V12M67 49l24-8M61 69l14 22M39 69 25 91M33 49 9 41','#22333f',4)],
 record:()=>[120,120,.68,O(60,60,56,'#20272e')+[46,37,28].map(r=>`<circle cx="60" cy="60" r="${r}" fill="none" stroke="#ffffff22" stroke-width="2"/>`).join('')+O(60,60,18,'#c9a063')+O(60,60,4,'#fff')],
 mug:(c)=>[130,120,.62,L('M96 50c28-8 28 42-4 40',c,11)+P('M14 34h84c0 50-6 82-20 84H34C20 116 14 84 14 34Z',c)+O(56,34,42,'#f7e7dc',10)+O(56,35,36,'#5d3324',7)+heart(56,76,.55,'#fff')+L('M42 18q-6-8 0-16M66 18q-6-8 0-16','#ffffffcc',4)],
 bottle:(c)=>[110,160,.9,R(42,4,26,16,4,'#fff')+R(38,16,34,24,6,c)+R(14,34,82,122,26,c)+Array.from({length:4},(_,i)=>L(`M28 ${66+i*20}h54`,'#ffffff40',5)).join('')+heart(55,98,1,'#fff')],
 choco:()=>[100,130,.72,R(16,6,68,80,4,'#5d3324')+[0,1].map(i=>[0,1].map(j=>R(22+i*30,12+j*28,26,24,3,'#744534')).join('')).join('')+P('M10 62l10 6 10-6 10 6 10-6 10 6 10-6 10 6 10-6v68H10Z','#d9a08a')+heart(50,98,.6,'#fff')],
 camera:()=>[140,110,.66,R(8,28,124,78,12,'#4b3a35')+R(8,46,124,26,0,'#c98b66')+R(44,12,52,22,6,'#4b3a35')+O(70,66,29,'#f5eadd')+O(70,66,22,'#2c2526')+O(63,58,7,'#ffffff55')+O(114,40,5,'#f3cf7d')],
 film:()=>[90,120,.66,R(18,16,54,96,6,'#3d302c')+R(26,34,38,60,2,'#e3b48d')+R(32,4,26,14,3,'#8a7a70')+heart(45,62,.55,'#fff')],
 pillar:()=>[110,230,1.45,R(38,84,34,132,2,'#fffdf7')+L('M46 90v120M55 90v120M64 90v120','#e6d6b8',2)+R(28,214,54,14,3,'#efe0c2')+R(30,74,50,14,3,'#efe0c2')+rosy(35,52,1,'#e58a9a','#d56d82','#b84560')+rosy(74,54,1,'#fff','#ffeef0','#f3c9d0')+rosy(55,32,1.1,'#fff','#ffe6ea','#f0b5c0')+leaf(24,66,150,G1,.8)+leaf(84,66,30,G1,.8)+leaf(55,74,80,G2,.8)],
 gate:()=>[120,170,1,P('M10 170V80q0-10 8-12 12-30 42-56 30 26 42 56 8 2 8 12v90Z','#e2ae55')+P('M30 170v-68q4-30 30-46 26 16 30 46v68Z','#8a2332')+O(60,10,5,'#d8a748')+L('M18 80q42-14 84 0','#d8a748',4)],
 mush:(c)=>[80,80,.42,P('M30 42h20l5 36H25Z','#fff6ea')+P('M4 46Q8 6 40 6t36 40Q40 56 4 46Z',c)+O(26,28,6,'#fff')+O(50,22,5,'#fff')+O(58,38,4,'#fff')]
};
/* hangs from above, on a thread */
const HG={
 heart:c=>[60,60,1,heart(30,30,1,c)], star:c=>[60,60,.8,P('M30 4l8 17 18 2-13 13 3 18-16-9-16 9 3-18L4 23l18-2Z',c)],
 snap:()=>[84,96,1.5,R(6,6,72,84,3,'#fff')+R(13,13,58,56,0,'var(--p2)')+heart(42,42,.6,'#fff')],
 ball:c=>[60,70,1,R(24,4,12,10,3,'#dfc49b')+O(30,38,24,c)+O(22,29,5,'#ffffff99',8)+L('M8 42q22 10 44 0','#ffffff80',3)],
 bell:()=>[70,76,1,P('M35 8q22 4 22 34 0 12 8 18H5q8-6 8-18Q13 12 35 8Z','#dcb264')+O(35,64,7,'#b98d41')+O(26,28,4,'#fff9',10)],
 cloud:()=>[150,96,1.7,O(46,58,30,'#fff')+O(80,42,36,'#fff')+O(112,60,26,'#fff')+R(30,56,96,30,15,'#fff')],
 moon:()=>[110,110,2,O(55,55,50,'#ffeebf33')+P('M70 14A44 44 0 1 0 96 74 36 36 0 0 1 70 14Z','#ffe9b0')+face(48,62,.8,'M-6 6q6 6 12 0','#7a6330')],
 lamp:c=>[90,60,1.1,P('M45 4q34 8 38 44H7Q11 12 45 4Z',c)+O(45,50,13,'#ffe6a8')+O(45,54,30,'#ffe6a833')],
 bulb:()=>[50,70,.9,R(18,4,14,14,3,'#8a6a4a')+O(25,38,18,'#ffe3a0',21)+O(25,38,24,'#ffe3a030',27)],
 tassel:(a,b)=>[40,150,2,[14,38,62,86,110].map((y,i)=>mari(20,y,13,i%2?a:b)).join('')+P('M20 120l-8 26h16Z','#6f8f4e')],
 vine:()=>[60,150,2,L('M30 0q14 40-2 76t6 70',G2,3)+[14,40,66,92,118].map((y,i)=>leaf(32,y,i%2?18:158,i%2?G1:G2,.7)).join('')+bloom(34,136,.5,'#fff','#ffe9dd')],
 wist:(a,b)=>[60,150,2,L('M30 0v40',G2,3)+leaf(30,16,30,G1,.7)+leaf(30,18,150,G1,.7)+[[20,40],[40,42],[30,54],[18,64],[42,66],[30,78],[22,90],[38,92],[30,106],[30,122]].map(([x,y],i)=>O(x,y,11-i*.6,i%2?a:b)).join('')],
 burst:c=>[140,140,2.300,`<g class="bang">${Array.from({length:14},(_,i)=>{const a=i*.4488,x=Math.cos(a),y=Math.sin(a);return L(`M${(70+x*20).toFixed(1)} ${(70+y*20).toFixed(1)}L${(70+x*50).toFixed(1)} ${(70+y*50).toFixed(1)}`,c,3)+O((70+x*61).toFixed(1),(70+y*61).toFixed(1),3.5,c)}).join('')}</g>`]
};
/* bands across the top, 220 wide */
const SW={
 bunting:c=>[90,L('M0 8Q110 52 220 8','#ffffff',3)+c.map((f,i)=>{const x=14+i*48,y=[16,27,27,16][i];return P(`M${x} ${y}h38l-19 38Z`,f)}).join('')],
 lights:c=>[84,L('M0 6Q110 58 220 6',c||'#5a3a35',2.5)+[[18,14],[55,26],[92,32],[128,32],[165,26],[202,14]].map(([x,y])=>O(x,y+16,16,'#ffe3a02e')+R(x-3,y-2,6,7,1,'#5a3a35')+O(x,y+13,7,'#ffd98a',9)).join('')],
 toran:()=>[96,L('M0 6h220','#5f7d4a',6)+Array.from({length:10},(_,i)=>mari(11+i*22,14,12,i%2?'#f2a62c':'#ef7e2b')).join('')+[0,1,2,3].map(i=>P(`M${27+i*55} 22q-14 26 0 56 14-30 0-56Z`,i%2?'#5f7d4a':'#7d9a63')).join('')],
 fir:()=>[88,L('M0 6Q110 50 220 6','#2a6b4a',12)+Array.from({length:23},(_,i)=>{const x=i*10,y=6+44*2*(x/220)*(1-x/220);return L(`M${x} ${y.toFixed(1)}l-7 16M${x} ${y.toFixed(1)}l6 17`,i%2?'#3f8a63':'#24603f',4)}).join('')+[[36,24],[84,34],[136,34],[184,24]].map(([x,y],i)=>O(x,y+8,9,i%2?'#dcb264':'#c22a38')+O(x-3,y+5,2.5,'#fff9')).join('')],
 roses:(a,b,c)=>[84,L('M0 6Q110 48 220 6',G2,5)+[[0,6],[36,20],[74,28],[110,30],[146,28],[184,20],[220,6]].map(([x,y],i)=>leaf(x,y+4,60,G1,.7)+leaf(x,y+4,120,G2,.7)+rosy(x,y,i%2?.72:.95,a,b,c)).join('')],
 hearts:c=>[80,L('M0 8Q110 48 220 8','#ffffffcc',2.5)+[[20,16],[64,30],[110,36],[156,30],[200,16]].map(([x,y],i)=>heart(x,y+10,.55,i%2?'#fff':c)).join('')],
 rope:()=>[60,L('M0 8Q110 44 220 8','#8b6a50',2.5)]
};
const FALL={petal:(c)=>box(20,20,P('M10 1q10 8 0 18Q0 9 10 1Z',c)),heart:c=>box(60,60,heart(30,30,1,c)),snow:()=>box(20,20,O(10,10,8,'#fff')),conf:c=>box(20,20,R(6,2,8,16,1,c)),star:c=>box(60,60,P('M30 4l8 17 18 2-13 13 3 18-16-9-16 9 3-18L4 23l18-2Z',c)),drop:()=>box(20,28,P('M10 2q9 13 9 17a9 8 0 0 1-18 0Q1 15 10 2Z','#8fb8d6')),leaf:c=>box(44,28,leaf(2,14,0,c)),dot:c=>box(20,20,O(10,10,6,c))};
/* l: light or dark page. c: background. g: ground. up: grows. hang: drops. band: top edge. fall: drifts */
const BUR=['#9a3a50','#6b1428','#460914'];
const THEME={
 birthday:{c:'#fff4ee,#ffdcdc',ink:'#4a1526',n:'#b02a50',p:['#f08fa0','#cf4a6a','#a02a4a'],g:'#f3aeb6',band:SW.bunting(['#cf4a6a','#f4b860','#7fb7c9','#f08fa0']),up:[EL.balloon('#e8718a'),EL.present('#7fb7c9','#fff'),EL.balloon('#f4b860'),EL.cupcake('#cf4a6a'),EL.balloon('#8cc3d2'),EL.present('#cf4a6a','#ffe3b0')],hang:[HG.star('#f4b860'),HG.heart('#e8718a')],fall:['conf','#cf4a6a','#f4b860','#7fb7c9']},
 anniversary:{c:'#fdf5ee,#f1d9d3',ink:'#3f1620',n:'#7a1a30',p:BUR,g:'#8d3449',band:SW.roses('#b34a62','#8e2b43','#6b1428'),up:[EL.rose('#c4627a','#a43d57','#7a1a30'),EL.candle('#fffaf2',90),EL.sprig(G1,'#fff'),EL.candle('#f3dfcf',50),EL.rose('#f6e3e0','#eccfce','#d9a5a8')],hang:[HG.bulb(),HG.heart('#8e2b43')],fall:['petal','#b34a62','#e3a9b2','#8e2b43']},
 apology:{c:'#d6e8f4,#fbf5e6',ink:'#24405a',n:'#345f82',p:['#8fb3cf','#5b88ab','#3b6587'],g:'#a9c48c',up:[EL.daisy('#fff','#f2b84b'),EL.sprig(G1),EL.tulip('#f4c257','#f8d88c'),EL.daisy('#dcebf5','#f2b84b'),EL.mush('#d98474')],hang:[HG.cloud()],fall:['drop','#8fb8d6']},
 proposal:{d:1,c:'#2a0f2e,#7a2b4b',ink:'#fff1e8',n:'#ffe3cf',b:'#f7d9b8',bt:'#4a1230',p:['#ec8fa4','#c24a68','#8c2747'],g:'#210a26',band:SW.lights('#c99a86'),up:[EL.candle('#fff3e4',110),EL.rose('#e98aa0','#c24a68','#8c2747'),EL.candle('#f3d9c9',50),EL.rose('#fff','#ffe3e6','#eeb4be'),EL.candle('#fff3e4',76)],hang:[HG.star('#f7d9b8'),HG.bulb()],fall:['petal','#e98aa0','#c24a68','#f6c9cf']},
 valentine:{c:'#ffe9ea,#ffbfc8',ink:'#5a0a1b',n:'#b3152f',p:['#f0606f','#cf2340','#960f28'],g:'#dc5a70',band:SW.hearts('#cf2340'),up:[EL.hflower('#cf2340'),EL.balloon('#e84a5f'),EL.tulip('#f0606f','#ffa3ad'),EL.hflower('#f58a98'),EL.balloon('#fff')],hang:[HG.heart('#cf2340'),HG.heart('#fff'),HG.heart('#f0606f')],fall:['heart','#cf2340','#fff','#f0606f']},
 love:{c:'#fdf3f6,#eedcee',ink:'#4a1f3c',n:'#93406f',p:['#dc9abf','#b9628f','#86386a'],g:'#b9c89c',up:[EL.rose('#eebad2','#dc9abf','#b9628f'),EL.sprig(G1,'#dc9abf'),EL.tulip('#c79ad8','#e2c5ec'),EL.daisy('#fff','#eec46a'),EL.rose('#fff','#fbe6ee','#eebad2')],hang:[HG.wist('#c9a4dd','#e3caee'),HG.wist('#e8b0cb','#f6d6e4'),HG.wist('#b98fd0','#d8bae6')],fall:['petal','#dc9abf','#c9a4dd','#fff']},
 thanks:{c:'#fafbf0,#dbe6c8',ink:'#33421f',n:'#4c6338',p:['#ec9f7d','#cc6b49','#9c4a30'],g:'#8fa971',up:[EL.daisy('#fff','#f2b84b'),EL.tulip('#ec9f7d','#f8c9ae'),EL.sprig(G2,'#f2b84b'),EL.mush('#cc6b49'),EL.daisy('#f8cf72','#9c6a30'),EL.rose('#f8c9ae','#ec9f7d','#cc6b49')],hang:[HG.vine()],fall:['leaf','#9db77e','#d9b45e','#cc8a5c']},
 miss:{d:1,c:'#111a3e,#4a4c8c',ink:'#eeeaff',n:'#fff0c4',b:'#ffe6a8',bt:'#1b2146',p:['#a9a5ea','#7670c4','#4d478f'],g:'#0d1330',up:[EL.house('#56599a','#2b2f63'),EL.fir('#262c5e','#2f3670'),EL.fir('#20264f','#2a3164'),EL.house('#6d6db2','#343872'),EL.fir('#2b3168','#363d7c')],hang:[HG.star('#ffe6a8'),HG.moon(),HG.star('#fff'),HG.star('#c9c6ff')],fall:['star','#ffe6a8','#fff']},
 period:{c:'#fff5ea,#f5d3bf',ink:'#4c231a',n:'#95452f',p:['#e29a82','#c0634b','#8f4030'],g:'#d08c74',band:SW.lights('#a9755f'),up:[EL.bottle('#d9705c'),EL.mug('#c0634b'),EL.choco(),EL.candle('#fff6ea',60),EL.mug('#8f6a86')],hang:[HG.heart('#d9705c'),HG.cloud()],fall:['heart','#d9705c','#fff','#eab39d']},
 him:{c:'#eef2f4,#c8d5dc',ink:'#1d3346',n:'#24405a',p:['#57799a','#345879','#1f3b55'],g:'#9a7450',up:[EL.plant('#c9a063'),EL.books(),EL.record(),EL.plant('#fff'),EL.ball(),EL.camera()],hang:[HG.lamp('#24405a'),HG.lamp('#c9a063')],fall:['star','#c9a063','#fff']},
 wedding:{c:'#fffbf2,#f6e2c4',ink:'#4a1a22',n:'#8a2332',p:['#c7566a','#97283f','#6a1428'],g:'#dcbc84',band:SW.toran(),up:[EL.pillar(),EL.diya(),EL.gate(),EL.diya(),EL.rose('#fff','#ffe6ea','#f0b5c0'),EL.diya()],hang:[HG.tassel('#f2a62c','#ef7e2b'),HG.bell(),HG.tassel('#fff3df','#f2a62c')],fall:['petal','#ef7e2b','#c7566a','#f2b84b']},
 newyear:{d:1,c:'#0b1030,#3a3474',ink:'#fff3d6',n:'#ffe2a0',b:'#f3cf85',bt:'#171a3c',p:['#7a75c4','#4a4596','#2b2766'],g:'#070a1e',up:[EL.tower('#1b2050',200),EL.flute(),EL.tower('#262c66',130),EL.tower('#1f2558',170),EL.flute(),EL.tower('#2a3070',110)],hang:[HG.burst('#ffd98a'),HG.burst('#ff9db0'),HG.star('#ffe2a0'),HG.burst('#a9d8ff')],fall:['conf','#ffd98a','#fff','#ff9db0']},
 christmas:{c:'#f7faf6,#cfe3da',ink:'#173d2e',n:'#a81f2e',p:['#d6505a','#a81f2e','#74121e'],k:['#4f9a72','#3a8059','#2a6846'],g:'#ffffff',band:SW.fir(),up:[EL.fir('#3f8a63','#327552',1),EL.snowman(),EL.present('#b3202f','#f3dca8'),EL.fir('#4f9a72','#3a8059',1),EL.cane(),EL.present('#2a6846','#fff')],hang:[HG.ball('#c22a38'),HG.bell(),HG.ball('#dcb264'),HG.ball('#3f8a63')],fall:['snow','#fff']},
 santa:{d:1,c:'#0f3527,#2c6b50',ink:'#fff6e8',n:'#ffe9c4',b:'#c22a38',bt:'#fff',p:['#e0606a','#c22a38','#861522'],g:'#f6fbf8',band:SW.lights('#dcb264'),up:[EL.present('#c22a38','#fff'),EL.cane(),EL.fir('#3f8a63','#327552',1),EL.present('#dcb264','#861522'),EL.cane(),EL.present('#fff','#c22a38')],hang:[HG.star('#dcb264'),HG.ball('#c22a38'),HG.ball('#fff')],fall:['snow','#fff']},
 recap:{c:'#fbf6ec,#e8d2b8',ink:'#442619',n:'#7c4430',p:['#c98b66','#a2623f','#6e3b2a'],g:'#b98f68',band:SW.rope(),up:[EL.camera(),EL.film(),EL.balloon('#c98b66'),EL.plant('#a2623f'),EL.film(),EL.balloon('#e6b86a')],hang:[HG.snap()],fall:['conf','#c98b66','#e6b86a','#fff']}
};
const world=document.createElement('div');world.id='world';world.setAttribute('aria-hidden','true');document.body.prepend(world);
let now='',wide=0;const rnd=i=>{const x=Math.sin(i*78.233+12.9)*43758.5453;return x-Math.floor(x)};
function dress(k){const t=THEME[k],W=innerWidth;if(now===k&&wide===W)return;const seen=now===k?+world.dataset.on:0;now=k;wide=W;const s=document.documentElement.style,c=t.c.split(',');
 for(const [a,b] of Object.entries({'--c1':c[0],'--c2':c[1],'--ink':t.ink,'--n':t.n,'--b':t.b||t.n,'--bt':t.bt||'#fff','--dim':t.d?t.ink+'cc':t.ink+'c8','--p1':t.p[0],'--p2':t.p[1],'--p3':t.p[2],'--k1':t.k?.[0]||'','--k2':t.k?.[1]||'','--k3':t.k?.[2]||''}))b?s.setProperty(a,b):s.removeProperty(a);
 const H=Math.min(innerHeight*.17,170),n=Math.max(6,Math.min(20,Math.round(W/68))),m=Math.max(4,Math.min(13,Math.round(W/100)));
 const put=(e,css,cls)=>{const [w,h,,b]=e;return `<span class="${cls}" style="${css}"><svg viewBox="0 0 ${w} ${h}">${b}</svg></span>`};
 let o='';
 if(t.band){const q=Math.ceil(W/220)+1;o+=`<div class="band">${`<svg width="220" height="${t.band[0]}" viewBox="0 0 220 ${t.band[0]}">${t.band[1]}</svg>`.repeat(q)}</div>`}
 for(let i=0;i<m;i++){const x=(i+.5)/m,e=t.hang[i%t.hang.length],z=Math.abs(2*x-1),h=H*.3*e[2]*(.8+rnd(i)*.35),str=(t.band?18:0)+H*(.05+.55*z*z)*(.6+rnd(i+9)*.6);o+=`<span class="hg" style="left:${(x*100).toFixed(1)}%;--s:${str.toFixed()}px;--h:${h.toFixed()}px;--w:${(h*e[0]/e[1]).toFixed()}px;--dl:${(rnd(i+3)*.7).toFixed(2)}s"><i></i><svg viewBox="0 0 ${e[0]} ${e[1]}">${e[3]}</svg></span>`}
 for(let i=0;i<n;i++){const x=(i+.5)/n,e=t.up[i%t.up.length],z=Math.abs(2*x-1),h=H*e[2]*(.62+.5*z)*(.88+rnd(i+20)*.24);o+=put(e,`left:${(x*100).toFixed(1)}%;height:${h.toFixed()}px;width:${(h*e[0]/e[1]).toFixed()}px;--dl:${(rnd(i+5)*.45).toFixed(2)}s;z-index:${i%2+1}`,`gr g${[0,2,1,4,3][i%5]}`)}
 o+=`<svg class="land" viewBox="0 0 400 40" preserveAspectRatio="none"><path fill="${t.g}" d="M0 22Q70 2 150 16T300 12 400 20V40H0Z"/></svg>`;
 const [kind,...cl]=t.fall;for(let i=0;i<Math.min(26,12+W/90);i++)o+=`<span class="fa" style="left:${(rnd(i+40)*100).toFixed(1)}%;width:${(8+rnd(i+50)*(kind==='heart'||kind==='star'?14:9)).toFixed()}px;--t:${(9+rnd(i+60)*9).toFixed(1)}s;--dl:-${(rnd(i+70)*18).toFixed(1)}s;--dx:${(rnd(i+80)*120-60).toFixed()}px">${FALL[kind](cl[i%cl.length])}</span>`;
 world.innerHTML=o;world.dataset.on=0;requestAnimationFrame(()=>requestAnimationFrame(()=>grow(Math.max(seen,1))))}
/* 1 on the cover, 2 when opened, then one more with every note */
function grow(k){k=Math.max(k,+world.dataset.on||0);world.dataset.on=k;for(let i=0;i<k;i++)$$('.g'+i,world).forEach(e=>e.classList.add('on'));$$('.hg,.band',world).forEach(e=>e.classList.add('on'))}
function toss(n,y=50){if(still)return;const [kind,...cl]=THEME[now].fall;let h='';for(let i=0;i<n;i++){const a=-Math.PI*(i+.5)/n,r=150+rnd(i)*190;h+=`<span class="to" style="top:${y}%;--x:${(Math.cos(a)*r).toFixed()}px;--y:${(Math.sin(a)*r).toFixed()}px;--r:${(rnd(i+7)*500-250).toFixed()}deg;width:${14+rnd(i+2)*18}px">${FALL[kind](cl[i%cl.length])}</span>`}const b=document.createElement('div');b.innerHTML=h;b.className='toss';world.append(b);setTimeout(()=>b.remove(),2300)}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>now&&dress(now),250)});

/* their stickers drift round the edges; tap one and it spins */
function floaties(list,pet){$$('.fl-l').forEach(e=>e.remove());world.classList.toggle('busy',!!list.length);const b=document.createElement('div');b.className='fl-l';let h='';
 if(list.length){const W=innerWidth,n=W<620?8:14;for(let i=0;i<n;i++){const left=i%2,row=Math.floor(i/2),rows=n/2,x=W<620?(left?rnd(i)*7+1:99-rnd(i)*7):(left?0:100)+(left?1:-1)*(row%2?6:20)+rnd(i)*3,y=17+(row+(left?.1:.6))*(62/rows),z=W<620?54+rnd(i+4)*20:80+rnd(i+4)*42;h+=`<button type="button" tabindex="-1" class="fl-s" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${z.toFixed()}px;--t:${(9+rnd(i+6)*7).toFixed(1)}s;--dl:${(-rnd(i+8)*9).toFixed(1)}s;--a:${(rnd(i+2)*26-13).toFixed()}deg;--dx:${(left?1:-1)*(10+rnd(i+3)*18).toFixed()}px"><img alt="" src="${ST.src(list[i%list.length])}"></button>`}}
 if(pet)h+=`<button type="button" tabindex="-1" class="peek"><img alt="" src="${pet}"></button>`;
 b.innerHTML=h;document.body.append(b);b.onclick=e=>{const s=e.target.closest('button');if(!s||still)return;s.firstChild.animate([{transform:'none'},{transform:'scale(1.35) rotate(180deg)'},{transform:'rotate(360deg)'}],{duration:800,easing:'cubic-bezier(.3,1.3,.5,1)'})}}
