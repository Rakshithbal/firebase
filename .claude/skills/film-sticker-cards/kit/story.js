// The film: which look plays when, with which words. Times are seconds in the clip. Take them from the speech (word times) and put each
// change on the word it belongs to. Every look ends (b) exactly where the next begins (a). What each look needs: ../references/looks.md
// This sample uses every look once, with a drawn stand-in: python3 demo_person.py, then node render.cjs stills 1.9,3.8
const sky=`<svg width="520" height="780" viewBox="0 0 520 780"><rect width="520" height="780" fill="#14204a"/><circle cx="392" cy="150" r="62" fill="#FFE9A8"/><path d="M0 560L150 400L270 530L380 430L520 570V780H0Z" fill="#0a1130"/></svg>`;
const steps=`<svg width="520" height="780" viewBox="0 0 520 780"><path d="M60 720V640H160V560H260V480H360V400H460V720Z" fill="#FFD21F" stroke="#151515" stroke-width="6"/></svg>`;
const walker=`<svg width="520" height="780" viewBox="0 0 520 780"><g fill="#050505"><circle cx="410" cy="252" r="36"/><path d="M372 300q38-20 76 0l12 92h-22v8h-56v-8h-22z"/></g></svg>`;
const STORY={frames:60,loop:true,end:32.6,looks:[
['paste',{a:0,b:2.1,big:'LEARN',small:'3 SMALL HABITS',cards:[['START','red'],['SHRINK','blue'],['SHARE','lime']],select:.92,copy:1.17,paste:[1.4,1.57,1.74]}],
['corridor',{a:2.1,b:4.1333,number:1,numberEnd:2.6333,back:'START',ceil:'NOW',ceilAt:2.95,left:'NOT ON',leftAt:3.2,right:'MONDAY',rightAt:3.5,line1:'Not on',line2:'Monday.'}],
['search',{a:4.1333,b:5.6,query:'perfect time to start',from:4.16,to:4.72,result:'0 RESULTS',resultAt:4.76,did:'right now',didAt:5.08,click:5.36}],
['list',{a:5.6,b:9.0333,line1:'Same place, same',line2:'time.',line2At:6.38,file:'habit-1',zipAt:5.95,openAt:6.3,folders:['desk','book','lamp','timer'],docAt:7.02,title:'HABIT 1',rows:[['Sit down',7.2],['Open the book',7.58],['Two minutes',8.16]]}],
['dots',{a:9.0333,b:10.4,line1:'THE PHONE',line2:'IS ASLEEP',line2At:9.55,zzz:true}],
['shrink',{a:10.4,b:12.4333,number:2,line1:'Make the task',line1At:11.07,mark:'tiny',rest:' enough',line2At:11.7,dragAt:11.5,to:.4}],
['comments',{a:12.4333,b:15.8,line1:'Your head says',line2:'every evening',line2At:13.2,who:'your head',msgs:[{text:'maybe tomorrow',from:13.32,to:14.24,post:14.38},{text:'too tired today',from:14.5,to:15.12,post:15.2}]}],
['quiet',{a:15.8,b:17.1,word1:'say nothing',word2:'just start',word2At:16.58,flatAt:15.95}],
['messages',{a:17.1,b:18.3667,line1:'In a month you get',mark:'this.',markAt:17.72,who:'a friend',msgs:[['wait…',17.42],['you can <b>do that?</b>',17.82],['...',18.1]]}],
['stage',{a:18.3667,b:20.1,number:3,word:'SHARE',wordAt:18.9,line1:'Teach it to',line2:'one friend.',line2At:19.5,fillAt:19.15}],
['layers',{a:20.1,b:21.9,line1:'Every skill',line2:'is made of steps.',line2At:20.4,apartAt:20.42,layers:[sky,steps,walker],labels:['The goal','Small steps','You'],loseAt:0}],
['breakbuild',{a:21.9,b:24.6333,line1:'missing a day will not',word1:'BREAK',breakAt:22.9,line2:'coming back will',line2At:23.6,word2:'BUILD',buildAt:24.06,end:'it.',endAt:24.3}],
['window',{a:24.6333,b:25.9,big:'WHATEVER',small:"YOU'RE LEARNING",smallAt:24.86,tag:'right now',tagAt:25.34}],
['burst',{a:25.9,b:26.3,word:'SMALL STEPS'}],['blueprint',{a:26.3,b:26.6667,word:'every day'}],['sun',{a:26.6667,b:27.0667,word:'MAKE YOU'}],['popgrid',{a:27.0667,b:27.8667,word:'BETTER'}],['samegrid',{a:27.8667,b:28.8333,word:'WAITING'}],
['unbox',{a:28.8333,b:32.6,line1:'Once you start',mark:'today',markAt:29.9,big:'NOTHING',bigAt:30.55,small:'CAN HOLD YOU BACK',smallAt:31.24,burstAt:31.86}],
]};
