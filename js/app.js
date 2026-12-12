// Dorm Cycle prototype: app logic, screens and app-scoped styles.
{
// Dorm Cycle: interactive prototype with real text inputs (390 x 697).
// Five tasks: 1 Post a listing  2 Search, save and follow tags  3 Make an offer  4 Arrange pickup and rate the seller  5 Set preferences and check alerts
// Colors: green = brand and main actions, orange = deals, offers and pickups. No in-app payment.

const CSS = `
.dc{--g:#1F5A40;--g2:#2E7553;--mint:#E3EFE8;--rust:#C4561C;--rustt:#A8461A;--rust2:#FCEBDD;--ink:#1B1F1D;--mut:#646C68;--line:#DADFDC;--bg:#FFFFFF;--bg2:#F7F5F0;--err:#B3261E;--errbg:#FDECEA;
 font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg);width:100%;height:100%;display:flex;flex-direction:column;position:relative;overflow:hidden;font-size:14px;line-height:1.4}
.dc *{box-sizing:border-box}
.dc [hidden]{display:none!important}
.dc button{font:inherit;color:inherit}
.dc img.pic{width:100%;height:100%;object-fit:cover;display:block}
.dc .screen{flex:1;overflow-y:auto;overflow-x:hidden;position:relative}
.dc .tabs{flex:none;display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--line);background:var(--bg);padding:6px 2px 8px}
.dc .tabs button{background:none;border:0;font-size:10px;font-weight:600;color:var(--mut);display:flex;flex-direction:column;align-items:center;gap:2px;padding:3px 0;cursor:pointer}
.dc .tabs button.on{color:var(--g)}
.dc .tabs svg{width:21px;height:21px}
.dc .tabs .sell .ic{background:var(--g);color:#fff;border-radius:10px;width:32px;height:24px;display:grid;place-items:center}
.dc .tabs .sell svg{width:18px;height:18px}
.dc .top{position:sticky;top:0;background:var(--bg);z-index:3;padding:12px 14px;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line)}
.dc .top h2{font-size:16px;margin:0;font-weight:700;flex:1}
.dc .back{background:none;border:0;padding:2px;margin-left:-4px;cursor:pointer;display:grid}
.dc .back svg{width:22px;height:22px}
.dc .pad{padding:14px;display:flex;flex-direction:column;gap:12px}
.dc .brand{font-size:22px;font-weight:800;letter-spacing:-.02em;color:var(--g)}
.dc .sub{color:var(--mut);font-size:13px}
.dc .search{display:flex;align-items:center;gap:8px;background:var(--bg2);border:1px solid var(--line);border-radius:10px;padding:9px 11px;color:var(--mut)}
.dc .search>svg{width:17px;height:17px;flex:none}
.dc .search input{border:0;background:none;font:500 14px inherit;font-family:inherit;flex:1;min-width:0;color:var(--ink);outline:none}
.dc .chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.dc .chips.wrap{flex-wrap:wrap}
.dc .chip{flex:none;font-size:12px;font-weight:600;padding:6px 11px;border-radius:99px;border:1px solid var(--line);background:var(--bg);cursor:pointer;white-space:nowrap}
.dc .chip.on{background:var(--g);border-color:var(--g);color:#fff}
.dc .chip.tag{background:var(--mint);border-color:var(--mint);color:var(--g)}
.dc .chip.tag.on{background:var(--g);color:#fff}
.dc .sec{display:flex;justify-content:space-between;align-items:baseline}
.dc .sec h3{margin:0;font-size:14px;font-weight:700}
.dc .sortlab{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--mut)}
.dc .sortsel{font:inherit;font-size:12px;font-weight:700;color:var(--g);border:1px solid var(--line);border-radius:99px;padding:5px 8px;background:var(--bg);cursor:pointer}
.dc .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.dc .card{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--bg);cursor:pointer;display:flex;flex-direction:column}
.dc .thumb{aspect-ratio:1/0.8;position:relative;background:var(--bg2)}
.dc .ofr{position:absolute;top:7px;left:7px;background:var(--rust);color:#fff;font-size:10px;font-weight:700;padding:3px 7px;border-radius:99px}
.dc .heart{position:absolute;top:6px;right:6px;width:38px;height:38px;box-shadow:0 1px 4px rgba(0,0,0,.18);border-radius:99px;background:rgba(255,255,255,.95);display:grid;place-items:center;border:0;cursor:pointer}
.dc .heart.on{color:var(--rust)}
.dc .heart svg{width:21px;height:21px}
.dc .savepill{flex:none;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13.5px;font-weight:700;color:var(--g);background:var(--bg);border:1.5px solid var(--g);border-radius:99px;padding:9px 14px;min-height:44px;cursor:pointer}
.dc .savepill.on{background:var(--rust2);border-color:var(--rust);color:var(--rustt)}
.dc .savepill svg{width:18px;height:18px}
.dc .unit{flex:none;width:auto}
.dc .card .b{padding:8px 9px 10px;display:flex;flex-direction:column;gap:2px}
.dc .price{font-weight:800;font-size:15px}
.dc .price.free{color:var(--g2)}
.dc .card .n{font-size:12.5px;font-weight:600;line-height:1.3}
.dc .meta{font-size:11px;color:var(--mut);display:flex;gap:4px;align-items:center}
.dc .meta svg{width:11px;height:11px}
.dc .btn{font-weight:700;font-size:14px;border-radius:10px;border:0;background:var(--g);color:#fff;padding:12px;cursor:pointer;width:100%}
.dc .btn.out{background:var(--bg);color:var(--g);border:1.5px solid var(--g)}
.dc .btn.offer{background:var(--bg);color:var(--rustt);border:1.5px solid var(--rust)}
.dc .btn.orange{background:var(--rust)}
.dc .btn.ghost{background:var(--bg2);color:var(--ink)}
.dc .btn:disabled{opacity:.45;cursor:not-allowed}
.dc .row{display:flex;gap:8px}.dc .row>.btn{flex:1}.dc .row>.inp{flex:1;min-width:0}.dc .row>.inp.unit{flex:none;width:68px}
.dc .foot{position:sticky;bottom:0;background:var(--bg);padding:10px 14px 12px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px;z-index:3}
.dc .field{display:flex;flex-direction:column;gap:5px}
.dc .flabel{font-size:12.5px;font-weight:700}
.dc .hint{font-size:11.5px;color:var(--mut);font-weight:500}
.dc .inp{font-family:inherit;font-size:14px;border:1.5px solid var(--line);border-radius:9px;padding:10px 11px;width:100%;color:var(--ink);background:var(--bg)}
.dc .inp:focus{outline:2px solid var(--g2);outline-offset:0;border-color:var(--g2)}
.dc .inp.bad{border-color:var(--err);background:var(--errbg)}
.dc .err{font-size:12px;font-weight:600;color:var(--err);display:flex;gap:5px;align-items:flex-start;line-height:1.35}
.dc .err svg{flex:none;width:14px;height:14px;margin-top:1px}
.dc .seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:var(--bg2);border-radius:9px;padding:3px;gap:3px}
.dc .seg button{border:0;background:none;font-size:12.5px;font-weight:700;padding:8px;border-radius:7px;cursor:pointer;color:var(--mut)}
.dc .seg button.on{background:var(--bg);color:var(--g);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.dc .switch{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13.5px;font-weight:600}
.dc .tog{width:42px;height:24px;border-radius:99px;background:#C6CCC9;border:0;position:relative;cursor:pointer;flex:none}
.dc .tog::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:99px;background:#fff;transition:left .15s}
.dc .tog.on{background:var(--g)}.dc .tog.on::after{left:21px}
.dc .photos{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.dc .ph{aspect-ratio:1;border-radius:9px;overflow:hidden}
.dc .ph.add{border:2px dashed var(--line);background:var(--bg2);color:var(--g);font-weight:700;font-size:11px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.dc .cam{background:#1B1F1D;border-radius:14px;aspect-ratio:1/0.9;display:grid;place-items:center;position:relative;overflow:hidden}
.dc .cam .fr{width:62%;height:70%;border:2px solid rgba(255,255,255,.7);border-radius:10px;overflow:hidden;position:relative;z-index:1}
.dc .cam .bgpic{position:absolute;inset:0;opacity:.35}
.dc .cam .cap{position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#fff;font-size:11.5px;opacity:.85;z-index:1}
.dc .shutter{width:58px;height:58px;border-radius:99px;border:5px solid var(--g);background:var(--bg);margin:0 auto;cursor:pointer;display:block}
.dc .ai{background:var(--mint);border-radius:10px;padding:10px;display:flex;gap:8px;font-size:12.5px;line-height:1.45}
.dc .ai svg{flex:none;width:18px;height:18px;color:var(--g)}
.dc .dimg{aspect-ratio:1/0.78;position:relative;background:var(--bg2)}
.dc .gal{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.dc .gal::-webkit-scrollbar{display:none}
.dc .gal>div{flex:0 0 100%;min-width:0;scroll-snap-align:start}
.dc .gbtn{position:absolute;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:99px;border:0;background:rgba(255,255,255,.92);display:grid;place-items:center;cursor:pointer;color:var(--ink)}
.dc .gbtn svg{width:18px;height:18px}
.dc .gcount{position:absolute;bottom:10px;left:10px;background:rgba(27,31,29,.75);color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:99px}
.dc .pcount{position:absolute;bottom:7px;left:7px;background:rgba(27,31,29,.75);color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px}
.dc .kv{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:12.5px;margin:0}
.dc .kv dt{color:var(--mut);font-weight:500}.dc .kv dd{margin:0;font-weight:600}
.dc .seller{display:flex;gap:10px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:10px}
.dc .av{width:38px;height:38px;border-radius:99px;display:grid;place-items:center;font-weight:800;color:#fff;flex:none}
.dc .mini{width:44px;height:44px;border-radius:9px;overflow:hidden;flex:none;background:var(--bg2)}
.dc .ver{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:700;color:var(--g);background:var(--mint);padding:2px 6px;border-radius:99px}
.dc .ver svg{width:11px;height:11px}
.dc .stars{display:inline-flex;gap:1px;color:#D99A12}.dc .stars svg{width:12px;height:12px}
.dc .sheetbg{position:absolute;inset:0;background:rgba(15,20,17,.45);z-index:20;display:flex;align-items:flex-end}
.dc .sheet{background:var(--bg);width:100%;border-radius:18px 18px 0 0;padding:14px 14px 16px;display:flex;flex-direction:column;gap:12px;max-height:90%;overflow:auto}
.dc .sheet .grab{width:38px;height:4px;border-radius:9px;background:var(--line);margin:0 auto -2px}
.dc .sheet h3{margin:0;font-size:17px;font-weight:700}
.dc .toast{position:absolute;left:12px;right:12px;bottom:70px;background:var(--g);color:#fff;font-size:12.5px;font-weight:600;padding:10px 12px;border-radius:10px;z-index:40;display:flex;gap:7px;align-items:center;box-shadow:0 8px 22px rgba(0,0,0,.22)}
.dc .toast svg{width:16px;height:16px;flex:none}
.dc .wrong{position:absolute;left:12px;right:12px;top:44px;background:var(--ink);color:#fff;font-size:12.5px;padding:10px 12px;border-radius:10px;z-index:45;box-shadow:0 8px 22px rgba(0,0,0,.22);line-height:1.4}
.dc .wrong b{display:block;font-size:12.5px;margin-bottom:2px}
.dc .bubbles{display:flex;flex-direction:column;gap:7px;padding:14px}
.dc .bub{max-width:80%;padding:9px 11px;border-radius:14px;font-size:13.5px;line-height:1.4}
.dc .bub.me{align-self:flex-end;background:var(--g);color:#fff;border-bottom-right-radius:4px}
.dc .bub.them{align-self:flex-start;background:var(--bg2);border-bottom-left-radius:4px}
.dc .sys{align-self:center;font-size:11px;color:var(--mut);font-weight:600;text-align:center}
.dc .pcard{align-self:stretch;border:1.5px solid var(--rust);border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:7px;background:var(--rust2)}
.dc .pcard>b{color:var(--rustt)}
.dc .pcard .btn{padding:10px;font-size:13px}
.dc .composer{position:sticky;bottom:0;background:var(--bg);border-top:1px solid var(--line);padding:9px 12px;display:flex;flex-direction:column;gap:7px}
.dc .composer form{display:flex;gap:7px;margin:0}
.dc .composer input{flex:1;min-width:0}
.dc .send{background:var(--g);color:#fff;border:0;border-radius:9px;padding:0 13px;font-weight:700;cursor:pointer}
.dc .step{display:flex;gap:10px;align-items:flex-start}
.dc .step .s{width:21px;height:21px;border-radius:99px;flex:none;display:grid;place-items:center;background:var(--bg2);color:var(--mut);font-size:11px;font-weight:700}
.dc .step.done .s{background:var(--g);color:#fff}.dc .step.now .s{background:var(--rust);color:#fff}
.dc .step .s svg{width:12px;height:12px}
.dc .step b{font-size:13.5px;display:block}.dc .step small{font-size:11.5px;color:var(--mut)}
.dc .bigstars{display:flex;gap:6px;justify-content:center}
.dc .bigstars button{background:none;border:0;cursor:pointer;color:#C8CECB;padding:2px}
.dc .bigstars button.on{color:#D99A12}
.dc .bigstars svg{width:34px;height:34px}
.dc .center{text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
.dc .ok{width:64px;height:64px;border-radius:99px;background:var(--mint);color:var(--g);display:grid;place-items:center}
.dc .ok svg{width:32px;height:32px}
.dc .lrow{display:flex;gap:10px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line);cursor:pointer;background:none;border-left:0;border-right:0;border-top:0;width:100%;text-align:left}
.dc .lrow .g{flex:1;min-width:0}.dc .lrow .g b{font-size:13.5px;display:block}
.dc .badge{font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:99px;background:var(--mint);color:var(--g)}
.dc .badge.o{background:var(--rust2);color:var(--rustt)}
.dc .empty{border:1.5px dashed var(--line);border-radius:12px;padding:16px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;font-size:12.5px;color:var(--mut)}
.dc .empty b{color:var(--ink);font-size:14px}
.dc .note{font-size:11.5px;color:var(--mut);line-height:1.45;margin:0}
.dc .count{font-size:11px;color:var(--mut);text-align:right}
.dc .task{border:1px solid var(--line);border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:6px;background:var(--bg2)}
.dc .task .k{font-size:10.5px;font-weight:700;color:var(--rustt);letter-spacing:.06em;text-transform:uppercase}
.dc .task b{font-size:14px}
.dc .task p{margin:0;font-size:12px;color:var(--mut)}
.dc .task .btn{padding:9px;font-size:13px}
.dc .taskbar{flex:none;background:var(--g);color:#fff;font-size:11.5px;padding:6px 12px;display:flex;gap:8px;align-items:center}
.dc .taskbar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dc .taskbar button{background:rgba(255,255,255,.18);border:0;color:#fff;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:600;cursor:pointer}
.dc select.inp{appearance:auto}
.dc .bell{position:relative;background:none;border:0;padding:6px;cursor:pointer;color:var(--ink);display:grid;place-items:center;width:40px;height:40px}
.dc .bell svg{width:22px;height:22px}
.dc .bell .dot{position:absolute;top:2px;right:0;min-width:17px;height:17px;border-radius:99px;background:var(--rust);color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;padding:0 4px;box-sizing:border-box}
.dc .pico{width:36px;height:36px;border-radius:10px;background:var(--mint);color:var(--g);display:grid;place-items:center;flex:none}
.dc .pico svg{width:19px;height:19px}
.dc .newdot{display:inline-block;width:8px;height:8px;border-radius:99px;background:var(--rust);vertical-align:middle;margin-left:4px}
.dc .linkbtn{background:none;border:0;padding:0;color:var(--g);font-weight:700;text-decoration:underline;cursor:pointer;font-size:inherit}
`;

const I = {
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
 alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.1"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.6L19.5 9l-5.7 1.6L12 16l-1.8-5.4L4.5 9l5.7-1.4z"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>',
 sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l8-8"/></svg>'
};
const PH = {fridge31:"img/fridge-31.jpg",fridge17:"img/fridge-17.jpg",fridge26:"img/fridge-26.jpg",lamp:"img/lamp-white.jpg",mylamp:"img/lamp-mine.jpg",futon:"img/futon.jpg",cart:"img/cart.jpg",chair:"img/chair.jpg",microwave:"img/microwave.jpg",
 trashcan:"img/trashcan.jpg",airfryer:"img/airfryer.jpg",kettle:"img/kettle.jpg",blender:"img/blender.jpg",cookiejar:"img/cookiejar.jpg",pillows:"img/pillows.jpg",scale:"img/scale.jpg",hangers:"img/hangers.jpg",wallart:"img/wallart.jpg",hairdryer:"img/hairdryer.jpg",rack1:"img/rack-1.jpg",rack2:"img/rack-2.jpg",heater:"img/heater.jpg",lamplinen:"img/lamp-linen.jpg",vacuum:"img/vacuum.jpg",organizer:"img/organizer.jpg",tv:"img/tv.jpg",
 plants:"img/plants.jpg",plantstand:"img/plantstand.jpg",vase:"img/vase.jpg",prints:"img/prints.jpg",jewelry:"img/jewelry.jpg",mop:"img/mop.jpg",broom:"img/broom.jpg",cleaning:"img/cleaning.jpg"};
const arts = a => Array.isArray(a) ? a : [a];
const pic = (k,alt) => `<img class="pic" src="${PH[arts(k)[0]]}" alt="${alt?String(alt).replace(/"/g,"&quot;"):""}">`;
const SPOTS = ["Dobbs Hall lobby","Woodruff Library entrance (blue-light phone)","Asbury Circle (blue-light phone)"];
const SELLERS = {
 morgan:{name:"Morgan T.",color:"#2E7553",role:"Senior · Emory College",rating:4.8,count:12},
 taylor:{name:"Taylor B.",color:"#C4561C",role:"Junior · Goizueta",rating:4.7,count:6},
 priya:{name:"Priya S.",color:"#2D4A7A",role:"Grad student · Rollins",rating:4.9,count:9},
 sam:{name:"Sam R.",color:"#6A3E7C",role:"Sophomore · Emory College",rating:4.5,count:3},
 jordan:{name:"Jordan K.",color:"#1F5A40",role:"Junior · Emory College",rating:4.6,count:5},
 aaliyah:{name:"Aaliyah W.",color:"#A8461A",role:"Senior · Nursing",rating:5.0,count:7},
 chris:{name:"Chris L.",color:"#3B5B6E",role:"Sophomore · Emory College",rating:4.4,count:2},
 dani:{name:"Dani M.",color:"#7A5A1E",role:"Grad student · Law",rating:4.8,count:4}
};
const TASKS = [
 {id:1,name:"Post a listing",prompt:"Sell your table lamp. Take a photo, list it at a fixed price of $15 with counter offers allowed and pickup in the Dobbs Hall lobby, then post it.",start:"sell1",tab:"sell"},
 {id:2,name:"Search, save, and follow tags",prompt:"Find a mini fridge under $70 with campus pickup. Save it, and follow #minifridge so you hear about new ones.",start:"home",tab:"home"},
 {id:3,name:"Make an offer",prompt:"Offer $50 for Morgan's 3.1 cu ft mini fridge. When Morgan responds, accept the deal.",start:"detail:1",tab:"home"},
 {id:4,name:"Arrange pickup and rate the seller",prompt:"Message Morgan to set a pickup time, confirm the pickup, then rate Morgan and leave a short review.",start:"chat:1",tab:"inbox"},
 {id:5,name:"Set preferences and check alerts",prompt:"In your profile, set a max price of $40 with campus pickup only, make Woodruff Library your default pickup spot, and turn on price-drop alerts. Save, then open your alerts and tap the price-drop alert.",start:"profile",tab:"profile"}
];
const PAYNOTE = "Dorm Cycle doesn't handle payment. Buyers and sellers settle up between themselves.";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const errH = m => m ? `<div class="err" role="alert">${I.alert}<span>${esc(m)}</span></div>` : "";
const stars = n => `<span class="stars">${[0,1,2,3,4].map(i=>`<span style="opacity:${i<Math.round(n)?1:.25}">${I.star}</span>`).join("")}</span>`;
const mini = k => `<div class="mini">${pic(k)}</div>`;

// Feed order (newest first) and the "posted" label each position gets.
const ORDER = [25,19,11,1,28,17,32,24,14,27,2,21,30,18,5,29,22,10,3,26,12,7,31,9,4,16,13,6,15,23,8,20];
const POSTED = ["5m ago","20m ago","35m ago","1h ago","2h ago","3h ago","4h ago","5h ago","7h ago","9h ago","11h ago","Yesterday, 9 PM","Yesterday, 5 PM","Yesterday, 1 PM","Yesterday, 9 AM","2 days ago","3 days ago","4 days ago","5 days ago","6 days ago","1 week ago","8 days ago","9 days ago","10 days ago","11 days ago","12 days ago","2 weeks ago","15 days ago","16 days ago","17 days ago","18 days ago","3 weeks ago"];
function seed(){ const s=seed0(); s.listings.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id)); s.listings.forEach((l,i)=>{ if(POSTED[i]) l.posted=POSTED[i]; }); return s; }
function seed0(){return{
 tab:"tasks",stack:[{v:"tasks"}],active:null,
 listings:[
  {id:1,title:"Mini fridge, 3.1 cu ft",art:"fridge31",price:60,cond:"Good",dims:"19 × 18 × 33 in",tags:["minifridge","kitchen"],pickup:"campus",where:SPOTS[0],seller:"morgan",counter:true,posted:"2h ago",desc:"Retro white, two doors with a separate freezer. Two-person carry. Cleaned and defrosted."},
  {id:2,title:"Mini fridge, 1.7 cu ft",art:"fridge17",price:0,cond:"Fair",dims:"18 × 17 × 20 in",tags:["minifridge"],pickup:"campus",where:SPOTS[2],seller:"sam",counter:false,posted:"5h ago",desc:"Free. Stainless door with can rack. Door seal is a little loose."},
  {id:3,title:"Mini fridge, black, 2.6 cu ft",art:"fridge26",price:85,cond:"Like new",dims:"19 × 19 × 25 in",tags:["minifridge"],pickup:"off",where:"Off campus · Emory Village, 0.4 mi",seller:"taylor",counter:true,posted:"Yesterday",desc:"Bought in August, barely used."},
  {id:4,title:"Desk lamp, white swing-arm",art:"lamp",price:0,cond:"Good",dims:"About 28 in at full reach",tags:["lamp","desk"],pickup:"campus",where:SPOTS[1],seller:"priya",counter:false,posted:"Yesterday",desc:"Adjustable arm and head. Bulb included."},
  {id:5,title:"Futon with mattress",art:"futon",price:70,cond:"Good",dims:"72 × 32 in",tags:["futon","furniture"],pickup:"off",where:"Off campus · Druid Hills, 0.8 mi",seller:"priya",counter:true,posted:"2 days ago",desc:"Wood frame, gray tufted mattress. Needs a car or two people."},
  {id:6,title:"Rolling storage cart",art:"cart",price:12,cond:"Good",dims:"18 × 10 × 30 in",tags:["storage"],pickup:"campus",where:SPOTS[0],seller:"taylor",counter:true,posted:"2 days ago",desc:"Three tiers, mint green. Fits between a desk and a wall."},
  {id:7,title:"Desk chair, swivel",art:"chair",price:25,cond:"Good",dims:"Seat 18 in",tags:["deskchair","desk"],pickup:"campus",where:SPOTS[1],seller:"morgan",counter:true,posted:"3 days ago",desc:"Charcoal boucle seat, wood legs. Swivels."},
  {id:8,title:"Microwave, 1100 W",art:"microwave",price:0,cond:"Good",dims:"21 × 17 × 12 in",tags:["microwave","kitchen"],pickup:"campus",where:SPOTS[2],seller:"sam",counter:false,posted:"4 days ago",desc:"Free. Stainless steel. Turntable included."},
  {id:9,title:"Trash can, white marble print",art:"trashcan",price:5,cond:"Good",dims:"About 10 × 12 in, 5 gal",tags:["trashcan","decor"],pickup:"campus",where:SPOTS[0],seller:"jordan",counter:false,posted:"1h ago",desc:"Sturdy plastic with a marble pattern. Fits under a desk."},
  {id:10,title:"Air fryer, 2 qt, white",art:"airfryer",price:0,cond:"Fair",dims:"9 × 11 × 12 in",tags:["airfryer","kitchen"],pickup:"campus",where:SPOTS[2],seller:"sam",counter:false,posted:"3h ago",desc:"Free. Works fine. Some wear on the front, basket cleaned."},
  {id:11,title:"Electric kettle, pink, 1.7 L",art:"kettle",price:10,cond:"Good",dims:"1.7 L",tags:["kettle","kitchen"],pickup:"campus",where:SPOTS[1],seller:"aaliyah",counter:true,posted:"4h ago",desc:"Boils fast, auto shut-off. Base and cord included."},
  {id:12,title:"Personal blender, pink",art:"blender",price:8,cond:"Good",dims:"14 oz cup",tags:["blender","kitchen"],pickup:"campus",where:SPOTS[1],seller:"aaliyah",counter:false,posted:"4h ago",desc:"Blend-and-go cup with travel lid. Good for smoothies."},
  {id:13,title:"Cookie jar, pink ceramic",art:"cookiejar",price:6,cond:"Good",dims:"About 9 in tall",tags:["kitchen","decor"],pickup:"campus",where:SPOTS[1],seller:"chris",counter:false,posted:"6h ago",desc:"Shimmery glaze with lid. Small mark on the lid."},
  {id:14,title:"Throw pillows, cream, set of 2",art:"pillows",price:10,cond:"Good",dims:"18 × 18 in each",tags:["pillows","decor"],pickup:"campus",where:SPOTS[0],seller:"dani",counter:true,posted:"Yesterday",desc:"Soft faux-suede covers. Sold as a pair."},
  {id:15,title:"Bathroom scale, digital",art:"scale",price:8,cond:"Good",dims:"12 × 12 in",tags:["scale","bathroom"],pickup:"campus",where:SPOTS[2],seller:"jordan",counter:false,posted:"Yesterday",desc:"Glass top, battery included."},
  {id:16,title:"Hangers, black, about 20",art:"hangers",price:0,cond:"Good",dims:"Standard size",tags:["hangers","closet"],pickup:"campus",where:SPOTS[0],seller:"taylor",counter:false,posted:"Yesterday",desc:"Free. Plastic hangers with strap notches."},
  {id:17,title:"Framed embroidery wall art, 12 × 16",art:"wallart",price:15,cond:"Like new",dims:"12 × 16 in",tags:["wallart","decor"],pickup:"campus",where:SPOTS[1],seller:"priya",counter:true,posted:"2 days ago",desc:"Stitched houseplants in a wood frame. Hanging hardware on the back."},
  {id:18,title:"Hair dryer, Conair InfinitiPro",art:"hairdryer",price:12,cond:"Good",dims:"Full size",tags:["hairdryer","bathroom"],pickup:"campus",where:SPOTS[0],seller:"dani",counter:true,posted:"2 days ago",desc:"Two heat and speed settings, cool shot button."},
  {id:19,title:"Rolling garment rack, height adjustable",art:["rack1","rack2"],price:20,cond:"Like new",dims:"About 33 in wide, 3 to 5 ft tall",tags:["closet","storage"],pickup:"campus",where:SPOTS[0],seller:"chris",counter:true,posted:"2 days ago",desc:"Locking wheels. Photos show it lowered and fully extended."},
  {id:20,title:"Space heater, 1500 W",art:"heater",price:0,cond:"Fair",dims:"About 16 × 9 in",tags:["heater"],pickup:"campus",where:SPOTS[2],seller:"jordan",counter:false,posted:"3 days ago",desc:"Free. Missing its feet. 750 W and 1500 W settings with a thermostat dial. Check your housing rules for space heaters."},
  {id:21,title:"Table lamp, linen shade",art:"lamplinen",price:10,cond:"Good",dims:"About 11 in tall",tags:["lamp","decor"],pickup:"campus",where:SPOTS[1],seller:"dani",counter:false,posted:"3 days ago",desc:"Wood base, inline switch on the cord. Soft warm light."},
  {id:22,title:"Stick vacuum, Bissell Featherweight",art:"vacuum",price:15,cond:"Good",dims:"About 42 in tall",tags:["vacuum","cleaning"],pickup:"campus",where:SPOTS[0],seller:"chris",counter:true,posted:"3 days ago",desc:"Corded and lightweight. Converts to a handheld."},
  {id:23,title:"Desk organizer, rotating",art:"organizer",price:5,cond:"Good",dims:"About 7 in tall",tags:["organizer","desk"],pickup:"campus",where:SPOTS[1],seller:"priya",counter:false,posted:"4 days ago",desc:"Four compartments, spins on its base. Glass knob on top."},
  {id:24,title:"TV, 55 in, Roku smart TV",art:"tv",price:150,cond:"Good",dims:"55 in",tags:["tv","electronics"],pickup:"off",where:"Off campus · Clairmont Ave, 0.6 mi",seller:"taylor",counter:true,posted:"5 days ago",desc:"TCL Roku TV with remote and legs. Stand not included. Needs a car and two people."},
  {id:25,title:"Houseplants, free to a good home",art:"plants",price:0,cond:"Good",dims:"Small to medium pots",tags:["plants","decor"],pickup:"off",where:"Off campus · Druid Hills, 0.8 mi",seller:"priya",counter:false,posted:"",desc:"Free. Rehoming my plants to people who will take care of them. Pothos, snake plants, tradescantia, and more. Message me to pick the ones you want from what's still available."},
  {id:26,title:"Plant stand, 3-tier bamboo",art:"plantstand",price:12,cond:"Good",dims:"About 28 in tall",tags:["plants","furniture"],pickup:"campus",where:SPOTS[1],seller:"dani",counter:true,posted:"",desc:"Three white trays at different heights. Fits in a corner."},
  {id:27,title:"Vase, blue and white ceramic",art:"vase",price:15,cond:"Like new",dims:"About 16 in tall",tags:["vase","decor"],pickup:"campus",where:SPOTS[0],seller:"jordan",counter:true,posted:"",desc:"Large floor or table vase with a blue medallion pattern."},
  {id:28,title:"Framed art prints, set of 2",art:"prints",price:20,cond:"Good",dims:"About 16 × 20 in each",tags:["wallart","decor"],pickup:"campus",where:SPOTS[1],seller:"taylor",counter:true,posted:"",desc:"A vintage Mucha exhibition poster in a gold frame and an abstract pink print in a wood frame. Both matted."},
  {id:29,title:"Jewelry stand with ring dish and jar",art:"jewelry",price:10,cond:"Good",dims:"About 12 in tall",tags:["jewelry","organizer"],pickup:"campus",where:SPOTS[2],seller:"aaliyah",counter:false,posted:"",desc:"Gold earring and necklace stand with a tray base. Comes with a ceramic ring dish and a floral trinket jar."},
  {id:30,title:"Spin mop and bucket, O-Cedar",art:"mop",price:12,cond:"Good",dims:"Standard",tags:["mop","cleaning"],pickup:"campus",where:SPOTS[2],seller:"chris",counter:true,posted:"",desc:"Foot-pedal spin bucket with mop and head."},
  {id:31,title:"Broom, O-Cedar, new",art:"broom",price:5,cond:"New",dims:"About 4 ft",tags:["broom","cleaning"],pickup:"campus",where:SPOTS[2],seller:"chris",counter:false,posted:"",desc:"Never used, tag still on."},
  {id:32,title:"Leftover cleaning supplies",art:"cleaning",price:0,cond:"Good",dims:"9 items",tags:["cleaning","laundry"],pickup:"campus",where:SPOTS[0],seller:"sam",counter:false,posted:"",desc:"Free. Laundry detergent, detergent pods, dryer sheets, scent booster, dish spray, disinfecting wipes, all-purpose spray, toilet gel, and hand soap. Most are partly used. Take all or some."}
 ],
 saved:new Set(),followed:new Set(),mine:[],nextId:100,draft:null,q:"",
 filters:{free:false,campus:false,min:"",max:""},offer:null,threads:{},pickup:null,reviews:{morgan:[{who:"Priya S.",n:5,t:"Showed up on time",txt:"Easy handoff in the lobby."}]},
 prefs:{max:"",campus:false,spot:"",offers:true,notif:{tags:true,replies:true,messages:true,price:false}},seenAlerts:new Set(),
 done:{}
};}

function mount(root){
 let S = seed(); const SEL = JSON.parse(JSON.stringify(SELLERS));
 root.innerHTML = `<style>${CSS}</style><div class="dc"><div class="taskbar" hidden></div><div class="screen"></div><nav class="tabs"></nav></div>`;
 const dc = root.querySelector(".dc"), sc = root.querySelector(".screen"), tb = root.querySelector(".tabs"), bar = root.querySelector(".taskbar");
 const $ = s => root.querySelector(s);
 const cur = () => S.stack[S.stack.length-1];
 const findL = id => S.listings.concat(S.mine).find(l => l.id === +id);
 const thread = id => S.threads[id] || (S.threads[id] = {msgs:[],typing:false});
 let tt; const toast = m => { clearTimeout(tt); dc.querySelectorAll(".toast").forEach(n=>n.remove()); const d=document.createElement("div"); d.className="toast"; d.innerHTML=I.check+"<span>"+esc(m)+"</span>"; dc.appendChild(d); tt=setTimeout(()=>d.remove(),2600); };
 let wt; const wrong = (m,ttl) => { clearTimeout(wt); dc.querySelectorAll(".wrong").forEach(n=>n.remove()); const d=document.createElement("div"); d.className="wrong"; d.setAttribute("role","alert"); d.innerHTML="<b>"+esc(ttl||"Not part of this task")+"</b>"+esc(m); dc.appendChild(d); wt=setTimeout(()=>d.remove(),3200); };
 const go = (v,x) => { S.stack.push(Object.assign({v},x||{})); render(true); };
 const back = () => { if(S.stack.length>1){ S.stack.pop(); render(true);} };
 const top = (t,o={}) => `<div class="top">${S.stack.length>1||o.back?`<button class="back" data-act="back" aria-label="Back">${I.back}</button>`:""}<h2>${esc(t)}</h2>${o.right||""}</div>`;
 const card = l => { const s=S.saved.has(l.id); return `<div class="card" data-open="${l.id}" role="button" tabindex="0"><div class="thumb">${pic(l.art,l.title)}${l.counter&&l.price>0?'<span class="ofr">Offers OK</span>':""}${arts(l.art).length>1?`<span class="pcount">${arts(l.art).length} photos</span>`:""}<button class="heart${s?" on":""}" data-save="${l.id}" aria-label="${s?"Unsave":"Save"}">${s?I.heartF:I.heart}</button></div><div class="b"><span class="price${l.price===0?" free":""}">${l.price===0?"Free":"$"+l.price}</span><span class="n">${esc(l.title)}</span><span class="meta">${I.pin}${l.pickup==="campus"?"Campus pickup":"Off campus"}</span></div></div>`; };
 const sellerBox = s => `<div class="seller"><div class="av" style="background:${s.color}">${s.name[0]}</div><div style="flex:1;min-width:0"><b style="font-size:13.5px">${esc(s.name)}</b> <span class="ver">${I.shield}Verified Emory student</span><div class="meta" style="margin-top:3px">${stars(s.rating)} ${s.rating.toFixed(1)} · ${s.count} exchanges</div></div></div>`;
 const itemBox = (l,sub) => `<div class="seller">${mini(l.art)}<div style="min-width:0"><b style="font-size:13.5px">${esc(l.title)}</b><div class="meta">${sub}</div></div></div>`;

 function complete(id,msg){ if(S.done[id]) return; S.done[id]=true; S.active=null; S.stack=[{v:"done",id,msg}]; S.tab="tasks"; render(true); }
 function startTask(id){
  const t=TASKS.find(x=>x.id===id); S.active=id; S.tab=t.tab; delete S.done[id];
  if(id===1){ S.draft=null; }
  if(id===2){ S.sort="new"; S.q=""; S.filters={free:false,campus:false,min:"",max:""}; S.saved.delete(1); S.followed.delete("minifridge"); }
  if(id===3){ S.offer=null; }
  if(id===5){ S.prefs=seed0().prefs; S.pd=null; S.seenAlerts=new Set(); S.followed=new Set(["plants","kitchen"]); S.saved.add(27); const v=findL(27); if(v&&!v.was){ v.was=v.price; v.price=12; } }
  if(id===4){ S.offer=S.offer&&S.offer.state==="accepted"?S.offer:{id:1,amt:50,counter:55,final:55,state:"accepted"}; S.threads={}; S.pickup=null; }
  const [v,arg]=t.start.split(":");
  if(v==="detail") S.stack=[{v:"home"},{v:"detail",id:+arg}];
  else if(v==="chat") S.stack=[{v:"inbox"},{v:"chat",id:+arg}];
  else if(v==="profile") S.stack=[{v:"profile"}];
  else S.stack=[{v}];
  render(true);
 }

 const V = {};
 V.tasks = () => `<div class="pad"><div><div class="brand">Dorm Cycle</div><div class="sub">Interactive prototype with real typing. Pick a task. Each one opens where it begins.</div></div>
  ${TASKS.map(t=>`<div class="task"><span class="k">Task ${t.id}${S.done[t.id]?" · Done":""}</span><b>${esc(t.name)}</b><p>${esc(t.prompt)}</p><button class="btn" data-start="${t.id}">${S.done[t.id]?"Try again":"Start task "+t.id}</button></div>`).join("")}
  <button class="btn out" data-act="explore">Explore freely</button></div>`;
 V.done = ({id,msg}) => { const nxt=TASKS.find(t=>t.id===id+1); return `<div class="pad center" style="padding-top:60px"><div class="ok">${I.check}</div><b style="font-size:19px">Task ${id} complete</b><span class="sub">${esc(msg)}</span>
  <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:16px">${nxt?`<button class="btn" data-start="${nxt.id}">Next: Task ${nxt.id}</button>`:""}<button class="btn out" data-act="menu">Task menu</button></div></div>`; };
 V.home = () => `<div class="top"><span class="brand" style="font-size:19px;flex:1">Dorm Cycle</span><span class="ver">${I.shield}Emory only</span><button class="bell" data-act="toalerts" aria-label="Alerts${unread()?", "+unread()+" new":""}">${I.bell}${unread()?`<span class="dot">${unread()}</span>`:""}</button></div><div class="pad">
  <div class="search" data-act="tosearch" role="button">${I.search}<span>Search dorm and apartment items</span></div>
  <div class="chips">${["minifridge","kitchen","decor","plants","cleaning","free"].map(t=>`<button class="chip" data-quick="${t}">${t==="free"?"Free stuff":"#"+t}</button>`).join("")}</div>
  <div class="sec"><h3>Fresh on campus</h3></div><div class="grid">${S.mine.filter(m=>!m.sold).concat(S.listings).map(card).join("")}</div></div>`;
 const SORTS = [["new","Newest"],["old","Oldest"],["low","Price: low to high"],["high","Price: high to low"]];
 function sorted(r){ const s=S.sort||"new"; if(s==="old") return r.slice().reverse(); if(s==="low") return r.slice().sort((a,b)=>a.price-b.price); if(s==="high") return r.slice().sort((a,b)=>b.price-a.price); return r; }
 function results(){ const q=S.q.trim().toLowerCase().replace(/^#/,"").replace(/\s+/g,""), f=S.filters;
  return sorted(S.mine.filter(m=>!m.sold).concat(S.listings).filter(l=>{ const t=(l.title+" "+l.tags.join(" ")).toLowerCase().replace(/\s+/g,"");
   if(q&&!t.includes(q)) return false; if(f.free&&l.price!==0) return false; if(f.campus&&l.pickup!=="campus") return false;
   if(f.max!==""&&l.price>+f.max) return false; if(f.min!==""&&l.price<+f.min) return false; return true; })); }
 V.search = () => { const r=results(), q=S.q.trim(), f=S.filters, tag=q.toLowerCase().replace(/^#/,"").replace(/\s+/g,"");
  const act=[f.free&&"Free",f.campus&&"Campus pickup",f.min!==""&&"Over $"+f.min,f.max!==""&&"Under $"+f.max].filter(Boolean); const fol=tag&&S.followed.has(tag);
  return `${top("Search")}<div class="pad">
  <form class="search" id="sform" role="search">${I.search}<input id="q" aria-label="Search" placeholder="Try minifridge, futon, lamp" value="${esc(S.q)}" autocomplete="off"><button type="button" class="chip" data-act="filters" style="padding:4px 9px">Filters${act.length?" ("+act.length+")":""}</button></form>
  ${act.length?`<div class="chips">${act.map(a=>`<span class="chip on">${a}</span>`).join("")}<button class="chip" data-act="clearf">Clear</button></div>`:""}
  ${tag?`<div class="switch" style="background:var(--bg2);border-radius:10px;padding:9px 11px"><span>Follow <b>#${esc(tag)}</b> and get alerts for new listings</span><button class="tog${fol?" on":""}" data-follow="${esc(tag)}" aria-pressed="${fol}" aria-label="Follow #${esc(tag)}"></button></div>`:""}
  ${r.length?`<div class="sec" style="align-items:center"><h3>${r.length} result${r.length===1?"":"s"}</h3><label class="sortlab">Sort <select id="sort" class="sortsel" aria-label="Sort results">${SORTS.map(([k,t])=>`<option value="${k}"${(S.sort||"new")===k?" selected":""}>${t}</option>`).join("")}</select></label></div><div class="grid">${r.map(card).join("")}</div>`:`<div class="empty"><b>No ${q?'"'+esc(q)+'"':""} listings match</b><span>Follow the tag above to hear when one is posted${act.length?", or clear your filters":""}.</span></div>`}</div>`; };
 V.filters = () => { const f=S.ft; return `<div class="sheetbg" data-act="closesheet"><div class="sheet" data-stop role="dialog" aria-label="Filters"><div class="grab"></div><h3>Filters</h3>
  <div class="switch">Free items only<button class="tog${f.free?" on":""}" data-ft="free" aria-pressed="${f.free}" aria-label="Free items only"></button></div>
  <div class="switch">Campus pickup only<button class="tog${f.campus?" on":""}" data-ft="campus" aria-pressed="${f.campus}" aria-label="Campus pickup only"></button></div>
  <div class="field"><span class="flabel">Price range ($)</span><div class="row"><input class="inp${S.fe?" bad":""}" id="fmin" inputmode="numeric" placeholder="Min" value="${esc(f.min)}" aria-label="Minimum price"><input class="inp${S.fe?" bad":""}" id="fmax" inputmode="numeric" placeholder="Max" value="${esc(f.max)}" aria-label="Maximum price"></div>${errH(S.fe)}</div>
  <div class="row"><button class="btn ghost" data-act="resetf">Reset</button><button class="btn" data-act="applyf">Show results</button></div></div></div>`; };
 V.detail = ({id}) => { const l=findL(id); if(!l) return top("Item")+'<div class="pad">This item is no longer available.</div>'; const mine=l.seller==="me", s=SEL[l.seller], sv=S.saved.has(l.id);
  const ph=arts(l.art), gal=ph.length>1?`<div class="gal" id="gal">${ph.map((k,i)=>`<div><img class="pic" src="${PH[k]}" alt="${esc(l.title)}, photo ${i+1}"></div>`).join("")}</div><button class="gbtn" style="left:10px" data-act="galprev" aria-label="Previous photo">${I.back}</button><button class="gbtn" style="right:10px;transform:translateY(-50%) scaleX(-1)" data-act="galnext" aria-label="Next photo">${I.back}</button><span class="gcount" id="gcount">1/${ph.length}</span>`:pic(l.art,l.title);
  return `${top("Item")}<div class="dimg">${gal}<button class="heart${sv?" on":""}" style="width:36px;height:36px;top:10px;right:10px" data-save="${l.id}" aria-label="${sv?"Unsave":"Save"} item">${sv?I.heartF:I.heart}</button></div>
  <div class="pad"><div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1;min-width:0"><div class="price${l.price===0?" free":""}" style="font-size:22px">${l.price===0?"Free":"$"+l.price}${l.was?` <span style="font-size:14px;color:var(--mut);text-decoration:line-through;font-weight:600">$${l.was}</span>`:""}</div><div style="font-size:17px;font-weight:700">${esc(l.title)}</div><div class="meta" style="margin-top:3px">Posted ${esc(l.posted)}${l.counter&&l.price>0?' · <span style="color:var(--rustt);font-weight:700">Open to offers</span>':""}</div></div>${mine?"":`<button class="savepill${sv?" on":""}" data-save="${l.id}" aria-pressed="${sv}">${sv?I.heartF+"Saved":I.heart+"Save"}</button>`}</div>
  <div class="chips wrap">${l.tags.map(t=>`<button class="chip tag${S.followed.has(t)?" on":""}" data-follow="${esc(t)}" aria-pressed="${S.followed.has(t)}">${S.followed.has(t)?"Following":"Follow"} #${esc(t)}</button>`).join("")}</div>
  <dl class="kv"><dt>Condition</dt><dd>${esc(l.cond)}</dd><dt>Size</dt><dd>${esc(l.dims||"Not listed")}</dd><dt>Pickup</dt><dd>${esc(l.where)}</dd></dl>
  <p class="note" style="font-size:13px;color:var(--ink)">${esc(l.desc||"")}</p>${mine?"":sellerBox(s)}${l.price>0&&!mine?`<p class="note">${PAYNOTE}</p>`:""}</div>
  <div class="foot">${mine?`<button class="btn" data-act="manage" data-id="${l.id}">Manage listing</button>`:l.price===0?`<div class="row"><button class="btn out" data-act="message" data-id="${l.id}">Message</button><button class="btn" data-act="claim" data-id="${l.id}">Claim for free</button></div>`:`<div class="row"><button class="btn out" data-act="message" data-id="${l.id}">Message</button>${l.counter?`<button class="btn offer" data-act="offer" data-id="${l.id}">Make offer</button>`:""}<button class="btn" data-act="buy" data-id="${l.id}">Buy $${l.price}</button></div>`}</div>`; };
 V.offersheet = ({id}) => { const l=findL(id), o=S.ot; return `<div class="sheetbg" data-act="closesheet"><div class="sheet" data-stop role="dialog" aria-label="Make an offer"><div class="grab"></div><h3>Counter offer</h3>${itemBox(l,"Asking $"+l.price)}
  <div class="field"><label class="flabel" for="oamt">Your offer ($)</label><input class="inp${S.oe?" bad":""}" id="oamt" inputmode="decimal" placeholder="Type an amount" value="${esc(o.amt)}">${errH(S.oe)}</div>
  <div class="field"><label class="flabel" for="onote">Message to seller <span class="hint">(optional)</span></label><input class="inp" id="onote" placeholder="I can pick up Thursday" value="${esc(o.note)}"></div>
  <p class="note">The seller can accept, decline, or counter. Offers expire in 24 hours.</p><button class="btn orange" data-act="sendoffer" data-id="${l.id}">Send offer</button></div></div>`; };
 V.offerstatus = () => { const o=S.offer; if(!o) return top("Your offer")+'<div class="pad">No offer yet.</div>'; const l=findL(o.id), s=SEL[l.seller];
  const st=(c,t,sub,n)=>`<div class="step ${c}"><span class="s">${c==="done"?I.check:n}</span><div><b>${t}</b><small>${sub}</small></div></div>`; let body="",foot="";
  if(o.state==="sent"){ body=st("done","Offer sent","You offered $"+o.amt,1)+st("now","Waiting for "+esc(s.name),"Sellers usually reply within a few hours",2)+st("","Plan pickup","Message to agree on a time and place",3); foot=`<button class="btn ghost" disabled>Waiting for reply…</button>`; }
  else if(o.state==="countered"){ body=st("done","Offer sent","You offered $"+o.amt,1)+st("now",esc(s.name)+" countered at $"+o.counter,"Accept, decline, or send a new offer",2)+st("","Plan pickup","Message to agree on a time and place",3); foot=`<div class="row"><button class="btn ghost" data-act="decline">Decline</button><button class="btn offer" data-act="recounter">Counter</button><button class="btn" data-act="accept">Accept $${o.counter}</button></div>`; }
  else if(o.state==="accepted"){ body=st("done","Offer sent","You offered $"+o.amt,1)+st("done","Deal at $"+o.final,"Agree with "+esc(s.name)+" on how you'll pay. Dorm Cycle doesn't handle payment.",2)+st("now","Plan pickup","Message "+esc(s.name)+" to pick a time and place",3); foot=`<button class="btn" data-act="message" data-id="${l.id}">Message ${esc(s.name)}</button>`; }
  else { body=st("done","Offer sent","You offered $"+o.amt,1)+st("now","You declined the counter","The item is still listed",2); foot=`<button class="btn offer" data-act="offer" data-id="${l.id}">Make a new offer</button>`; }
  return `${top("Your offer")}<div class="pad">${itemBox(l,"Asking $"+l.price+" · "+esc(l.where))}${body}</div><div class="foot">${foot}</div>`; };
 V.chat = ({id}) => { const l=findL(id), s=SEL[l.seller], th=thread(id), price=S.offer&&S.offer.id===id&&S.offer.final!=null?S.offer.final:l.price;
  const q=th.msgs.some(m=>m.kind==="prop"&&m.ok)?["See you then!","Running 5 minutes late"]:th.msgs.some(m=>m.kind==="prop")?["That time works","Can we do another day?"]:["Is this still available?","When can I pick it up?"];
  return `${top(s.name,{right:`<span class="ver">${I.shield}Verified</span>`})}<div class="bubbles"><div class="sys">About: ${esc(l.title)} · ${price===0?"Free":"$"+price}</div>
  ${th.msgs.map(m=>m.kind==="prop"?`<div class="pcard"><b style="font-size:13.5px">Pickup proposal</b><span style="font-size:12.5px">${esc(m.when)}<br>${esc(m.where)}</span>${m.ok?`<span class="badge o" style="align-self:flex-start">Confirmed</span>`:`<div class="row"><button class="btn out" data-act="newtime" data-id="${id}">Propose new time</button><button class="btn" data-act="confirmprop" data-id="${id}">Accept</button></div>`}</div>`:`<div class="bub ${m.me?"me":"them"}">${esc(m.t)}</div>`).join("")}
  ${th.typing?`<div class="sys">${esc(s.name)} is typing…</div>`:""}${th.msgs.some(m=>m.kind==="prop"&&m.ok)?`<button class="btn" data-act="topickup" style="margin-top:6px">Go to pickup</button>`:""}</div>
  <div class="composer"><div class="chips">${q.map(x=>`<button class="chip" data-qmsg="${esc(x)}">${esc(x)}</button>`).join("")}</div>${errH(S.ce)}<form id="cform"><input class="inp" id="cmsg" placeholder="Write a message" aria-label="Message" autocomplete="off"><button class="send" type="submit">Send</button></form></div>`; };
 V.propose = ({id}) => { const p=S.pt; return `${top("Propose a new time")}<div class="pad">
  <div class="field"><label class="flabel" for="pday">Day</label><select class="inp" id="pday">${["Thu, May 7","Fri, May 8","Sat, May 9"].map(d=>`<option${d===p.day?" selected":""}>${d}</option>`).join("")}</select></div>
  <div class="field"><label class="flabel" for="ptime">Time</label><input class="inp${S.pe?" bad":""}" id="ptime" placeholder="e.g. 4:30 PM" value="${esc(p.time)}">${errH(S.pe)}<span class="hint">Pickups run 8:00 AM to 9:00 PM.</span></div>
  <div class="field"><label class="flabel" for="pspot">Spot</label><select class="inp" id="pspot">${SPOTS.map(x=>`<option${x===p.spot?" selected":""}>${esc(x)}</option>`).join("")}</select></div>
  <div class="field"><label class="flabel" for="pnote">Note <span class="hint">(optional)</span></label><input class="inp" id="pnote" placeholder="I'll be in a red jacket" value="${esc(p.note)}"></div>
  </div><div class="foot"><button class="btn" data-act="sendprop" data-id="${id}">Send proposal</button></div>`; };
 V.inbox = () => { const ids=Object.keys(S.threads); return `${top("Messages")}<div class="pad" style="gap:0">${S.pickup?`<button class="lrow" data-act="topickup">${mini("fridge31")}<div class="g"><b>Pickup · Mini fridge</b><span class="meta">${esc(S.pickup.when)}</span></div><span class="badge o">Upcoming</span></button>`:""}
  ${ids.length?ids.map(i=>{const l=findL(+i),t=S.threads[i],s=SEL[l.seller],last=t.msgs[t.msgs.length-1];return `<button class="lrow" data-act="message" data-id="${i}"><div class="av" style="background:${s.color}">${s.name[0]}</div><div class="g"><b>${esc(s.name)} · ${esc(l.title)}</b><span class="meta">${esc(last?(last.kind==="prop"?"Pickup proposal":last.t):"No messages yet")}</span></div></button>`}).join(""):(S.pickup?"":`<div class="empty"><b>No messages yet</b><span>Message a seller from any listing.</span></div>`)}</div>`; };
 V.pickup = () => { const p=S.pickup; return `${top("Pickup day")}<div class="pad">${itemBox(findL(1),"$"+p.price+" · from "+esc(SEL.morgan.name))}
  <dl class="kv"><dt>When</dt><dd>${esc(p.when)}</dd><dt>Where</dt><dd>${esc(p.where)}</dd><dt>Agreed price</dt><dd>$${p.price}</dd></dl>
  <p class="note">${PAYNOTE} Settle up with ${esc(SEL.morgan.name)} however you two agreed.</p>
  <div class="field"><label class="flabel" for="pcode">Pickup code from ${esc(SEL.morgan.name)}</label><input class="inp${S.ke?" bad":""}" id="pcode" inputmode="numeric" maxlength="4" placeholder="4 digits" value="${esc(S.kv||"")}">${errH(S.ke)}<span class="hint">Ask the seller for the code on their screen. For this test, the code is 4827.</span></div>
  </div><div class="foot"><button class="btn" data-act="confirmpickup">Confirm pickup</button><button class="btn ghost" data-act="noshow">Seller didn't show</button></div>`; };
 V.impact = () => `${top("Pickup complete",{back:false})}<div class="pad center" style="padding-top:30px"><div class="ok">${I.leaf}</div><b style="font-size:18px">You kept a mini fridge out of the trash</b><span class="sub">That's about 52 lb diverted and $25 saved versus buying new.</span></div><div class="foot"><button class="btn" data-act="torate">Rate ${esc(SEL.morgan.name)}</button></div>`;
 V.rate = () => { const r=S.rt, s=SEL.morgan, T=["Showed up on time","Matched the photos","Matched the condition","Easy to coordinate"];
  return `${top("Rate "+s.name)}<div class="pad"><div class="center"><div class="av" style="background:${s.color};width:52px;height:52px;font-size:20px">${s.name[0]}</div><b style="font-size:15px">How did it go?</b><span class="sub">Mini fridge, 3.1 cu ft · $${S.pickup?S.pickup.price:55}</span></div>
  <div class="bigstars" role="radiogroup" aria-label="Star rating">${[1,2,3,4,5].map(n=>`<button class="${r.n>=n?"on":""}" data-star="${n}" role="radio" aria-checked="${r.n===n}" aria-label="${n} star${n>1?"s":""}">${I.star}</button>`).join("")}</div>
  <div class="center" style="gap:0"><span class="sub">${["Tap a star to rate","Poor","Fair","Good","Great","Excellent"][r.n]}</span></div>${errH(S.re)}
  <div class="field"><span class="flabel">What went well? <span class="hint">(optional)</span></span><div class="chips wrap">${T.map(t=>`<button class="chip${r.tags.has(t)?" on":""}" data-rtag="${esc(t)}">${t}</button>`).join("")}</div></div>
  <div class="field"><label class="flabel" for="rtxt">Comment <span class="hint">(optional, shown on ${esc(s.name)}'s profile)</span></label><textarea class="inp" id="rtxt" rows="3" maxlength="300" placeholder="Anything others should know?">${esc(r.txt)}</textarea><div class="count" id="rcount">${r.txt.length}/300</div></div>
  <p class="note">Ratings show on profiles next to the verified badge.</p></div><div class="foot"><button class="btn" data-act="submitrate">Submit rating</button></div>`; };
 V.profile = () => { const sv=[...S.saved].map(findL).filter(Boolean); return `${top("Profile")}<div class="pad">
  <div class="seller"><div class="av" style="background:var(--g)">M</div><div style="flex:1"><b>You</b> <span class="ver">${I.shield}Verified</span><div class="meta">Emory community member</div></div></div>
  <button class="lrow" data-act="alerts" style="padding:6px 0"><span class="pico">${I.bell}</span><div class="g"><b>Alerts</b><span class="meta">New listings, offers and price drops</span></div>${unread()?`<span class="badge o">${unread()} new</span>`:""}</button>
  <button class="lrow" data-act="prefs" style="padding:6px 0"><span class="pico">${I.sliders}</span><div class="g"><b>Preferences</b><span class="meta">${esc(prefSummary())}</span></div></button>
  <button class="lrow" data-act="mylist" style="padding:6px 0"><div class="g"><b>My listings</b><span class="meta">${S.mine.length} posted</span></div></button>
  <div class="sec"><h3>Saved (${sv.length})</h3></div>${sv.length?`<div class="grid">${sv.map(card).join("")}</div>`:`<div class="empty"><b>Nothing saved yet</b><span>Tap Save or the heart on a listing to save it.</span></div>`}
  <div class="sec"><h3>Tags you follow</h3></div>${S.followed.size?`<div class="chips wrap">${[...S.followed].map(t=>`<button class="chip tag on" data-follow="${esc(t)}">#${esc(t)} · Unfollow</button>`).join("")}</div>`:'<p class="note">You are not following any tags.</p>'}</div>`; };
 /* alerts and preferences (Task 5) */
 function alertList(){ const n=S.prefs.notif, out=[];
  if(n.price) [...S.saved].map(findL).filter(l=>l&&l.was&&l.price<l.was).forEach(l=>out.push({kind:"price",id:l.id,key:"p"+l.id,title:"Price drop on a saved item",sub:`${l.title}: now $${l.price}, was $${l.was}`,when:"Just now",art:l.art}));
  if(n.replies&&S.offer&&S.offer.state==="countered"){ const l=findL(S.offer.id); out.push({kind:"offer",id:l.id,key:"o"+l.id+S.offer.counter,title:SEL[l.seller].name+" countered your offer",sub:`${l.title}: $${S.offer.counter}`,when:"Just now",art:l.art}); }
  if(n.tags) [...S.followed].forEach(t=>{ const l=S.listings.find(x=>x.tags.includes(t)); if(l) out.push({kind:"tag",id:l.id,key:"t"+t+l.id,title:"New in #"+t,sub:l.title,when:l.posted,art:l.art}); });
  return out; }
 const unread = () => alertList().filter(a=>!S.seenAlerts.has(a.key)).length;
 const prefSummary = () => { const p=S.prefs; const parts=[p.max!==""?"Under $"+p.max:"Any price"]; if(p.campus) parts.push("campus pickup"); if(p.spot) parts.push(p.spot.split(" (")[0]); return parts.join(" · "); };
 const readPrefs = () => { const d=S.pd; if(!d) return; const m=$("#prmax"); if(m) d.max=m.value.trim().replace("$",""); const sp=$("#prspot"); if(sp) d.spot=sp.value; };
 V.alerts = () => { const L=alertList(); return `${top("Alerts")}<div class="pad" style="gap:0">${L.length?L.map((a,i)=>`<button class="lrow" data-alert="${i}">${mini(a.art)}<div class="g"><b>${esc(a.title)}${S.seenAlerts.has(a.key)?"":'<span class="newdot" aria-label="new"></span>'}</b><span class="meta">${esc(a.sub)} · ${esc(a.when)}</span></div></button>`).join(""):`<div class="empty"><b>No alerts yet</b><span>Follow tags on listings, or turn on more alerts in Preferences.</span></div>`}
  <p class="note" style="margin-top:12px">Choose which alerts you get in <button class="linkbtn" data-act="prefs">Preferences</button>.</p></div>`; };
 V.prefs = () => { const d=S.pd||(S.pd=JSON.parse(JSON.stringify(S.prefs)));
  const tg=(k,on,label)=>`<div class="switch">${label}<button class="tog${on?" on":""}" data-ptog="${k}" aria-pressed="${on}" aria-label="${label}"></button></div>`;
  return `${top("Preferences")}<div class="pad">
  <div class="sec"><h3>When buying</h3></div>
  <div class="field"><label class="flabel" for="prmax">Max price ($)</label><input class="inp${S.pre?" bad":""}" id="prmax" inputmode="numeric" placeholder="No limit" value="${esc(d.max)}">${errH(S.pre)}<span class="hint">Search starts with this filter.</span></div>
  ${tg("campus",d.campus,"Campus pickup only")}
  <div class="sec" style="margin-top:8px"><h3>When selling</h3></div>
  <div class="field"><label class="flabel" for="prspot">Default pickup spot</label><select class="inp" id="prspot"><option value="">Choose each time</option>${SPOTS.map(x=>`<option${x===d.spot?" selected":""}>${esc(x)}</option>`).join("")}</select><span class="hint">Filled in for you when you post an item.</span></div>
  ${tg("offers",d.offers,"Allow counter offers by default")}
  <div class="sec" style="margin-top:8px"><h3>Alerts</h3></div>
  ${tg("tags",d.notif.tags,"New listings in tags I follow")}
  ${tg("price",d.notif.price,"Price drops on saved items")}
  ${tg("replies",d.notif.replies,"Offers and counter offers")}
  ${tg("messages",d.notif.messages,"New messages")}
  </div><div class="foot"><button class="btn" data-act="saveprefs">Save preferences</button></div>`; };
 /* selling (Task 1) */
 const D = () => S.draft || (S.draft = {photos:0,title:"",cat:"",cond:"",dims:"",w:"",dp:"",h:"",unit:"in",catOther:"",offspot:"",desc:"",tags:[],type:"fixed",price:"",counter:S.prefs.offers,spot:S.prefs.spot||"",err:{}});
 V.sell1 = () => { const d=D(); return `${top("Sell an item",{back:false})}<div class="pad"><div class="cam"><div class="bgpic">${pic("mylamp")}</div><div class="fr">${pic("mylamp","Your table lamp in the camera frame")}</div><span class="cap">Center the item in the frame</span></div>
  <button class="shutter" data-act="snap" aria-label="Take photo"></button>
  <div class="photos">${Array.from({length:d.photos},()=>`<div class="ph">${pic("mylamp")}</div>`).join("")}${d.photos<3?`<button class="ph add" data-act="snap">${I.plus.replace("<svg",'<svg width="18" height="18"')}Add photo</button>`:""}</div>
  ${errH(d.err.photo)}<p class="note">${d.photos}/3 photos.</p></div><div class="foot"><button class="btn" data-act="s1next">Next</button></div>`; };
 V.sell2 = () => { const d=D(); const C=["New","Like new","Good","Fair"], CAT=["Lighting","Furniture","Kitchen","Storage","Decor","Other"];
  return `${top("Describe your item")}<div class="pad"><div class="ai">${I.spark}<div><b>Looks like a table lamp.</b> Type the details below. Buyers search by title and tags.</div></div>
  <div class="field"><label class="flabel" for="stitle">Title</label><input class="inp${d.err.title?" bad":""}" id="stitle" maxlength="60" placeholder="e.g. Table lamp, ribbed shade" value="${esc(d.title)}">${errH(d.err.title)}</div>
  <div class="field"><span class="flabel">Category</span><div class="chips wrap">${CAT.map(c=>`<button class="chip${d.cat===c?" on":""}" data-cat="${c}">${c==="Other"?"+ Other":c}</button>`).join("")}</div>${d.cat==="Other"?`<input class="inp${d.err.cat?" bad":""}" id="scatx" maxlength="30" placeholder="Name the category, e.g. Bedding" aria-label="Category name" value="${esc(d.catOther)}">`:""}${errH(d.err.cat)}</div>
  <div class="field"><span class="flabel">Condition</span><div class="chips wrap">${C.map(c=>`<button class="chip${d.cond===c?" on":""}" data-cond="${c}">${c}</button>`).join("")}</div>${errH(d.err.cond)}</div>
  <div class="field"><label class="flabel" for="sdesc">Description <span class="hint">(optional)</span></label><textarea class="inp" id="sdesc" rows="2" placeholder="Warm light, works great">${esc(d.desc)}</textarea></div>
  <div class="field"><span class="flabel">Size <span class="hint">(optional, numbers only)</span></span><div class="row">${[["sw","Width",d.w],["sd","Depth",d.dp],["sh","Height",d.h]].map(([i,lb,v])=>`<input class="inp${d.err.dims?" bad":""}" id="${i}" inputmode="decimal" placeholder="${lb}" aria-label="${lb}" value="${esc(v)}">`).join("")}<select class="inp unit" id="sunit" aria-label="Unit">${["in","cm","ft"].map(u=>`<option${u===d.unit?" selected":""}>${u}</option>`).join("")}</select></div>${errH(d.err.dims)}<button class="chip" data-act="measure" style="align-self:flex-start">Measure with camera</button></div>
  <div class="field"><label class="flabel" for="stags">Tags <span class="hint">(separate with commas)</span></label><input class="inp" id="stags" placeholder="lamp, decor" value="${esc(d.tags.join(", "))}"></div>
  </div><div class="foot"><button class="btn" data-act="s2next">Next: price</button></div>`; };
 V.sell3 = () => { const d=D(); return `${top("Price")}<div class="pad"><div class="seg">${[["free","Free"],["fixed","Fixed price"],["bid","Bidding"]].map(([k,l])=>`<button class="${d.type===k?"on":""}" data-type="${k}">${l}</button>`).join("")}</div>
  ${d.type==="free"?`<div class="ai">${I.check}<div>Free items get claimed fastest. The first person to claim it gets it.</div></div>`:
  `<div class="field"><label class="flabel" for="sprice">${d.type==="bid"?"Starting bid ($)":"Price ($)"}</label><input class="inp${d.err.price?" bad":""}" id="sprice" inputmode="decimal" placeholder="0" value="${esc(d.price)}">${errH(d.err.price)}<span class="hint">Similar lamps sold for $8 to $15 on Dorm Cycle.</span></div>
  ${d.type==="fixed"?`<div class="switch">Allow counter offers<button class="tog${d.counter?" on":""}" data-act="togcounter" aria-pressed="${d.counter}" aria-label="Allow counter offers"></button></div>`:`<p class="note">Bidding closes 24 hours before your pickup window.</p>`}
  <p class="note">${PAYNOTE}</p>`}
  </div><div class="foot"><button class="btn" data-act="s3next">Next: pickup</button></div>`; };
 V.sell4 = () => { const d=D(); return `${top("Pickup")}<div class="pad">
  <div class="field"><label class="flabel" for="sspot">Pickup spot</label><select class="inp${d.err.spot?" bad":""}" id="sspot"><option value="">Choose a spot</option>${SPOTS.map(x=>`<option${x===d.spot?" selected":""}>${esc(x)}</option>`).join("")}<option${d.spot==="Off campus"?" selected":""}>Off campus</option></select>${d.spot==="Off campus"?`<input class="inp${d.err.spot?" bad":""}" id="soff" maxlength="80" placeholder="Type a public spot, e.g. Kroger on Ponce, front entrance" aria-label="Off-campus pickup spot" value="${esc(d.offspot)}">`:""}${errH(d.err.spot)}<span class="hint">${d.spot==="Off campus"?"Choose a busy public place. Don't post a home address.":"Campus spots are public. Blue-light phones reach Emory Police."}</span></div>
  </div><div class="foot"><button class="btn" data-act="s4next">Preview</button></div>`; };
 V.sell5 = () => { const d=D(), price=d.type==="free"?"Free":(d.type==="bid"?"Bids from $":"$")+(+d.price);
  return `${top("Preview")}<div class="dimg">${pic("mylamp","Your table lamp")}</div><div class="pad"><div><div class="price" style="font-size:22px">${price}</div><div style="font-size:17px;font-weight:700">${esc(d.title)}</div>${d.type==="fixed"&&d.counter?'<div class="meta" style="color:var(--rustt);font-weight:700">Open to offers</div>':""}</div>
  <dl class="kv"><dt>Category</dt><dd>${esc(d.cat==="Other"?d.catOther.trim():d.cat)}</dd><dt>Condition</dt><dd>${esc(d.cond)}</dd><dt>Size</dt><dd>${esc(d.dims||"Not listed")}</dd><dt>Pickup</dt><dd>${esc(d.spot==="Off campus"?d.offspot.trim()+" (off campus)":d.spot)}</dd><dt>Tags</dt><dd>${d.tags.length?d.tags.map(t=>"#"+esc(t)).join(" "):"None"}</dd></dl>
  ${d.desc?`<p class="note" style="color:var(--ink);font-size:13px">${esc(d.desc)}</p>`:""}</div><div class="foot"><div class="row"><button class="btn out" data-act="edit2">Edit</button><button class="btn" data-act="post">Post listing</button></div></div>`; };
 V.mylist = () => `${top("My listings")}<div class="pad" style="gap:0">${S.mine.length?S.mine.map(l=>`<button class="lrow" data-act="manage" data-id="${l.id}">${mini(l.art)}<div class="g"><b>${esc(l.title)}</b><span class="meta">${l.price===0?"Free":"$"+l.price} · ${l.sold?"Sold":"Active"}</span></div><span class="badge${l.sold?" o":""}">${l.sold?"Sold":"Active"}</span></button>`).join(""):`<div class="empty"><b>No listings yet</b><span>Tap Sell to post your first item.</span></div>`}</div>`;
 V.manage = ({id}) => { const l=findL(id), m=S.mt||(S.mt={price:String(l.price)}); return `${top("Manage listing")}<div class="pad">${itemBox(l,"Posted "+esc(l.posted))}
  <div class="field"><label class="flabel" for="mprice">Price ($, 0 for free)</label><input class="inp${S.me?" bad":""}" id="mprice" inputmode="decimal" value="${esc(m.price)}">${errH(S.me)}</div>
  <button class="btn ghost" data-act="marksold" data-id="${l.id}">${l.sold?"Mark as available":"Mark as sold"}</button></div><div class="foot"><button class="btn" data-act="savemanage" data-id="${l.id}">Save changes</button></div>`; };

 function renderTabs(){ const T=[["home","Home",I.home],["search","Search",I.search],["sell","Sell",I.plus],["inbox","Messages",I.chat],["profile","Profile",I.user]];
  tb.innerHTML=T.map(([k,l,ic])=>`<button class="${k==="sell"?"sell ":""}${S.tab===k?"on":""}" data-tab="${k}" aria-label="${l}">${k==="sell"?`<span class="ic">${ic}</span>`:ic}${l}</button>`).join("");
  tb.hidden = S.tab==="tasks";
  if(S.active){ const t=TASKS.find(x=>x.id===S.active); bar.hidden=false; bar.innerHTML=`<span>Task ${t.id}: ${esc(t.prompt)}</span><button data-act="menu">Menu</button>`; } else if(S.tab!=="tasks"){ bar.hidden=false; bar.innerHTML=`<span>Exploring freely</span><button data-act="menu">Task menu</button>`; } else bar.hidden=true; }
 function render(toTop){ const c=cur(); const base={filters:1,offersheet:1}; let h="";
  if(base[c.v]){ const p=S.stack[S.stack.length-2]; h=V[p.v](p)+V[c.v](c); } else h=V[c.v](c);
  const y=sc.scrollTop; sc.innerHTML=h; sc.scrollTop=toTop?0:y; if(c.v==="chat") sc.scrollTop=sc.scrollHeight; if(c.v==="alerts") alertList().forEach(a=>S.seenAlerts.add(a.key)); renderTabs(); }

 const allowedTab = { 1:["sell","profile"], 2:["home","search","profile"], 3:["home","search","inbox"], 4:["inbox"], 5:["profile","home","search"] };
 function setTab(t){ if(S.active && !allowedTab[S.active].includes(t)){ const t0=TASKS.find(x=>x.id===S.active); wrong(`For Task ${t0.id}, stay in this flow or use the back arrow. Tap Menu to switch tasks.`); return; }
  S.tab=t; S.stack=[{v:{home:"home",search:"search",sell:"sell1",inbox:"inbox",profile:"profile"}[t]}]; render(true); }
 const readF=()=>{ S.ft.min=$("#fmin").value.trim(); S.ft.max=$("#fmax").value.trim(); };
 const readD=()=>{ const d=D(), g=id=>{const e=$("#"+id);return e?e.value:null}; let v;
  if((v=g("stitle"))!==null)d.title=v; if((v=g("sw"))!==null)d.w=v.trim(); if((v=g("sd"))!==null)d.dp=v.trim(); if((v=g("sh"))!==null)d.h=v.trim(); if((v=g("sunit"))!==null)d.unit=v; if((v=g("scatx"))!==null)d.catOther=v; if((v=g("soff"))!==null)d.offspot=v; d.dims=[[d.w,"W"],[d.dp,"D"],[d.h,"H"]].filter(x=>x[0]!=="").map(x=>x[0]+" "+d.unit+" "+x[1]).join(" × "); if((v=g("sdesc"))!==null)d.desc=v; if((v=g("stags"))!==null)d.tags=v.split(",").map(x=>x.trim().replace(/^#/,"").toLowerCase()).filter(Boolean);
  if((v=g("sprice"))!==null)d.price=v.trim().replace("$",""); if((v=g("sspot"))!==null)d.spot=v; };
 const readR=()=>{ const e=$("#rtxt"); if(e&&S.rt) S.rt.txt=e.value; };
 const readP=()=>{ const p=S.pt; ["day","time","spot","note"].forEach(k=>{const e=$("#p"+k); if(e) p[k]=e.value;}); };
 function checkT2(){ if(S.active!==2) return; const ok=[...S.saved].map(findL).some(l=>l&&l.tags.includes("minifridge")&&l.pickup==="campus"&&l.price<70); if(ok&&S.followed.has("minifridge")) complete(2,"You saved a campus-pickup mini fridge under $70 and followed #minifridge."); }
 function sendMsg(txt){ const c=cur(); txt=(txt||"").trim(); if(!txt){ S.ce="Type a message or tap a suggestion, edit it if you like, then tap Send."; render(); return; }
  S.ce=null; const th=thread(c.id); th.msgs.push({me:true,t:txt}); th.typing=true; render();
  setTimeout(()=>{ th.typing=false; const n=th.msgs.filter(m=>m.me).length;
   if(!th.msgs.some(m=>m.kind==="prop")){ th.msgs.push({me:false,t:"Hi! I'm around campus all week."}); th.msgs.push({kind:"prop",when:"Thu, May 7 · 4:30 PM",where:SPOTS[0],ok:false}); }
   else th.msgs.push({me:false,t:n>2?"Sounds good, see you then.":"Got it, thanks!"});
   if(cur().v==="chat") render(); },900); }

 const A = {
  back(){ S.fe=S.oe=S.me=S.ce=S.pe=S.ke=S.pre=null; S.pd=null; S.mt=null; back(); },
  menu(){ S.active=null; S.tab="tasks"; S.stack=[{v:"tasks"}]; render(true); },
  explore(){ S.active=null; S.tab="home"; S.stack=[{v:"home"}]; render(true); },
  tosearch(){ setTab("search"); setTimeout(()=>{const q=$("#q"); q&&q.focus();},0); },
  filters(){ S.ft=Object.assign({},S.filters); S.fe=null; go("filters"); },
  closesheet(){ S.fe=S.oe=null; S.stack.pop(); render(); },
  resetf(){ S.ft={free:false,campus:false,min:"",max:""}; S.fe=null; render(); },
  applyf(){ readF(); const f=S.ft, bad=x=>x!==""&&(isNaN(+x)||+x<0);
   if(bad(f.min)||bad(f.max)){ S.fe="Prices must be numbers, 0 or more."; render(); return; }
   if(f.min!==""&&f.max!==""&&+f.min>+f.max){ S.fe=`Min ($${f.min}) is higher than max ($${f.max}). Swap them or change one.`; render(); return; }
   S.filters=f; S.fe=null; S.stack.pop(); render(); },
  clearf(){ S.filters={free:false,campus:false,min:"",max:""}; render(); },
  offer(id){ if(S.active&&S.active!==3){ wrong("Making an offer is Task 3. Tap Menu to switch tasks."); return; } S.ot={amt:"",note:""}; S.oe=null; if(cur().v!=="detail") S.stack.push({v:"detail",id}); go("offersheet",{id}); },
  sendoffer(id){ const l=findL(id), a=$("#oamt").value.trim().replace("$",""); S.ot={amt:a,note:$("#onote").value}; let m=null;
   if(a==="") m="Type an offer amount."; else if(isNaN(+a)||+a<=0) m="Enter a dollar amount greater than $0."; else if(+a>=l.price) m=`$${a} is at or above the $${l.price} asking price. Tap Buy instead.`; else if(+a<l.price*0.5) m=`Offers must be at least half the asking price ($${Math.ceil(l.price/2)}).`;
   if(m){ S.oe=m; render(); return; }
   S.offer={id,amt:+(+a).toFixed(2),state:"sent"}; S.ot=null; S.stack.pop(); go("offerstatus"); toast("Offer sent to "+SEL[l.seller].name);
   setTimeout(()=>{ if(!S.offer||S.offer.state!=="sent") return; S.offer.counter=Math.min(l.price-1,Math.max(S.offer.amt+1,Math.round((S.offer.amt+l.price)/2/5)*5)); S.offer.state="countered"; if(cur().v==="offerstatus") render(); },1800); },
  accept(){ S.offer.final=S.offer.counter; S.offer.state="accepted"; if(S.active===3) complete(3,`Offer accepted · $${S.offer.final} with ${SEL[findL(S.offer.id).seller].name}. Next, arrange the pickup.`); else render(); },
  decline(){ S.offer.state="declined"; render(); },
  recounter(){ S.ot={amt:"",note:""}; S.oe=null; go("offersheet",{id:S.offer.id}); },
  buy(id){ if(S.active===3){ wrong("Task 3 asks you to make an offer. Tap Make offer instead of Buy."); return; } const l=findL(id); S.offer={id,amt:l.price,final:l.price,state:"accepted"}; go("offerstatus"); },
  claim(id){ if(S.active===2){ wrong("Claiming isn't part of Task 2. Tap Save to keep the fridge on your list, then follow #minifridge."); return; } toast("Claimed. Message the seller to plan pickup."); go("chat",{id}); },
  message(id){ if(S.active===2){ wrong("Messaging isn't part of Task 2. Tap Save on the item and follow the tag."); return; } S.ce=null; go("chat",{id}); },
  newtime(id){ S.pt={day:"Fri, May 8",time:"",spot:SPOTS[0],note:""}; S.pe=null; go("propose",{id}); },
  sendprop(id){ readP(); const p=S.pt, t=p.time.trim().toUpperCase().replace(/\s+/g,""); const m=t.match(/^(\d{1,2})(?::(\d{2}))?(AM|PM)$/);
   let e=null; if(!p.time.trim()) e="Type a time, like 4:30 PM."; else if(!m||+m[1]<1||+m[1]>12||(m[2]&&+m[2]>59)) e="Use a time like 4:30 PM or 11 AM.";
   else { let h=+m[1]%12+(m[3]==="PM"?12:0); if(h<8||h>21||(h===21&&m[2]&&+m[2]>0)) e="Pickups run 8:00 AM to 9:00 PM. Choose a time in that window."; }
   if(e){ S.pe=e; render(); return; }
   const th=thread(id); const old=th.msgs.find(x=>x.kind==="prop"&&!x.ok); if(old) old.ok="replaced";
   th.msgs=th.msgs.filter(x=>x.ok!=="replaced"); th.msgs.push({me:true,t:`Can we do ${p.day} at ${p.time.trim()}?${p.note?" "+p.note:""}`}); th.msgs.push({kind:"prop",when:`${p.day} · ${p.time.trim()}`,where:p.spot,ok:false});
   S.stack.pop(); render(true); setTimeout(()=>{ th.msgs.push({me:false,t:"That works for me. Tap Accept to lock it in."}); if(cur().v==="chat") render(); },800); },
  confirmprop(id){ const th=thread(id), p=th.msgs.find(x=>x.kind==="prop"&&!x.ok); if(!p) return; p.ok=true; const l=findL(id);
   S.pickup={when:p.when,where:p.where,price:S.offer&&S.offer.id===id&&S.offer.final!=null?S.offer.final:l.price}; th.msgs.push({me:false,t:"Confirmed! My pickup code is 4827."}); toast("Pickup set for "+p.when); render(); },
  topickup(){ if(!S.pickup){ return; } S.kv=""; S.ke=null; go("pickup"); },
  confirmpickup(){ const v=$("#pcode").value.trim(); S.kv=v; if(!/^\d{4}$/.test(v)){ S.ke="Enter the 4-digit code from the seller."; render(); return; } if(v!=="4827"){ S.ke="That code doesn't match. Check the code on the seller's screen."; render(); return; } S.ke=null; S.stack=[{v:"impact"}]; render(true); },
  noshow(){ toast("Reported. Morgan gets a no-show mark and Dorm Cycle will follow up."); },
  torate(){ S.rt={n:0,tags:new Set(),txt:""}; S.re=null; go("rate"); },
  submitrate(){ readR(); const r=S.rt; if(!r.n){ S.re="Choose 1 to 5 stars before submitting."; render(); return; }
   const s=SEL.morgan; S.reviews.morgan.push({who:"You",n:r.n,t:[...r.tags].join(" · "),txt:r.txt.trim()}); s.rating=+(((s.rating*s.count)+r.n)/(s.count+1)).toFixed(1); s.count++;
   if(S.active===4) complete(4,`You rated Morgan ${r.n} star${r.n>1?"s":""}. Morgan's profile now shows ${s.rating.toFixed(1)} from ${s.count} exchanges.`); else { toast("Rating submitted"); S.stack=[{v:"inbox"}]; S.tab="inbox"; render(true); } },
  snap(){ const d=D(); if(d.photos<3){ d.photos++; d.err.photo=null; } render(); },
  s1next(){ const d=D(); if(!d.photos){ d.err.photo="Take at least one photo so buyers can see the item."; render(); return; } go("sell2"); },
  measure(){ readD(); const d=D(); d.w="10"; d.dp="10"; d.h="11"; d.unit="in"; d.err.dims=null; d.dims="10 in W × 10 in D × 11 in H"; toast("Size estimated from your camera. Check the numbers."); render(); },
  s2next(){ readD(); const d=D(); d.err={}; if(d.title.trim().length<3) d.err.title="Add a title of at least 3 characters, like \"Table lamp, ribbed shade\"."; if(!d.cat) d.err.cat="Pick a category."; else if(d.cat==="Other"&&d.catOther.trim().length<2) d.err.cat="Type a name for your category."; const nums=[d.w,d.dp,d.h].filter(x=>x!==""); if(nums.some(x=>isNaN(+x)||+x<=0)) d.err.dims="Use numbers only for size, like 11. Pick the unit on the right."; if(!d.cond) d.err.cond="Pick the condition that fits best.";
   if(d.err.title||d.err.cat||d.err.cond||d.err.dims){ render(); return; } go("sell3"); },
  togcounter(){ readD(); D().counter=!D().counter; render(); },
  s3next(){ readD(); const d=D(); d.err={}; if(d.type!=="free"){ const p=d.price; if(p===""||isNaN(+p)||+p<=0) d.err.price="Enter a price above $0, or choose Free."; else if(+p>2000) d.err.price="Prices over $2,000 aren't allowed."; }
   if(d.err.price){ render(); return; } go("sell4"); },
  s4next(){ readD(); const d=D(); d.err={}; if(!d.spot) d.err.spot="Choose where buyers pick it up."; else if(d.spot==="Off campus"&&d.offspot.trim().length<3) d.err.spot="Type the off-campus spot where buyers pick it up.";
   if(d.err.spot){ render(); return; } go("sell5"); },
  edit2(){ S.stack=[{v:"sell1"},{v:"sell2"}]; render(true); },
  post(){ const d=D(); const l={id:S.nextId++,title:d.title.trim(),art:"mylamp",price:d.type==="free"?0:+d.price,cond:d.cond,dims:d.dims,desc:d.desc,tags:d.tags.length?d.tags:["lamp"],pickup:d.spot==="Off campus"?"off":"campus",where:d.spot==="Off campus"?d.offspot.trim()+" (off campus)":d.spot,seller:"me",counter:d.type==="fixed"&&d.counter,posted:"Just now",sold:false};
   S.mine.push(l); S.draft=null;
   if(S.active===1) complete(1,`"${l.title}" is live at ${l.price===0?"Free":"$"+l.price}, pickup at ${l.where}. People following #${l.tags[0]} were notified.`);
   else { toast("Your listing is live"); S.tab="profile"; S.stack=[{v:"profile"},{v:"mylist"}]; render(true); } },
  mylist(){ go("mylist"); },
  manage(id){ S.mt=null; S.me=null; go("manage",{id}); },
  savemanage(id){ const l=findL(id), p=$("#mprice").value.trim().replace("$",""); S.mt={price:p}; if(p===""||isNaN(+p)||+p<0){ S.me="Enter a price of $0 or more. Use 0 to make it free."; render(); return; }
   const old=l.price; l.price=+p; S.mt=null; S.me=null; toast(old!==l.price?`Price updated from $${old} to $${l.price}`:"Listing updated"); back(); },
  toalerts(){ if(S.active&&!allowedTab[S.active].includes("profile")){ wrong("Alerts aren't part of this task. Tap Menu to switch tasks."); return; } S.tab="profile"; S.stack=[{v:"profile"},{v:"alerts"}]; render(true); },
  alerts(){ go("alerts"); },
  prefs(){ S.pd=null; S.pre=null; go("prefs"); },
  saveprefs(){ readPrefs(); const d=S.pd; if(d.max!==""&&!/^\d+(\.\d{1,2})?$/.test(d.max)){ S.pre="Enter a dollar amount, like 40, or leave it blank for no limit."; render(); return; }
   S.prefs=d; S.pd=null; S.pre=null; S.filters={free:false,campus:d.campus,min:"",max:d.max}; toast("Preferences saved. Search now starts with your filters."); back(); },
  galnext(){ const g=$("#gal"); if(g) g.scrollBy({left:g.clientWidth,behavior:"smooth"}); },
  galprev(){ const g=$("#gal"); if(g) g.scrollBy({left:-g.clientWidth,behavior:"smooth"}); },
  marksold(id){ const l=findL(id); l.sold=!l.sold; toast(l.sold?"Marked as sold":"Listing is active again"); render(); }
 };

 const onClick = e => { const t=e.target;
  const tab=t.closest("[data-tab]"); if(tab){ setTab(tab.dataset.tab); return; }
  const st=t.closest("[data-start]"); if(st){ startTask(+st.dataset.start); return; }
  if(t.closest(".taskbar [data-act]")){ A.menu(); return; }
  if(t.closest("[data-stop]")&&!t.closest("[data-act],[data-ft]")) return;
  const sv=t.closest("[data-save]"); if(sv){ e.stopPropagation(); const id=+sv.dataset.save; if(S.saved.has(id)){S.saved.delete(id);toast("Removed from saved");}else{S.saved.add(id);toast("Saved to your list");} render(); checkT2(); return; }
  const fo=t.closest("[data-follow]"); if(fo){ const k=fo.dataset.follow; if(S.followed.has(k)){S.followed.delete(k);toast("Unfollowed #"+k);}else{S.followed.add(k);toast("You're following #"+k+". You'll get an alert when new ones are posted.");} render(); checkT2(); return; }
  const pg=t.closest("[data-ptog]"); if(pg){ readPrefs(); const k=pg.dataset.ptog, d=S.pd; if(k in d.notif) d.notif[k]=!d.notif[k]; else d[k]=!d[k]; render(); return; }
  const al=t.closest("[data-alert]"); if(al){ const a=alertList()[+al.dataset.alert]; if(!a) return; if(S.active===5){ if(a.kind!=="price"){ wrong("Tap the price-drop alert for this task.","Almost there"); return; } const p=S.prefs; if(!(p.max!==""&&+p.max===40&&p.campus&&p.spot===SPOTS[1]&&p.notif.price)){ wrong("Your saved preferences don't match the task yet. Check max price, campus pickup and default spot.","Almost there"); return; } complete(5,"Preferences saved: campus pickup under $40, Woodruff Library as your spot, and price-drop alerts on. You opened the alert for the vase."); return; } go("detail",{id:a.id}); return; }
  const op=t.closest("[data-open]"); if(op){ if(S.active===1){ wrong("Browsing isn't part of Task 1. Finish posting your lamp, or tap Menu."); return; } go("detail",{id:+op.dataset.open}); return; }
  const q=t.closest("[data-quick]"); if(q){ const v=q.dataset.quick; S.tab="search"; S.stack=[{v:"search"}]; if(v==="free"){S.q="";S.filters.free=true;} else S.q=v; render(true); return; }
  const ft=t.closest("[data-ft]"); if(ft){ readF(); const k=ft.dataset.ft; S.ft[k]=!S.ft[k]; render(); return; }
  const qm=t.closest("[data-qmsg]"); if(qm){ const box=$("#cmsg"); if(box){ box.value=qm.dataset.qmsg; box.focus(); box.setSelectionRange(box.value.length,box.value.length); } S.ce=null; return; }
  const sr=t.closest("[data-star]"); if(sr){ readR(); S.rt.n=+sr.dataset.star; S.re=null; render(); return; }
  const rt=t.closest("[data-rtag]"); if(rt){ readR(); const k=rt.dataset.rtag; S.rt.tags.has(k)?S.rt.tags.delete(k):S.rt.tags.add(k); render(); return; }
  const cd=t.closest("[data-cond]"); if(cd){ readD(); D().cond=cd.dataset.cond; D().err.cond=null; render(); return; }
  const ca=t.closest("[data-cat]"); if(ca){ readD(); D().cat=ca.dataset.cat; D().err.cat=null; render(); return; }
  const ty=t.closest("[data-type]"); if(ty){ readD(); D().type=ty.dataset.type; D().err.price=null; render(); return; }
  const a=t.closest("[data-act]"); if(!a) return; const act=a.dataset.act; if(act==="closesheet"&&t!==a) return; A[act]&&A[act](+a.dataset.id); };
 const onSubmit = e => { e.preventDefault(); if(e.target.id==="sform"){ S.q=$("#q").value; render(); } if(e.target.id==="cform") sendMsg($("#cmsg").value); };
 let qt; const onInput = e => { const tg=e.target; if(tg.classList&&tg.classList.contains("bad")){ tg.classList.remove("bad"); const f=tg.closest(".field"); const er=f&&f.querySelector(".err"); if(er) er.remove(); const d=S.draft; if(d&&d.err){ if(tg.id==="stitle") d.err.title=null; if(tg.id==="sprice") d.err.price=null; if(tg.id==="sspot") d.err.spot=null; if(tg.id==="soff"){ d.err.spot=null; const ss=$("#sspot"); if(ss) ss.classList.remove("bad"); } if(tg.id==="scatx") d.err.cat=null; if(["sw","sd","sh"].includes(tg.id)){ d.err.dims=null; root.querySelectorAll("#sw,#sd,#sh").forEach(n=>n.classList.remove("bad")); } } if(tg.id==="oamt") S.oe=null; if(tg.id==="ptime") S.pe=null; if(tg.id==="pcode") S.ke=null; if(tg.id==="mprice") S.me=null; if(tg.id==="prmax") S.pre=null; if(tg.id==="fmin"||tg.id==="fmax"){ S.fe=null; root.querySelectorAll("#fmin,#fmax").forEach(n=>n.classList.remove("bad")); } }
  if(e.target.id==="sspot"&&e.type==="change"){ readD(); render(); return; }
  if(e.target.id==="sort"){ if(S.sort!==e.target.value){ S.sort=e.target.value; render(); } return; }
  if(e.target.id==="q"){ S.q=e.target.value; clearTimeout(qt); qt=setTimeout(()=>{ const pos=e.target.selectionStart; render(); const n=$("#q"); if(n){ n.focus(); n.setSelectionRange(pos,pos);} },400); }
  if(e.target.id==="rtxt"&&S.rt){ S.rt.txt=e.target.value; const c=$("#rcount"); if(c) c.textContent=e.target.value.length+"/300"; } };
 const onKey = e => { if(e.key==="Enter"&&e.target.matches("[data-open]")) e.target.click(); };
 const onScroll = e => { const g=e.target; if(g&&g.id==="gal"){ const c=$("#gcount"); if(c) c.textContent=(Math.round(g.scrollLeft/g.clientWidth)+1)+"/"+g.children.length; } };
 dc.addEventListener("scroll",onScroll,true);
 dc.addEventListener("click",onClick); dc.addEventListener("submit",onSubmit); dc.addEventListener("input",onInput); dc.addEventListener("change",onInput); dc.addEventListener("keydown",onKey);
 render(true);
}

mount(document.getElementById("app"));
}
