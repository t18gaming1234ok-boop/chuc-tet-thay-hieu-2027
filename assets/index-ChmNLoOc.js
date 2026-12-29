var M0=Object.defineProperty;var S0=(s,t,e)=>t in s?M0(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Ct=(s,t,e)=>S0(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const jp=[{id:"khai-xuan",num:"01",shortTitle:"Khai Xuân",eyebrow:"XUÂN ĐINH MÙI · 2027",title:"Kính Chúc Thầy Hiếu Một Năm Mới An Khang",lead:"Giữa không gian sân đình sơn mài ánh vàng rực rỡ, đèn hoa đăng trôi nhẹ bên hồ sen và sắc mai đào khoe thắm, xin kính gửi tới Thầy trọn vẹn lời tri ân và chúc phúc đầu xuân.",align:"hero",mood:"twilight",camera:{pos:[0,3.85,18.8],target:[0,2.75,-1.8],fov:40,mobile:{pos:[0,4.8,25],target:[0,2.6,-1.8],fov:48}}},{id:"tri-an-thay",num:"02",shortTitle:"Kính Chúc Thầy",eyebrow:"CHƯƠNG 02 · TẤM LÒNG TRI ÂN",title:"Người Thắp Sáng Ngọn Lửa Tri Thức",lead:"Một năm qua, sự tận tâm, điềm tĩnh và nguồn cảm hứng của Thầy đã dẫn lối cho chúng em qua từng bài học và thử thách. Bước sang năm Đinh Mùi 2027, kính chúc Thầy luôn vững vàng tâm thế, dồi dào sức khỏe và ngập tràn niềm vui.",align:"br",mood:"radiant",camera:{pos:[-2.15,3.05,3.65],target:[.35,2.95,-3.1],fov:35,mobile:{pos:[-1.4,3.2,7.6],target:[0,2.85,-3.1],fov:45}}},{id:"thu-phap-xuan",num:"03",shortTitle:"Nét Xuân",eyebrow:"CHƯƠNG 03 · BỨC CUỐN SƠN MÀI",title:"Tâm An Trí Sáng, Vạn Sự Hanh Thông",lead:"Mỗi nét vàng trên nền giấy đỏ xuyến chỉ là một lời chúc bền lâu: chúc Thầy một năm mới gặt hái thật nhiều thành tựu rực rỡ trong giảng dạy và nghiên cứu, từng dự định đều khai hoa kết trái.",align:"bl",mood:"midnight",camera:{pos:[-.85,3.05,4.35],target:[-4.35,2.95,1.15],fov:44,mobile:{pos:[-.4,3.2,6.2],target:[-4.35,2.95,1.15],fov:50}}},{id:"dinh-mui-2027",num:"04",shortTitle:"Đinh Mùi 2027",eyebrow:"CHƯƠNG 04 · BỘ SƯU TẦM TẾT",title:"Biểu Tượng Đinh Mùi & Sắc Xuân Việt",lead:"Năm Đinh Mùi tượng trưng cho sự ôn hòa, bền bỉ và sáng tạo không ngừng. Bộ tranh nghệ thuật Tết 2027 dưới đây được tạo riêng dành tặng Thầy — nhấn vào từng bức để phóng to chiêm ngưỡng.",align:"tl",mood:"midnight",camera:{pos:[.85,2.85,4.45],target:[4.55,2.75,1.25],fov:42,mobile:{pos:[.4,3.1,6.6],target:[4.55,2.75,1.25],fov:50}}},{id:"li-xi-2027",num:"05",shortTitle:"Rút Lì Xì",eyebrow:"CHƯƠNG 05 · KHAI LỘC ĐẦU XUÂN",title:"Bốn Phong Bao Lì Xì May Mắn Dành Tặng Thầy",lead:"Chạm trực tiếp vào phong bao 3D đang lơ lửng trên cầu hoặc chọn một lá lộc bên dưới để mở lời chúc Tết riêng biệt và đón cơn mưa pháo hoa vàng.",align:"top-compact",mood:"midnight",camera:{pos:[0,2.85,13.8],target:[0,2.15,6.6],fov:42,mobile:{pos:[0,3.4,17.8],target:[0,2.1,6.8],fov:50}}},{id:"hoa-dang",num:"06",shortTitle:"Thả Hoa Đăng",eyebrow:"CHƯƠNG 06 · ƯỚC NGUYỆN GIAO THỪA",title:"Gửi Lời Chúc & Thả Đèn Hoa Đăng Lên Hồ",lead:"Viết lời chúc của bạn gửi tới Thầy Hiếu rồi nhấn thả đèn — một đóa hoa đăng phát sáng sẽ hạ xuống mặt hồ 3D và lưu giữ kỷ niệm mùa xuân Đinh Mùi 2027.",align:"finale",mood:"midnight",camera:{pos:[-5.6,5.75,16.4],target:[0,2.1,.4],fov:42,mobile:{pos:[-4.5,6.8,22.8],target:[0,2,0],fov:50}}}],ke={twilight:{id:"twilight",label:"Hoàng Hôn",skyTop:857136,skyMid:3874624,skyHorizon:13658946,sunColor:16757612,sunDir:[-.45,.22,-.86],sunIntensity:1.25,hemiSky:9413334,hemiGround:4530200,hemiIntensity:.65,fillColor:16762762,fillIntensity:.68,fogColor:2495783,fogDensity:.017,lanternScale:1.05,starsOpacity:.55,exposure:.96,bloomStrength:.36,warmth:.06,vignette:.34,waterDeep:593696,waterTint:16757365,autoFireworks:!1},radiant:{id:"radiant",label:"Ấm Áp",skyTop:1711160,skyMid:6038572,skyHorizon:15107142,sunColor:16764808,sunDir:[.38,.34,-.85],sunIntensity:1.38,hemiSky:11970768,hemiGround:5382930,hemiIntensity:.72,fillColor:16765594,fillIntensity:.78,fogColor:3151647,fogDensity:.014,lanternScale:1.12,starsOpacity:.28,exposure:.98,bloomStrength:.32,warmth:.1,vignette:.3,waterDeep:921888,waterTint:15381872,autoFireworks:!1},midnight:{id:"midnight",label:"Giao Thừa",skyTop:263956,skyMid:1054259,skyHorizon:3808302,sunColor:9349606,sunDir:[.5,.42,-.75],sunIntensity:.85,hemiSky:4150412,hemiGround:2757652,hemiIntensity:.56,fillColor:16754268,fillIntensity:.68,fogColor:724254,fogDensity:.016,lanternScale:1.35,starsOpacity:1,exposure:.98,bloomStrength:.46,warmth:.04,vignette:.4,waterDeep:263696,waterTint:14458980,autoFireworks:!1},fireworks:{id:"fireworks",label:"Pháo Hoa",skyTop:394776,skyMid:2297124,skyHorizon:6364708,sunColor:16758886,sunDir:[-.25,.28,-.92],sunIntensity:.92,hemiSky:6053020,hemiGround:3806226,hemiIntensity:.58,fillColor:16759411,fillIntensity:.72,fogColor:1444118,fogDensity:.015,lanternScale:1.38,starsOpacity:.94,exposure:.96,bloomStrength:.52,warmth:.07,vignette:.36,waterDeep:460308,waterTint:14195806,autoFireworks:!0},dawn:{id:"dawn",label:"Bình Minh",skyTop:1714258,skyMid:6239058,skyHorizon:14190690,sunColor:16764832,sunDir:[.6,.22,-.78],sunIntensity:1.28,hemiSky:10269915,hemiGround:4662302,hemiIntensity:.68,fillColor:16765600,fillIntensity:.72,fogColor:3021867,fogDensity:.014,lanternScale:1.02,starsOpacity:.28,exposure:.95,bloomStrength:.34,warmth:.08,vignette:.3,waterDeep:857128,waterTint:13212786,autoFireworks:!0}},T0=["twilight","radiant","midnight"],Ir=[{id:"mot-nam-moi-binh-an",title:"Một Năm Mới Bình An",subtitle:"Sơn Tùng M-TP",src:"./audio/mot-nam-moi-binh-an-son-tung-mtp.mp3"},{id:"le-hoi",title:"Lễ Hội Mùa Xuân",subtitle:"Lunar New Year Celebration",src:"./audio/bgm-le-hoi-xuan.mp3"},{id:"hoa-tau",title:"Sắc Xuân (Shades of Spring)",subtitle:"Nhạc xuân hòa tấu · Kevin MacLeod",src:"./audio/bgm-hoa-tau-xuan.mp3"}],Vu=[{id:"tri",kanji:"TRÍ",title:"Trí Tuệ Rạng Ngời",couplet:"Minh tâm kiến trí — Bút hoa khai xuân",wish:"Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 luôn minh mẫn, sắc bén trong từng định hướng, sáng tạo không ngừng và truyền cảm hứng bất tận tới nhiều thế hệ học trò.",blessing:"Công danh rộng mở · Nghiên cứu thăng hoa",lucky:"Số lộc: 27 · 88 · 99"},{id:"tam",kanji:"TÂM",title:"Tâm An Viên Mãn",couplet:"Tâm an vạn sự bình — Đức dày phúc tự lai",wish:"Chúc Thầy một năm mới thật nhiều bình yên trong tâm hồn, công việc luôn nhẹ nhàng thuận lợi, mỗi sớm mai thức dậy đều đón nhận những niềm vui giản dị và ấm áp.",blessing:"Gia đạo hòa thuận · An nhiên tự tại",lucky:"Số lộc: 06 · 18 · 68"},{id:"khang",kanji:"KHANG",title:"Khang Ninh Trường Thọ",couplet:"Thân cường lực kiện — Niên niên xuân sắc",wish:"Bước sang xuân Đinh Mùi 2027, kính chúc Thầy Hiếu dồi dào sức khỏe, năng lượng tràn đầy để tiếp tục hành trình gieo mầm tri thức và chinh phục những đỉnh cao mới.",blessing:"Sức khỏe vô biên · Bền bỉ dẻo dai",lucky:"Số lộc: 09 · 26 · 79"},{id:"dat",kanji:"ĐẠT",title:"Thành Đạt Rực Rỡ",couplet:"Mã đáo thành công — Xuân sang phát đạt",wish:"Kính chúc Thầy năm 2027 vạn sự hanh thông, mọi kế hoạch đều thành công vượt mong đợi, tài lộc dồi dào và danh tiếng ngày càng lan tỏa rực rỡ.",blessing:"Vạn sự như ý · Phúc lộc song toàn",lucky:"Số lộc: 08 · 39 · 86"}],E0=[{id:"dinh-mui-emblem",src:"./images/tet-dinh-mui-2027-emblem.jpg",alt:"Biểu tượng kim dương Đinh Mùi 2027 phong cách sơn mài dát vàng",title:"Kim Dương Đinh Mùi 2027",caption:"Linh vật sơn mài dát vàng biểu trưng cho sự điềm tĩnh, bền bỉ và sáng tạo."},{id:"lixi-still-life",src:"./images/tet-lixi-prosperity.jpg",alt:"Bộ phong bao lì xì đỏ vàng, ấm trà sen men ngọc và quất cảnh bên hoa đào ngày Tết",title:"Lộc Xuân & Trà Sen",caption:"Sắc đỏ phong bao lì xì hòa cùng hương trà sen ấm áp chào xuân mới."},{id:"thay-hieu-portrait",src:"./images/thay-hieu.jpg",alt:"Chân dung Thầy Hiếu giữa thiên nhiên xanh mát",title:"Thầy Hiếu Kính Mến",caption:"Khoảnh khắc bình yên giữa núi rừng hồ biếc — chúc Thầy năm mới tự tại an nhiên."},{id:"tet-pavilion-card",src:"./images/tet-xuan-2027-poster.jpg",alt:"Tấm thiệp chúc mừng năm mới Đinh Mùi 2027 rực rỡ sắc đỏ son và vàng kim",title:"Thiệp Xuân Hoàng Kim",caption:"Sắc đỏ xuyến chỉ dát vàng gói trọn lời chúc An Khang Thịnh Vượng 2027."}],w0=["Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 dồi dào sức khỏe & vạn sự như ý!","Cảm ơn Thầy vì một năm tận tâm dẫn dắt — Chúc Thầy mãi rực rỡ nhiệt huyết!","Xuân 2027 an khang thịnh vượng, chúc Thầy tâm an trí sáng, sự nghiệp thăng hoa!","Chúc gia đình Thầy Hiếu một mùa Tết ấm áp, sum vầy và tràn ngập tiếng cười!"],b0=[{start:0,end:2.9,text:"Kính thưa Thầy Hiếu kính mến!"},{start:2.9,end:13.2,text:"Trong khoảnh khắc giao thừa thiêng liêng chào đón mùa xuân Đinh Mùi 2027, em xin gửi tới Thầy những lời chúc tốt đẹp và trân trọng nhất."},{start:13.2,end:22.8,text:"Cảm ơn Thầy vì suốt một năm qua đã luôn tận tâm dẫn dắt, truyền cảm hứng và thắp sáng ngọn lửa tri thức cho chúng em."},{start:22.8,end:39.5,text:"Bước sang năm mới 2027, kính chúc Thầy Hiếu luôn dồi dào sức khỏe, tâm an trí sáng, vạn sự hanh thông, sự nghiệp rực rỡ thăng hoa và mãi giữ trọn nụ cười hạnh phúc bên gia đình cùng những người thân yêu."},{start:39.5,end:48.67,text:"Chúc mừng năm mới Đinh Mùi 2027! An khang thịnh vượng, vạn sự như ý!"}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gu="172",uo={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},A0=0,kf=1,C0=2,Jp=1,Qp=2,Zi=3,ks=0,Hn=1,Qi=2,ss=0,fo=1,Hs=2,Hf=3,Vf=4,R0=5,ar=100,P0=101,D0=102,L0=103,I0=104,U0=200,N0=201,O0=202,F0=203,Dh=204,Lh=205,B0=206,z0=207,k0=208,H0=209,V0=210,G0=211,W0=212,X0=213,Y0=214,Ih=0,Uh=1,Nh=2,wo=3,Oh=4,Fh=5,Bh=6,zh=7,tm=0,q0=1,K0=2,Us=0,$0=1,Z0=2,j0=3,em=4,J0=5,Q0=6,t_=7,nm=300,bo=301,Ao=302,kh=303,Hh=304,Sc=306,yr=1e3,cr=1001,Vh=1002,ci=1003,e_=1004,Ja=1005,Bi=1006,Ic=1007,hr=1008,cs=1009,im=1010,sm=1011,Pa=1012,Wu=1013,Mr=1014,zi=1015,rs=1016,Xu=1017,Yu=1018,Co=1020,rm=35902,om=1021,am=1022,Di=1023,lm=1024,cm=1025,po=1026,Ro=1027,qu=1028,Ku=1029,hm=1030,$u=1031,Zu=1033,Gl=33776,Wl=33777,Xl=33778,Yl=33779,Gh=35840,Wh=35841,Xh=35842,Yh=35843,qh=36196,Kh=37492,$h=37496,Zh=37808,jh=37809,Jh=37810,Qh=37811,tu=37812,eu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,lu=37820,cu=37821,ql=36492,hu=36494,uu=36495,um=36283,fu=36284,du=36285,pu=36286,n_=3200,i_=3201,fm=0,s_=1,As="",Fe="srgb",Po="srgb-linear",sc="linear",Re="srgb",Ur=7680,Gf=519,r_=512,o_=513,a_=514,dm=515,l_=516,c_=517,h_=518,u_=519,mu=35044,Wf="300 es",ns=2e3,rc=2001;class Cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xf=1234567;const pa=Math.PI/180,Da=180/Math.PI;function os(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function ju(s,t){return(s%t+t)%t}function f_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function d_(s,t,e){return s!==t?(e-s)/(t-s):0}function ma(s,t,e){return(1-e)*s+e*t}function p_(s,t,e,n){return ma(s,t,1-Math.exp(-e*n))}function m_(s,t=1){return t-Math.abs(ju(s,t*2)-t)}function g_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function __(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function v_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function x_(s,t){return s+Math.random()*(t-s)}function y_(s){return s*(.5-Math.random())}function M_(s){s!==void 0&&(Xf=s);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S_(s){return s*pa}function T_(s){return s*Da}function E_(s){return(s&s-1)===0&&s!==0}function w_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function b_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function A_(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const mn={DEG2RAD:pa,RAD2DEG:Da,generateUUID:os,clamp:he,euclideanModulo:ju,mapLinear:f_,inverseLerp:d_,lerp:ma,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:__,randInt:v_,randFloat:x_,randFloatSpread:y_,seededRandom:M_,degToRad:S_,radToDeg:T_,isPowerOfTwo:E_,ceilPowerOfTwo:w_,floorPowerOfTwo:b_,setQuaternionFromProperEuler:A_,normalize:Ae,denormalize:Pi};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,n,i,r,o,a,l,c){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],y=i[4],v=i[7],A=i[2],b=i[5],T=i[8];return r[0]=o*_+a*M+l*A,r[3]=o*m+a*y+l*b,r[6]=o*p+a*v+l*T,r[1]=c*_+h*M+d*A,r[4]=c*m+h*y+d*b,r[7]=c*p+h*v+d*T,r[2]=f*_+u*M+g*A,r[5]=f*m+u*y+g*b,r[8]=f*p+u*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uc=new ae;function pm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function La(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function C_(){const s=La("canvas");return s.style.display="block",s}const Yf={};function io(s){s in Yf||(Yf[s]=!0,console.warn(s))}function R_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function P_(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function D_(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L_(){const s={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(i.r=mo(i.r),i.g=mo(i.g),i.b=mo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===As?sc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Po]:{primaries:t,whitePoint:n,transfer:sc,toXYZ:qf,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:qf,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const ye=L_();function as(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Nr;class I_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Nr===void 0&&(Nr=La("canvas")),Nr.width=t.width,Nr.height=t.height;const n=Nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=La("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U_=0;class mm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nc(i[o].image)):r.push(Nc(i[o]))}else r=Nc(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?I_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let N_=0;class yn extends Cr{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,n=cr,i=cr,r=Bi,o=hr,a=Di,l=cs,c=yn.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=os(),this.name="",this.source=new mm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case cr:t.x=t.x<0?0:1;break;case Vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case cr:t.y=t.y<0?0:1;break;case Vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=nm;yn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,i=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(u+1)/2,A=(p+1)/2,b=(h+f)/4,T=(d+_)/4,C=(g+m)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=T/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class O_ extends Cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new yn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new mm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends O_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gm extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class F_ extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let m=1-a;const p=l*f+c*u+h*g+d*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),b=Math.atan2(A,p*M);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const v=a*M;if(l=l*m+f*v,c=c*m+u*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new L,$f=new Sr;class Rr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),tl.subVectors(this.max,Wo),Or.subVectors(t.a,Wo),Fr.subVectors(t.b,Wo),Br.subVectors(t.c,Wo),_s.subVectors(Fr,Or),vs.subVectors(Br,Fr),$s.subVectors(Or,Br);let e=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-$s.z,$s.y,_s.z,0,-_s.x,vs.z,0,-vs.x,$s.z,0,-$s.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-$s.y,$s.x,0];return!Fc(e,Or,Fr,Br,tl)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,Or,Fr,Br,tl))?!1:(el.crossVectors(_s,vs),e=[el.x,el.y,el.z],Fc(e,Or,Fr,Br,tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xi=[new L,new L,new L,new L,new L,new L,new L,new L],wi=new L,Qa=new Rr,Or=new L,Fr=new L,Br=new L,_s=new L,vs=new L,$s=new L,Wo=new L,tl=new L,el=new L,Zs=new L;function Fc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);const a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const B_=new Rr,Xo=new L,Bc=new L;class ko{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):B_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);const e=Xo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Bc)),this.expandByPoint(Xo.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new L,zc=new L,nl=new L,xs=new L,kc=new L,il=new L,Hc=new L;class Tc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(zc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(nl),a=xs.dot(this.direction),l=-xs.dot(nl),c=xs.lengthSq(),h=Math.abs(1-o*o);let d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zc).addScaledVector(nl,f),u}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);const n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,i,r){kc.subVectors(e,t),il.subVectors(n,t),Hc.crossVectors(kc,il);let o=this.direction.dot(Hc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,t);const l=a*this.direction.dot(il.crossVectors(xs,il));if(l<0)return null;const c=a*this.direction.dot(kc.cross(xs));if(c<0||l+c>o)return null;const h=-a*xs.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,n,i,r,o,a,l,c,h,d,f,u,g,_,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,f,u,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,d,f,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z_,t,k_)}lookAt(t,e,n){const i=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ys.crossVectors(n,Qn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ys.crossVectors(n,Qn)),ys.normalize(),sl.crossVectors(Qn,ys),i[0]=ys.x,i[4]=sl.x,i[8]=Qn.x,i[1]=ys.y,i[5]=sl.y,i[9]=Qn.y,i[2]=ys.z,i[6]=sl.z,i[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],A=n[15],b=i[0],T=i[4],C=i[8],S=i[12],x=i[1],D=i[5],I=i[9],O=i[13],z=i[2],G=i[6],F=i[10],W=i[14],H=i[3],Z=i[7],P=i[11],nt=i[15];return r[0]=o*b+a*x+l*z+c*H,r[4]=o*T+a*D+l*G+c*Z,r[8]=o*C+a*I+l*F+c*P,r[12]=o*S+a*O+l*W+c*nt,r[1]=h*b+d*x+f*z+u*H,r[5]=h*T+d*D+f*G+u*Z,r[9]=h*C+d*I+f*F+u*P,r[13]=h*S+d*O+f*W+u*nt,r[2]=g*b+_*x+m*z+p*H,r[6]=g*T+_*D+m*G+p*Z,r[10]=g*C+_*I+m*F+p*P,r[14]=g*S+_*O+m*W+p*nt,r[3]=M*b+y*x+v*z+A*H,r[7]=M*T+y*D+v*G+A*Z,r[11]=M*C+y*I+v*F+A*P,r[15]=M*S+y*O+v*W+A*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*u-n*l*u)+_*(+e*l*u-e*c*f+r*o*f-i*o*u+i*c*h-r*l*h)+m*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*f+i*o*d-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=d*m*c-_*f*c+_*l*u-a*m*u-d*l*p+a*f*p,y=g*f*c-h*m*c-g*l*u+o*m*u+h*l*p-o*f*p,v=h*_*c-g*d*c+g*a*u-o*_*u-h*a*p+o*d*p,A=g*d*l-h*_*l-g*a*f+o*_*f+h*a*m-o*d*m,b=e*M+n*y+i*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=M*T,t[1]=(_*f*r-d*m*r-_*i*u+n*m*u+d*i*p-n*f*p)*T,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*u-n*l*u)*T,t[4]=y*T,t[5]=(h*m*r-g*f*r+g*i*u-e*m*u-h*i*p+e*f*p)*T,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*u+e*l*u)*T,t[8]=v*T,t[9]=(g*d*r-h*_*r-g*n*u+e*_*u+h*n*p-e*d*p)*T,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*T,t[12]=A*T,t[13]=(h*_*i-g*d*i+g*n*f-e*_*f-h*n*m+e*d*m)*T,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*T,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,_=o*h,m=o*d,p=a*d,M=l*c,y=l*h,v=l*d,A=n.x,b=n.y,T=n.z;return i[0]=(1-(_+p))*A,i[1]=(u+v)*A,i[2]=(g-y)*A,i[3]=0,i[4]=(u-v)*b,i[5]=(1-(f+p))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(g+y)*T,i[9]=(m-M)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=zr.set(i[0],i[1],i[2]).length();const o=zr.set(i[4],i[5],i[6]).length(),a=zr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bi.copy(this);const c=1/r,h=1/o,d=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ns){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,g;if(a===ns)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===rc)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ns){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-r),f=(e+t)*c,u=(n+i)*h;let g,_;if(a===ns)g=(o+r)*d,_=-2*d;else if(a===rc)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zr=new L,bi=new Ee,z_=new L(0,0,0),k_=new L(1,1,1),ys=new L,sl=new L,Qn=new L,Zf=new Ee,jf=new Sr;class Gi{constructor(t=0,e=0,n=0,i=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let H_=0;const Jf=new L,kr=new Sr,qi=new Ee,rl=new L,Yo=new L,V_=new L,G_=new Sr,Qf=new L(1,0,0),td=new L(0,1,0),ed=new L(0,0,1),nd={type:"added"},W_={type:"removed"},Hr={type:"childadded",child:null},Vc={type:"childremoved",child:null};class Qe extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new L,e=new Gi,n=new Sr,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Qf,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qf,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rl.copy(t):rl.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Yo,rl,this.up):qi.lookAt(rl,Yo,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),kr.setFromRotationMatrix(qi),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W_),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,V_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,G_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Qe.DEFAULT_UP=new L(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new L,Ki=new L,Gc=new L,$i=new L,Vr=new L,Gr=new L,id=new L,Wc=new L,Xc=new L,Yc=new L,qc=new Le,Kc=new Le,$c=new Le;class xi{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ai.subVectors(t,e),i.cross(Ai);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ai.subVectors(i,e),Ki.subVectors(n,e),Gc.subVectors(t,e);const o=Ai.dot(Ai),a=Ai.dot(Ki),l=Ai.dot(Gc),c=Ki.dot(Ki),h=Ki.dot(Gc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return qc.setScalar(0),Kc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(t,e,n,i){return Ai.subVectors(n,e),Ki.subVectors(t,e),Ai.cross(Ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ai.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Vr.subVectors(i,n),Gr.subVectors(r,n),Wc.subVectors(t,n);const l=Vr.dot(Wc),c=Gr.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,i);const h=Vr.dot(Xc),d=Gr.dot(Xc);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Vr,o);Yc.subVectors(t,r);const u=Vr.dot(Yc),g=Gr.dot(Yc);if(g>=0&&u<=g)return e.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Gr,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return id.subVectors(r,i),a=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(id,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=ju(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return ye.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=_m[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ye.fromWorkingColorSpace(Tn.copy(this),t),Math.round(he(Tn.r*255,0,255))*65536+Math.round(he(Tn.g*255,0,255))*256+Math.round(he(Tn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(Tn.copy(this),e);const n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Fe){ye.fromWorkingColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,i=Tn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(ol);const n=ma(Ms.h,ol.h,e),i=ma(Ms.s,ol.s,e),r=ma(Ms.l,ol.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new Gt;Gt.NAMES=_m;let X_=0;class Pr extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=os(),this.name="",this.type="Material",this.blending=fo,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Lh,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(n.blending=this.blending),this.side!==ks&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dh&&(n.blendSrc=this.blendSrc),this.blendDst!==Lh&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qa extends Pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=tm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const en=new L,al=new ht;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}}class vm extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xm extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Y_=0;const mi=new Ee,jc=new Qe,Wr=new L,ti=new Rr,qo=new Rr,un=new L;class _n extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?xm:vm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ti.min,qo.min),ti.expandByPoint(un),un.addVectors(ti.max,qo.max),ti.expandByPoint(un)):(ti.expandByPoint(qo.min),ti.expandByPoint(qo.max))}ti.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),un.add(Wr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;const c=new L,h=new L,d=new L,f=new ht,u=new ht,g=new ht,_=new L,m=new L;function p(C,S,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(D),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(_),a[S].add(_),a[x].add(_),l[C].add(m),l[S].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const x=M[C],D=x.start,I=x.count;for(let O=D,z=D+I;O<z;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new L,v=new L,A=new L,b=new L;function T(C){A.fromBufferAttribute(i,C),b.copy(A);const S=a[C];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(b,S);const D=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,S=M.length;C<S;++C){const x=M[C],D=x.start,I=x.count;for(let O=D,z=D+I;O<z;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new Rn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _n,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sd=new Ee,js=new Tc,ll=new ko,rd=new L,cl=new L,hl=new L,ul=new L,Jc=new L,fl=new L,od=new L,dl=new L;class St extends Qe{constructor(t=new _n,e=new qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Jc.fromBufferAttribute(d,t),o?fl.addScaledVector(Jc,h):fl.addScaledVector(Jc.sub(e),h))}e.add(fl)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(ll.containsPoint(js.origin)===!1&&(js.intersectSphere(ll,rd)===null||js.origin.distanceToSquared(rd)>(t.far-t.near)**2))&&(sd.copy(r).invert(),js.copy(t.ray).applyMatrix4(sd),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,A=y;v<A;v+=3){const b=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);i=pl(this,p,t,n,c,h,d,b,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=pl(this,o,t,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,A=y;v<A;v+=3){const b=v,T=v+1,C=v+2;i=pl(this,p,t,n,c,h,d,b,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=m,y=m+1,v=m+2;i=pl(this,o,t,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function q_(s,t,e,n,i,r,o,a){let l;if(t.side===Hn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ks,a),l===null)return null;dl.copy(a),dl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:s}}function pl(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,cl),s.getVertexPosition(l,hl),s.getVertexPosition(c,ul);const h=q_(s,t,e,n,cl,hl,ul,od);if(h){const d=new L;xi.getBarycoord(od,cl,hl,ul,d),i&&(h.uv=xi.getInterpolatedAttribute(i,a,l,c,d,new ht)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,l,c,d,new ht)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};xi.getNormal(cl,hl,ul,f.normal),h.face=f,h.barycoord=d}return h}class dn extends _n{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2));function g(_,m,p,M,y,v,A,b,T,C,S){const x=v/T,D=A/C,I=v/2,O=A/2,z=b/2,G=T+1,F=C+1;let W=0,H=0;const Z=new L;for(let P=0;P<F;P++){const nt=P*D-O;for(let bt=0;bt<G;bt++){const qt=bt*x-I;Z[_]=qt*M,Z[m]=nt*y,Z[p]=z,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[p]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(bt/T),d.push(1-P/C),W+=1}}for(let P=0;P<C;P++)for(let nt=0;nt<T;nt++){const bt=f+nt+G*P,qt=f+nt+G*(P+1),K=f+(nt+1)+G*(P+1),st=f+(nt+1)+G*P;l.push(bt,qt,st),l.push(qt,K,st),H+=6}a.addGroup(u,H,S),u+=H,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Do(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Nn(s){const t={};for(let e=0;e<s.length;e++){const n=Do(s[e]);for(const i in n)t[i]=n[i]}return t}function K_(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ym(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const oc={clone:Do,merge:Nn};var $_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$_,this.fragmentShader=Z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Do(t.uniforms),this.uniformsGroups=K_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mm extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new L,ad=new ht,ld=new ht;class si extends Mm{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xr=-90,Yr=1;class j_ extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new si(Xr,Yr,t,e);i.layers=this.layers,this.add(i);const r=new si(Xr,Yr,t,e);r.layers=this.layers,this.add(r);const o=new si(Xr,Yr,t,e);o.layers=this.layers,this.add(o);const a=new si(Xr,Yr,t,e);a.layers=this.layers,this.add(a);const l=new si(Xr,Yr,t,e);l.layers=this.layers,this.add(l);const c=new si(Xr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ns)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sm extends yn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bo,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class J_ extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sm(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new dn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Do(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:ss});r.uniforms.tEquirect.value=e;const o=new St(i,r),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=Bi),new j_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Qu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Qu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Q_ extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new L;class ac{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ac(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ec extends Pr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qr;const Ko=new L,Kr=new L,$r=new L,Zr=new ht,$o=new ht,Tm=new Ee,ml=new L,Zo=new L,gl=new L,cd=new ht,Qc=new ht,hd=new ht;class tf extends Qe{constructor(t=new Ec){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new _n;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tv(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ac(n,3,0,!1)),qr.setAttribute("uv",new ac(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),Tm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-$r.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;_l(ml.set(-.5,-.5,0),$r,o,Kr,i,r),_l(Zo.set(.5,-.5,0),$r,o,Kr,i,r),_l(gl.set(.5,.5,0),$r,o,Kr,i,r),cd.set(0,0),Qc.set(1,0),hd.set(1,1);let a=t.ray.intersectTriangle(ml,Zo,gl,!1,Ko);if(a===null&&(_l(Zo.set(-.5,.5,0),$r,o,Kr,i,r),Qc.set(0,1),a=t.ray.intersectTriangle(ml,gl,Zo,!1,Ko),a===null))return;const l=t.ray.origin.distanceTo(Ko);l<t.near||l>t.far||e.push({distance:l,point:Ko.clone(),uv:xi.getInterpolation(Ko,ml,Zo,gl,cd,Qc,hd,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _l(s,t,e,n,i,r){Zr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?($o.x=r*Zr.x-i*Zr.y,$o.y=i*Zr.x+r*Zr.y):$o.copy(Zr),s.copy(t),s.x+=$o.x,s.y+=$o.y,s.applyMatrix4(Tm)}class ev extends yn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ci,h=ci,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ud extends Rn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const jr=new Ee,fd=new Ee,vl=[],dd=new Rr,nv=new Ee,jo=new St,Jo=new ko;class Em extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ud(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),dd.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(dd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ko),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Jo.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,jr),fd.multiplyMatrices(n,jr),jo.matrixWorld=fd,jo.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){const l=vl[o];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ud(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ev(new Float32Array(i*this.count),i,this.count,qu,zi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const th=new L,iv=new L,sv=new ae;class bs{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=th.subVectors(n,e).cross(iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(th),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sv.getNormalMatrix(t),i=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Js=new ko,xl=new L;class ef{constructor(t=new bs,e=new bs,n=new bs,i=new bs,r=new bs,o=new bs){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ns){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],u=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-u,v-p).normalize(),n[1].setComponents(l+r,f+c,m+u,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+M).normalize(),n[3].setComponents(l-o,f-h,m-g,v-M).normalize(),n[4].setComponents(l-a,f-d,m-_,v-y).normalize(),e===ns)n[5].setComponents(l+a,f+d,m+_,v+y).normalize();else if(e===rc)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xl.x=i.normal.x>0?t.max.x:t.min.x,xl.y=i.normal.y>0?t.max.y:t.min.y,xl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nf extends Pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pd=new Ee,gu=new Tc,yl=new ko,Ml=new L;class wm extends Qe{constructor(t=new _n,e=new nf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;pd.copy(i).invert(),gu.copy(t.ray).applyMatrix4(pd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,_=u;g<_;g++){const m=c.getX(g);Ml.fromBufferAttribute(d,m),md(Ml,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,_=u;g<_;g++)Ml.fromBufferAttribute(d,g),md(Ml,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function md(s,t,e,n,i,r,o){const a=gu.distanceSqToPoint(s);if(a<e){const l=new L;gu.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class an extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ds extends yn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bm extends yn{constructor(t,e,n,i,r,o,a,l,c,h=po){if(h!==po&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===po&&(n=Mr),n===void 0&&h===Ro&&(n=Co),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ps{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],o=[],a=new L,l=new Ee;for(let u=0;u<=t;u++){const g=u/t;i[u]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(he(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Am extends ps{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rv extends Am{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sf(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Sl=new L,eh=new sf,nh=new sf,ih=new sf;class Lo extends ps{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Sl.subVectors(i[0],i[1]).add(i[0]),c=Sl);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Sl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),eh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,m),nh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,m),ih.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),nh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ih.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(eh.calc(l),nh.calc(l),ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gd(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ov(s,t){const e=1-s;return e*e*t}function av(s,t){return 2*(1-s)*s*t}function lv(s,t){return s*s*t}function ga(s,t,e,n){return ov(s,t)+av(s,e)+lv(s,n)}function cv(s,t){const e=1-s;return e*e*e*t}function hv(s,t){const e=1-s;return 3*e*e*s*t}function uv(s,t){return 3*(1-s)*s*s*t}function fv(s,t){return s*s*s*t}function _a(s,t,e,n,i){return cv(s,t)+hv(s,e)+uv(s,n)+fv(s,i)}class dv extends ps{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,i.x,r.x,o.x,a.x),_a(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pv extends ps{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,i.x,r.x,o.x,a.x),_a(t,i.y,r.y,o.y,a.y),_a(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mv extends ps{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gv extends ps{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _v extends ps{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ga(t,i.x,r.x,o.x),ga(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cm extends ps{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ga(t,i.x,r.x,o.x),ga(t,i.y,r.y,o.y),ga(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vv extends ps{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(gd(a,l.x,c.x,h.x,d.x),gd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var xv=Object.freeze({__proto__:null,ArcCurve:rv,CatmullRomCurve3:Lo,CubicBezierCurve:dv,CubicBezierCurve3:pv,EllipseCurve:Am,LineCurve:mv,LineCurve3:gv,QuadraticBezierCurve:_v,QuadraticBezierCurve3:Cm,SplineCurve:vv});class lc extends _n{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ve extends _n{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(u,2));function M(){const v=new L,A=new L;let b=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const S=[],x=C/r,D=x*(e-t)+t;for(let I=0;I<=i;I++){const O=I/i,z=O*l+a,G=Math.sin(z),F=Math.cos(z);A.x=D*G,A.y=-x*n+m,A.z=D*F,d.push(A.x,A.y,A.z),v.set(G,T,F).normalize(),f.push(v.x,v.y,v.z),u.push(O,1-x),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const x=_[S][C],D=_[S+1][C],I=_[S+1][C+1],O=_[S][C+1];(t>0||S!==0)&&(h.push(x,D,O),b+=3),(e>0||S!==r-1)&&(h.push(D,I,O),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){const A=g,b=new ht,T=new L;let C=0;const S=v===!0?t:e,x=v===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,m*x,0),f.push(0,x,0),u.push(.5,.5),g++;const D=g;for(let I=0;I<=i;I++){const z=I/i*l+a,G=Math.cos(z),F=Math.sin(z);T.x=S*F,T.y=m*x,T.z=S*G,d.push(T.x,T.y,T.z),f.push(0,x,0),b.x=G*.5+.5,b.y=F*.5*x+.5,u.push(b.x,b.y),g++}for(let I=0;I<i;I++){const O=A+I,z=D+I;v===!0?h.push(z,z+1,O):h.push(z+1,z,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cs extends Ve{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Cs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wc extends _n{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new L,v=new L,A=new L;for(let b=0;b<e.length;b+=3)u(e[b+0],y),u(e[b+1],v),u(e[b+2],A),l(y,v,A,M)}function l(M,y,v,A){const b=A+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const S=M.clone().lerp(v,C/b),x=y.clone().lerp(v,C/b),D=b-C;for(let I=0;I<=D;I++)I===0&&C===b?T[C][I]=S:T[C][I]=S.clone().lerp(x,I/D)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const x=Math.floor(S/2);S%2===0?(f(T[C][x+1]),f(T[C+1][x]),f(T[C][x])):(f(T[C][x+1]),f(T[C+1][x+1]),f(T[C+1][x]))}}function c(M){const y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new L;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(v,1-A)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const y=o[M+0],v=o[M+2],A=o[M+4],b=Math.max(y,v,A),T=Math.min(y,v,A);b>.9&&T<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new L,y=new L,v=new L,A=new L,b=new ht,T=new ht,C=new ht;for(let S=0,x=0;S<r.length;S+=9,x+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),C.set(o[x+4],o[x+5]),A.copy(M).add(y).add(v).divideScalar(3);const D=m(A);_(b,x+0,M,D),_(T,x+2,y,D),_(C,x+4,v,D)}}function _(M,y,v,A){A<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.vertices,t.indices,t.radius,t.details)}}class rf extends wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rf(t.radius,t.detail)}}class of extends wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new of(t.radius,t.detail)}}class Ns extends _n{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let y=0;y<c;y++){const v=y*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),b=M+1+c*p;u.push(y,v,b),u.push(v,A,b)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tr extends _n{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new L,f=new L,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const b=A/e;d.x=-t*Math.cos(i+b*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(i+b*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(b+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],v=h[p][M],A=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&u.push(y,v,b),(p!==n-1||l<Math.PI)&&u.push(v,A,b)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ri extends _n{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,d=new L,f=new L;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const _=g/i*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const _=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,M=(i+1)*u+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ia extends _n{constructor(t=new Cm(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new ht;let h=new L;const d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(u,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);const v=o.normals[y],A=o.binormals[y];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+C*A.x,l.y=S*v.y+C*A.y,l.z=S*v.z+C*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){const A=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),T=(i+1)*y+v,C=(i+1)*(y-1)+v;g.push(A,b,C),g.push(b,T,C)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ia(new xv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ge extends Pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fm,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yv extends Pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mv extends Pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _d={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Sv{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}}const Tv=new Sv;class af{constructor(t){this.manager=t!==void 0?t:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}af.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ev extends af{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_d.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=La("img");function l(){h(),_d.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class wv extends af{constructor(t){super(t)}load(t,e,n,i){const r=new yn,o=new Ev(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class lf extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bv extends lf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sh=new Ee,vd=new L,xd=new L;class Rm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yd=new Ee,Qo=new L,rh=new L;class Av extends Rm{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qo),rh.copy(n.position),rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rh),n.updateMatrixWorld(),i.makeTranslation(-Qo.x,-Qo.y,-Qo.z),yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd)}}class Ua extends lf{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Av}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class cf extends Mm{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cv extends Rm{constructor(){super(new cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Md extends lf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Cv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rv extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sd(){return performance.now()}const Td=new Ee;class Dv{constructor(t,e,n=0,i=1/0){this.ray=new Tc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,n=[]){return _u(t,this,n,e),n.sort(Ed),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_u(t[i],this,n,e);return n.sort(Ed),n}}function Ed(s,t){return s.distance-t.distance}function _u(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],t,e,!0)}}class wd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lv extends Cr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function bd(s,t,e,n){const i=Iv(n);switch(e){case om:return s*t;case lm:return s*t;case cm:return s*t*2;case qu:return s*t/i.components*i.byteLength;case Ku:return s*t/i.components*i.byteLength;case hm:return s*t*2/i.components*i.byteLength;case $u:return s*t*2/i.components*i.byteLength;case am:return s*t*3/i.components*i.byteLength;case Di:return s*t*4/i.components*i.byteLength;case Zu:return s*t*4/i.components*i.byteLength;case Gl:case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xl:case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wh:case Yh:return Math.max(s,16)*Math.max(t,8)/4;case Gh:case Xh:return Math.max(s,8)*Math.max(t,8)/2;case qh:case Kh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $h:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case eu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case su:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ru:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ql:case hu:case uu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case um:case fu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case du:case pu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iv(s){switch(s){case cs:case im:return{byteLength:1,components:1};case Pa:case sm:case rs:return{byteLength:2,components:1};case Xu:case Yu:return{byteLength:2,components:4};case Mr:case Wu:case zi:return{byteLength:4,components:1};case rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Uv(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$v=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ox=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ax=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ix=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ux=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,by=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ry=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$y=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,eM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:Nv,alphahash_pars_fragment:Ov,alphamap_fragment:Fv,alphamap_pars_fragment:Bv,alphatest_fragment:zv,alphatest_pars_fragment:kv,aomap_fragment:Hv,aomap_pars_fragment:Vv,batching_pars_vertex:Gv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:Yv,bsdfs:qv,iridescence_fragment:Kv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Qv,color_fragment:tx,color_pars_fragment:ex,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:fx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:_x,fog_vertex:vx,fog_pars_vertex:xx,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:wx,lights_pars_begin:bx,lights_toon_fragment:Cx,lights_toon_pars_fragment:Rx,lights_phong_fragment:Px,lights_phong_pars_fragment:Dx,lights_physical_fragment:Lx,lights_physical_pars_fragment:Ix,lights_fragment_begin:Ux,lights_fragment_maps:Nx,lights_fragment_end:Ox,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:kx,map_fragment:Hx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:qx,morphcolor_vertex:Kx,morphnormal_vertex:$x,morphtarget_pars_vertex:Zx,morphtarget_vertex:jx,normal_fragment_begin:Jx,normal_fragment_maps:Qx,normal_pars_fragment:ty,normal_pars_vertex:ey,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ay,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:xy,skinbase_vertex:yy,skinning_pars_vertex:My,skinning_vertex:Sy,skinnormal_vertex:Ty,specularmap_fragment:Ey,specularmap_pars_fragment:wy,tonemapping_fragment:by,tonemapping_pars_fragment:Ay,transmission_fragment:Cy,transmission_pars_fragment:Ry,uv_pars_fragment:Py,uv_pars_vertex:Dy,uv_vertex:Ly,worldpos_vertex:Iy,background_vert:Uy,background_frag:Ny,backgroundCube_vert:Oy,backgroundCube_frag:Fy,cube_vert:By,cube_frag:zy,depth_vert:ky,depth_frag:Hy,distanceRGBA_vert:Vy,distanceRGBA_frag:Gy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:Yy,linedashed_frag:qy,meshbasic_vert:Ky,meshbasic_frag:$y,meshlambert_vert:Zy,meshlambert_frag:jy,meshmatcap_vert:Jy,meshmatcap_frag:Qy,meshnormal_vert:tM,meshnormal_frag:eM,meshphong_vert:nM,meshphong_frag:iM,meshphysical_vert:sM,meshphysical_frag:rM,meshtoon_vert:oM,meshtoon_frag:aM,points_vert:lM,points_frag:cM,shadow_vert:hM,shadow_frag:uM,sprite_vert:fM,sprite_frag:dM},Mt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ni={basic:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Nn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Nn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Nn([Mt.points,Mt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Nn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Nn([Mt.common,Mt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Nn([Mt.sprite,Mt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Nn([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Nn([Mt.lights,Mt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ni.physical={uniforms:Nn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Tl={r:0,b:0,g:0},Qs=new Gi,pM=new Ee;function mM(s,t,e,n,i,r,o){const a=new Gt(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Sc)?(h===void 0&&(h=new St(new dn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Do(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qs.copy(v.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pM.makeRotationFromEuler(Qs)),h.material.toneMapped=ye.getTransfer(A.colorSpace)!==Re,(d!==A||f!==A.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,u=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new St(new Ns(2,2),new kn({name:"BackgroundMaterial",uniforms:Do(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ye.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Tl,ym(s)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m,dispose:M}}function gM(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(x,D,I,O,z){let G=!1;const F=d(O,I,D);r!==F&&(r=F,c(r.object)),G=u(x,O,I,z),G&&g(x,O,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(x,D,I,O),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function d(x,D,I){const O=I.wireframe===!0;let z=n[x.id];z===void 0&&(z={},n[x.id]=z);let G=z[D.id];G===void 0&&(G={},z[D.id]=G);let F=G[O];return F===void 0&&(F=f(l()),G[O]=F),F}function f(x){const D=[],I=[],O=[];for(let z=0;z<e;z++)D[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:x,attributes:{},index:null}}function u(x,D,I,O){const z=r.attributes,G=D.attributes;let F=0;const W=I.getAttributes();for(const H in W)if(W[H].location>=0){const P=z[H];let nt=G[H];if(nt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),P===void 0||P.attribute!==nt||nt&&P.data!==nt.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function g(x,D,I,O){const z={},G=D.attributes;let F=0;const W=I.getAttributes();for(const H in W)if(W[H].location>=0){let P=G[H];P===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(P=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(P=x.instanceColor));const nt={};nt.attribute=P,P&&P.data&&(nt.data=P.data),z[H]=nt,F++}r.attributes=z,r.attributesNum=F,r.index=O}function _(){const x=r.newAttributes;for(let D=0,I=x.length;D<I;D++)x[D]=0}function m(x){p(x,0)}function p(x,D){const I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),z[x]!==D&&(s.vertexAttribDivisor(x,D),z[x]=D)}function M(){const x=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==x[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function y(x,D,I,O,z,G,F){F===!0?s.vertexAttribIPointer(x,D,I,z,G):s.vertexAttribPointer(x,D,I,O,z,G)}function v(x,D,I,O){_();const z=O.attributes,G=I.getAttributes(),F=D.defaultAttributeValues;for(const W in G){const H=G[W];if(H.location>=0){let Z=z[W];if(Z===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),Z!==void 0){const P=Z.normalized,nt=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;const qt=bt.buffer,K=bt.type,st=bt.bytesPerElement,ut=K===s.INT||K===s.UNSIGNED_INT||Z.gpuType===Wu;if(Z.isInterleavedBufferAttribute){const ot=Z.data,Rt=ot.stride,Lt=Z.offset;if(ot.isInstancedInterleavedBuffer){for(let Kt=0;Kt<H.locationSize;Kt++)p(H.location+Kt,ot.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Kt=0;Kt<H.locationSize;Kt++)m(H.location+Kt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let Kt=0;Kt<H.locationSize;Kt++)y(H.location+Kt,nt/H.locationSize,K,P,Rt*st,(Lt+nt/H.locationSize*Kt)*st,ut)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot,Z.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let ot=0;ot<H.locationSize;ot++)y(H.location+ot,nt/H.locationSize,K,P,nt*st,nt/H.locationSize*ot*st,ut)}}else if(F!==void 0){const P=F[W];if(P!==void 0)switch(P.length){case 2:s.vertexAttrib2fv(H.location,P);break;case 3:s.vertexAttrib3fv(H.location,P);break;case 4:s.vertexAttrib4fv(H.location,P);break;default:s.vertexAttrib1fv(H.location,P)}}}}M()}function A(){C();for(const x in n){const D=n[x];for(const I in D){const O=D[I];for(const z in O)h(O[z].object),delete O[z];delete D[I]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const I in D){const O=D[I];for(const z in O)h(O[z].object),delete O[z];delete D[I]}delete n[x.id]}function T(x){for(const D in n){const I=n[D];if(I[x.id]===void 0)continue;const O=I[x.id];for(const z in O)h(O[z].object),delete O[z];delete I[x.id]}}function C(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function _M(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Di&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==cs&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zi&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function xM(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new bs,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,y=M*4;let v=p.clippingState||null;l.value=v,v=h(g,f,y,u);for(let A=0;A!==y;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=u;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function yM(s){let t=new WeakMap;function e(o,a){return a===kh?o.mapping=bo:a===Hh&&(o.mapping=Ao),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===kh||a===Hh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new J_(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ao=4,Ad=[.125,.215,.35,.446,.526,.582],lr=20,oh=new cf,Cd=new Gt;let ah=null,lh=0,ch=0,hh=!1;const ir=(1+Math.sqrt(5))/2,Jr=1/ir,Rd=[new L(-ir,Jr,0),new L(ir,Jr,0),new L(-Jr,0,ir),new L(Jr,0,ir),new L(0,ir,-Jr),new L(0,ir,Jr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Pd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ah,lh,ch),this._renderer.xr.enabled=hh,t.scissorTest=!1,El(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bo||t.mapping===Ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:rs,format:Di,colorSpace:Po,depthBuffer:!1},i=Dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MM(r)),this._blurMaterial=SM(r,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,oh)}_sceneToCubeUV(t,e,n,i){const a=new si(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Cd),h.toneMapping=Us,h.autoClear=!1;const u=new qa({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new St(new dn,u);let _=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(Cd),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;El(i,M*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bo||t.mapping===Ao;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;El(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,oh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(i-r-1)%Rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new St(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*lr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);const p=[];let M=0;for(let T=0;T<lr;++T){const C=T/_,S=Math.exp(-C*C/2);p.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const v=this._sizeLods[i],A=3*v*(i>y-ao?i-y+ao:0),b=4*(this._cubeSize-v);El(e,A,b,3*v,2*v),l.setRenderTarget(e),l.render(d,oh)}}function MM(s){const t=[],e=[],n=[];let i=s;const r=s-ao+1+Ad.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ao?l=Ad[o-s+ao-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*u),y=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let b=0;b<u;b++){const T=b%3*2/3-1,C=b>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,_*g*b),y.set(f,m*g*b);const x=[b,b,b,b,b,b];v.set(x,p*g*b)}const A=new _n;A.setAttribute("position",new Rn(M,_)),A.setAttribute("uv",new Rn(y,m)),A.setAttribute("faceIndex",new Rn(v,p)),t.push(A),i>ao&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dd(s,t,e){const n=new Li(s,t,e);return n.texture.mapping=Sc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function SM(s,t,e){const n=new Float32Array(lr),i=new L(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ld(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Id(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function hf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function TM(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===kh||l===Hh,h=l===bo||l===Ao;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Pd(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Pd(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function EM(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wM(s,t,e,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],s.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let y=0,v=M.length;y<v;y+=3){const A=M[y+0],b=M[y+1],T=M[y+2];f.push(A,b,b,T,T,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const A=y+0,b=y+1,T=y+2;f.push(A,b,b,T,T,A)}}else return;const m=new(pm(f)?xm:vm)(f,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function bM(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,f*o,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=u[M]*_[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function AM(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function CM(s,t,e){const n=new WeakMap,i=new Le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var u=x;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*b*4*d),C=new gm(T,A,b,d);C.type=zi,C.needsUpdate=!0;const S=v*4;for(let D=0;D<d;D++){const I=p[D],O=M[D],z=y[D],G=A*b*4*D;for(let F=0;F<I.count;F++){const W=F*S;g===!0&&(i.fromBufferAttribute(I,F),T[G+W+0]=i.x,T[G+W+1]=i.y,T[G+W+2]=i.z,T[G+W+3]=0),_===!0&&(i.fromBufferAttribute(O,F),T[G+W+4]=i.x,T[G+W+5]=i.y,T[G+W+6]=i.z,T[G+W+7]=0),m===!0&&(i.fromBufferAttribute(z,F),T[G+W+8]=i.x,T[G+W+9]=i.y,T[G+W+10]=i.z,T[G+W+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new ht(A,b)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function RM(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Dm=new yn,Ud=new bm(1,1),Lm=new gm,Im=new F_,Um=new Sm,Nd=[],Od=[],Fd=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function Ho(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Nd[i];if(r===void 0&&(r=new Float32Array(i),Nd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function bc(s,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function PM(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function DM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function LM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function IM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function UM(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;zd.set(n),s.uniformMatrix2fv(this.addr,!1,zd),hn(e,n)}}function NM(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Bd.set(n),s.uniformMatrix3fv(this.addr,!1,Bd),hn(e,n)}}function OM(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Fd.set(n),s.uniformMatrix4fv(this.addr,!1,Fd),hn(e,n)}}function FM(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function BM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function zM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function kM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function HM(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function VM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function GM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function WM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function XM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ud.compareFunction=dm,r=Ud):r=Dm,e.setTexture2D(t||r,i)}function YM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Im,i)}function qM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Um,i)}function KM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lm,i)}function $M(s){switch(s){case 5126:return PM;case 35664:return DM;case 35665:return LM;case 35666:return IM;case 35674:return UM;case 35675:return NM;case 35676:return OM;case 5124:case 35670:return FM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return kM;case 5125:return HM;case 36294:return VM;case 36295:return GM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return KM}}function ZM(s,t){s.uniform1fv(this.addr,t)}function jM(s,t){const e=Ho(t,this.size,2);s.uniform2fv(this.addr,e)}function JM(s,t){const e=Ho(t,this.size,3);s.uniform3fv(this.addr,e)}function QM(s,t){const e=Ho(t,this.size,4);s.uniform4fv(this.addr,e)}function tS(s,t){const e=Ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eS(s,t){const e=Ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nS(s,t){const e=Ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iS(s,t){s.uniform1iv(this.addr,t)}function sS(s,t){s.uniform2iv(this.addr,t)}function rS(s,t){s.uniform3iv(this.addr,t)}function oS(s,t){s.uniform4iv(this.addr,t)}function aS(s,t){s.uniform1uiv(this.addr,t)}function lS(s,t){s.uniform2uiv(this.addr,t)}function cS(s,t){s.uniform3uiv(this.addr,t)}function hS(s,t){s.uniform4uiv(this.addr,t)}function uS(s,t,e){const n=this.cache,i=t.length,r=bc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Dm,r[o])}function fS(s,t,e){const n=this.cache,i=t.length,r=bc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Im,r[o])}function dS(s,t,e){const n=this.cache,i=t.length,r=bc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Um,r[o])}function pS(s,t,e){const n=this.cache,i=t.length,r=bc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function mS(s){switch(s){case 5126:return ZM;case 35664:return jM;case 35665:return JM;case 35666:return QM;case 35674:return tS;case 35675:return eS;case 35676:return nS;case 5124:case 35670:return iS;case 35667:case 35671:return sS;case 35668:case 35672:return rS;case 35669:case 35673:return oS;case 5125:return aS;case 36294:return lS;case 36295:return cS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return pS}}class gS{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$M(e.type)}}class _S{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mS(e.type)}}class vS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const uh=/(\w+)(\])?(\[|\.)?/g;function kd(s,t){s.seq.push(t),s.map[t.id]=t}function xS(s,t,e){const n=s.name,i=n.length;for(uh.lastIndex=0;;){const r=uh.exec(n),o=uh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kd(e,c===void 0?new gS(a,s,t):new _S(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new vS(a),kd(e,d)),e=d}}}class Kl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);xS(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Hd(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const yS=37297;let MS=0;function SS(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Vd=new ae;function TS(s){ye._getMatrix(Vd,ye.workingColorSpace,s);const t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case sc:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gd(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+SS(s.getShaderSource(t),o)}else return i}function ES(s,t){const e=TS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wS(s,t){let e;switch(t){case $0:e="Linear";break;case Z0:e="Reinhard";break;case j0:e="Cineon";break;case em:e="ACESFilmic";break;case Q0:e="AgX";break;case t_:e="Neutral";break;case J0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wl=new L;function bS(){ye.getLuminanceCoefficients(wl);const s=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function CS(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function RS(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function oa(s){return s!==""}function Wd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(s){return s.replace(PS,LS)}const DS=new Map;function LS(s,t){let e=ce[t];if(e===void 0){const n=DS.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}const IS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(s){return s.replace(IS,US)}function US(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function NS(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jp?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function OS(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bo:case Ao:t="ENVMAP_TYPE_CUBE";break;case Sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function FS(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ao:t="ENVMAP_MODE_REFRACTION";break}return t}function BS(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tm:t="ENVMAP_BLENDING_MULTIPLY";break;case q0:t="ENVMAP_BLENDING_MIX";break;case K0:t="ENVMAP_BLENDING_ADD";break}return t}function zS(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kS(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=NS(e),c=OS(e),h=FS(e),d=BS(e),f=zS(e),u=AS(e),g=CS(r),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?ce.tonemapping_pars_fragment:"",e.toneMapping!==Us?wS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,ES("linearToOutputTexel",e.outputColorSpace),bS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),o=vu(o),o=Wd(o,e),o=Xd(o,e),a=vu(a),a=Wd(a,e),a=Xd(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,v=M+p+a,A=Hd(i,i.VERTEX_SHADER,y),b=Hd(i,i.FRAGMENT_SHADER,v);i.attachShader(_,A),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(D){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(A).trim(),z=i.getShaderInfoLog(b).trim();let G=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,A,b);else{const W=Gd(i,A,"vertex"),H=Gd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+W+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||z==="")&&(F=!1);F&&(D.diagnostics={runnable:G,programLog:I,vertexShader:{log:O,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(A),i.deleteShader(b),C=new Kl(i,_),S=RS(i,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,yS)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let HS=0;class VS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new GS(t),e.set(t,n)),n}}class GS{constructor(t){this.id=HS++,this.code=t,this.usedTimes=0}}function WS(s,t,e,n,i,r,o){const a=new Ju,l=new VS,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,D,I,O){const z=I.fog,G=O.geometry,F=S.isMeshStandardMaterial?I.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),H=W&&W.mapping===Sc?W.image.height:null,Z=g[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const P=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,nt=P!==void 0?P.length:0;let bt=0;G.morphAttributes.position!==void 0&&(bt=1),G.morphAttributes.normal!==void 0&&(bt=2),G.morphAttributes.color!==void 0&&(bt=3);let qt,K,st,ut;if(Z){const yt=Ni[Z];qt=yt.vertexShader,K=yt.fragmentShader}else qt=S.vertexShader,K=S.fragmentShader,l.update(S),st=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);const ot=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Kt=O.isBatchedMesh===!0,$t=!!S.map,Wt=!!S.matcap,Ft=!!W,U=!!S.aoMap,re=!!S.lightMap,zt=!!S.bumpMap,V=!!S.normalMap,Tt=!!S.displacementMap,se=!!S.emissiveMap,Pt=!!S.metalnessMap,R=!!S.roughnessMap,E=S.anisotropy>0,Y=S.clearcoat>0,et=S.dispersion>0,tt=S.iridescence>0,j=S.sheen>0,pt=S.transmission>0,ft=E&&!!S.anisotropyMap,mt=Y&&!!S.clearcoatMap,te=Y&&!!S.clearcoatNormalMap,at=Y&&!!S.clearcoatRoughnessMap,ct=tt&&!!S.iridescenceMap,It=tt&&!!S.iridescenceThicknessMap,kt=j&&!!S.sheenColorMap,Et=j&&!!S.sheenRoughnessMap,ie=!!S.specularMap,Xt=!!S.specularColorMap,fe=!!S.specularIntensityMap,N=pt&&!!S.transmissionMap,dt=pt&&!!S.thicknessMap,$=!!S.gradientMap,Q=!!S.alphaMap,lt=S.alphaTest>0,gt=!!S.alphaHash,jt=!!S.extensions;let ge=Us;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Be={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:qt,fragmentShader:K,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Kt,batchingColor:Kt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Po,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:Wt,envMap:Ft,envMapMode:Ft&&W.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:re,bumpMap:zt,normalMap:V,displacementMap:f&&Tt,emissiveMap:se,normalMapObjectSpace:V&&S.normalMapType===s_,normalMapTangentSpace:V&&S.normalMapType===fm,metalnessMap:Pt,roughnessMap:R,anisotropy:E,anisotropyMap:ft,clearcoat:Y,clearcoatMap:mt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:et,iridescence:tt,iridescenceMap:ct,iridescenceThicknessMap:It,sheen:j,sheenColorMap:kt,sheenRoughnessMap:Et,specularMap:ie,specularColorMap:Xt,specularIntensityMap:fe,transmission:pt,transmissionMap:N,thicknessMap:dt,gradientMap:$,opaque:S.transparent===!1&&S.blending===fo&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:lt,alphaHash:gt,combine:S.combine,mapUv:$t&&_(S.map.channel),aoMapUv:U&&_(S.aoMap.channel),lightMapUv:re&&_(S.lightMap.channel),bumpMapUv:zt&&_(S.bumpMap.channel),normalMapUv:V&&_(S.normalMap.channel),displacementMapUv:Tt&&_(S.displacementMap.channel),emissiveMapUv:se&&_(S.emissiveMap.channel),metalnessMapUv:Pt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:mt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(S.sheenRoughnessMap.channel),specularMapUv:ie&&_(S.specularMap.channel),specularColorMapUv:Xt&&_(S.specularColorMap.channel),specularIntensityMapUv:fe&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:dt&&_(S.thicknessMap.channel),alphaMapUv:Q&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(V||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&($t||Q),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qi,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&S.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)x.push(D),x.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const x=g[S.type];let D;if(x){const I=Ni[x];D=oc.clone(I.uniforms)}else D=S.uniforms;return D}function A(S,x){let D;for(let I=0,O=h.length;I<O;I++){const z=h[I];if(z.cacheKey===x){D=z,++D.usedTimes;break}}return D===void 0&&(D=new kS(s,x,S,r),h.push(D)),D}function b(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function XS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function YS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $d(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,f,u,g,_,m){const p=o(d,f,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function l(d,f,u,g,_,m){const p=o(d,f,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||YS),n.length>1&&n.sort(f||Kd),i.length>1&&i.sort(f||Kd)}function h(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function qS(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new $d,s.set(n,[o])):i>=r.length?(o=new $d,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function KS(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function $S(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ZS=0;function jS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function JS(s){const t=new KS,e=$S(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new Ee,o=new Ee;function a(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,M=0,y=0,v=0,A=0,b=0,T=0;c.sort(jS);for(let S=0,x=c.length;S<x;S++){const D=c[S],I=D.color,O=D.intensity,z=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=I.r*O,d+=I.g*O,f+=I.b*O;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],O);T++}else if(D.isDirectionalLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=D.shadow.matrix,M++}n.directional[u]=F,u++}else if(D.isSpotLight){const F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(I).multiplyScalar(O),F.distance=z,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[_]=F;const W=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,W.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[_]=W.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=G,v++}_++}else if(D.isRectAreaLight){const F=t.get(D);F.color.copy(I).multiplyScalar(O),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=F,m++}else if(D.isPointLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const W=D.shadow,H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=F,g++}else if(D.isHemisphereLight){const F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(O),F.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=u,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=T,n.version=ZS++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(y.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Zd(s){const t=new JS(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function QS(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Zd(s),t.set(i,[a])):r>=o.length?(a=new Zd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n1(s,t,e){let n=new ef;const i=new ht,r=new ht,o=new Le,a=new yv({depthPacking:i_}),l=new Mv,c={},h=e.maxTextureSize,d={[ks]:Hn,[Hn]:ks,[Qi]:Qi},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new _n;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let p=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ss),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==Zi&&this.type===Zi,z=p===Zi&&this.type!==Zi;for(let G=0,F=b.length;G<F;G++){const W=b[G],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Z=H.getFrameExtents();if(i.multiply(Z),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,H.mapSize.y=r.y)),H.map===null||O===!0||z===!0){const nt=this.type!==Zi?{minFilter:ci,magFilter:ci}:{};H.map!==null&&H.map.dispose(),H.map=new Li(i.x,i.y,nt),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const P=H.getViewportCount();for(let nt=0;nt<P;nt++){const bt=H.getViewport(nt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),I.viewport(o),H.updateMatrices(W,nt),n=H.getFrustum(),v(T,C,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Zi&&M(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,x,D)};function M(b,T){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Li(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,u,_,null)}function y(b,T,C,S){let x=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)x=D;else if(x=C.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=x.uuid,O=T.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let G=z[O];G===void 0&&(G=x.clone(),z[O]=G,T.addEventListener("dispose",A)),x=G}if(x.visible=T.visible,x.wireframe=T.wireframe,S===Zi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=s.properties.get(x);I.light=C}return x}function v(b,T,C,S,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===Zi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const O=t.update(b),z=b.material;if(Array.isArray(z)){const G=O.groups;for(let F=0,W=G.length;F<W;F++){const H=G[F],Z=z[H.materialIndex];if(Z&&Z.visible){const P=y(b,Z,S,x);b.onBeforeShadow(s,b,T,C,O,P,H),s.renderBufferDirect(C,null,O,P,b,H),b.onAfterShadow(s,b,T,C,O,P,H)}}}else if(z.visible){const G=y(b,z,S,x);b.onBeforeShadow(s,b,T,C,O,G,null),s.renderBufferDirect(C,null,O,G,b,null),b.onAfterShadow(s,b,T,C,O,G,null)}}const I=b.children;for(let O=0,z=I.length;O<z;O++)v(I[O],T,C,S,x)}function A(b){b.target.removeEventListener("dispose",A);for(const C in c){const S=c[C],x=b.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const i1={[Ih]:Uh,[Nh]:Bh,[Oh]:zh,[wo]:Fh,[Uh]:Ih,[Bh]:Nh,[zh]:Oh,[Fh]:wo};function s1(s,t){function e(){let N=!1;const dt=new Le;let $=null;const Q=new Le(0,0,0,0);return{setMask:function(lt){$!==lt&&!N&&(s.colorMask(lt,lt,lt,lt),$=lt)},setLocked:function(lt){N=lt},setClear:function(lt,gt,jt,ge,Be){Be===!0&&(lt*=ge,gt*=ge,jt*=ge),dt.set(lt,gt,jt,ge),Q.equals(dt)===!1&&(s.clearColor(lt,gt,jt,ge),Q.copy(dt))},reset:function(){N=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,$=null,Q=null,lt=null;return{setReversed:function(gt){if(dt!==gt){const jt=t.get("EXT_clip_control");dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const ge=lt;lt=null,this.setClear(ge)}dt=gt},getReversed:function(){return dt},setTest:function(gt){gt?ot(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(gt){$!==gt&&!N&&(s.depthMask(gt),$=gt)},setFunc:function(gt){if(dt&&(gt=i1[gt]),Q!==gt){switch(gt){case Ih:s.depthFunc(s.NEVER);break;case Uh:s.depthFunc(s.ALWAYS);break;case Nh:s.depthFunc(s.LESS);break;case wo:s.depthFunc(s.LEQUAL);break;case Oh:s.depthFunc(s.EQUAL);break;case Fh:s.depthFunc(s.GEQUAL);break;case Bh:s.depthFunc(s.GREATER);break;case zh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=gt}},setLocked:function(gt){N=gt},setClear:function(gt){lt!==gt&&(dt&&(gt=1-gt),s.clearDepth(gt),lt=gt)},reset:function(){N=!1,$=null,Q=null,lt=null,dt=!1}}}function i(){let N=!1,dt=null,$=null,Q=null,lt=null,gt=null,jt=null,ge=null,Be=null;return{setTest:function(yt){N||(yt?ot(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(yt){dt!==yt&&!N&&(s.stencilMask(yt),dt=yt)},setFunc:function(yt,Ut,ee){($!==yt||Q!==Ut||lt!==ee)&&(s.stencilFunc(yt,Ut,ee),$=yt,Q=Ut,lt=ee)},setOp:function(yt,Ut,ee){(gt!==yt||jt!==Ut||ge!==ee)&&(s.stencilOp(yt,Ut,ee),gt=yt,jt=Ut,ge=ee)},setLocked:function(yt){N=yt},setClear:function(yt){Be!==yt&&(s.clearStencil(yt),Be=yt)},reset:function(){N=!1,dt=null,$=null,Q=null,lt=null,gt=null,jt=null,ge=null,Be=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,A=null,b=null,T=new Gt(0,0,0),C=0,S=!1,x=null,D=null,I=null,O=null,z=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=W>=2);let Z=null,P={};const nt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),qt=new Le().fromArray(nt),K=new Le().fromArray(bt);function st(N,dt,$,Q){const lt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(N,gt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<$;jt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(dt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return gt}const ut={};ut[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(wo),zt(!1),V(kf),ot(s.CULL_FACE),U(ss);function ot(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Rt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Lt(N,dt){return d[N]!==dt?(s.bindFramebuffer(N,dt),d[N]=dt,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Kt(N,dt){let $=u,Q=!1;if(N){$=f.get(dt),$===void 0&&($=[],f.set(dt,$));const lt=N.textures;if($.length!==lt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,jt=lt.length;gt<jt;gt++)$[gt]=s.COLOR_ATTACHMENT0+gt;$.length=lt.length,Q=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,Q=!0);Q&&s.drawBuffers($)}function $t(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Wt={[ar]:s.FUNC_ADD,[P0]:s.FUNC_SUBTRACT,[D0]:s.FUNC_REVERSE_SUBTRACT};Wt[L0]=s.MIN,Wt[I0]=s.MAX;const Ft={[U0]:s.ZERO,[N0]:s.ONE,[O0]:s.SRC_COLOR,[Dh]:s.SRC_ALPHA,[V0]:s.SRC_ALPHA_SATURATE,[k0]:s.DST_COLOR,[B0]:s.DST_ALPHA,[F0]:s.ONE_MINUS_SRC_COLOR,[Lh]:s.ONE_MINUS_SRC_ALPHA,[H0]:s.ONE_MINUS_DST_COLOR,[z0]:s.ONE_MINUS_DST_ALPHA,[G0]:s.CONSTANT_COLOR,[W0]:s.ONE_MINUS_CONSTANT_COLOR,[X0]:s.CONSTANT_ALPHA,[Y0]:s.ONE_MINUS_CONSTANT_ALPHA};function U(N,dt,$,Q,lt,gt,jt,ge,Be,yt){if(N===ss){_===!0&&(Rt(s.BLEND),_=!1);return}if(_===!1&&(ot(s.BLEND),_=!0),N!==R0){if(N!==m||yt!==S){if((p!==ar||v!==ar)&&(s.blendEquation(s.FUNC_ADD),p=ar,v=ar),yt)switch(N){case fo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.ONE,s.ONE);break;case Hf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Hf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,y=null,A=null,b=null,T.set(0,0,0),C=0,m=N,S=yt}return}lt=lt||dt,gt=gt||$,jt=jt||Q,(dt!==p||lt!==v)&&(s.blendEquationSeparate(Wt[dt],Wt[lt]),p=dt,v=lt),($!==M||Q!==y||gt!==A||jt!==b)&&(s.blendFuncSeparate(Ft[$],Ft[Q],Ft[gt],Ft[jt]),M=$,y=Q,A=gt,b=jt),(ge.equals(T)===!1||Be!==C)&&(s.blendColor(ge.r,ge.g,ge.b,Be),T.copy(ge),C=Be),m=N,S=!1}function re(N,dt){N.side===Qi?Rt(s.CULL_FACE):ot(s.CULL_FACE);let $=N.side===Hn;dt&&($=!$),zt($),N.blending===fo&&N.transparent===!1?U(ss):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){x!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),x=N)}function V(N){N!==A0?(ot(s.CULL_FACE),N!==D&&(N===kf?s.cullFace(s.BACK):N===C0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),D=N}function Tt(N){N!==I&&(F&&s.lineWidth(N),I=N)}function se(N,dt,$){N?(ot(s.POLYGON_OFFSET_FILL),(O!==dt||z!==$)&&(s.polygonOffset(dt,$),O=dt,z=$)):Rt(s.POLYGON_OFFSET_FILL)}function Pt(N){N?ot(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function R(N){N===void 0&&(N=s.TEXTURE0+G-1),Z!==N&&(s.activeTexture(N),Z=N)}function E(N,dt,$){$===void 0&&(Z===null?$=s.TEXTURE0+G-1:$=Z);let Q=P[$];Q===void 0&&(Q={type:void 0,texture:void 0},P[$]=Q),(Q.type!==N||Q.texture!==dt)&&(Z!==$&&(s.activeTexture($),Z=$),s.bindTexture(N,dt||ut[N]),Q.type=N,Q.texture=dt)}function Y(){const N=P[Z];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(N){qt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function Et(N){K.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function ie(N,dt){let $=c.get(dt);$===void 0&&($=new WeakMap,c.set(dt,$));let Q=$.get(N);Q===void 0&&(Q=s.getUniformBlockIndex(dt,N.name),$.set(N,Q))}function Xt(N,dt){const Q=c.get(dt).get(N);l.get(dt)!==Q&&(s.uniformBlockBinding(dt,Q,N.__bindingPointIndex),l.set(dt,Q))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,P={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,A=null,b=null,T=new Gt(0,0,0),C=0,S=!1,x=null,D=null,I=null,O=null,z=null,qt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Rt,bindFramebuffer:Lt,drawBuffers:Kt,useProgram:$t,setBlending:U,setMaterial:re,setFlipSided:zt,setCullFace:V,setLineWidth:Tt,setPolygonOffset:se,setScissorTest:Pt,activeTexture:R,bindTexture:E,unbindTexture:Y,compressedTexImage2D:et,compressedTexImage3D:tt,texImage2D:ct,texImage3D:It,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:te,texStorage3D:at,texSubImage2D:j,texSubImage3D:pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:kt,viewport:Et,reset:fe}}function r1(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return u?new OffscreenCanvas(R,E):La("canvas")}function _(R,E,Y){let et=1;const tt=Pt(R);if((tt.width>Y||tt.height>Y)&&(et=Y/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(et*tt.width),pt=Math.floor(et*tt.height);d===void 0&&(d=g(j,pt));const ft=E?g(j,pt):d;return ft.width=j,ft.height=pt,ft.getContext("2d").drawImage(R,0,0,j,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+pt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,E,Y,et,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=E;if(E===s.RED&&(Y===s.FLOAT&&(j=s.R32F),Y===s.HALF_FLOAT&&(j=s.R16F),Y===s.UNSIGNED_BYTE&&(j=s.R8)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.R8UI),Y===s.UNSIGNED_SHORT&&(j=s.R16UI),Y===s.UNSIGNED_INT&&(j=s.R32UI),Y===s.BYTE&&(j=s.R8I),Y===s.SHORT&&(j=s.R16I),Y===s.INT&&(j=s.R32I)),E===s.RG&&(Y===s.FLOAT&&(j=s.RG32F),Y===s.HALF_FLOAT&&(j=s.RG16F),Y===s.UNSIGNED_BYTE&&(j=s.RG8)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RG8UI),Y===s.UNSIGNED_SHORT&&(j=s.RG16UI),Y===s.UNSIGNED_INT&&(j=s.RG32UI),Y===s.BYTE&&(j=s.RG8I),Y===s.SHORT&&(j=s.RG16I),Y===s.INT&&(j=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(j=s.RGB16UI),Y===s.UNSIGNED_INT&&(j=s.RGB32UI),Y===s.BYTE&&(j=s.RGB8I),Y===s.SHORT&&(j=s.RGB16I),Y===s.INT&&(j=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),Y===s.UNSIGNED_INT&&(j=s.RGBA32UI),Y===s.BYTE&&(j=s.RGBA8I),Y===s.SHORT&&(j=s.RGBA16I),Y===s.INT&&(j=s.RGBA32I)),E===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),E===s.RGBA){const pt=tt?sc:ye.getTransfer(et);Y===s.FLOAT&&(j=s.RGBA32F),Y===s.HALF_FLOAT&&(j=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(j=pt===Re?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,E){let Y;return R?E===null||E===Mr||E===Co?Y=s.DEPTH24_STENCIL8:E===zi?Y=s.DEPTH32F_STENCIL8:E===Pa&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mr||E===Co?Y=s.DEPTH_COMPONENT24:E===zi?Y=s.DEPTH_COMPONENT32F:E===Pa&&(Y=s.DEPTH_COMPONENT16),Y}function A(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ci&&R.minFilter!==Bi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function b(R){const E=R.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&h.delete(E)}function T(R){const E=R.target;E.removeEventListener("dispose",T),x(E)}function C(R){const E=n.get(R);if(E.__webglInit===void 0)return;const Y=R.source,et=f.get(Y);if(et){const tt=et[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(et).length===0&&f.delete(Y)}n.remove(R)}function S(R){const E=n.get(R);s.deleteTexture(E.__webglTexture);const Y=R.source,et=f.get(Y);delete et[E.__cacheKey],o.memory.textures--}function x(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let tt=0;tt<E.__webglFramebuffer[et].length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[et][tt]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=R.textures;for(let et=0,tt=Y.length;et<tt;et++){const j=n.get(Y[et]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(Y[et])}n.remove(R)}let D=0;function I(){D=0}function O(){const R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function z(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function G(R,E){const Y=n.get(R);if(R.isVideoTexture&&Tt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){const et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,R,E);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function F(R,E){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){K(Y,R,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function W(R,E){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){K(Y,R,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function H(R,E){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){st(Y,R,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}const Z={[yr]:s.REPEAT,[cr]:s.CLAMP_TO_EDGE,[Vh]:s.MIRRORED_REPEAT},P={[ci]:s.NEAREST,[e_]:s.NEAREST_MIPMAP_NEAREST,[Ja]:s.NEAREST_MIPMAP_LINEAR,[Bi]:s.LINEAR,[Ic]:s.LINEAR_MIPMAP_NEAREST,[hr]:s.LINEAR_MIPMAP_LINEAR},nt={[r_]:s.NEVER,[u_]:s.ALWAYS,[o_]:s.LESS,[dm]:s.LEQUAL,[a_]:s.EQUAL,[h_]:s.GEQUAL,[l_]:s.GREATER,[c_]:s.NOTEQUAL};function bt(R,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Bi||E.magFilter===Ic||E.magFilter===Ja||E.magFilter===hr||E.minFilter===Bi||E.minFilter===Ic||E.minFilter===Ja||E.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Z[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Z[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Z[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,P[E.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,P[E.minFilter]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ci||E.minFilter!==Ja&&E.minFilter!==hr||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function qt(R,E){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",b));const et=E.source;let tt=f.get(et);tt===void 0&&(tt={},f.set(et,tt));const j=z(E);if(j!==R.__cacheKey){tt[j]===void 0&&(tt[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),tt[j].usedTimes++;const pt=tt[R.__cacheKey];pt!==void 0&&(tt[R.__cacheKey].usedTimes--,pt.usedTimes===0&&S(E)),R.__cacheKey=j,R.__webglTexture=tt[j].texture}return Y}function K(R,E,Y){let et=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=s.TEXTURE_3D);const tt=qt(R,E),j=E.source;e.bindTexture(et,R.__webglTexture,s.TEXTURE0+Y);const pt=n.get(j);if(j.version!==pt.__version||tt===!0){e.activeTexture(s.TEXTURE0+Y);const ft=ye.getPrimaries(ye.workingColorSpace),mt=E.colorSpace===As?null:ye.getPrimaries(E.colorSpace),te=E.colorSpace===As||ft===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=_(E.image,!1,i.maxTextureSize);at=se(E,at);const ct=r.convert(E.format,E.colorSpace),It=r.convert(E.type);let kt=y(E.internalFormat,ct,It,E.colorSpace,E.isVideoTexture);bt(et,E);let Et;const ie=E.mipmaps,Xt=E.isVideoTexture!==!0,fe=pt.__version===void 0||tt===!0,N=j.dataReady,dt=A(E,at);if(E.isDepthTexture)kt=v(E.format===Ro,E.type),fe&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,kt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,kt,at.width,at.height,0,ct,It,null));else if(E.isDataTexture)if(ie.length>0){Xt&&fe&&e.texStorage2D(s.TEXTURE_2D,dt,kt,ie[0].width,ie[0].height);for(let $=0,Q=ie.length;$<Q;$++)Et=ie[$],Xt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Et.width,Et.height,ct,It,Et.data):e.texImage2D(s.TEXTURE_2D,$,kt,Et.width,Et.height,0,ct,It,Et.data);E.generateMipmaps=!1}else Xt?(fe&&e.texStorage2D(s.TEXTURE_2D,dt,kt,at.width,at.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,ct,It,at.data)):e.texImage2D(s.TEXTURE_2D,0,kt,at.width,at.height,0,ct,It,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,kt,ie[0].width,ie[0].height,at.depth);for(let $=0,Q=ie.length;$<Q;$++)if(Et=ie[$],E.format!==Di)if(ct!==null)if(Xt){if(N)if(E.layerUpdates.size>0){const lt=bd(Et.width,Et.height,E.format,E.type);for(const gt of E.layerUpdates){const jt=Et.data.subarray(gt*lt/Et.data.BYTES_PER_ELEMENT,(gt+1)*lt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,gt,Et.width,Et.height,1,ct,jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,at.depth,ct,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,kt,Et.width,Et.height,at.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,at.depth,ct,It,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,kt,Et.width,Et.height,at.depth,0,ct,It,Et.data)}else{Xt&&fe&&e.texStorage2D(s.TEXTURE_2D,dt,kt,ie[0].width,ie[0].height);for(let $=0,Q=ie.length;$<Q;$++)Et=ie[$],E.format!==Di?ct!==null?Xt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Et.width,Et.height,ct,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,$,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Et.width,Et.height,ct,It,Et.data):e.texImage2D(s.TEXTURE_2D,$,kt,Et.width,Et.height,0,ct,It,Et.data)}else if(E.isDataArrayTexture)if(Xt){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,kt,at.width,at.height,at.depth),N)if(E.layerUpdates.size>0){const $=bd(at.width,at.height,E.format,E.type);for(const Q of E.layerUpdates){const lt=at.data.subarray(Q*$/at.data.BYTES_PER_ELEMENT,(Q+1)*$/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,ct,It,lt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,ct,It,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,at.width,at.height,at.depth,0,ct,It,at.data);else if(E.isData3DTexture)Xt?(fe&&e.texStorage3D(s.TEXTURE_3D,dt,kt,at.width,at.height,at.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,ct,It,at.data)):e.texImage3D(s.TEXTURE_3D,0,kt,at.width,at.height,at.depth,0,ct,It,at.data);else if(E.isFramebufferTexture){if(fe)if(Xt)e.texStorage2D(s.TEXTURE_2D,dt,kt,at.width,at.height);else{let $=at.width,Q=at.height;for(let lt=0;lt<dt;lt++)e.texImage2D(s.TEXTURE_2D,lt,kt,$,Q,0,ct,It,null),$>>=1,Q>>=1}}else if(ie.length>0){if(Xt&&fe){const $=Pt(ie[0]);e.texStorage2D(s.TEXTURE_2D,dt,kt,$.width,$.height)}for(let $=0,Q=ie.length;$<Q;$++)Et=ie[$],Xt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ct,It,Et):e.texImage2D(s.TEXTURE_2D,$,kt,ct,It,Et);E.generateMipmaps=!1}else if(Xt){if(fe){const $=Pt(at);e.texStorage2D(s.TEXTURE_2D,dt,kt,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,It,at)}else e.texImage2D(s.TEXTURE_2D,0,kt,ct,It,at);m(E)&&p(et),pt.__version=j.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function st(R,E,Y){if(E.image.length!==6)return;const et=qt(R,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);const j=n.get(tt);if(tt.version!==j.__version||et===!0){e.activeTexture(s.TEXTURE0+Y);const pt=ye.getPrimaries(ye.workingColorSpace),ft=E.colorSpace===As?null:ye.getPrimaries(E.colorSpace),mt=E.colorSpace===As||pt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const te=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,ct=[];for(let Q=0;Q<6;Q++)!te&&!at?ct[Q]=_(E.image[Q],!0,i.maxCubemapSize):ct[Q]=at?E.image[Q].image:E.image[Q],ct[Q]=se(E,ct[Q]);const It=ct[0],kt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),ie=y(E.internalFormat,kt,Et,E.colorSpace),Xt=E.isVideoTexture!==!0,fe=j.__version===void 0||et===!0,N=tt.dataReady;let dt=A(E,It);bt(s.TEXTURE_CUBE_MAP,E);let $;if(te){Xt&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,ie,It.width,It.height);for(let Q=0;Q<6;Q++){$=ct[Q].mipmaps;for(let lt=0;lt<$.length;lt++){const gt=$[lt];E.format!==Di?kt!==null?Xt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,gt.width,gt.height,kt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,ie,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,gt.width,gt.height,kt,Et,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,ie,gt.width,gt.height,0,kt,Et,gt.data)}}}else{if($=E.mipmaps,Xt&&fe){$.length>0&&dt++;const Q=Pt(ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,ie,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Xt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ct[Q].width,ct[Q].height,kt,Et,ct[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,ct[Q].width,ct[Q].height,0,kt,Et,ct[Q].data);for(let lt=0;lt<$.length;lt++){const jt=$[lt].image[Q].image;Xt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,jt.width,jt.height,kt,Et,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,ie,jt.width,jt.height,0,kt,Et,jt.data)}}else{Xt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,Et,ct[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,kt,Et,ct[Q]);for(let lt=0;lt<$.length;lt++){const gt=$[lt];Xt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,kt,Et,gt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,ie,kt,Et,gt.image[Q])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),j.__version=tt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ut(R,E,Y,et,tt,j){const pt=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),mt=y(Y.internalFormat,pt,ft,Y.colorSpace),te=n.get(E),at=n.get(Y);if(at.__renderTarget=E,!te.__hasExternalTextures){const ct=Math.max(1,E.width>>j),It=Math.max(1,E.height>>j);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,mt,ct,It,E.depth,0,pt,ft,null):e.texImage2D(tt,j,mt,ct,It,0,pt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),V(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,tt,at.__webglTexture,0,zt(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,tt,at.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(R,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){const et=E.depthTexture,tt=et&&et.isDepthTexture?et.type:null,j=v(E.stencilBuffer,tt),pt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=zt(E);V(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,j,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,j,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,j,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,R)}else{const et=E.textures;for(let tt=0;tt<et.length;tt++){const j=et[tt],pt=r.convert(j.format,j.colorSpace),ft=r.convert(j.type),mt=y(j.internalFormat,pt,ft,j.colorSpace),te=zt(E);Y&&V(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,mt,E.width,E.height):V(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,mt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,mt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const tt=et.__webglTexture,j=zt(E);if(E.depthTexture.format===po)V(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Ro)V(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const E=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=et}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Rt(E.__webglFramebuffer,R)}else if(Y){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=s.createRenderbuffer(),ot(E.__webglDepthbuffer[et],R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ot(E.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(R,E,Y){const et=n.get(R);E!==void 0&&ut(et.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Lt(R)}function $t(R){const E=R.texture,Y=n.get(R),et=n.get(E);R.addEventListener("dispose",T);const tt=R.textures,j=R.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=E.version,o.memory.textures++),j){Y.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[ft]=[];for(let mt=0;mt<E.mipmaps.length;mt++)Y.__webglFramebuffer[ft][mt]=s.createFramebuffer()}else Y.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)Y.__webglFramebuffer[ft]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(pt)for(let ft=0,mt=tt.length;ft<mt;ft++){const te=n.get(tt[ft]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&V(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const mt=tt[ft];Y.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ft]);const te=r.convert(mt.format,mt.colorSpace),at=r.convert(mt.type),ct=y(mt.internalFormat,te,at,mt.colorSpace,R.isXRRenderTarget===!0),It=zt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,It,ct,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),bt(s.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)ut(Y.__webglFramebuffer[ft][mt],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else ut(Y.__webglFramebuffer[ft],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ft=0,mt=tt.length;ft<mt;ft++){const te=tt[ft],at=n.get(te);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),bt(s.TEXTURE_2D,te),ut(Y.__webglFramebuffer,R,te,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(te)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),bt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)ut(Y.__webglFramebuffer[mt],R,E,s.COLOR_ATTACHMENT0,ft,mt);else ut(Y.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}R.depthBuffer&&Lt(R)}function Wt(R){const E=R.textures;for(let Y=0,et=E.length;Y<et;Y++){const tt=E[Y];if(m(tt)){const j=M(R),pt=n.get(tt).__webglTexture;e.bindTexture(j,pt),p(j),e.unbindTexture()}}}const Ft=[],U=[];function re(R){if(R.samples>0){if(V(R)===!1){const E=R.textures,Y=R.width,et=R.height;let tt=s.COLOR_BUFFER_BIT;const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(R),ft=E.length>1;if(ft)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);const te=n.get(E[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,Y,et,0,0,Y,et,tt,s.NEAREST),l===!0&&(Ft.length=0,U.length=0,Ft.push(s.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ft.push(j),U.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);const te=n.get(E[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function zt(R){return Math.min(i.maxSamples,R.samples)}function V(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(R){const E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function se(R,E){const Y=R.colorSpace,et=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Po&&Y!==As&&(ye.getTransfer(Y)===Re?(et!==Di||tt!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Kt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=V}function o1(s,t){function e(n,i=As){let r;const o=ye.getTransfer(i);if(n===cs)return s.UNSIGNED_BYTE;if(n===Xu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===im)return s.BYTE;if(n===sm)return s.SHORT;if(n===Pa)return s.UNSIGNED_SHORT;if(n===Wu)return s.INT;if(n===Mr)return s.UNSIGNED_INT;if(n===zi)return s.FLOAT;if(n===rs)return s.HALF_FLOAT;if(n===om)return s.ALPHA;if(n===am)return s.RGB;if(n===Di)return s.RGBA;if(n===lm)return s.LUMINANCE;if(n===cm)return s.LUMINANCE_ALPHA;if(n===po)return s.DEPTH_COMPONENT;if(n===Ro)return s.DEPTH_STENCIL;if(n===qu)return s.RED;if(n===Ku)return s.RED_INTEGER;if(n===hm)return s.RG;if(n===$u)return s.RG_INTEGER;if(n===Zu)return s.RGBA_INTEGER;if(n===Gl||n===Wl||n===Xl||n===Yl)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gh||n===Wh||n===Xh||n===Yh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Kh||n===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qh||n===Kh)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$h)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zh||n===jh||n===Jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===hu||n===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===um||n===fu||n===du||n===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const a1={type:"move"};class fh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new yn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u1 extends Cr{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const _=new h1,m=e.getContextAttributes();let p=null,M=null;const y=[],v=[],A=new ht;let b=null;const T=new si;T.viewport=new Le;const C=new si;C.viewport=new Le;const S=[T,C],x=new Rv;let D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=y[K];return st===void 0&&(st=new fh,y[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=y[K];return st===void 0&&(st=new fh,y[K]=st),st.getGripSpace()},this.getHand=function(K){let st=y[K];return st===void 0&&(st=new fh,y[K]=st),st.getHandSpace()};function O(K){const st=v.indexOf(K.inputSource);if(st===-1)return;const ut=y[st];ut!==void 0&&(ut.update(K.inputSource,K.frame,c||o),ut.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",G);for(let K=0;K<y.length;K++){const st=v[K];st!==null&&(v[K]=null,y[K].disconnect(st))}D=null,I=null,_.reset(),t.setRenderTarget(p),u=null,f=null,d=null,i=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ut=null,ot=null,Rt=null;m.depth&&(Rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Ro:po,ot=m.stencil?Co:Mr);const Lt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Li(f.textureWidth,f.textureHeight,{format:Di,type:cs,depthTexture:new bm(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Li(u.framebufferWidth,u.framebufferHeight,{format:Di,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(K){for(let st=0;st<K.removed.length;st++){const ut=K.removed[st],ot=v.indexOf(ut);ot>=0&&(v[ot]=null,y[ot].disconnect(ut))}for(let st=0;st<K.added.length;st++){const ut=K.added[st];let ot=v.indexOf(ut);if(ot===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=v.length){v.push(ut),ot=Lt;break}else if(v[Lt]===null){v[Lt]=ut,ot=Lt;break}if(ot===-1)break}const Rt=y[ot];Rt&&Rt.connect(ut)}}const F=new L,W=new L;function H(K,st,ut){F.setFromMatrixPosition(st.matrixWorld),W.setFromMatrixPosition(ut.matrixWorld);const ot=F.distanceTo(W),Rt=st.projectionMatrix.elements,Lt=ut.projectionMatrix.elements,Kt=Rt[14]/(Rt[10]-1),$t=Rt[14]/(Rt[10]+1),Wt=(Rt[9]+1)/Rt[5],Ft=(Rt[9]-1)/Rt[5],U=(Rt[8]-1)/Rt[0],re=(Lt[8]+1)/Lt[0],zt=Kt*U,V=Kt*re,Tt=ot/(-U+re),se=Tt*-U;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(se),K.translateZ(Tt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Rt[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Pt=Kt+Tt,R=$t+Tt,E=zt-se,Y=V+(ot-se),et=Wt*$t/R*Pt,tt=Ft*$t/R*Pt;K.projectionMatrix.makePerspective(E,Y,et,tt,Pt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Z(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let st=K.near,ut=K.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),x.near=C.near=T.near=st,x.far=C.far=T.far=ut,(D!==x.near||I!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,I=x.far),T.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,x.layers.mask=T.layers.mask|C.layers.mask;const ot=K.parent,Rt=x.cameras;Z(x,ot);for(let Lt=0;Lt<Rt.length;Lt++)Z(Rt[Lt],ot);Rt.length===2?H(x,T,C):x.projectionMatrix.copy(T.projectionMatrix),P(K,x,ot)};function P(K,st,ut){ut===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(ut.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Da*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let nt=null;function bt(K,st){if(h=st.getViewerPose(c||o),g=st,h!==null){const ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ot=!1;ut.length!==x.cameras.length&&(x.cameras.length=0,ot=!0);for(let Lt=0;Lt<ut.length;Lt++){const Kt=ut[Lt];let $t=null;if(u!==null)$t=u.getViewport(Kt);else{const Ft=d.getViewSubImage(f,Kt);$t=Ft.viewport,Lt===0&&(t.setRenderTargetTextures(M,Ft.colorTexture,f.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(M))}let Wt=S[Lt];Wt===void 0&&(Wt=new si,Wt.layers.enable(Lt),Wt.viewport=new Le,S[Lt]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set($t.x,$t.y,$t.width,$t.height),Lt===0&&(x.matrix.copy(Wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ot===!0&&x.cameras.push(Wt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Lt=d.getDepthInformation(ut[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,i.renderState)}}for(let ut=0;ut<y.length;ut++){const ot=v[ut],Rt=y[ut];ot!==null&&Rt!==void 0&&Rt.update(ot,st,c||o)}nt&&nt(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const qt=new Pm;qt.setAnimationLoop(bt),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}}const tr=new Gi,f1=new Ee;function d1(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ym(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,tr.copy(v),tr.x*=-1,tr.y*=-1,tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(tr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p1(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const y=d();M.__bindingPointIndex=y;const v=s.createBuffer(),A=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=i[M.id],v=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,T=v.length;b<T;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,x=C.length;S<x;S++){const D=C[S];if(u(D,b,S,A)===!0){const I=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let G=0;G<O.length;G++){const F=O[G],W=_(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,I+z,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,y,v,A){const b=M.value,T=y+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const C=A[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return A[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){const y=M.uniforms;let v=0;const A=16;for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,D=S.length;x<D;x++){const I=S[x],O=Array.isArray(I.value)?I.value:[I.value];for(let z=0,G=O.length;z<G;z++){const F=O[z],W=_(F),H=v%A,Z=H%W.boundary,P=H+Z;v+=Z,P!==0&&A-P<W.storage&&(v+=A-P),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=W.storage}}}const b=v%A;return b>0&&(v+=A-b),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class m1{constructor(t={}){const{canvas:e=C_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Us,this.toneMappingExposure=1;const v=this;let A=!1,b=0,T=0,C=null,S=-1,x=null;const D=new Le,I=new Le;let O=null;const z=new Gt(0);let G=0,F=e.width,W=e.height,H=1,Z=null,P=null;const nt=new Le(0,0,F,W),bt=new Le(0,0,F,W);let qt=!1;const K=new ef;let st=!1,ut=!1;this.transmissionResolutionScale=1;const ot=new Ee,Rt=new Ee,Lt=new L,Kt=new Le,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Ft(){return C===null?H:1}let U=n;function re(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gu}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){const k="webgl2";if(U=re(k,w),U===null)throw re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let zt,V,Tt,se,Pt,R,E,Y,et,tt,j,pt,ft,mt,te,at,ct,It,kt,Et,ie,Xt,fe,N;function dt(){zt=new EM(U),zt.init(),Xt=new o1(U,zt),V=new vM(U,zt,t,Xt),Tt=new s1(U,zt),V.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),se=new AM(U),Pt=new XS,R=new r1(U,zt,Tt,Pt,V,Xt,se),E=new yM(v),Y=new TM(v),et=new Uv(U),fe=new gM(U,et),tt=new wM(U,et,se,fe),j=new RM(U,tt,et,se),kt=new CM(U,V,R),at=new xM(Pt),pt=new WS(v,E,Y,zt,V,fe,at),ft=new d1(v,Pt),mt=new qS,te=new QS(zt),It=new mM(v,E,Y,Tt,j,u,l),ct=new n1(v,j,V),N=new p1(U,se,V,Tt),Et=new _M(U,zt,se),ie=new bM(U,zt,se),se.programs=pt.programs,v.capabilities=V,v.extensions=zt,v.properties=Pt,v.renderLists=mt,v.shadowMap=ct,v.state=Tt,v.info=se}dt();const $=new u1(v,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(F,W,!1))},this.getSize=function(w){return w.set(F,W)},this.setSize=function(w,k,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,W=k,e.width=Math.floor(w*H),e.height=Math.floor(k*H),q===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(F*H,W*H).floor()},this.setDrawingBufferSize=function(w,k,q){F=w,W=k,H=q,e.width=Math.floor(w*q),e.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,k,q,X){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,k,q,X),Tt.viewport(D.copy(nt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,k,q,X){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,k,q,X),Tt.scissor(I.copy(bt).multiplyScalar(H).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){Tt.setScissorTest(qt=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){P=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(w=!0,k=!0,q=!0){let X=0;if(w){let B=!1;if(C!==null){const rt=C.texture.format;B=rt===Zu||rt===$u||rt===Ku}if(B){const rt=C.texture.type,_t=rt===cs||rt===Mr||rt===Pa||rt===Co||rt===Xu||rt===Yu,At=It.getClearColor(),wt=It.getClearAlpha(),Vt=At.r,Qt=At.g,Ht=At.b;_t?(g[0]=Vt,g[1]=Qt,g[2]=Ht,g[3]=wt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Vt,_[1]=Qt,_[2]=Ht,_[3]=wt,U.clearBufferiv(U.COLOR,0,_))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT),q&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),It.dispose(),mt.dispose(),te.dispose(),Pt.dispose(),E.dispose(),Y.dispose(),j.dispose(),fe.dispose(),N.dispose(),pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",vt),$.removeEventListener("sessionend",ne),Ot.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=se.autoReset,k=ct.enabled,q=ct.autoUpdate,X=ct.needsUpdate,B=ct.type;dt(),se.autoReset=w,ct.enabled=k,ct.autoUpdate=q,ct.needsUpdate=X,ct.type=B}function gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function jt(w){const k=w.target;k.removeEventListener("dispose",jt),ge(k)}function ge(w){Be(w),Pt.remove(w)}function Be(w){const k=Pt.get(w).programs;k!==void 0&&(k.forEach(function(q){pt.releaseProgram(q)}),w.isShaderMaterial&&pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,X,B,rt){k===null&&(k=$t);const _t=B.isMesh&&B.matrixWorld.determinant()<0,At=Bt(w,k,q,X,B);Tt.setMaterial(X,_t);let wt=q.index,Vt=1;if(X.wireframe===!0){if(wt=tt.getWireframeAttribute(q),wt===void 0)return;Vt=2}const Qt=q.drawRange,Ht=q.attributes.position;let oe=Qt.start*Vt,Me=(Qt.start+Qt.count)*Vt;rt!==null&&(oe=Math.max(oe,rt.start*Vt),Me=Math.min(Me,(rt.start+rt.count)*Vt)),wt!==null?(oe=Math.max(oe,0),Me=Math.min(Me,wt.count)):Ht!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Ht.count));const tn=Me-oe;if(tn<0||tn===1/0)return;fe.setup(B,X,At,q,wt);let qe,xe=Et;if(wt!==null&&(qe=et.get(wt),xe=ie,xe.setIndex(qe)),B.isMesh)X.wireframe===!0?(Tt.setLineWidth(X.wireframeLinewidth*Ft()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(B.isLine){let Zt=X.linewidth;Zt===void 0&&(Zt=1),Tt.setLineWidth(Zt*Ft()),B.isLineSegments?xe.setMode(U.LINES):B.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else B.isPoints?xe.setMode(U.POINTS):B.isSprite&&xe.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)xe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Zt=B._multiDrawStarts,vn=B._multiDrawCounts,Se=B._multiDrawCount,Ei=wt?et.get(wt).bytesPerElement:1,Lr=Pt.get(X).currentProgram.getUniforms();for(let Jn=0;Jn<Se;Jn++)Lr.setValue(U,"_gl_DrawID",Jn),xe.render(Zt[Jn]/Ei,vn[Jn])}else if(B.isInstancedMesh)xe.renderInstances(oe,tn,B.count);else if(q.isInstancedBufferGeometry){const Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vn=Math.min(q.instanceCount,Zt);xe.renderInstances(oe,tn,vn)}else xe.render(oe,tn)};function yt(w,k,q){w.transparent===!0&&w.side===Qi&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,J(w,k,q),w.side=ks,w.needsUpdate=!0,J(w,k,q),w.side=Qi):J(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),p=te.get(q),p.init(k),y.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==q&&w.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const rt=B.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){const At=rt[_t];yt(At,q,B),X.add(At)}else yt(rt,q,B),X.add(rt)}),y.pop(),p=null,X},this.compileAsync=function(w,k,q=null){const X=this.compile(w,k,q);return new Promise(B=>{function rt(){if(X.forEach(function(_t){Pt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){B(w);return}setTimeout(rt,10)}zt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ut=null;function ee(w){Ut&&Ut(w)}function vt(){Ot.stop()}function ne(){Ot.start()}const Ot=new Pm;Ot.setAnimationLoop(ee),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(w){Ut=w,$.setAnimationLoop(w),w===null?Ot.stop():Ot.start()},$.addEventListener("sessionstart",vt),$.addEventListener("sessionend",ne),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,C),p=te.get(w,y.length),p.init(k),y.push(p),Rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Rt),ut=this.localClippingEnabled,st=at.init(this.clippingPlanes,ut),m=mt.get(w,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Yt(rt,k,-1/0,v.sortObjects)}Yt(w,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,P),Wt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Wt&&It.addToRenderList(m,w),this.info.render.frame++,st===!0&&at.beginShadows();const q=p.state.shadowsArray;ct.render(q,w,k),st===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const rt=k.cameras;if(B.length>0)for(let _t=0,At=rt.length;_t<At;_t++){const wt=rt[_t];le(X,B,w,wt)}Wt&&It.render(w);for(let _t=0,At=rt.length;_t<At;_t++){const wt=rt[_t];Ne(m,w,wt,wt.viewport)}}else B.length>0&&le(X,B,w,k),Wt&&It.render(w),Ne(m,w,k);C!==null&&T===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,k),fe.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Yt(w,k,q,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){X&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const _t=j.update(w),At=w.material;At.visible&&m.push(w,_t,At,q,Kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const _t=j.update(w),At=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Kt.copy(_t.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(At)){const wt=_t.groups;for(let Vt=0,Qt=wt.length;Vt<Qt;Vt++){const Ht=wt[Vt],oe=At[Ht.materialIndex];oe&&oe.visible&&m.push(w,_t,oe,q,Kt.z,Ht)}}else At.visible&&m.push(w,_t,At,q,Kt.z,null)}}const rt=w.children;for(let _t=0,At=rt.length;_t<At;_t++)Yt(rt[_t],k,q,X)}function Ne(w,k,q,X){const B=w.opaque,rt=w.transmissive,_t=w.transparent;p.setupLightsView(q),st===!0&&at.setGlobalState(v.clippingPlanes,q),X&&Tt.viewport(D.copy(X)),B.length>0&&Ce(B,k,q),rt.length>0&&Ce(rt,k,q),_t.length>0&&Ce(_t,k,q),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function le(w,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Li(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?rs:cs,minFilter:hr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const rt=p.state.transmissionRenderTarget[X.id],_t=X.viewport||D;rt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);const At=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(z),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&It.render(q);const wt=v.toneMapping;v.toneMapping=Us;const Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&at.setGlobalState(v.clippingPlanes,X),Ce(w,q,X),R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ht=0,oe=k.length;Ht<oe;Ht++){const Me=k[Ht],tn=Me.object,qe=Me.geometry,xe=Me.material,Zt=Me.group;if(xe.side===Qi&&tn.layers.test(X.layers)){const vn=xe.side;xe.side=Hn,xe.needsUpdate=!0,Ze(tn,q,X,qe,xe,Zt),xe.side=vn,xe.needsUpdate=!0,Qt=!0}}Qt===!0&&(R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt))}v.setRenderTarget(At),v.setClearColor(z,G),Vt!==void 0&&(X.viewport=Vt),v.toneMapping=wt}function Ce(w,k,q){const X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,rt=w.length;B<rt;B++){const _t=w[B],At=_t.object,wt=_t.geometry,Vt=X===null?_t.material:X,Qt=_t.group;At.layers.test(q.layers)&&Ze(At,k,q,wt,Vt,Qt)}}function Ze(w,k,q,X,B,rt){w.onBeforeRender(v,k,q,X,B,rt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,k,q,X,w,rt),B.transparent===!0&&B.side===Qi&&B.forceSinglePass===!1?(B.side=Hn,B.needsUpdate=!0,v.renderBufferDirect(q,k,X,B,w,rt),B.side=ks,B.needsUpdate=!0,v.renderBufferDirect(q,k,X,B,w,rt),B.side=Qi):v.renderBufferDirect(q,k,X,B,w,rt),w.onAfterRender(v,k,q,X,B,rt)}function J(w,k,q){k.isScene!==!0&&(k=$t);const X=Pt.get(w),B=p.state.lights,rt=p.state.shadowsArray,_t=B.state.version,At=pt.getParameters(w,B.state,rt,k,q),wt=pt.getProgramCacheKey(At);let Vt=X.programs;X.environment=w.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(w.isMeshStandardMaterial?Y:E).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",jt),Vt=new Map,X.programs=Vt);let Qt=Vt.get(wt);if(Qt!==void 0){if(X.currentProgram===Qt&&X.lightsStateVersion===_t)return xt(w,At),Qt}else At.uniforms=pt.getUniforms(w),w.onBeforeCompile(At,v),Qt=pt.acquireProgram(At,wt),Vt.set(wt,Qt),X.uniforms=At.uniforms;const Ht=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=at.uniform),xt(w,At),X.needsLights=Jt(w),X.lightsStateVersion=_t,X.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMap.value=B.state.directionalShadowMap,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotShadowMap.value=B.state.spotShadowMap,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMap.value=B.state.pointShadowMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Qt,X.uniformsList=null,Qt}function it(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Kl.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function xt(w,k){const q=Pt.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Bt(w,k,q,X,B){k.isScene!==!0&&(k=$t),R.resetTextureUnits();const rt=k.fog,_t=X.isMeshStandardMaterial?k.environment:null,At=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Po,wt=(X.isMeshStandardMaterial?Y:E).get(X.envMap||_t),Vt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ht=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color;let tn=Us;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(tn=v.toneMapping);const qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=qe!==void 0?qe.length:0,Zt=Pt.get(X),vn=p.state.lights;if(st===!0&&(ut===!0||w!==x)){const Dn=w===x&&X.id===S;at.setState(X,w,Dn)}let Se=!1;X.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==vn.state.version||Zt.outputColorSpace!==At||B.isBatchedMesh&&Zt.batching===!1||!B.isBatchedMesh&&Zt.batching===!0||B.isBatchedMesh&&Zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Zt.instancing===!1||!B.isInstancedMesh&&Zt.instancing===!0||B.isSkinnedMesh&&Zt.skinning===!1||!B.isSkinnedMesh&&Zt.skinning===!0||B.isInstancedMesh&&Zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Zt.instancingMorph===!1&&B.morphTexture!==null||Zt.envMap!==wt||X.fog===!0&&Zt.fog!==rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==at.numPlanes||Zt.numIntersection!==at.numIntersection)||Zt.vertexAlphas!==Vt||Zt.vertexTangents!==Qt||Zt.morphTargets!==Ht||Zt.morphNormals!==oe||Zt.morphColors!==Me||Zt.toneMapping!==tn||Zt.morphTargetsCount!==xe)&&(Se=!0):(Se=!0,Zt.__version=X.version);let Ei=Zt.currentProgram;Se===!0&&(Ei=J(X,k,B));let Lr=!1,Jn=!1,Go=!1;const ze=Ei.getUniforms(),di=Zt.uniforms;if(Tt.useProgram(Ei.program)&&(Lr=!0,Jn=!0,Go=!0),X.id!==S&&(S=X.id,Jn=!0),Lr||x!==w){Tt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),P_(ot),D_(ot),ze.setValue(U,"projectionMatrix",ot)):ze.setValue(U,"projectionMatrix",w.projectionMatrix),ze.setValue(U,"viewMatrix",w.matrixWorldInverse);const Vn=ze.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,Lt.setFromMatrixPosition(w.matrixWorld)),V.logarithmicDepthBuffer&&ze.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Jn=!0,Go=!0)}if(B.isSkinnedMesh){ze.setOptional(U,B,"bindMatrix"),ze.setOptional(U,B,"bindMatrixInverse");const Dn=B.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),ze.setValue(U,"boneTexture",Dn.boneTexture,R))}B.isBatchedMesh&&(ze.setOptional(U,B,"batchingTexture"),ze.setValue(U,"batchingTexture",B._matricesTexture,R),ze.setOptional(U,B,"batchingIdTexture"),ze.setValue(U,"batchingIdTexture",B._indirectTexture,R),ze.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue(U,"batchingColorTexture",B._colorsTexture,R));const pi=q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&kt.update(B,q,Ei),(Jn||Zt.receiveShadow!==B.receiveShadow)&&(Zt.receiveShadow=B.receiveShadow,ze.setValue(U,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(di.envMap.value=wt,di.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(di.envMapIntensity.value=k.environmentIntensity),Jn&&(ze.setValue(U,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&Dt(di,Go),rt&&X.fog===!0&&ft.refreshFogUniforms(di,rt),ft.refreshMaterialUniforms(di,X,H,W,p.state.transmissionRenderTarget[w.id]),Kl.upload(U,it(Zt),di,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Kl.upload(U,it(Zt),di,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(U,"center",B.center),ze.setValue(U,"modelViewMatrix",B.modelViewMatrix),ze.setValue(U,"normalMatrix",B.normalMatrix),ze.setValue(U,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Dn=X.uniformsGroups;for(let Vn=0,Lc=Dn.length;Vn<Lc;Vn++){const Ks=Dn[Vn];N.update(Ks,Ei),N.bind(Ks,Ei)}}return Ei}function Dt(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Jt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,k,q){Pt.get(w.texture).__webglTexture=k,Pt.get(w.depthTexture).__webglTexture=q;const X=Pt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const q=Pt.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const Oe=U.createFramebuffer();this.setRenderTarget=function(w,k=0,q=0){C=w,b=k,T=q;let X=!0,B=null,rt=!1,_t=!1;if(w){const wt=Pt.get(w);if(wt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(wt.__hasExternalTextures)R.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ht=w.depthTexture;if(wt.__boundDepthTexture!==Ht){if(Ht!==null&&Pt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);const Qt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?B=Qt[k][q]:B=Qt[k],rt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?B=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?B=Qt[q]:B=Qt,D.copy(w.viewport),I.copy(w.scissor),O=w.scissorTest}else D.copy(nt).multiplyScalar(H).floor(),I.copy(bt).multiplyScalar(H).floor(),O=qt;if(q!==0&&(B=Oe),Tt.bindFramebuffer(U.FRAMEBUFFER,B)&&X&&Tt.drawBuffers(w,B),Tt.viewport(D),Tt.scissor(I),Tt.setScissorTest(O),rt){const wt=Pt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,q)}else if(_t){const wt=Pt.get(w.texture),Vt=k;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,q,Vt)}else if(w!==null&&q!==0){const wt=Pt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(w,k,q,X,B,rt,_t){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){Tt.bindFramebuffer(U.FRAMEBUFFER,At);try{const wt=w.texture,Vt=wt.format,Qt=wt.type;if(!V.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&q>=0&&q<=w.height-B&&U.readPixels(k,q,X,B,Xt.convert(Vt),Xt.convert(Qt),rt)}finally{const wt=C!==null?Pt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,k,q,X,B,rt,_t){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){const wt=w.texture,Vt=wt.format,Qt=wt.type;if(!V.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-X&&q>=0&&q<=w.height-B){Tt.bindFramebuffer(U.FRAMEBUFFER,At);const Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(k,q,X,B,Xt.convert(Vt),Xt.convert(Qt),0);const oe=C!==null?Pt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,oe);const Me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await R_(U,Me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(Ht),U.deleteSync(Me),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,q=0){w.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-q),B=Math.floor(w.image.width*X),rt=Math.floor(w.image.height*X),_t=k!==null?k.x:0,At=k!==null?k.y:0;R.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,_t,At,B,rt),Tt.unbindTexture()};const ve=U.createFramebuffer(),we=U.createFramebuffer();this.copyTextureToTexture=function(w,k,q=null,X=null,B=0,rt=null){w.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],k=arguments[2],rt=arguments[3]||0,q=null),rt===null&&(B!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=B,B=0):rt=0);let _t,At,wt,Vt,Qt,Ht,oe,Me,tn;const qe=w.isCompressedTexture?w.mipmaps[rt]:w.image;if(q!==null)_t=q.max.x-q.min.x,At=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Qt=q.min.y,Ht=q.isBox3?q.min.z:0;else{const pi=Math.pow(2,-B);_t=Math.floor(qe.width*pi),At=Math.floor(qe.height*pi),w.isDataArrayTexture?wt=qe.depth:w.isData3DTexture?wt=Math.floor(qe.depth*pi):wt=1,Vt=0,Qt=0,Ht=0}X!==null?(oe=X.x,Me=X.y,tn=X.z):(oe=0,Me=0,tn=0);const xe=Xt.convert(k.format),Zt=Xt.convert(k.type);let vn;k.isData3DTexture?(R.setTexture3D(k,0),vn=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),vn=U.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),vn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const Se=U.getParameter(U.UNPACK_ROW_LENGTH),Ei=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Lr=U.getParameter(U.UNPACK_SKIP_PIXELS),Jn=U.getParameter(U.UNPACK_SKIP_ROWS),Go=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,qe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);const ze=w.isDataArrayTexture||w.isData3DTexture,di=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const pi=Pt.get(w),Dn=Pt.get(k),Vn=Pt.get(pi.__renderTarget),Lc=Pt.get(Dn.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let Ks=0;Ks<wt;Ks++)ze&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,B,Ht+Ks),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(k).__webglTexture,rt,tn+Ks)),U.blitFramebuffer(Vt,Qt,_t,At,oe,Me,_t,At,U.DEPTH_BUFFER_BIT,U.NEAREST);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||Pt.has(w)){const pi=Pt.get(w),Dn=Pt.get(k);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,ve),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,we);for(let Vn=0;Vn<wt;Vn++)ze?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pi.__webglTexture,B,Ht+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pi.__webglTexture,B),di?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,rt,tn+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,rt),B!==0?U.blitFramebuffer(Vt,Qt,_t,At,oe,Me,_t,At,U.COLOR_BUFFER_BIT,U.NEAREST):di?U.copyTexSubImage3D(vn,rt,oe,Me,tn+Vn,Vt,Qt,_t,At):U.copyTexSubImage2D(vn,rt,oe,Me,Vt,Qt,_t,At);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else di?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(vn,rt,oe,Me,tn,_t,At,wt,xe,Zt,qe.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(vn,rt,oe,Me,tn,_t,At,wt,xe,qe.data):U.texSubImage3D(vn,rt,oe,Me,tn,_t,At,wt,xe,Zt,qe):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,rt,oe,Me,_t,At,xe,Zt,qe.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,rt,oe,Me,qe.width,qe.height,xe,qe.data):U.texSubImage2D(U.TEXTURE_2D,rt,oe,Me,_t,At,xe,Zt,qe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ei),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Lr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Go),rt===0&&k.generateMipmaps&&U.generateMipmap(vn),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q=null,X=null,B=0){return w.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,w=arguments[2],k=arguments[3],B=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,q,X,B)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,Tt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}const jd={type:"change"},uf={type:"start"},Nm={type:"end"},bl=new Tc,Jd=new bs,g1=Math.cos(70*mn.DEG2RAD),rn=new L,Gn=2*Math.PI,De={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6;class _1 extends Lv{constructor(t,e=null){super(t,e),this.state=De.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:uo.ROTATE,MIDDLE:uo.DOLLY,RIGHT:uo.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Sr,this._lastTargetPosition=new L,this._quat=new Sr().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wd,this._sphericalDelta=new wd,this._scale=1,this._panOffset=new L,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new L,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x1.bind(this),this._onPointerDown=v1.bind(this),this._onPointerUp=y1.bind(this),this._onContextMenu=A1.bind(this),this._onMouseWheel=T1.bind(this),this._onKeyDown=E1.bind(this),this._onTouchStart=w1.bind(this),this._onTouchMove=b1.bind(this),this._onMouseDown=M1.bind(this),this._onMouseMove=S1.bind(this),this._interceptControlDown=C1.bind(this),this._interceptControlUp=R1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jd),this.update(),this.state=De.NONE}update(t=null){const e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===De.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),i<-Math.PI?i+=Gn:i>Math.PI&&(i-=Gn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=rn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<g1?this.object.lookAt(this.target):(Jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane(Jd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;rn.copy(i).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function v1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function x1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function y1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nm),this.state=De.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M1(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case uo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=De.DOLLY;break;case uo.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=De.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=De.ROTATE}break;case uo.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=De.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=De.PAN}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(uf)}function S1(s){switch(this.state){case De.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case De.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function T1(s){this.enabled===!1||this.enableZoom===!1||this.state!==De.NONE||(s.preventDefault(),this.dispatchEvent(uf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Nm))}function E1(s){this.enabled!==!1&&this._handleKeyDown(s)}function w1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=De.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=De.TOUCH_PAN;break;default:this.state=De.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=De.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=De.TOUCH_DOLLY_ROTATE;break;default:this.state=De.NONE}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(uf)}function b1(s){switch(this._trackPointer(s),this.state){case De.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case De.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case De.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case De.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=De.NONE}}function A1(s){this.enabled!==!1&&s.preventDefault()}function C1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const P1=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,D1=`
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform float uStarsOpacity;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.03;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, -0.25, 1.0);
    float hPos = clamp(dir.y, 0.0, 1.0);

    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, hPos));
    col = mix(col, uTopColor, smoothstep(0.22, 0.78, hPos));

    // Lower hemisphere warm haze blend so there is no hard edge
    if (h < 0.0) {
      col = mix(uHorizonColor * 0.55, uTopColor * 0.25, clamp(-h * 4.0, 0.0, 1.0));
    }

    // Soft drifting twilight silk clouds
    if (dir.y > 0.02) {
      vec2 cloudUV = dir.xz / (dir.y + 0.18) * 1.45 + vec2(uTime * 0.008, uTime * 0.003);
      float c = fbm(cloudUV);
      float cMask = smoothstep(0.46, 0.8, c) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.92, 0.35, dir.y);
      vec3 cloudTint = mix(uMidColor * 1.25, uSunColor * 0.95, 0.45);
      col = mix(col, cloudTint, cMask * 0.34);
    }

    // Sun / moon glow & disk
    vec3 sunN = normalize(uSunDir);
    float sunDot = max(dot(dir, sunN), 0.0);
    float halo = pow(sunDot, 12.0) * 0.42 + pow(sunDot, 64.0) * 0.45;
    float disk = smoothstep(0.9968, 0.9988, sunDot) * 1.15;
    col += uSunColor * (halo + disk) * smoothstep(-0.04, 0.08, dir.y);

    // Subtle procedural twinkling starfield
    if (uStarsOpacity > 0.01 && dir.y > 0.05) {
      vec2 suv = floor(dir.xz / (dir.y + 0.35) * 110.0);
      float s = hash(suv);
      if (s > 0.992) {
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.1 + s * 913.0);
        float starMask = smoothstep(0.05, 0.35, dir.y) * (1.0 - smoothstep(0.96, 0.995, sunDot));
        col += vec3(1.0, 0.94, 0.82) * ((s - 0.992) / 0.008) * twinkle * starMask * uStarsOpacity * 0.95;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;function L1(s,t){const e=new Tr(95,40,28),n={uTopColor:{value:new Gt(t.skyTop)},uMidColor:{value:new Gt(t.skyMid)},uHorizonColor:{value:new Gt(t.skyHorizon)},uSunColor:{value:new Gt(t.sunColor)},uSunDir:{value:new L(...t.sunDir).normalize()},uTime:{value:0},uStarsOpacity:{value:t.starsOpacity}},i=new kn({vertexShader:P1,fragmentShader:D1,uniforms:n,side:Hn,depthWrite:!1,fog:!1}),r=new St(e,i);r.name="tet-sky-dome",r.renderOrder=-10,s.add(r);const o=new an;o.name="distant-mountains";const a=new Ge({color:1446180,roughness:.95,metalness:.05,emissive:1707036,emissiveIntensity:.25}),l=26,c=52,h=new Cs(9.5,16,7);for(let M=0;M<l;M++){const y=M/l*Math.PI*2,v=.55+(Math.sin(M*2.3)*.5+.5)*1.15,A=.95+(Math.cos(M*1.7)*.5+.5)*.95,b=c+Math.sin(M*3.1)*5,T=new St(h,a);T.position.set(Math.cos(y)*b,v*16*.34-2.2,Math.sin(y)*b),T.scale.set(A,v,A*.65),T.rotation.y=y+Math.PI*.5,o.add(T)}s.add(o);const d=new Gt,f=new Gt,u=new L,g=new L;function _(M,y,v){d.setHex(M.skyTop),f.setHex(y.skyTop),n.uTopColor.value.lerpColors(d,f,v),d.setHex(M.skyMid),f.setHex(y.skyMid),n.uMidColor.value.lerpColors(d,f,v),d.setHex(M.skyHorizon),f.setHex(y.skyHorizon),n.uHorizonColor.value.lerpColors(d,f,v),d.setHex(M.sunColor),f.setHex(y.sunColor),n.uSunColor.value.lerpColors(d,f,v),u.set(...M.sunDir).normalize(),g.set(...y.sunDir).normalize(),n.uSunDir.value.lerpVectors(u,g,v).normalize(),n.uStarsOpacity.value=mn.lerp(M.starsOpacity,y.starsOpacity,v),a.emissive.copy(n.uMidColor.value).multiplyScalar(.32)}function m(M,y){n.uTime.value=M,y&&r.position.copy(y)}function p(){e.dispose(),i.dispose(),h.dispose(),a.dispose()}return{skyMesh:r,mountainGroup:o,uniforms:n,applyMoodBlend:_,update:m,dispose:p}}function I1(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255, 232, 168, 1.0)"),n.addColorStop(.28,"rgba(255, 168, 68, 0.72)"),n.addColorStop(.62,"rgba(218, 64, 32, 0.22)"),n.addColorStop(1,"rgba(0, 0, 0, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new ds(t);return i.colorSpace=Fe,i}function U1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=o/256*Math.PI*2,l=r/256*Math.PI*2,c=Math.cos(a*3+Math.sin(l*2))*.4+Math.cos(a*7-l*5)*.2,h=Math.sin(l*4+Math.cos(a*3))*.4+Math.sin(l*6+a*4)*.2,d=(r*256+o)*4;n.data[d]=Math.floor((c*.5+.5)*255),n.data[d+1]=Math.floor((h*.5+.5)*255),n.data[d+2]=235,n.data[d+3]=255}e.putImageData(n,0,0);const i=new ds(t);return i.wrapS=yr,i.wrapT=yr,i.repeat.set(9,9),i}function N1(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#251412",e.fillRect(0,0,512,512),e.save(),e.translate(512/2,512/2),[240,210,155,100,48].forEach((r,o)=>{e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.strokeStyle=o%2===0?"rgba(214, 168, 76, 0.48)":"rgba(138, 32, 26, 0.6)",e.lineWidth=o===0?6:3,e.stroke()});for(let r=0;r<16;r++){const o=r/16*Math.PI*2;e.save(),e.rotate(o),e.beginPath(),e.moveTo(48,0),e.quadraticCurveTo(100,22,155,0),e.quadraticCurveTo(100,-22,48,0),e.strokeStyle="rgba(214, 168, 76, 0.25)",e.lineWidth=1.6,e.stroke(),e.restore()}e.restore();const i=new ds(t);return i.colorSpace=Fe,i.anisotropy=4,i}function O1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#331215",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=32)for(let r=0;r<256;r+=24){const o=e.createLinearGradient(r,i,r+24,i);o.addColorStop(0,"#1e080a"),o.addColorStop(.45,"#6e1918"),o.addColorStop(.75,"#4b1113"),o.addColorStop(1,"#1a0608"),e.fillStyle=o,e.fillRect(r,i,22,30),e.fillStyle="rgba(232, 180, 86, 0.16)",e.fillRect(r,i+27,22,2)}const n=new ds(t);return n.wrapS=yr,n.wrapT=yr,n.repeat.set(8,3),n.colorSpace=Fe,n}function Qd(s,t=1,e=16763e3){const n=new an,i=new Cs(.11*t,.24*t,4,1);i.translate(0,.08*t,0);const r=new Ge({color:16765656,emissive:e,emissiveIntensity:.78,roughness:.42,metalness:.05});for(let u=0;u<8;u++){const g=u/8*Math.PI*2,_=new St(i,r);_.rotation.y=g,_.rotation.z=-1.08,_.position.set(Math.cos(g)*.1*t,.03*t,Math.sin(g)*.1*t),n.add(_)}const o=new Ve(.28*t,.26*t,.025*t,12),a=new Ge({color:1982504,roughness:.72,metalness:.05}),l=new St(o,a);n.add(l);const c=new qa({color:16773565}),h=new St(new Tr(.068*t,10,10),c);h.position.y=.11*t,n.add(h);const d=new Ec({map:s,color:e,transparent:!0,opacity:.78,blending:Hs,depthWrite:!1}),f=new tf(d);return f.scale.set(1.15*t,1.15*t,1),f.position.y=.14*t,n.add(f),n.userData.flameMat=c,n.userData.petalMat=r,n.userData.spriteMat=d,n}function F1(s,t,e,n){const i=Math.min(8,t.capabilities.getMaxAnisotropy()||4),r=I1(),o=U1(),a=N1(),l=O1(),c=new an;c.name="imperial-tet-courtyard",s.add(c);const h=new Ge({color:9378328,roughness:.28,metalness:.12}),d=new Ge({color:2231566,roughness:.22,metalness:.2}),f=new Ge({color:15252580,roughness:.24,metalness:.88,emissive:5714953,emissiveIntensity:.18}),u=new Ge({color:3879730,roughness:.82,metalness:.08}),g=new Ge({map:l,roughness:.42,metalness:.18}),_=new lc(46,64),m=new Ge({color:new Gt(n.waterDeep),roughness:.12,metalness:.72,normalMap:o,normalScale:new ht(.22,.22),emissive:new Gt(n.waterTint),emissiveIntensity:.06}),p=new St(_,m);p.rotation.x=-Math.PI/2,p.position.y=0,p.receiveShadow=!0,p.name="lotus-pond",c.add(p);const M=new Ve(.42,.38,.03,14),y=new Ge({color:1587236,roughness:.7,metalness:.05}),v=24,A=new Em(M,y,v),b=new Qe;for(let J=0;J<v;J++){const xt=(J%2===0?1:-1)*(.45+J/v*2.1),Bt=8.4+J*37%10*.95;b.position.set(Math.sin(xt)*Bt,.015,-1.5+Math.cos(xt)*Bt),b.scale.setScalar(.75+J%4*.28),b.rotation.y=J*1.1,b.updateMatrix(),A.setMatrixAt(J,b.matrix)}c.add(A);const T=new L(0,0,-2.5),C=new an;C.position.copy(T),c.add(C);const S=new St(new Ve(7.9,8.5,.56,8),u);S.position.y=.24,S.rotation.y=Math.PI/8,S.receiveShadow=!0,C.add(S);const x=new St(new Ve(6.8,7.15,.42,8),d);x.position.y=.65,x.rotation.y=Math.PI/8,x.receiveShadow=!0,C.add(x);const D=new St(new Ri(6.75,.055,8,8),f);D.rotation.x=Math.PI/2,D.rotation.z=Math.PI/8,D.position.y=.85,C.add(D);const I=new Ge({map:a,roughness:.26,metalness:.35}),O=new St(new Ve(6.25,6.25,.06,32),I);O.position.y=.85,O.receiveShadow=!0,C.add(O);const z=4.95,G=4.35,F=new Ve(.19,.23,G,16),W=new Ve(.29,.32,.24,16),H=new Ri(.215,.032,10,18);for(let J=0;J<8;J++){const it=J/8*Math.PI*2+Math.PI/8,xt=Math.cos(it)*z,Bt=Math.sin(it)*z,Dt=new St(F,h);Dt.position.set(xt,.86+G/2,Bt),Dt.castShadow=!0,Dt.receiveShadow=!0,C.add(Dt);const Jt=new St(W,u);Jt.position.set(xt,.96,Bt),C.add(Jt);const Oe=new St(H,f);Oe.rotation.x=Math.PI/2,Oe.position.set(xt,1.32,Bt),C.add(Oe);const ve=new St(H,f);if(ve.rotation.x=Math.PI/2,ve.position.set(xt,4.9,Bt),C.add(ve),J!==1){const we=(J+1)/8*Math.PI*2+Math.PI/8,w=Math.cos(we)*z,k=Math.sin(we)*z,q=(xt+w)*.5,X=(Bt+k)*.5,B=Math.hypot(w-xt,k-Bt)-.3,rt=-Math.atan2(k-Bt,w-xt),_t=new St(new dn(B,.1,.16),h);_t.position.set(q,1.56,X),_t.rotation.y=rt,C.add(_t);const At=new St(new dn(B,.12,.18),d);At.position.set(q,1.02,X),At.rotation.y=rt,C.add(At);const wt=new St(new dn(B,.035,.05),f);wt.position.set(q,1.32,X),wt.rotation.y=rt,C.add(wt)}}const Z=new St(new Ri(4.95,.22,8,8),d);Z.rotation.x=Math.PI/2,Z.rotation.z=Math.PI/8,Z.position.y=5.18,C.add(Z);const P=new St(new Ri(5.12,.06,8,8),f);P.rotation.x=Math.PI/2,P.rotation.z=Math.PI/8,P.position.y=5.04,C.add(P);const nt=new St(new Cs(7.9,2.25,8,1,!1),g);nt.position.y=6.18,nt.rotation.y=Math.PI/8,nt.castShadow=!0,C.add(nt);const bt=new qa({color:16757608,transparent:!0,opacity:.22}),qt=new St(new Ve(4.8,4.8,.08,8),bt);qt.position.y=5.12,qt.rotation.y=Math.PI/8,C.add(qt);const K=new St(new Ve(3.25,3.45,1.15,8),h);K.position.y=7.12,K.rotation.y=Math.PI/8,C.add(K);const st=new St(new Ri(3.42,.055,8,8),f);st.rotation.x=Math.PI/2,st.rotation.z=Math.PI/8,st.position.y=7.52,C.add(st);const ut=new St(new Cs(5.15,2.15,8,1,!1),g);ut.position.y=8.48,ut.rotation.y=Math.PI/8,ut.castShadow=!0,C.add(ut);const ot=new Cs(.11,.72,6);for(let J=0;J<8;J++){const it=J/8*Math.PI*2+Math.PI/8,xt=new St(ot,f);xt.position.set(Math.cos(it)*7.65,5.28,Math.sin(it)*7.65),xt.rotation.z=-Math.cos(it)*.65,xt.rotation.x=Math.sin(it)*.65,C.add(xt);const Bt=new St(ot,f);Bt.scale.setScalar(.8),Bt.position.set(Math.cos(it)*4.95,7.65,Math.sin(it)*4.95),Bt.rotation.z=-Math.cos(it)*.62,Bt.rotation.x=Math.sin(it)*.62,C.add(Bt)}const Rt=new St(new Ve(.28,.56,.52,12),f);Rt.position.y=9.65,C.add(Rt);const Lt=new St(new Tr(.32,16,16),f);Lt.position.y=10.12,C.add(Lt);const Kt=new St(new Cs(.14,.95,10),f);Kt.position.y=10.72,C.add(Kt);const $t=new an;$t.name="vermilion-bridge",c.add($t);const Wt=18,Ft=4.45,U=12.9;for(let J=0;J<=Wt;J++){const it=J/Wt,xt=mn.lerp(Ft,U,it),Bt=Math.sin(it*Math.PI)*.68,Jt=mn.lerp(.82,.25,it)+Bt,Oe=new St(new dn(2.75,.14,.54),J%2===0?d:u);Oe.position.set(0,Jt,xt),Oe.receiveShadow=!0,$t.add(Oe),J%3===0&&[-1.32,1.32].forEach(ve=>{const we=new St(new Ve(.068,.08,.92,10),h);we.position.set(ve,Jt+.45,xt),$t.add(we);const w=new St(new Tr(.095,10,10),f);w.position.set(ve,Jt+.94,xt),$t.add(w)})}[-1.32,1.32].forEach(J=>{const it=[];for(let Dt=0;Dt<=12;Dt++){const Jt=Dt/12,Oe=mn.lerp(Ft,U,Jt),ve=mn.lerp(.82,.25,Jt)+Math.sin(Jt*Math.PI)*.68+.84;it.push(new L(J,ve,Oe))}const xt=new Lo(it),Bt=new St(new Ia(xt,24,.055,8,!1),h);$t.add(Bt)});const re=new an;re.name="thay-hieu-shrine",re.position.set(0,2.95,-3.1),re.rotation.x=-.025,c.add(re);const zt=new St(new dn(3.15,.48,.72),d);zt.position.set(0,-1.85,0),re.add(zt);const V=new St(new dn(3.22,.07,.76),f);V.position.set(0,-1.61,0),re.add(V);const Tt=new St(new dn(3.12,2.42,.16),f);re.add(Tt);const se=new St(new dn(2.86,2.18,.19),d);re.add(se);const Pt=new St(new dn(2.74,2.06,.205),f);re.add(Pt);const R=e.load("./images/thay-hieu.jpg",J=>{J.colorSpace=Fe,J.anisotropy=i,J.needsUpdate=!0});R.colorSpace=Fe,R.anisotropy=i;const E=new Ge({map:R,roughness:.34,metalness:.04,emissive:16777215,emissiveMap:R,emissiveIntensity:.16}),Y=new St(new Ns(2.64,1.98),E);Y.position.z=.11,re.add(Y);const et=new St(new Ri(1.88,.028,12,64),f);et.position.set(0,.08,-.18),re.add(et);const tt=new Ua(16768160,4.6,8.5,1.6);tt.position.set(0,1.65,2),re.add(tt);const j=new an;j.name="spring-scroll-alcove",j.position.set(-4.35,3.05,1.15),j.rotation.y=.62,c.add(j);const pt=new St(new Ve(.68,.82,.88,16),d);pt.position.y=-1.78,j.add(pt);const mt=(()=>{const J=document.createElement("canvas");J.width=512,J.height=684;const it=J.getContext("2d"),xt=it.createLinearGradient(0,0,0,J.height);xt.addColorStop(0,"#7c1012"),xt.addColorStop(.5,"#9d1818"),xt.addColorStop(1,"#580a0c"),it.fillStyle=xt,it.fillRect(0,0,J.width,J.height),it.strokeStyle="rgba(242, 198, 96, 0.85)",it.lineWidth=10,it.strokeRect(24,24,J.width-48,J.height-48),it.lineWidth=2,it.strokeRect(38,38,J.width-76,J.height-76);for(let Jt=0;Jt<160;Jt++)it.fillStyle=`rgba(246, 206, 112, ${.18+Math.random()*.45})`,it.fillRect(Math.random()*J.width,Math.random()*J.height,2+Math.random()*5,2+Math.random()*5);it.strokeStyle="#3a1a0e",it.lineWidth=9,it.beginPath(),it.moveTo(40,560),it.quadraticCurveTo(210,420,415,210),it.stroke(),[[150,465,20],[220,405,24],[285,345,19],[340,275,26],[395,225,21],[240,290,18],[320,410,17]].forEach(([Jt,Oe,ve])=>{for(let we=0;we<5;we++){const w=we/5*Math.PI*2;it.fillStyle="#f8d06b",it.beginPath(),it.arc(Jt+Math.cos(w)*ve*.55,Oe+Math.sin(w)*ve*.55,ve*.42,0,Math.PI*2),it.fill()}it.fillStyle="#8b1e16",it.beginPath(),it.arc(Jt,Oe,ve*.2,0,Math.PI*2),it.fill()}),it.fillStyle="#f6ce74",it.textAlign="center",it.font="bold 124px Georgia, serif",it.fillText("PHÚC",J.width/2,235),it.font="600 44px Georgia, serif",it.fillText("LỘC · THỌ",J.width/2,308),it.font="italic 32px Georgia, serif",it.fillStyle="rgba(255, 232, 178, 0.92)",it.fillText("Xuân Đinh Mùi 2027",J.width/2,576),it.fillText("Kính Chúc Thầy Hiếu",J.width/2,620),it.fillStyle="#c82b24",it.fillRect(390,480,56,56),it.strokeStyle="#f8d078",it.lineWidth=2.5,it.strokeRect(394,484,48,48);const Dt=new ds(J);return Dt.colorSpace=Fe,Dt.anisotropy=i,Dt})(),te=new Ge({map:mt,roughness:.45,metalness:.14,emissive:16765064,emissiveMap:mt,emissiveIntensity:.22}),at=new St(new Ns(1.75,2.34),te);j.add(at);const ct=new St(new dn(1.88,2.42,.06),d);ct.position.z=-.04,j.add(ct),[-1.22,1.22].forEach(J=>{const it=new St(new Ve(.065,.065,2.25,14),d);it.rotation.z=Math.PI/2,it.position.set(0,J,.02),j.add(it),[-1.16,1.16].forEach(xt=>{const Bt=new St(new Ve(.078,.078,.14,14),f);Bt.rotation.z=Math.PI/2,Bt.position.set(xt,J,.02),j.add(Bt)})});const It=new an;It.name="dinh-mui-monument",It.position.set(4.55,2.75,1.25),It.rotation.y=-.58,c.add(It);const kt=new St(new Ve(.75,.96,1.35,12),d);kt.position.y=-1.65,It.add(kt);const Et=new St(new Ri(.8,.045,10,24),f);Et.rotation.x=Math.PI/2,Et.position.y=-.98,It.add(Et);const ie=new St(new Ri(1.36,.048,12,64),f);It.add(ie);const Xt=new St(new Ri(1.18,.032,12,64),f);It.add(Xt);const fe=e.load("./images/tet-dinh-mui-2027-emblem.jpg");fe.colorSpace=Fe,fe.anisotropy=i;const N=new Ge({map:fe,roughness:.28,metalness:.22,emissive:16762472,emissiveMap:fe,emissiveIntensity:.24}),dt=new St(new lc(1.06,48),N);dt.position.z=.02,It.add(dt);const $=new St(new Ve(1.08,1.08,.08,48),d);$.rotation.x=Math.PI/2,$.position.z=-.03,It.add($);const Q=new Ua(16763765,2.8,6.5,1.8);Q.position.set(0,.9,1.5),It.add(Q);const lt=new an;lt.name="rear-tet-screen",lt.position.set(0,2.85,-7.15),c.add(lt);const gt=new St(new dn(4.2,3.15,.14),d);lt.add(gt);const jt=new St(new dn(4.02,2.98,.16),f);lt.add(jt);const ge=e.load("./images/tet-lixi-prosperity.jpg");ge.colorSpace=Fe,ge.anisotropy=i;const Be=new Ge({map:ge,roughness:.45,emissive:16765074,emissiveMap:ge,emissiveIntensity:.2}),yt=new St(new Ns(3.84,2.82),Be);yt.position.z=.095,lt.add(yt);const Ut=new an;Ut.name="hoa-dang-lanterns",c.add(Ut);const ee=[],vt=[16761963,16748194,16769174,16751462];for(let J=0;J<28;J++){const it=J/28*Math.PI*2+Math.sin(J*4.3)*.15,xt=9.4+J%5*2.55+Math.cos(J*2.7)*.65,Bt=Math.sin(it)*xt,Dt=-1.6+Math.cos(it)*xt;if(Math.abs(Bt)<2.25&&Dt>3.2&&Dt<14.2)continue;const Jt=Qd(r,.92+J%3*.24,vt[J%vt.length]);Jt.position.set(Bt,.03,Dt),Jt.userData.baseX=Bt,Jt.userData.baseZ=Dt,Jt.userData.phase=J*.87,Jt.userData.driftAmp=.35+J%3*.15,Jt.userData.speed=.32+J%4*.08,Ut.add(Jt),ee.push(Jt)}function ne(){const J=Qd(r,1.48,16767086),it=Math.random()>.5?1:-1,xt=it*(1.8+Math.random()*1.4),Bt=10.6+Math.random()*1.8;return J.position.set(xt,.55,Bt),J.userData.baseX=xt+it*(2.6+Math.random()*2.8),J.userData.baseZ=5.5+Math.random()*5.2,J.userData.phase=Math.random()*Math.PI*2,J.userData.driftAmp=.45,J.userData.speed=.42,J.userData.spawning=1,J.userData.startPos=new L(xt,.72,Bt),Ut.add(J),ee.push(J),J}function Ot(J){e.load(J,it=>{it.colorSpace=Fe,it.anisotropy=i,te.map=it,te.emissiveMap=it,te.needsUpdate=!0})}const Yt=new Gt,Ne=new Gt;function le(J,it,xt){Yt.setHex(J.waterDeep),Ne.setHex(it.waterDeep),m.color.lerpColors(Yt,Ne,xt),Yt.setHex(J.waterTint),Ne.setHex(it.waterTint),m.emissive.lerpColors(Yt,Ne,xt);const Bt=mn.lerp(J.lanternScale,it.lanternScale,xt);tt.intensity=3.8*Bt,Q.intensity=2.4*Bt,bt.opacity=mn.clamp(.16*Bt,.1,.34);for(let Dt=0;Dt<ee.length;Dt++){const Jt=ee[Dt];Jt.userData.petalMat&&(Jt.userData.petalMat.emissiveIntensity=.65*Bt),Jt.userData.spriteMat&&(Jt.userData.spriteMat.opacity=mn.clamp(.6*Bt,.42,.92))}}function Ce(J,it){o.offset.x+=it*.018,o.offset.y+=it*.012,et.rotation.z=J*.08,ie.rotation.x=Math.sin(J*.35)*.45,ie.rotation.y=J*.28,Xt.rotation.x=-J*.24,Xt.rotation.z=J*.18;for(let xt=0;xt<ee.length;xt++){const Bt=ee[xt],Dt=Bt.userData;if(Dt.spawning&&Dt.spawning>0){Dt.spawning=Math.max(0,Dt.spawning-it*.42);const Jt=1-Math.pow(Dt.spawning,3);Bt.position.x=mn.lerp(Dt.startPos.x,Dt.baseX,Jt),Bt.position.z=mn.lerp(Dt.startPos.z,Dt.baseZ,Jt),Bt.position.y=mn.lerp(.75,.03,Jt)+Math.sin(J*3)*.02}else Bt.position.x=Dt.baseX+Math.sin(J*Dt.speed+Dt.phase)*Dt.driftAmp,Bt.position.z=Dt.baseZ+Math.cos(J*Dt.speed*.8+Dt.phase)*Dt.driftAmp,Bt.position.y=.03+Math.sin(J*1.45+Dt.phase)*.028;Bt.rotation.y=Math.sin(J*.5+Dt.phase)*.2}}function Ze(){r.dispose(),o.dispose(),a.dispose(),l.dispose(),mt.dispose(),c.traverse(J=>{J.geometry&&J.geometry.dispose(),J.material&&(Array.isArray(J.material)?J.material:[J.material]).forEach(xt=>xt.dispose())})}return{world:c,glowTex:r,addCustomLantern:ne,setScrollTexture:Ot,applyMoodBlend:le,update:Ce,dispose:Ze}}function B1(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.ellipse(64/2,64/2,64*.42,64*.28,.35,0,Math.PI*2),e.fill();const i=new ds(t);return i.colorSpace=Fe,i}function tp(s,t){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,e.height);i.addColorStop(0,"#a81e1a"),i.addColorStop(.5,s),i.addColorStop(1,"#9e1918"),n.fillStyle=i,n.fillRect(0,0,e.width,e.height),n.strokeStyle=t,n.lineWidth=2.5;for(let o=0;o<e.width;o+=24)n.beginPath(),n.moveTo(o,0),n.lineTo(o,e.height),n.stroke();n.fillStyle="rgba(248, 206, 108, 0.45)",n.fillRect(0,6,e.width,5),n.fillRect(0,e.height-11,e.width,5);const r=new ds(e);return r.colorSpace=Fe,r}function z1(s,t){const e=new an;e.name="lanterns-and-blossoms",s.add(e);const n=[],i=tp("#f24b2e","rgba(110,18,14,0.45)"),r=tp("#f5a638","rgba(130,60,10,0.42)"),o=new Ge({color:15119958,roughness:.28,metalness:.85}),a=new Tr(.36,16,14);a.scale(1,1.18,1);const l=new Ve(.02,.055,.48,8),c=6.9,h=-2.5,d=[],f=[];for(let F=0;F<8;F++){const W=F/8*Math.PI*2+Math.PI/8,H=F%2===1,Z=new an;Z.position.set(Math.cos(W)*c,5.15,h+Math.sin(W)*c);const P=new St(new Ve(.012,.012,.65,6),o);P.position.y=-.32,Z.add(P);const nt=new Ge({map:H?r:i,emissive:H?16756285:16730404,emissiveIntensity:.92,roughness:.42});d.push(nt);const bt=new St(a,nt);bt.position.y=-.92,Z.add(bt);const qt=new St(new Ve(.14,.19,.09,12),o);qt.position.y=-.52,Z.add(qt);const K=new St(new Ve(.17,.12,.09,12),o);K.position.y=-1.32,Z.add(K);const st=new St(l,new Ge({color:14626342,roughness:.6}));st.position.y=-1.58,Z.add(st);const ut=new Ec({map:t,color:H?16763752:16739899,transparent:!0,opacity:.62,blending:Hs,depthWrite:!1});f.push(ut);const ot=new tf(ut);ot.scale.set(2.4,2.4,1),ot.position.y=-.92,Z.add(ot),Z.userData.phase=F*.92,e.add(Z),n.push(Z)}const u=new Ua(16748101,5.2,16,1.5);u.position.set(-5.2,4.1,1.2),e.add(u);const g=new Ua(16753746,5.2,16,1.5);g.position.set(5.2,4.1,1.2),e.add(g);const _=new Ge({color:2758674,roughness:.88,metalness:.04});function m(F,W,H,Z,P){const nt=new an;nt.position.set(F,.15,W),nt.rotation.y=H,nt.scale.setScalar(Z);const bt=new St(new rf(1.15,0),new Ge({color:3090474,roughness:.9}));bt.scale.set(1.25,.52,1.15),bt.position.y=.05,nt.add(bt);const qt=[],K=[new L(0,0,0),new L(-.35,1.35,.2),new L(.28,2.7,-.15),new L(.85,3.9,.35),new L(1.55,4.55,.12)],st=new Lo(K);nt.add(new St(new Ia(st,18,.19,8,!1),_)),qt.push(K[2],K[3],K[4]),[[K[1],new L(-1.15,2.35,.55),new L(-1.85,3.15,.85)],[K[2],new L(-.75,3.75,-.85),new L(-1.45,4.45,-1.1)],[K[2],new L(1.45,3.35,1.05),new L(2.15,3.95,1.25)],[K[3],new L(.35,4.85,.8),new L(-.15,5.25,1.05)]].forEach(zt=>{const V=new Lo(zt);nt.add(new St(new Ia(V,12,.095,7,!1),_)),qt.push(zt[1],zt[2])});const ot=P?16763708:16744354,Rt=P?16752410:14238834,Lt=new of(.145,0),Kt=new Ge({color:ot,emissive:Rt,emissiveIntensity:.16,roughness:.58}),$t=24,Wt=qt.length*$t,Ft=new Em(Lt,Kt,Wt),U=new Qe;let re=0;qt.forEach((zt,V)=>{for(let Tt=0;Tt<$t;Tt++){const se=V*53+Tt*17,Pt=.18+(Math.sin(se*1.9)*.5+.5)*.92,R=se*2.3999,E=(Tt/$t-.5)*Math.PI*.88;U.position.set(zt.x+Math.cos(R)*Math.cos(E)*Pt,zt.y+Math.sin(E)*Pt*.72,zt.z+Math.sin(R)*Math.cos(E)*Pt),U.scale.setScalar(.62+(Math.cos(se)*.5+.5)*.95),U.rotation.set(se*.3,se*.7,0),U.updateMatrix(),Ft.setMatrixAt(re++,U.matrix)}}),nt.add(Ft),e.add(nt)}m(-7.6,2.3,.35,1.08,!0),m(-6.8,-5.8,1.2,.96,!0),m(-9.8,-1.6,.65,.85,!0),m(7.6,2.3,Math.PI-.35,1.08,!1),m(6.8,-5.8,Math.PI-1.2,.96,!1),m(9.8,-1.6,Math.PI-.65,.85,!1);const p=850,M=B1(),y=new Ns(.16,.12),v=new Float32Array(p*3),A=new Float32Array(p*3),b=[],T=new Gt(16765517),C=new Gt(16748464),S=new Gt(16772016);for(let F=0;F<p;F++){const W=(Math.random()-.5)*30,H=Math.random()*13+.4,Z=(Math.random()-.5)*28;v[F*3]=W,v[F*3+1]=H,v[F*3+2]=Z;const P=Math.random(),nt=P<.38?T:P<.72?C:S;A[F*3]=nt.r,A[F*3+1]=nt.g,A[F*3+2]=nt.b,b.push({speedY:P>.72?-(.35+Math.random()*.4):.45+Math.random()*.55,swayAmp:.4+Math.random()*.9,swayFreq:.6+Math.random()*1.1,phase:Math.random()*Math.PI*2,baseX:W,baseZ:Z})}const x=new _n;x.setAttribute("position",new Rn(v,3)),x.setAttribute("color",new Rn(A,3));const D=new nf({size:.24,map:M,vertexColors:!0,transparent:!0,opacity:.88,blending:Hs,depthWrite:!1}),I=new wm(x,D);I.name="floating-petals-and-embers",e.add(I);function O(F,W,H){const Z=mn.lerp(F.lanternScale,W.lanternScale,H);d.forEach(P=>{P.emissiveIntensity=.78*Z}),f.forEach(P=>{P.opacity=mn.clamp(.48*Z,.32,.82)}),u.intensity=4.4*Z,g.intensity=4.4*Z}function z(F,W){for(let P=0;P<n.length;P++){const nt=n[P],bt=nt.userData.phase;nt.rotation.z=Math.sin(F*1.15+bt)*.065,nt.rotation.x=Math.cos(F*.85+bt)*.04}const H=x.attributes.position,Z=H.array;for(let P=0;P<p;P++){const nt=b[P];let bt=Z[P*3+1]-nt.speedY*W;bt<.25&&(bt=12.8),bt>13.5&&(bt=.45),Z[P*3]=nt.baseX+Math.sin(F*nt.swayFreq+nt.phase)*nt.swayAmp,Z[P*3+1]=bt,Z[P*3+2]=nt.baseZ+Math.cos(F*nt.swayFreq*.7+nt.phase)*nt.swayAmp}H.needsUpdate=!0}function G(){i.dispose(),r.dispose(),M.dispose(),y.dispose(),x.dispose(),D.dispose(),e.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&(Array.isArray(F.material)?F.material:[F.material]).forEach(H=>H.dispose())})}return{group:e,applyMoodBlend:O,update:z,dispose:G}}const ep=[[16766044,16747310,16774084],[16729670,16764772,16752253],[16743080,16766320,16770284],[4908728,16767340,14221298]];function k1(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,244,210,0.85)"),n.addColorStop(.65,"rgba(255,190,100,0.22)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new ds(t)}function H1(s,{onLaunch:t,onBurst:e}={}){const n=k1(),i=2400,r=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i),d=new Float32Array(i);for(let I=0;I<i;I++)r[I*3+1]=-999,h[I]=0;const f=new _n;f.setAttribute("position",new Rn(r,3)),f.setAttribute("color",new Rn(o,3));const u=new nf({size:.42,map:n,vertexColors:!0,transparent:!0,opacity:.96,blending:Hs,depthWrite:!1}),g=new wm(f,u);g.name="fireworks-particles",s.add(g);const _=new Ua(16763768,0,42,1.4);_.position.set(0,12,-10),s.add(_);const m=[];let p=0,M=0,y=!1;const v=new Gt;function A(){const I=p;return p=(p+1)%i,I}function b(I,O){for(let G=0;G<135;G++){const F=A(),W=Math.acos(1-2*((G+.5)/135)),H=Math.PI*(1+Math.sqrt(5))*G+Math.random()*.18,Z=3.8+Math.random()*4.4;r[F*3]=I.x,r[F*3+1]=I.y,r[F*3+2]=I.z,a[F]=Math.sin(W)*Math.cos(H)*Z,l[F]=Math.cos(W)*Z*.95+.6,c[F]=Math.sin(W)*Math.sin(H)*Z,v.setHex(O[G%O.length]),o[F*3]=v.r,o[F*3+1]=v.g,o[F*3+2]=v.b;const P=1.4+Math.random()*1.1;d[F]=P,h[F]=P}_.color.setHex(O[0]),_.position.copy(I),_.intensity=18,e&&e()}function T(I){const O=ep[Math.floor(Math.random()*ep.length)],z=I?I.x:(Math.random()-.5)*18,G=I?I.y:10.5+Math.random()*5.2,F=I?I.z:-11.5-Math.random()*8.5;m.push({x:z+(Math.random()-.5)*2.5,y:.4,z:F,targetY:G,vx:(z-(z+(Math.random()-.5)*2.5))*.5,vy:14.5+Math.random()*4.2,vz:0,palette:O,trailAcc:0}),t&&t()}function C(I=3){for(let O=0;O<I;O++)setTimeout(()=>{const z=(O-(I-1)/2)*6.5+(Math.random()-.5)*2.5,G=11.2+Math.random()*4.2,F=-12.5-Math.random()*5.5;T(new L(z,G,F))},O*320)}function S(I){y=!!I}function x(I){y&&(M-=I,M<=0&&(T(),M=2.1+Math.random()*1.9));for(let O=m.length-1;O>=0;O--){const z=m[O];if(z.x+=z.vx*I,z.y+=z.vy*I,z.vy*=.985,z.trailAcc+=I,z.trailAcc>.024){z.trailAcc=0;const G=A();r[G*3]=z.x,r[G*3+1]=z.y,r[G*3+2]=z.z,a[G]=(Math.random()-.5)*.5,l[G]=-1.2,c[G]=(Math.random()-.5)*.5,o[G*3]=1,o[G*3+1]=.85,o[G*3+2]=.45,d[G]=.36,h[G]=.36}(z.y>=z.targetY||z.vy<2.5)&&(b(new L(z.x,z.y,z.z),z.palette),m.splice(O,1))}for(let O=0;O<i;O++){if(h[O]<=0)continue;if(h[O]-=I,h[O]<=0){r[O*3+1]=-999;continue}const z=Math.pow(.28,I);a[O]*=z,l[O]=l[O]*z-2.65*I,c[O]*=z,r[O*3]+=a[O]*I,r[O*3+1]+=l[O]*I,r[O*3+2]+=c[O]*I,h[O]/d[O]<.4&&(o[O*3]*=.9,o[O*3+1]*=.9,o[O*3+2]*=.9)}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0,_.intensity=Math.max(0,_.intensity-I*28)}function D(){n.dispose(),f.dispose(),u.dispose()}return{launchFirework:T,launchSalvo:C,setAuto:S,update:x,dispose:D}}function V1(s){const t=document.createElement("canvas");t.width=256,t.height=384;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,384);n.addColorStop(0,"#c21b1e"),n.addColorStop(.5,"#9d1118"),n.addColorStop(1,"#6c0a10"),e.fillStyle=n,e.fillRect(0,0,256,384),e.strokeStyle="#f2c868",e.lineWidth=8,e.strokeRect(14,14,228,356),e.lineWidth=2,e.strokeRect(26,26,204,332),e.strokeStyle="#f5d27b",e.lineWidth=3,e.beginPath(),e.moveTo(14,96),e.quadraticCurveTo(128,152,242,96),e.stroke(),e.fillStyle="#e8b954",e.beginPath(),e.arc(128,204,62,0,Math.PI*2),e.fill(),e.fillStyle="#8b1015",e.beginPath(),e.arc(128,204,52,0,Math.PI*2),e.fill(),e.fillStyle="#ffd980",e.textAlign="center",e.textBaseline="middle",e.font="bold 34px Georgia, serif",e.fillText(s,128,204),e.font="600 18px Georgia, serif",e.fillStyle="rgba(255, 226, 156, 0.9)",e.fillText("XUÂN ĐINH MÙI",128,314),e.fillText("2027",128,338);const i=new ds(t);return i.colorSpace=Fe,i}function G1(s,t){const e=new an;e.name="floating-lixi-envelopes",s.add(e);const n=[[-2.75,2.02,7.05],[-1.02,2.38,7.85],[1.02,2.38,7.85],[2.75,2.02,7.05]],i=[],r=[];Vu.forEach((h,d)=>{const f=V1(h.kanji),u=new an;u.position.set(...n[d]),u.rotation.y=n[d][0]*-.14;const g=new Ge({map:f,roughness:.28,metalness:.22,emissive:16758866,emissiveMap:f,emissiveIntensity:.22}),_=new Ge({color:15252570,roughness:.24,metalness:.88}),m=new St(new dn(.84,1.26,.06),[_,_,_,_,g,g]);m.userData.lixiIndex=d,m.userData.cardId=h.id,u.add(m),r.push(m);const p=new Ec({map:t,color:16759380,transparent:!0,opacity:.34,blending:Hs,depthWrite:!1}),M=new tf(p);M.scale.set(2,2.2,1),M.position.z=-.05,u.add(M),u.userData={baseY:n[d][1],phase:d*1.35,hovered:!1,opened:!1,frontMat:g,haloMat:p,scaleCur:1,tex:f},e.add(u),i.push(u)});function o(h){i.forEach((d,f)=>{d.userData.hovered=f===h})}function a(h){i[h]&&(i[h].userData.opened=!0)}function l(h,d){i.forEach(f=>{const u=f.userData,g=u.hovered?1.15:u.opened?.96:1;u.scaleCur=mn.lerp(u.scaleCur,g,Math.min(1,d*9)),f.scale.setScalar(u.scaleCur),f.position.y=u.baseY+Math.sin(h*1.65+u.phase)*.14,f.rotation.z=Math.sin(h*.9+u.phase)*.045,u.frontMat.emissiveIntensity=u.hovered?.56:u.opened?.14:.24,u.haloMat.opacity=u.hovered?.68:u.opened?.18:.34})}function c(){i.forEach(h=>{h.userData.tex&&h.userData.tex.dispose()}),e.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&(Array.isArray(h.material)?h.material:[h.material]).forEach(f=>f.dispose())})}return{group:e,hitMeshes:r,setHovered:o,markOpened:a,update:l,dispose:c}}const Om={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ka{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const W1=new cf(-1,1,1,-1,0,1);class X1 extends _n{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const Y1=new X1;class Fm{constructor(t){this._mesh=new St(Y1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,W1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Bm extends Ka{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof kn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=oc.clone(t.uniforms),this.material=new kn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Fm(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class np extends Ka{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class q1 extends Ka{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class K1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new Li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rs}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bm(Om),this.copyPass.material.blending=ss,this.clock=new Pv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}np!==void 0&&(o instanceof np?n=!0:o instanceof q1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $1 extends Ka{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Z1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Io extends Ka{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Li(r,o,{type:rs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Li(r,o,{type:rs});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Li(r,o,{type:rs});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=Z1;this.highPassUniforms=oc.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Om;this.copyUniforms=oc.clone(h.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Gt,this.oldClearAlpha=1,this.basic=new qa,this.fsQuad=new Fm(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Io.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Io.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new kn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new kn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Io.BlurDirectionX=new ht(1,0);Io.BlurDirectionY=new ht(0,1);const j1={uniforms:{tDiffuse:{value:null},uWarmth:{value:.08},uVignette:{value:.32},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uWarmth;
    uniform float uVignette;
    uniform float uTime;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Subtle warm golden film tint in highlights
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col += vec3(uWarmth, uWarmth * 0.45, -uWarmth * 0.35) * smoothstep(0.18, 0.9, luma);

      // Restrained cinematic vignette
      vec2 dist = vUv - 0.5;
      float vig = 1.0 - smoothstep(0.42, 0.92, length(dist) * 1.18) * uVignette;
      col *= vig;

      // Ultra-subtle film grain
      float grain = (rand(vUv + fract(uTime * 0.1)) - 0.5) * 0.018;
      col += grain;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `};function J1(s,t,e,n,i,r){const o=new K1(s);o.setPixelRatio(r),o.setSize(n,i);const a=new $1(t,e);o.addPass(a);const l=new Io(new ht(Math.max(1,Math.floor(n*.5)),Math.max(1,Math.floor(i*.5))),.38,.42,.76);o.addPass(l);const c=new Bm(j1);o.addPass(c);function h(g,_,m){o.setPixelRatio(m),o.setSize(g,_),l.resolution.set(Math.max(1,Math.floor(g*.5)),Math.max(1,Math.floor(_*.5)))}function d(g,_,m){l.strength=mn.lerp(g.bloomStrength,_.bloomStrength,m),c.uniforms.uWarmth.value=mn.lerp(g.warmth,_.warmth,m),c.uniforms.uVignette.value=mn.lerp(g.vignette,_.vignette,m)}function f(g){c.uniforms.uTime.value=g}function u(){l.dispose(),o.dispose()}return{composer:o,bloomPass:l,gradePass:c,resize:h,applyMoodBlend:d,update:f,dispose:u}}let ta=null,Al=null,ms=!0;function gs(){if(typeof window>"u")return null;if(!ta){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;ta=new s}return ta.state==="suspended"&&ta.resume().catch(()=>{}),ta}function va(s){if(Al&&Al.sampleRate===s.sampleRate)return Al;const t=s.sampleRate*1.2,e=s.createBuffer(1,t,s.sampleRate),n=e.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;return Al=e,e}function Q1(s){ms=!!s}function tT(){return gs()}function zm(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime,e=s.createOscillator(),n=s.createGain();e.type="sine",e.frequency.setValueAtTime(1180+Math.random()*120,t),e.frequency.exponentialRampToValueAtTime(1420,t+.06),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.032,t+.01),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(s.destination),e.start(t),e.stop(t+.15)}function $e(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime;[587.33,1174.66,1760].forEach((n,i)=>{const r=s.createOscillator(),o=s.createGain();r.type=i===0?"triangle":"sine",r.frequency.setValueAtTime(n,t);const a=i===0?.11:i===1?.05:.025;o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(a,t+.008),o.gain.exponentialRampToValueAtTime(.001,t+.42-i*.08),r.connect(o),o.connect(s.destination),r.start(t),r.stop(t+.45)})}function eT(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime;[587.33,659.25,739.99,880,1174.66].forEach((n,i)=>{const r=t+i*.068,o=s.createOscillator(),a=s.createOscillator(),l=s.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.type="triangle",a.frequency.setValueAtTime(n*2,r);const c=s.createGain();c.gain.setValueAtTime(.022,r),l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(.11,r+.014),l.gain.exponentialRampToValueAtTime(.001,r+.65),o.connect(l),a.connect(c),c.connect(l),l.connect(s.destination),o.start(r),a.start(r),o.stop(r+.68),a.stop(r+.68)})}function km(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime,e=s.createBufferSource();e.buffer=va(s);const n=s.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(680,t),n.frequency.exponentialRampToValueAtTime(2600,t+.56),n.Q.setValueAtTime(3.2,t);const i=s.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.06,t+.08),i.gain.exponentialRampToValueAtTime(.001,t+.6),e.connect(n),n.connect(i),i.connect(s.destination),e.start(t),e.stop(t+.62);const r=s.createOscillator(),o=s.createGain();r.type="sine",r.frequency.setValueAtTime(650+Math.random()*140,t),r.frequency.exponentialRampToValueAtTime(1950+Math.random()*260,t+.54),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.032,t+.12),o.gain.exponentialRampToValueAtTime(.001,t+.56),r.connect(o),o.connect(s.destination),r.start(t),r.stop(t+.58)}function ff(s=.28){if(!ms)return;const t=gs();if(!t)return;const e=t.currentTime,n=Math.min(.65,Math.max(.06,s)),i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.setValueAtTime(155,e),i.frequency.exponentialRampToValueAtTime(34,e+.42),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(n*.85,e+.012),r.gain.exponentialRampToValueAtTime(.001,e+.52),i.connect(r),r.connect(t.destination),i.start(e),i.stop(e+.55);const o=t.createBufferSource();o.buffer=va(t);const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400,e),a.Q.setValueAtTime(1.1,e);const l=t.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(n*.72,e+.006),l.gain.exponentialRampToValueAtTime(.001,e+.16),o.connect(a),a.connect(l),l.connect(t.destination),o.start(e),o.stop(e+.18);const c=t.createBufferSource();c.buffer=va(t);const h=t.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(2400,e),h.frequency.exponentialRampToValueAtTime(240,e+.92);const d=t.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(n,e+.015),d.gain.exponentialRampToValueAtTime(.001,e+1.05),c.connect(h),h.connect(d),d.connect(t.destination),c.start(e),c.stop(e+1.08);for(let f=0;f<6;f++){const u=.07+f*.085+Math.random()*.055,g=t.createBufferSource();g.buffer=va(t);const _=t.createBiquadFilter();_.type="highpass",_.frequency.setValueAtTime(3100+Math.random()*2100,e+u);const m=t.createGain();m.gain.setValueAtTime(.001,e+u),m.gain.linearRampToValueAtTime(n*(.28-f*.025),e+u+.005),m.gain.exponentialRampToValueAtTime(.001,e+u+.075),g.connect(_),_.connect(m),m.connect(t.destination),g.start(e+u),g.stop(e+u+.09)}}function nT(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime;[587.33,739.99,880,1174.66].forEach((n,i)=>{const r=t+i*.075,o=s.createOscillator(),a=s.createGain();o.type="triangle",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.095,r+.012),a.gain.exponentialRampToValueAtTime(.001,r+.45),o.connect(a),a.connect(s.destination),o.start(r),o.stop(r+.48)}),[.12,.34,.56].forEach((n,i)=>{setTimeout(()=>ff(.22+i*.06),Math.round(n*1e3))})}function Hm(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime,e=420+Math.random()*140,n=s.createOscillator(),i=s.createGain();n.type="sine",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*1.48,t+.09),n.frequency.exponentialRampToValueAtTime(e*.92,t+.36),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.085,t+.012),i.gain.exponentialRampToValueAtTime(.001,t+.48),n.connect(i),i.connect(s.destination),n.start(t),n.stop(t+.5);const r=s.createOscillator(),o=s.createGain();r.type="sine",r.frequency.setValueAtTime(e*2.5,t+.04),o.gain.setValueAtTime(.001,t+.04),o.gain.linearRampToValueAtTime(.032,t+.06),o.gain.exponentialRampToValueAtTime(.001,t+.34),r.connect(o),o.connect(s.destination),r.start(t+.04),r.stop(t+.36)}function iT(){if(!ms)return;const s=gs();if(!s)return;const t=s.currentTime,e=s.createBufferSource();e.buffer=va(s);const n=s.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(1250,t+.72),n.Q.setValueAtTime(2.4,t);const i=s.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.048,t+.16),i.gain.exponentialRampToValueAtTime(.001,t+.92),e.connect(n),n.connect(i),i.connect(s.destination),e.start(t),e.stop(t+.96),[293.66,369.99,440,493.88,587.33,739.99,880].forEach((o,a)=>{const l=t+a*.095,c=s.createOscillator(),h=s.createOscillator(),d=s.createGain(),f=s.createGain();c.type="triangle",c.frequency.setValueAtTime(o,l),h.type="sine",h.frequency.setValueAtTime(o*2,l),f.gain.setValueAtTime(.024,l),d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(.095-a*.006,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+1.25),c.connect(d),h.connect(f),f.connect(d),d.connect(s.destination),c.start(l),h.start(l),c.stop(l+1.3),h.stop(l+1.3)}),setTimeout(()=>Hm(),650)}function ph(s,t,e){return Math.max(t,Math.min(e,s))}function Ts(s,t,e){return s+(t-s)*e}class sT{constructor(t,{onLixiClick:e,onLixiHover:n,onMoodAutoChange:i,onContextLost:r}={}){this.container=t,this.onLixiClick=e||(()=>{}),this.onLixiHover=n||(()=>{}),this.onMoodAutoChange=i||(()=>{}),this.onContextLost=r||(()=>{}),this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.isMobile=window.innerWidth<768,this.mode="scroll",this.userLockedMood=!1,this.activeMoodId="twilight",this.hdMode="auto",this.scrollProgress=0,this.smoothProgress=0,this.pointer=new ht(0,0),this.pointerNDC=new ht(-9,-9),this.pointerDamped=new ht(0,0),this.raycaster=new Dv,this.hoveredLixi=-1,this.curPos=new L,this.curTarget=new L,this.goalPos=new L,this.goalTarget=new L,this.curFov=40,this.goalFov=40,this.lastTime=0,this.elapsed=0,this.rafId=0,this.running=!0,this._initRenderer(),this._initScene(),this._initCameraRig(),this._initEvents(),this.applyMood(ke.twilight,ke.twilight,0),this._sampleCamera(0,this.curPos,this.curTarget),this.camera.position.copy(this.curPos),this.camera.lookAt(this.curTarget),this.camera.updateProjectionMatrix(),this._loop=this._loop.bind(this),this.rafId=requestAnimationFrame(this._loop)}_effectiveRatio(){return this.hdMode==="fixed200"?2:Math.min(window.devicePixelRatio||1,2)}_initRenderer(){const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight,n=this._effectiveRatio();this.renderer=new m1({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.renderer.outputColorSpace=Fe,this.renderer.toneMapping=em,this.renderer.toneMappingExposure=ke.twilight.exposure,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Qp;const i=this.renderer.domElement;i.style.width="100%",i.style.height="100%",i.style.display="block",this.container.appendChild(i),this.scene=new Q_,this.scene.fog=new Qu(ke.twilight.fogColor,ke.twilight.fogDensity),this.camera=new si(40,t/e,.25,160),this.post=J1(this.renderer,this.scene,this.camera,t,e,n)}_initScene(){const t=new wv;this.sunLight=new Md(ke.twilight.sunColor,ke.twilight.sunIntensity),this.sunLight.position.set(-14,10,-22),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=55,this.sunLight.shadow.camera.left=-16,this.sunLight.shadow.camera.right=16,this.sunLight.shadow.camera.top=14,this.sunLight.shadow.camera.bottom=-6,this.sunLight.shadow.bias=-8e-4,this.scene.add(this.sunLight),this.hemiLight=new bv(ke.twilight.hemiSky,ke.twilight.hemiGround,ke.twilight.hemiIntensity),this.scene.add(this.hemiLight),this.fillLight=new Md(ke.twilight.fillColor,ke.twilight.fillIntensity),this.fillLight.position.set(10,8,16),this.scene.add(this.fillLight),this.sky=L1(this.scene,ke.twilight),this.pavilion=F1(this.scene,this.renderer,t,ke.twilight),this.lanterns=z1(this.scene,this.pavilion.glowTex),this.lixi=G1(this.scene,this.pavilion.glowTex),this.fireworks=H1(this.scene,{onLaunch:()=>km(),onBurst:()=>ff(.18)}),this.controls=new _1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.minDistance=5.5,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.485,this.controls.minPolarAngle=.16,this.controls.enabled=!1}_initCameraRig(){this._rebuildCurves()}_rebuildCurves(){const t=window.innerWidth<768;this.isMobile=t,this.keyframes=jp.map(e=>{const n=t&&e.camera.mobile?e.camera.mobile:e.camera;return{pos:new L(...n.pos),target:new L(...n.target),fov:n.fov}}),this.posCurve=new Lo(this.keyframes.map(e=>e.pos),!1,"centripetal",.45),this.targetCurve=new Lo(this.keyframes.map(e=>e.target),!1,"centripetal",.45)}_sampleCamera(t,e,n){const i=ph(t,0,1),r=this.keyframes.length-1,o=i*r,a=Math.min(r-1,Math.floor(o)),l=Math.min(r,a+1),c=o-a,h=c*c*(3-2*c),d=this.posCurve.getPoint(i),f=new L().lerpVectors(this.keyframes[a].pos,this.keyframes[l].pos,h),u=this.targetCurve.getPoint(i),g=new L().lerpVectors(this.keyframes[a].target,this.keyframes[l].target,h),_=Math.sin(c*Math.PI)*.58;e.lerpVectors(f,d,_),n.lerpVectors(g,u,_),this.goalFov=Ts(this.keyframes[a].fov,this.keyframes[l].fov,h)}_initEvents(){this._onResize=()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;if(t<=0||e<=0)return;const n=this.isMobile,i=this._effectiveRatio();this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post.resize(t,e,i),n!==t<768&&this._rebuildCurves()},this.resizeObserver=new ResizeObserver(this._onResize),this.resizeObserver.observe(this.container),this._onPointerMove=t=>{const e=this.renderer.domElement.getBoundingClientRect();if(!e.width||!e.height)return;const n=(t.clientX-e.left)/e.width*2-1,i=-((t.clientY-e.top)/e.height)*2+1;this.pointer.set(n,i),this.pointerNDC.set(n,i),this._checkLixiHover()},this._onPointerDown=t=>{const e=this.renderer.domElement.getBoundingClientRect();if(!e.width||!e.height)return;const n=(t.clientX-e.left)/e.width*2-1,i=-((t.clientY-e.top)/e.height)*2+1;this.raycaster.setFromCamera({x:n,y:i},this.camera);const r=this.raycaster.intersectObjects(this.lixi.hitMeshes,!1);if(r.length>0){const o=r[0].object.userData.lixiIndex;this.lixi.markOpened(o),this.fireworks.launchSalvo(2),this.onLixiClick(o)}},window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),this.renderer.domElement.addEventListener("pointerdown",this._onPointerDown),this._onVisibility=()=>{document.hidden?(this.running=!1,cancelAnimationFrame(this.rafId),this.rafId=0,this.lastTime=0):(this.running=!0,this.rafId||(this.rafId=requestAnimationFrame(this._loop)))},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.running=!1,cancelAnimationFrame(this.rafId),this.onContextLost()},this.renderer.domElement.addEventListener("webglcontextlost",this._onContextLost)}_checkLixiHover(){this.raycaster.setFromCamera(this.pointerNDC,this.camera);const t=this.raycaster.intersectObjects(this.lixi.hitMeshes,!1),e=t.length>0?t[0].object.userData.lixiIndex:-1;e!==this.hoveredLixi&&(this.hoveredLixi=e,this.lixi.setHovered(e),this.renderer.domElement.style.cursor=e>=0?"pointer":this.mode==="orbit"?"grab":"",this.onLixiHover(e))}setScrollProgress(t){this.scrollProgress=ph(t,0,1),this.userLockedMood||this._syncMoodFromScroll(this.scrollProgress)}_syncMoodFromScroll(t){const e=a=>{const l=ph(a,0,1);return l*l*(3-2*l)};let n=ke.twilight,i=ke.radiant,r=0;t<=.35?(n=ke.twilight,i=ke.radiant,r=e(t/.35)):t<=.65?(n=ke.radiant,i=ke.midnight,r=e((t-.35)/.3)):(n=ke.midnight,i=ke.midnight,r=1);const o=r<.5?n.id:i.id;o!==this.activeMoodId&&(this.activeMoodId=o,this.onMoodAutoChange(o)),this.applyMood(n,i,r)}setManualMood(t){const e=ke[t];e&&(this.userLockedMood=!0,this.activeMoodId=t,this.applyMood(e,e,0))}resetAutoMood(){this.userLockedMood=!1,this._syncMoodFromScroll(this.scrollProgress)}applyMood(t,e,n){const i=new Gt,r=new Gt;i.setHex(t.fogColor),r.setHex(e.fogColor),this.scene.fog.color.lerpColors(i,r,n),this.scene.fog.density=Ts(t.fogDensity,e.fogDensity,n),i.setHex(t.sunColor),r.setHex(e.sunColor),this.sunLight.color.lerpColors(i,r,n),this.sunLight.intensity=Ts(t.sunIntensity,e.sunIntensity,n);const o=new L(...t.sunDir).normalize(),a=new L(...e.sunDir).normalize();this.sunLight.position.lerpVectors(o,a,n).multiplyScalar(32),i.setHex(t.hemiSky),r.setHex(e.hemiSky),this.hemiLight.color.lerpColors(i,r,n),i.setHex(t.hemiGround),r.setHex(e.hemiGround),this.hemiLight.groundColor.lerpColors(i,r,n),this.hemiLight.intensity=Ts(t.hemiIntensity,e.hemiIntensity,n),i.setHex(t.fillColor),r.setHex(e.fillColor),this.fillLight.color.lerpColors(i,r,n),this.fillLight.intensity=Ts(t.fillIntensity,e.fillIntensity,n),this.renderer.toneMappingExposure=Ts(t.exposure,e.exposure,n),this.sky.applyMoodBlend(t,e,n),this.pavilion.applyMoodBlend(t,e,n),this.lanterns.applyMoodBlend(t,e,n),this.post.applyMoodBlend(t,e,n);const l=(n<.5?t.autoFireworks:e.autoFireworks)||this.scrollProgress>.58;this.fireworks.setAuto(l)}setMode(t){this.mode=t==="orbit"?"orbit":"scroll",this.mode==="orbit"?(this.controls.enabled=!0,this.controls.target.copy(this.curTarget),this.controls.update()):this.controls.enabled=!1}setHdMode(t){this.hdMode=t==="fixed200"?"fixed200":"auto",this._onResize()}triggerFireworks(t=3){this.fireworks.launchSalvo(t)}releaseWishLantern(){this.pavilion.addCustomLantern(),this.fireworks.launchSalvo(2)}markLixiOpened(t){this.lixi.markOpened(t),this.fireworks.launchSalvo(2)}swapScrollArtwork(t){this.pavilion.setScrollTexture(t)}_loop(t){if(!this.running)return;const e=this.lastTime?Math.min((t-this.lastTime)/1e3,1/30):1/60;if(this.lastTime=t,this.elapsed+=e,this.mode==="scroll"){const n=this.reduceMotion?1:1-Math.exp(-e*5.8);this.smoothProgress=Ts(this.smoothProgress,this.scrollProgress,n),this._sampleCamera(this.smoothProgress,this.goalPos,this.goalTarget);const i=this.reduceMotion?0:1-Math.exp(-e*4.5);this.pointerDamped.lerp(this.pointer,i),this.curPos.lerp(this.goalPos,n),this.curTarget.lerp(this.goalTarget,n),this.curFov=Ts(this.curFov,this.goalFov,n);const r=this.pointerDamped.x*.55,o=this.pointerDamped.y*.28;this.camera.position.set(this.curPos.x+r,this.curPos.y+o,this.curPos.z),this.camera.lookAt(this.curTarget),Math.abs(this.camera.fov-this.curFov)>.02&&(this.camera.fov=this.curFov,this.camera.updateProjectionMatrix())}else this.controls.update(),this.camera.position.y<1.15&&(this.camera.position.y=1.15);this.sky.update(this.elapsed,this.camera.position),this.pavilion.update(this.elapsed,e),this.lanterns.update(this.elapsed,e),this.lixi.update(this.elapsed,e),this.fireworks.update(e),this.post.update(this.elapsed),this.post.composer.render(),this.rafId=requestAnimationFrame(this._loop)}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),this.resizeObserver.disconnect(),window.removeEventListener("pointermove",this._onPointerMove),document.removeEventListener("visibilitychange",this._onVisibility),this.renderer.domElement.removeEventListener("pointerdown",this._onPointerDown),this.renderer.domElement.removeEventListener("webglcontextlost",this._onContextLost),this.controls.dispose(),this.sky.dispose(),this.pavilion.dispose(),this.lanterns.dispose(),this.lixi.dispose(),this.fireworks.dispose(),this.post.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}function ea(s,t,e){return Math.max(t,Math.min(e,s))}function rT(s,t,e){return s+(t-s)*e}class oT{constructor({chapters:t,onProgress:e,onChapterChange:n}){this.chapters=Array.from(t),this.onProgress=e||(()=>{}),this.onChapterChange=n||(()=>{}),this.activeIdx=0,this.progress=0,this.centers=[],this.measure=this.measure.bind(this),this.update=this.update.bind(this),this.measure(),this.update(),window.addEventListener("resize",this.measure,{passive:!0})}measure(){const t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);this.centers=this.chapters.map((e,n)=>n===0?0:n===this.chapters.length-1?t:ea(e.offsetTop+(e.offsetHeight-window.innerHeight)*.5,0,t))}readProgress(){this.centers.length||this.measure();const t=window.scrollY||0,e=this.centers.length-1;if(e<=0||t<=this.centers[0])return 0;if(t>=this.centers[e])return 1;for(let n=0;n<e;n++)if(t>=this.centers[n]&&t<=this.centers[n+1]){const i=ea((t-this.centers[n])/Math.max(1,this.centers[n+1]-this.centers[n]),0,1),r=i*i*(3-2*i);return(n+rT(i,r,.35))/e}return 0}update(){const t=this.readProgress();this.progress=t,this.onProgress(t);const e=Math.max(1,this.chapters.length-1),n=Math.round(t*e);n!==this.activeIdx&&(this.activeIdx=n,this.onChapterChange(n)),this.chapters.forEach((i,r)=>{const o=i.querySelector(".sw-card");if(!o)return;const a=Math.abs(t*e-r),l=ea(1-Math.max(0,a-.24)*1.65,.14,1);if(l>=.99)o.style.opacity="",o.style.transform="";else{const c=ea((t*e-r)*-12,-16,16);o.style.opacity=l.toFixed(3),o.style.transform=`translate3d(0, ${c.toFixed(1)}px, 0)`}})}getChapterCenter(t){this.measure();const e=ea(t,0,this.centers.length-1);return this.centers[e]||0}dispose(){window.removeEventListener("resize",this.measure)}}var ip="1.3.32";function Vm(s,t,e){return Math.max(s,Math.min(t,e))}function aT(s,t,e){return(1-e)*s+e*t}function lT(s,t,e,n){return aT(s,t,1-Math.exp(-e*n))}function sp(s,t){return(s%t+t)%t}const cT=.05;var hT=class{constructor(){Ct(this,"isRunning",!1);Ct(this,"value",0);Ct(this,"from",0);Ct(this,"to",0);Ct(this,"currentTime",0);Ct(this,"lerp");Ct(this,"duration");Ct(this,"easing");Ct(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;const e=Vm(0,this.currentTime/this.duration,1);t=e>=1;const n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=lT(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<cT&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function uT(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var fT=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Ct(this,"wrapper");Ct(this,"content");Ct(this,"width",0);Ct(this,"height",0);Ct(this,"scrollHeight",0);Ct(this,"scrollWidth",0);Ct(this,"debouncedResize");Ct(this,"wrapperResizeObserver");Ct(this,"contentResizeObserver");Ct(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ct(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ct(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=uT(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Gm=class{constructor(){Ct(this,"events",{})}emit(s,...t){const e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}};const rp=40,dT=.875,pT=new Set(["button","checkbox","image","reset","submit"]);function mT(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&pT.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function gT({key:s,shiftKey:t},e,n,i){if(t&&s!==" ")return;const r=e*dT;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:rp};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:rp,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-n};if(s==="End")return{deltaX:0,deltaY:i-n}}const _T=100/6,Es={passive:!1};function op(s,t){return s===1?_T:s===2?t:1}var vT=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Ct(this,"element");Ct(this,"options");Ct(this,"touchStart",{x:0,y:0});Ct(this,"lastDelta",{x:0,y:0});Ct(this,"window",{width:0,height:0});Ct(this,"emitter",new Gm);Ct(this,"onTouchStart",s=>{const{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ct(this,"onTouchMove",s=>{const{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Ct(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ct(this,"onWheel",s=>{const{deltaMode:t}=s;let{deltaX:e,deltaY:n}=s;const i=op(t,this.window.width),r=op(t,this.window.height);e*=i,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:s})});Ct(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Es),this.element.addEventListener("touchstart",this.onTouchStart,Es),this.element.addEventListener("touchmove",this.onTouchMove,Es),this.element.addEventListener("touchend",this.onTouchEnd,Es)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Es),this.element.removeEventListener("touchstart",this.onTouchStart,Es),this.element.removeEventListener("touchmove",this.onTouchMove,Es),this.element.removeEventListener("touchend",this.onTouchEnd,Es)}};const ap=s=>Math.min(1,1.001-2**(-10*s)),na=new WeakMap;var xT=class Wm{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:p,virtualScroll:M,overscroll:y=!0,autoRaf:v=!1,anchors:A=!1,autoToggle:b=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:S=C,stopInertiaOnNavigate:x=!1,respectReducedMotion:D=!0,smoothKeyboard:I=!1}={}){Ct(this,"_isScrolling",!1);Ct(this,"_isStopped",!1);Ct(this,"_isLocked",!1);Ct(this,"_isManuallyLocked",!1);Ct(this,"_preventNextNativeScrollEvent",!1);Ct(this,"_resetVelocityTimeout",null);Ct(this,"_rafId",null);Ct(this,"_isDraggingSelection",!1);Ct(this,"_pressedNode",null);Ct(this,"nestedInstances",new Set);Ct(this,"_nestedSweepFrame",0);Ct(this,"_adopter",null);Ct(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ct(this,"isTouching");Ct(this,"isIos");Ct(this,"time",0);Ct(this,"userData",{});Ct(this,"lastVelocity",0);Ct(this,"velocity",0);Ct(this,"direction",0);Ct(this,"options");Ct(this,"targetScroll");Ct(this,"animatedScroll");Ct(this,"animate",new hT);Ct(this,"emitter",new Gm);Ct(this,"dimensions");Ct(this,"virtualScroll");Ct(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Ct(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ct(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Ct(this,"onClick",t=>{const e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){const r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ct(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Ct(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Ct(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ct(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(mT(e[0],t.key))return;const n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;const i=gT(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?sp(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)});Ct(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:n,deltaY:i,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;const o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||h&&!d)return;const f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;const u=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,_=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||o&&b.hasAttribute?.("data-lenis-prevent-touch")||a&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),m=u.find(b=>b instanceof HTMLElement&&(_(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(m){d&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!u.slice(u.indexOf(m)).some(b=>b instanceof HTMLElement&&_(b))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;const p=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,M=!p&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!M){r.cancelable&&r.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let y=i;this.options.gestureOrientation==="both"?y=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(y=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:i)>0||this.animatedScroll===this.limit&&(this._adopter?y:i)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();const v=o&&this.options.syncTouch,A=o&&r.type==="touchend";A&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...v?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ct(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ct(this,"raf",t=>{const e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=ip,window.lenis||(window.lenis={}),window.lenis.version=ip,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=ap:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:g,wheelMultiplier:_,autoResize:m,prevent:p,virtualScroll:M,overscroll:y,autoRaf:v,anchors:A,autoToggle:b,allowNestedScroll:T,naiveDimensions:S,stopInertiaOnNavigate:x,respectReducedMotion:D,smoothKeyboard:I},this.dimensions=new fT(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new vT(n,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),na.set(this.rootElement,this)}static get(t){return na.get(t)}destroy(){for(const t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),na.get(this.rootElement)===this&&na.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){const e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;const n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;const i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;const r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,g=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let _=null;if(typeof u=="string"?(_=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),_||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(_=u),_){if(this.options.wrapper!==window){const A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}const m=_.getBoundingClientRect(),p=getComputedStyle(_),M=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),y=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;const _=u-this.animatedScroll;_>this.limit/2?u-=this.limit:_<-this.limit/2&&(u+=this.limit)}}else u=Vm(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=ap:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(na.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){const n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Wm({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){const i=Date.now();t._lenis||(t._lenis={});const r=t._lenis;let o,a,l,c,h,d,f,u,g,_;if(i-(r.time??0)>2e3){r.time=Date.now();const T=window.getComputedStyle(t);if(r.computedStyle=T,o=["auto","overlay","scroll"].includes(T.overflowX),a=["auto","overlay","scroll"].includes(T.overflowY),h=["auto"].includes(T.overscrollBehaviorX),d=["auto"].includes(T.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,g=t.clientWidth,_=t.clientHeight,l=f>g,c=u>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=g,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,g=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";let p,M,y,v,A,b;if(m==="horizontal")p=Math.round(t.scrollLeft),M=f-g,y=e,v=o,A=l,b=h;else if(m==="vertical")p=Math.round(t.scrollTop),M=u-_,y=n,v=a,A=c,b=d;else return!1;return!b&&(p>=M||p<=0)?!0:(y>0?p<M:p>0)&&v&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?sp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function ji(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Xm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var hi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Na={duration:.5,overwrite:!1,delay:0},df,Mn,He,yi=1e8,Pe=1/yi,xu=Math.PI*2,yT=xu/4,MT=0,Ym=Math.sqrt,ST=Math.cos,TT=Math.sin,gn=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},hs=function(t){return typeof t=="number"},pf=function(t){return typeof t>"u"},Wi=function(t){return typeof t=="object"},qn=function(t){return t!==!1},mf=function(){return typeof window<"u"},Cl=function(t){return Ke(t)||gn(t)},qm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pn=Array.isArray,ET=/random\([^)]+\)/g,wT=/,\s*/g,lp=/(?:-?\.?\d|\.)+/gi,Km=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,lo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,mh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,$m=/[+-]=-?[.\d]+/,bT=/[^,'"\[\]\s]+/gi,AT=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Xe,Ii,yu,gf,ui={},cc={},Zm,jm=function(t){return(cc=Uo(t,ui))&&jn},_f=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Oa=function(t,e){return!e&&console.warn(t)},Jm=function(t,e){return t&&(ui[t]=e)&&cc&&(cc[t]=e)||ui},Fa=function(){return 0},CT={suppressEvents:!0,isStart:!0,kill:!1},$l={suppressEvents:!0,kill:!1},RT={suppressEvents:!0},vf={},Os=[],Mu={},Qm,ii={},gh={},cp=30,Zl=[],xf="",yf=function(t){var e=t[0],n,i;if(Wi(e)||Ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Zl.length;i--&&!Zl[i].targetTest(e););n=Zl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Mg(t[i],n)))||t.splice(i,1);return t},dr=function(t){return t._gsap||yf(Mi(t))[0]._gsap},tg=function(t,e,n){return(n=t[e])&&Ke(n)?t[e]():pf(n)&&t.getAttribute&&t.getAttribute(e)||n},Kn=function(t,e){return(t=t.split(",")).forEach(e)||t},je=function(t){return Math.round(t*1e5)/1e5||0},We=function(t){return Math.round(t*1e7)/1e7||0},go=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},PT=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},hc=function(){var t=Os.length,e=Os.slice(0),n,i;for(Mu={},Os.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Mf=function(t){return!!(t._initted||t._startAt||t.add)},eg=function(t,e,n,i){Os.length&&!Mn&&hc(),t.render(e,n,!!(Mn&&e<0&&Mf(t))),Os.length&&!Mn&&hc()},ng=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(bT).length<2?e:gn(t)?t.trim():t},ig=function(t){return t},fi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},DT=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Uo=function(t,e){for(var n in e)t[n]=e[n];return t},hp=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Wi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},uc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},xa=function(t){var e=t.parent||Xe,n=t.keyframes?DT(Pn(t.keyframes)):fi;if(qn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},LT=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},sg=function(t,e,n,i,r){var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ac=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Vs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},pr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},IT=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Su=function(t,e,n,i){return t._startAt&&(Mn?t._startAt.revert($l):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},UT=function s(t){return!t||t._ts&&s(t.parent)},up=function(t){return t._repeat?No(t._tTime,t=t.duration()+t._rDelay)*t:0},No=function(t,e){var n=Math.floor(t=We(t/e));return t&&n===t?n-1:n},fc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Cc=function(t){return t._end=We(t._start+(t._tDur/Math.abs(t._ts||t._rts||Pe)||0))},Rc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=We(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Cc(t),n._dirty||pr(n,t)),t},rg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=fc(t.rawTime(),e),(!e._dur||$a(0,e.totalDuration(),n)-e._tTime>Pe)&&e.render(n,!0)),pr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Pe}},Fi=function(t,e,n,i){return e.parent&&Vs(e),e._start=We((hs(n)?n:!n&&dc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Xe?gi(t,n,e):t._time)+e._delay),e._end=We(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),sg(t,e,"_first","_last",t._sort?"_start":0),dc(e)||(t._recent=e),i||rg(t,e),t._ts<0&&Rc(t,t._tTime),t},og=function(t,e){return(ui.ScrollTrigger||_f("scrollTrigger",e))&&ui.ScrollTrigger.create(e,t)},ag=function(t,e,n,i,r){if(Tf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Qm!==oi.frame)return Os.push(t),t._lazy=[r,i],1},NT=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},dc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},OT=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&NT(t)&&!(!t._initted&&dc(t))||(t._ts<0||t._dp._ts<0)&&!dc(t))?0:1,a=t._rDelay,l=0,c,h,d;if(a&&t._repeat&&(l=$a(0,t._tDur,e),h=No(l,a),t._yoyo&&h&1&&(o=1-o),h!==No(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Mn||i||t._zTime===Pe||!e&&t._zTime){if(!t._initted&&ag(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Pe:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Su(t,e,n,!0),t._onUpdate&&!n&&ai(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ai(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Vs(t,1),!n&&!Mn&&(ai(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},FT=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Oo=function(t,e,n,i){var r=t._repeat,o=We(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:We(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Rc(t,t._tTime=t._tDur*a),t.parent&&Cc(t),n||pr(t.parent,t),t},fp=function(t){return t instanceof Xn?pr(t):Oo(t,t._dur)},BT={_start:0,endTime:Fa,totalDuration:Fa},gi=function s(t,e,n){var i=t.labels,r=t._recent||BT,o=t.duration()>=yi?r.endTime(!1):t._dur,a,l,c;return gn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Pn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ya=function(t,e,n){var i=hs(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=qn(l.vars.inherit)&&l.parent;o.immediateRender=qn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new sn(e[0],o,e[r+1])},qs=function(t,e){return t||t===0?e(t):e},$a=function(t,e,n){return n<t?t:n>e?e:n},An=function(t,e){return!gn(t)||!(e=AT.exec(t))?"":e[1]},zT=function(t,e,n){return qs(n,function(i){return $a(t,e,i)})},Tu=[].slice,lg=function(t,e){return t&&Wi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Wi(t[0]))&&!t.nodeType&&t!==Ii},kT=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return gn(i)&&!e||lg(i,1)?(r=n).push.apply(r,Mi(i)):n.push(i)})||n},Mi=function(t,e,n){return He&&!e&&He.selector?He.selector(t):gn(t)&&!n&&(yu||!Fo())?Tu.call((e||gf).querySelectorAll(t),0):Pn(t)?kT(t,n):lg(t)?Tu.call(t,0):t?[t]:[]},Eu=function(t){return t=Mi(t)[0]||Oa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Mi(e,n.querySelectorAll?n:n===t?Oa("Invalid scope")||gf.createElement("div"):t)}},cg=function(t){return t.sort(function(){return .5-Math.random()})},hg=function(t){if(Ke(t))return t;var e=Wi(t)?t:{each:t},n=mr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,d=i;return gn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],d=i[1]),function(f,u,g){var _=(g||e).length,m=o[_],p,M,y,v,A,b,T,C,S;if(!m){if(S=e.grid==="auto"?0:(e.grid||[1,yi])[1],!S){for(T=-yi;T<(T=g[S++].getBoundingClientRect().left)&&S<_;);S<_&&S--}for(m=o[_]=[],p=l?Math.min(S,_)*h-.5:i%S,M=S===yi?0:l?_*d/S-.5:i/S|0,T=0,C=yi,b=0;b<_;b++)y=b%S-p,v=M-(b/S|0),m[b]=A=c?Math.abs(c==="y"?v:y):Ym(y*y+v*v),A>T&&(T=A),A<C&&(C=A);i==="random"&&cg(m),m.max=T-C,m.min=C,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(S>_?_-1:c?c==="y"?_/S:S:Math.max(S,_/S))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=An(e.amount||e.each)||0,n=n&&_<0?QT(n):n}return _=(m[f]-m.min)/m.max||0,We(m.b+(n?n(_):_)*m.v)+m.u}},wu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=We(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(hs(n)?0:An(n))}},ug=function(t,e){var n=Pn(t),i,r;return!n&&Wi(t)&&(i=n=t.radius||yi,t.values?(t=Mi(t.values),(r=!hs(t[0]))&&(i*=i)):t=wu(t.increment)),qs(e,n?Ke(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=yi,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-a,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-a),f<c&&(c=f,h=d);return h=!i||c<=i?t[h]:o,r||h===o||hs(o)?h:h+An(o)}:wu(t))},fg=function(t,e,n,i){return qs(Pn(t)?!e:n===!0?!!(n=0):!i,function(){return Pn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},HT=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},VT=function(t,e){return function(n){return t(parseFloat(n))+(e||An(n))}},GT=function(t,e,n){return pg(t,e,0,1,n)},dg=function(t,e,n){return qs(n,function(i){return t[~~e(i)]})},WT=function s(t,e,n){var i=e-t;return Pn(t)?dg(t,s(0,t.length),e):qs(n,function(r){return(i+(r-t)%i)%i+t})},XT=function s(t,e,n){var i=e-t,r=i*2;return Pn(t)?dg(t,s(0,t.length-1),e):qs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Ba=function(t){return t.replace(ET,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(wT);return fg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},pg=function(t,e,n,i,r){var o=e-t,a=i-n;return qs(r,function(l){return n+((l-t)/o*a||0)})},YT=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=gn(t),a={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Pn(t)&&!Pn(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(g){g*=d;var _=Math.min(f,~~g);return h[_](g-_)},n=e}else i||(t=Uo(Pn(t)?[]:{},t));if(!h){for(l in e)Sf.call(a,t,l,"get",e[l]);r=function(g){return bf(g,a)||(o?t.p:t)}}}return qs(n,r)},dp=function(t,e,n){var i=t.labels,r=yi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ai=function(t,e,n){var i=t.vars,r=i[e],o=He,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Os.length&&hc(),a&&(He=a),h=l?r.apply(c,l):r.call(c),He=o,h},aa=function(t){return Vs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Mn),t.progress()<1&&ai(t,"onInterrupt"),t},co,mg=[],gg=function(t){if(t)if(t=!t.name&&t.default||t,mf()||t.headless){var e=t.name,n=Ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Fa,render:bf,add:Sf,kill:cE,modifier:lE,rawVars:0},o={targetTest:0,get:0,getSetter:wf,aliases:{},register:0};if(Fo(),t!==i){if(ii[e])return;fi(i,fi(uc(t,r),o)),Uo(i.prototype,Uo(r,uc(t,o))),ii[i.prop=e]=i,t.targetTest&&(Zl.push(i),vf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Jm(e,i),t.register&&t.register(jn,i,$n)}else mg.push(t)},Ie=255,la={aqua:[0,Ie,Ie],lime:[0,Ie,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ie],navy:[0,0,128],white:[Ie,Ie,Ie],olive:[128,128,0],yellow:[Ie,Ie,0],orange:[Ie,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ie,0,0],pink:[Ie,192,203],cyan:[0,Ie,Ie],transparent:[Ie,Ie,Ie,0]},_h=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ie+.5|0},_g=function(t,e,n){var i=t?hs(t)?[t>>16,t>>8&Ie,t&Ie]:0:la.black,r,o,a,l,c,h,d,f,u,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),la[t])i=la[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ie,i&Ie,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ie,t&Ie]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(lp),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=_h(l+1/3,r,o),i[1]=_h(l,r,o),i[2]=_h(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Km),n&&i.length<4&&(i[3]=1),i}else i=t.match(lp)||la.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/Ie,o=i[1]/Ie,a=i[2]/Ie,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},vg=function(t){var e=[],n=[],i=-1;return t.split(Fs).forEach(function(r){var o=r.match(lo)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},pp=function(t,e,n){var i="",r=(t+i).match(Fs),o=e?"hsla(":"rgba(",a=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=_g(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=vg(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Fs,"1").split(lo),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Fs),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},Fs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in la)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),qT=/hsl[a]?\(/,xg=function(t){var e=t.join(" "),n;if(Fs.lastIndex=0,Fs.test(e))return n=qT.test(e),t[1]=pp(t[1],n),t[0]=pp(t[0],n,vg(t[1])),!0},za,oi=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,d,f,u,g=function _(m){var p=s()-i,M=m===!0,y,v,A,b;if((p>t||p<0)&&(n+=p-e),i+=p,A=i-n,y=A-o,(y>0||M)&&(b=++d.frame,f=A-d.time*1e3,d.time=A=A/1e3,o+=y+(y>=r?0:r-y),v=1),M||(l=c(_)),v)for(u=0;u<a.length;u++)a[u](A,f,b,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Zm&&(!yu&&mf()&&(Ii=yu=window,gf=Ii.document||{},ui.gsap=jn,(Ii.gsapVersions||(Ii.gsapVersions=[])).push(jn.version),jm(cc||Ii.GreenSockGlobals||!Ii.gsap&&Ii||{}),mg.forEach(gg)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},za=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),za=0,c=Fa},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,p,M){var y=p?function(v,A,b,T){m(v,A,b,T),d.remove(y)}:m;return d.remove(m),a[M?"unshift":"push"](y),Fo(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&u>=p&&u--},_listeners:a},d})(),Fo=function(){return!za&&oi.wake()},_e={},KT=/^[\d.\-M][\d.\-,\s]/,$T=/["']/g,ZT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace($T,"").trim():+c,i=l.substr(a+1).trim();return e},jT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},JT=function(t){var e=(t+"").split("("),n=_e[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[ZT(e[1])]:jT(t).split(",").map(ng)):_e._CE&&KT.test(t)?_e._CE("",t):n},QT=function(t){return function(e){return 1-t(1-e)}},mr=function(t,e){return t&&(Ke(t)?t:_e[t]||JT(t))||e},Dr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Kn(t,function(a){_e[a]=ui[a]=r,_e[o=a.toLowerCase()]=n;for(var l in r)_e[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_e[a+"."+l]=r[l]}),r},yg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},vh=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/xu*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*TT((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:yg(a);return r=xu/r,l.config=function(c,h){return s(t,c,h)},l},xh=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:yg(n);return i.config=function(r){return s(t,r)},i};Kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Dr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});_e.Linear.easeNone=_e.none=_e.Linear.easeIn;Dr("Elastic",vh("in"),vh("out"),vh());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Dr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Dr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Dr("Circ",function(s){return-(Ym(1-s*s)-1)});Dr("Sine",function(s){return s===1?1:-ST(s*yT)+1});Dr("Back",xh("in"),xh("out"),xh());_e.SteppedEase=_e.steps=ui.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Pe;return function(a){return((i*$a(0,o,a)|0)+r)*n}}};Na.ease=_e["quad.out"];Kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return xf+=s+","+s+"Params,"});var Mg=function(t,e){this.id=MT++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:tg,this.set=e?e.getSetter:wf},ka=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Oo(this,+e.duration,1,1),this.data=e.data,He&&(this._ctx=He,He.data.push(this)),za||oi.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Oo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Fo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Rc(this,n),!r._dp||r.parent||rg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),eg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+up(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+up(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?No(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?fc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime($a(-Math.abs(this._delay),a,r),i!==!1),Cc(this),IT(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Fo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Pe,o;if(r)for(this._tTime-=Pe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Pe){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=We(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Fi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(qn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?fc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=RT);var i=Mn;return Mn=n,Mf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Mn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,fp(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,fp(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(gi(this,n),qn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,qn(i)),this._dur||(this._zTime=-Pe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Pe)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Ke(n)?n:ig,l=function(){var h=i.then;i.then=null,r&&r(),Ke(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){aa(this)},s})();fi(ka.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pe,_prom:0,_ps:!1,_rts:1});var Xn=(function(s){Xm(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=qn(n.sortChildren),Xe&&Fi(n.parent||Xe,ji(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&og(ji(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return ya(0,arguments,this),this},e.from=function(i,r,o){return ya(1,arguments,this),this},e.fromTo=function(i,r,o,a){return ya(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,xa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new sn(i,r,gi(this,o),1),this},e.call=function(i,r,o){return Fi(this,sn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new sn(i,o,gi(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,xa(o).immediateRender=qn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,d){return a.startAt=o,xa(a).immediateRender=qn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,d)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:We(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,g,_,m,p,M,y,v,A,b,T;if(this!==Xe&&h>l&&i>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,v=this._start,y=this._ts,p=!y,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=We(h%m),h===l?(_=this._repeat,f=c):(A=We(h/m),_=~~A,_&&_===A&&(f=c,_--),f>c&&(f=c)),A=No(this._tTime,m),!a&&this._tTime&&A!==_&&this._tTime-A*m-this._dur<=0&&(A=_),b&&_&1&&(f=c-f,T=1),_!==A&&!this._lock){var C=b&&A&1,S=C===(b&&_&1);if(_<A&&(C=!C),a=C?0:h%c?c:h,this._lock=1,this.render(a||(T?0:We(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,A=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=FT(this,We(a),We(f)),M&&(h-=f-(f=M._start))),this._tTime=h,this._time=f,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!A&&(ai(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(u=this._first;u;){if(g=u._next,(u._act||f>=u._start)&&u._ts&&M!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!p){M=0,g&&(h+=this._zTime=-Pe);break}}u=g}else{u=this._last;for(var x=i<0?i:f;u;){if(g=u._prev,(u._act||x<=u._end)&&u._ts&&M!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(x-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(x-u._start)*u._ts,r,o||Mn&&Mf(u)),f!==this._time||!this._ts&&!p){M=0,g&&(h+=this._zTime=x?-Pe:Pe);break}}u=g}}if(M&&!r&&(this.pause(),M.render(f>=a?0:-Pe)._zTime=f>=a?1:-1,this._ts))return this._start=v,Cc(this),this.render(i,r,o);this._onUpdate&&!r&&ai(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Vs(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(ai(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(hs(r)||(r=gi(this,r,i)),!(i instanceof ka)){if(Pn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(gn(i))return this.addLabel(i,r);if(Ke(i))i=sn.delayedCall(0,i);else return this}return this!==i?Fi(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-yi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof sn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return gn(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(i.parent===this&&Ac(this,i),i===this._recent&&(this._recent=this._last),pr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=We(oi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=gi(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=sn.delayedCall(0,r||Fa,o);return a.data="isPause",this._hasPause=1,Fi(this,a,gi(this,i))},e.removePause=function(i){var r=this._first;for(i=gi(this,i);r;)r._start===i&&r.data==="isPause"&&Vs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Rs!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Mi(i),l=this._first,c=hs(r),h;l;)l instanceof sn?PT(l._targets,a)&&(c?(!Rs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=gi(o,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,g=sn.to(o,fi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pe,onStart:function(){if(o.pause(),!u){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&Oo(g,m,0,1).render(g._time,!0,!0),u=1}h&&h.apply(g,d||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,fi({startAt:{time:gi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),dp(this,gi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),dp(this,gi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pe)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=We(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return pr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),pr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=yi,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Fi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=We(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Oo(o,o===Xe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Xe._ts&&(eg(Xe,fc(i,Xe)),Qm=oi.frame),oi.frame>=cp){cp+=hi.autoSleep||120;var r=Xe._first;if((!r||!r._ts)&&hi.autoSleep&&oi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||oi.sleep()}}},t})(ka);fi(Xn.prototype,{_lock:0,_hasPause:0,_forcing:0});var tE=function(t,e,n,i,r,o,a){var l=new $n(this._pt,t,e,0,1,bg,null,r),c=0,h=0,d,f,u,g,_,m,p,M;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Ba(i)),o&&(M=[n,i],o(M,t,e),n=M[0],i=M[1]),f=n.match(mh)||[];d=mh.exec(i);)g=d[0],_=i.substring(c,d.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),g!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?go(m,g)-m:parseFloat(g)-m,m:u&&u<4?Math.round:0},c=mh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,($m.test(i)||p)&&(l.e=0),this._pt=l,l},Sf=function(t,e,n,i,r,o,a,l,c,h){Ke(i)&&(i=i(r||0,t,o));var d=t[e],f=n!=="get"?n:Ke(d)?c?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=Ke(d)?c?rE:Eg:Ef,g;if(gn(i)&&(~i.indexOf("random(")&&(i=Ba(i)),i.charAt(1)==="="&&(g=go(f,i)+(An(f)||0),(g||g===0)&&(i=g))),!h||f!==i||bu)return!isNaN(f*i)&&i!==""?(g=new $n(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?aE:wg,0,u),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&_f(e,i),tE.call(this,t,e,f,i,u,l||hi.stringFilter,c))},eE=function(t,e,n,i,r){if(Ke(t)&&(t=Ma(t,r,e,n,i)),!Wi(t)||t.style&&t.nodeType||Pn(t)||qm(t))return gn(t)?Ma(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Ma(t[a],r,e,n,i);return o},Sg=function(t,e,n,i,r,o){var a,l,c,h;if(ii[t]&&(a=new ii[t]).init(r,a.rawVars?e[t]:eE(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new $n(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==co))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Rs,bu,Tf=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,M=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!df,v=t.timeline,A=i.easeReverse||d,b,T,C,S,x,D,I,O,z,G,F,W,H;if(v&&(!f||!r)&&(r="none"),t._ease=mr(r,Na.ease),t._rEase=A&&(mr(A)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(O=m[0]?dr(m[0]).harness:0,W=O&&i[O.prop],b=uc(i,vf),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&g?$l:CT),_._lazy=0),o){if(Vs(t._startAt=sn.set(m,fi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&qn(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn||!a&&!u)&&t._startAt.revert($l),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),C=fi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&qn(l),immediateRender:a,stagger:0,parent:p},b),W&&(C[O.prop]=W),Vs(t._startAt=sn.set(m,C)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn?t._startAt.revert($l):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Pe,Pe);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&qn(l)||l&&!g,T=0;T<m.length;T++){if(x=m[T],I=x._gsap||yf(m)[T]._gsap,t._ptLookup[T]=G={},Mu[I.id]&&Os.length&&hc(),F=M===m?T:M.indexOf(x),O&&(z=new O).init(x,W||b,t,F,M)!==!1&&(t._pt=S=new $n(t._pt,x,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(Z){G[Z]=S}),z.priority&&(D=1)),!O||W)for(C in b)ii[C]&&(z=Sg(C,b,t,F,x,M))?z.priority&&(D=1):G[C]=S=Sf.call(t,x,C,"get",b[C],F,M,0,i.stringFilter);t._op&&t._op[T]&&t.kill(x,t._op[T]),y&&t._pt&&(Rs=t,Xe.killTweensOf(x,G,t.globalTime(e)),H=!t.parent,Rs=0),t._pt&&l&&(Mu[I.id]=1)}D&&Ag(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,f&&e<=0&&v.render(yi,!0,!0)},nE=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return bu=1,t.vars[e]="+=0",Tf(t,a),bu=0,l?Oa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=je(n)+An(d.e)),d.b&&(d.b=h.s+An(d.b))},iE=function(t,e){var n=t[0]?dr(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Uo({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},sE=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Pn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Ma=function(t,e,n,i,r){return Ke(t)?t.call(e,n,i,r):gn(t)&&~t.indexOf("random(")?Ba(t):t},pc=xf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Tg={};Kn(pc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Tg[s]=1});pc=pc.split(",");var sn=(function(s){Xm(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:xa(i))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||Xe,M=(Pn(n)||qm(n)?hs(n[0]):"length"in i)?[n]:Mi(n),y,v,A,b,T,C,S,x;if(a._targets=M.length?yf(M):Oa("GSAP target "+n+" not found. https://gsap.com",!hi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,g||f||Cl(c)||Cl(h)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(y=a.timeline=new Xn({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:M}),y.kill(),y.parent=y._dp=ji(a),y._start=0,f||Cl(c)||Cl(h)){if(b=M.length,S=f&&hg(f),Wi(f))for(T in f)~pc.indexOf(T)&&(x||(x={}),x[T]=f[T]);for(v=0;v<b;v++)A=uc(i,Tg),A.stagger=0,D&&(A.easeReverse=D),x&&Uo(A,x),C=M[v],A.duration=+Ma(c,ji(a),v,C,M),A.delay=(+Ma(h,ji(a),v,C,M)||0)-a._delay,!f&&b===1&&A.delay&&(a._delay=h=A.delay,a._start+=h,A.delay=0),y.to(C,A,S?S(v,C,M):0),y._ease=_e.none;y.duration()?c=h=0:a.timeline=0}else if(g){xa(fi(y.vars.defaults,{ease:"none"})),y._ease=mr(g.ease||i.ease||"none");var I=0,O,z,G;if(Pn(g))g.forEach(function(F){return y.to(M,F,">")}),y.duration();else{A={};for(T in g)T==="ease"||T==="easeEach"||sE(T,g[T],A,g.easeEach);for(T in A)for(O=A[T].sort(function(F,W){return F.t-W.t}),I=0,v=0;v<O.length;v++)z=O[v],G={ease:z.e,duration:(z.t-(v?O[v-1].t:0))/100*c},G[T]=z.v,y.to(M,G,I),I+=G.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return u===!0&&!df&&(Rs=ji(a),Xe.killTweensOf(M),Rs=0),Fi(p,ji(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===We(p._time)&&qn(d)&&UT(ji(a))&&p.data!=="nested")&&(a._tTime=-Pe,a.render(Math.max(0,-h)||0)),m&&og(ji(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Pe&&!h?l:i<Pe?0:i,f,u,g,_,m,p,M,y;if(!c)OT(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(f=We(d%_),d===l?(g=this._repeat,f=c):(m=We(d/_),g=~~m,g&&g===m?(f=c,g--):f>c&&(f=c)),p=this._yoyo&&g&1,p&&(f=c-f),m=No(this._tTime,_),f===a&&!o&&this._initted&&g===m)return this._tTime=d,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(We(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(ag(this,h?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var A=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=A?(v?-1:1)/A:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(f/c);if(this._from&&(this.ratio=M=1-M),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(ai(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(M,u.d),u=u._next;y&&y.render(i<0?i:y._dur*y._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Su(this,i,r,o),ai(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&ai(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Su(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Vs(this,1),!r&&!(h&&!a)&&(d||a||p)&&(ai(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){za||oi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Tf(this,c),h=this._ease(c/this._dur),nE(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(Rc(this,0),this.parent||sg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?aa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Rs&&Rs.vars.overwrite!==!0)._first||aa(this),this.parent&&o!==this.timeline.totalDuration()&&Oo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Mi(i):a,c=this._ptLookup,h=this._pt,d,f,u,g,_,m,p;if((!r||r==="all")&&LT(a,l))return r==="all"&&(this._pt=0),aa(this);for(d=this._op=this._op||[],r!=="all"&&(gn(r)&&(_={},Kn(r,function(M){return _[M]=1}),r=_),r=iE(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],r==="all"?(d[p]=r,g=f,u={}):(u=d[p]=d[p]||{},g=r);for(_ in g)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ac(this,m,"_pt"),delete f[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&aa(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return ya(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return ya(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Xe.killTweensOf(i,r,o)},t})(ka);fi(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Kn("staggerTo,staggerFrom,staggerFromTo",function(s){sn[s]=function(){var t=new Xn,e=Tu.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Ef=function(t,e,n){return t[e]=n},Eg=function(t,e,n){return t[e](n)},rE=function(t,e,n,i){return t[e](i.fp,n)},oE=function(t,e,n){return t.setAttribute(e,n)},wf=function(t,e){return Ke(t[e])?Eg:pf(t[e])&&t.setAttribute?oE:Ef},wg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},aE=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},bg=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},bf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},lE=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},cE=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ac(this,e,"_pt"):e.dep||(n=1),e=i;return!n},hE=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Ag=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},$n=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||wg,this.d=l||this,this.set=c||Ef,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=hE,this.m=n,this.mt=r,this.tween=i},s})();Kn(xf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return vf[s]=1});ui.TweenMax=ui.TweenLite=sn;ui.TimelineLite=ui.TimelineMax=Xn;Xe=new Xn({sortChildren:!1,defaults:Na,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});hi.stringFilter=xg;var gr=[],jl={},uE=[],mp=0,fE=0,yh=function(t){return(jl[t]||uE).map(function(e){return e()})},Ha=function(){var t=Date.now(),e=[];t-mp>2&&(yh("matchMediaInit"),gr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Ii.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),yh("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),mp=t,yh("matchMedia"))},Cg=(function(){function s(e,n){this.selector=n&&Eu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=fE++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ke(n)&&(r=i,i=n,n=Ke);var o=this,a=function(){var c=He,h=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=Eu(r)),He=o,d=i.apply(o,arguments),Ke(d)&&o._r.push(d),He=c,o.selector=h,o.isReverted=!1,d};return o.last=a,n===Ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=He;He=null,n(this),He=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof sn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Xn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=gr.length;o--;)gr[o].id===this.id&&gr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ha):a.removeEventListener("change",Ha)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),dE=(function(){function s(e){this.contexts=[],this.scope=e,He&&He.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Wi(n)||(n={matches:n});var o=new Cg(0,r||this.scope),a=o.conditions={},l,c,h;He&&!o.selector&&(o.selector=He.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Ii.matchMedia(n[c]),l&&(gr.indexOf(o)<0&&gr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ha):l.addEventListener("change",Ha),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),mc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return gg(i)})},timeline:function(t){return new Xn(t)},getTweensOf:function(t,e){return Xe.getTweensOf(t,e)},getProperty:function(t,e,n,i){gn(t)&&(t=Mi(t)[0]);var r=dr(t||{}).get,o=n?ig:ng;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||r)(t,e,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Mi(t),t.length>1){var i=t.map(function(h){return jn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var o=ii[e],a=dr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var d=new o;co._pt=0,d.init(t,n?h+n:h,co,0,[t]),d.render(1,d),co._pt&&bf(1,co)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=jn.to(t,fi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Xe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=mr(t.ease,Na.ease)),hp(Na,t||{})},config:function(t){return hp(hi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!ui[a]&&Oa(e+" effect requires "+a+" plugin.")}),gh[e]=function(a,l,c){return n(Mi(a),fi(l||{},r),c)},o&&(Xn.prototype[e]=function(a,l,c){return this.add(gh[e](a,Wi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){_e[t]=mr(e)},parseEase:function(t,e){return arguments.length?mr(t,e):_e},getById:function(t){return Xe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Xn(t),i,r;for(n.smoothChildTiming=qn(t.smoothChildTiming),Xe.remove(n),n._dp=0,n._time=n._tTime=Xe._time,i=Xe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof sn&&i.vars.onComplete===i._targets[0]))&&Fi(n,i,i._start-i._delay),i=r;return Fi(Xe,n,0),n},context:function(t,e){return t?new Cg(t,e):He},matchMedia:function(t){return new dE(t)},matchMediaRefresh:function(){return gr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ha()},addEventListener:function(t,e){var n=jl[t]||(jl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=jl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:WT,wrapYoyo:XT,distribute:hg,random:fg,snap:ug,normalize:GT,getUnit:An,clamp:zT,splitColor:_g,toArray:Mi,selector:Eu,mapRange:pg,pipe:HT,unitize:VT,interpolate:YT,shuffle:cg},install:jm,effects:gh,ticker:oi,updateRoot:Xn.updateRoot,plugins:ii,globalTimeline:Xe,core:{PropTween:$n,globals:Jm,Tween:sn,Timeline:Xn,Animation:ka,getCache:dr,_removeLinkedListItem:Ac,reverting:function(){return Mn},context:function(t){return t&&He&&(He.data.push(t),t._ctx=He),He},suppressOverwrites:function(t){return df=t}}};Kn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return mc[s]=sn[s]});oi.add(Xn.updateRoot);co=mc.to({},{duration:0});var pE=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},mE=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=pE(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Mh=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(gn(r)&&(l={},Kn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}mE(a,r)}}}},jn=mc.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Mh("roundProps",wu),Mh("modifiers"),Mh("snap",ug))||mc;sn.version=Xn.version=jn.version="3.15.1";Zm=1;mf()&&Fo();_e.Power0;_e.Power1;_e.Power2;_e.Power3;_e.Power4;_e.Linear;_e.Quad;_e.Cubic;_e.Quart;_e.Quint;_e.Strong;_e.Elastic;_e.Back;_e.SteppedEase;_e.Bounce;_e.Sine;_e.Expo;_e.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var gp,Ps,_o,Af,ur,_p,Cf,gE=function(){return typeof window<"u"},us={},sr=180/Math.PI,vo=Math.PI/180,Qr=Math.atan2,vp=1e8,Rf=/([A-Z])/g,_E=/(left|right|width|margin|padding|x)/i,vE=/[\s,\(]\S/,ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Au=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},xE=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},yE=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ME=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},SE=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Rg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Pg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},TE=function(t,e,n){return t.style[e]=n},EE=function(t,e,n){return t.style.setProperty(e,n)},wE=function(t,e,n){return t._gsap[e]=n},bE=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},AE=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},CE=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Ye="transform",Zn=Ye+"Origin",RE=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in us&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ki[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Ji(i,a)}):this.tfm[t]=o.x?o[t]:Ji(i,t),t===Zn&&(this.tfm.zOrigin=o.zOrigin);else return ki.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Ye)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Zn,e,"")),t=Ye}(r||e)&&this.props.push(t,e,r[t])},Dg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},PE=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Rf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Cf(),(!r||!r.isStart)&&!n[Ye]&&(Dg(n),i.zOrigin&&n[Zn]&&(n[Zn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Lg=function(t,e){var n={target:t,props:[],revert:PE,save:RE};return t._gsap||jn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Ig,Cu=function(t,e){var n=Ps.createElementNS?Ps.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ps.createElement(t);return n&&n.style?n:Ps.createElement(t)},li=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Rf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Bo(e)||e,1)||""},xp="O,Moz,ms,Ms,Webkit".split(","),Bo=function(t,e,n){var i=e||ur,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(xp[o]+t in r););return o<0?null:(o===3?"ms":o>=0?xp[o]:"")+t},Ru=function(){gE()&&window.document&&(gp=window,Ps=gp.document,_o=Ps.documentElement,ur=Cu("div")||{style:{}},Cu("div"),Ye=Bo(Ye),Zn=Ye+"Origin",ur.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ig=!!Bo("perspective"),Cf=jn.core.reverting,Af=1)},yp=function(t){var e=t.ownerSVGElement,n=Cu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),_o.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),_o.removeChild(n),r},Mp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Ug=function(t){var e,n;try{e=t.getBBox()}catch{e=yp(t),n=1}return e&&(e.width||e.height)||n||(e=yp(t)),e&&!e.width&&!e.x&&!e.y?{x:+Mp(t,["x","cx","x1"])||0,y:+Mp(t,["y","cy","y1"])||0,width:0,height:0}:e},Ng=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Ug(t))},Gs=function(t,e){if(e){var n=t.style,i;e in us&&e!==Zn&&(e=Ye),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Rf,"-$1").toLowerCase())):n.removeAttribute(e)}},Ds=function(t,e,n,i,r,o){var a=new $n(t._pt,e,n,0,1,o?Pg:Rg);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},Sp={deg:1,rad:1,turn:1},DE={grid:1,flex:1},Ws=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=ur.style,l=_E.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",g,_,m,p;if(i===o||!r||Sp[i]||Sp[o])return r;if(o!=="px"&&!f&&(r=s(t,e,n,"px")),p=t.getCTM&&Ng(t),(u||o==="%")&&(us[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],je(u?r/g*d:r/100*g);if(a[l?"width":"height"]=d+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Ps||!_.appendChild)&&(_=Ps.body),m=_._gsap,m&&u&&m.width&&l&&m.time===oi.time&&!m.uncache)return je(r/m.width*d);if(u&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=d+i,g=t[h],M?t.style[e]=M:Gs(t,e)}else(u||o==="%")&&!DE[li(_,"display")]&&(a.position=li(t,"position")),_===t&&(a.position="static"),_.appendChild(ur),g=ur[h],_.removeChild(ur),a.position="absolute";return l&&u&&(m=dr(_),m.time=oi.time,m.width=_[h]),je(f?g*r/d:g&&r?d/g*r:0)},Ji=function(t,e,n,i){var r;return Af||Ru(),e in ki&&e!=="transform"&&(e=ki[e],~e.indexOf(",")&&(e=e.split(",")[0])),us[e]&&e!=="transform"?(r=Ga(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:_c(li(t,Zn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=gc[e]&&gc[e](t,e,n)||li(t,e)||tg(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ws(t,e,r,n)+n:r},LE=function(t,e,n,i){if(!n||n==="none"){var r=Bo(e,t,1),o=r&&li(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=li(t,"borderTopColor"))}var a=new $n(this._pt,t.style,e,0,1,bg),l=0,c=0,h,d,f,u,g,_,m,p,M,y,v,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=li(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=li(t,e)||i,_?t.style[e]=_:Gs(t,e)),h=[n,i],xg(h),n=h[0],i=h[1],f=n.match(lo)||[],A=i.match(lo)||[],A.length){for(;d=lo.exec(i);)m=d[0],M=i.substring(l,d.index),g?g=(g+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(g=1),m!==(_=f[c++]||"")&&(u=parseFloat(_)||0,v=_.substr((u+"").length),m.charAt(1)==="="&&(m=go(u,m)+v),p=parseFloat(m),y=m.substr((p+"").length),l=lo.lastIndex-y.length,y||(y=y||hi.units[e]||v,l===i.length&&(i+=y,a.e+=y)),v!==y&&(u=Ws(t,e,_,y)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:u,c:p-u,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Pg:Rg;return $m.test(i)&&(a.e=0),this._pt=a,a},Tp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},IE=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Tp[n]||n,e[1]=Tp[i]||i,e.join(" ")},UE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],us[a]&&(l=1,a=a==="transformOrigin"?Zn:Ye),Gs(n,a);l&&(Gs(n,Ye),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ga(n,1),o.uncache=1,Dg(i)))}},gc={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new $n(t._pt,e,n,0,0,UE);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Va=[1,0,0,1,0,0],Og={},Fg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Ep=function(t){var e=li(t,Ye);return Fg(e)?Va:e.substr(7).match(Km).map(je)},Pf=function(t,e){var n=t._gsap||dr(t),i=t.style,r=Ep(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Va:r):(r===Va&&!t.offsetParent&&t!==_o&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,_o.appendChild(t)),r=Ep(t),l?i.display=l:Gs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):_o.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Pu=function(t,e,n,i,r,o){var a=t._gsap,l=r||Pf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],g=l[1],_=l[2],m=l[3],p=l[4],M=l[5],y=e.split(" "),v=parseFloat(y[0])||0,A=parseFloat(y[1])||0,b,T,C,S;n?l!==Va&&(T=u*m-g*_)&&(C=v*(m/T)+A*(-_/T)+(_*M-m*p)/T,S=v*(-g/T)+A*(u/T)-(u*M-g*p)/T,v=C,A=S):(b=Ug(t),v=b.x+(~y[0].indexOf("%")?v/100*b.width:v),A=b.y+(~(y[1]||y[0]).indexOf("%")?A/100*b.height:A)),i||i!==!1&&a.smooth?(p=v-c,M=A-h,a.xOffset=d+(p*u+M*_)-p,a.yOffset=f+(p*g+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Zn]="0px 0px",o&&(Ds(o,a,"xOrigin",c,v),Ds(o,a,"yOrigin",h,A),Ds(o,a,"xOffset",d,a.xOffset),Ds(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+A)},Ga=function(t,e){var n=t._gsap||new Mg(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=li(t,Zn)||"0",h,d,f,u,g,_,m,p,M,y,v,A,b,T,C,S,x,D,I,O,z,G,F,W,H,Z,P,nt,bt,qt,K,st;return h=d=f=_=m=p=M=y=v=0,u=g=1,n.svg=!!(t.getCTM&&Ng(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ye]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ye]!=="none"?l[Ye]:"")),i.scale=i.rotate=i.translate="none"),T=Pf(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",W=""):W=!e&&t.getAttribute("data-svg-origin"),Pu(t,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,T)),A=n.xOrigin||0,b=n.yOrigin||0,T!==Va&&(D=T[0],I=T[1],O=T[2],z=T[3],h=G=T[4],d=F=T[5],T.length===6?(u=Math.sqrt(D*D+I*I),g=Math.sqrt(z*z+O*O),_=D||I?Qr(I,D)*sr:0,M=O||z?Qr(O,z)*sr+_:0,M&&(g*=Math.abs(Math.cos(M*vo))),n.svg&&(h-=A-(A*D+b*O),d-=b-(A*I+b*z))):(st=T[6],qt=T[7],P=T[8],nt=T[9],bt=T[10],K=T[11],h=T[12],d=T[13],f=T[14],C=Qr(st,bt),m=C*sr,C&&(S=Math.cos(-C),x=Math.sin(-C),W=G*S+P*x,H=F*S+nt*x,Z=st*S+bt*x,P=G*-x+P*S,nt=F*-x+nt*S,bt=st*-x+bt*S,K=qt*-x+K*S,G=W,F=H,st=Z),C=Qr(-O,bt),p=C*sr,C&&(S=Math.cos(-C),x=Math.sin(-C),W=D*S-P*x,H=I*S-nt*x,Z=O*S-bt*x,K=z*x+K*S,D=W,I=H,O=Z),C=Qr(I,D),_=C*sr,C&&(S=Math.cos(C),x=Math.sin(C),W=D*S+I*x,H=G*S+F*x,I=I*S-D*x,F=F*S-G*x,D=W,G=H),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),u=je(Math.sqrt(D*D+I*I+O*O)),g=je(Math.sqrt(F*F+st*st)),C=Qr(G,F),M=Math.abs(C)>2e-4?C*sr:0,v=K?1/(K<0?-K:K):0),n.svg&&(W=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Fg(li(t,Ye)),W&&t.setAttribute("transform",W))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(u*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,M+=M<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=je(u),n.scaleY=je(g),n.rotation=je(_)+a,n.rotationX=je(m)+a,n.rotationY=je(p)+a,n.skewX=M+a,n.skewY=y+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Zn]=_c(c)),n.xOffset=n.yOffset=0,n.force3D=hi.force3D,n.renderTransform=n.svg?OE:Ig?Bg:NE,n.uncache=0,n},_c=function(t){return(t=t.split(" "))[0]+" "+t[1]},Sh=function(t,e,n){var i=An(e);return je(parseFloat(e)+parseFloat(Ws(t,"x",n+"px",i)))+i},NE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Bg(t,e)},er="0deg",ia="0px",nr=") ",Bg=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,M=n.target,y=n.zOrigin,v="",A=p==="auto"&&t&&t!==1||p===!0;if(y&&(d!==er||h!==er)){var b=parseFloat(h)*vo,T=Math.sin(b),C=Math.cos(b),S;b=parseFloat(d)*vo,S=Math.cos(b),o=Sh(M,o,T*S*-y),a=Sh(M,a,-Math.sin(b)*-y),l=Sh(M,l,C*S*-y+y)}m!==ia&&(v+="perspective("+m+nr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(A||o!==ia||a!==ia||l!==ia)&&(v+=l!==ia||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+nr),c!==er&&(v+="rotate("+c+nr),h!==er&&(v+="rotateY("+h+nr),d!==er&&(v+="rotateX("+d+nr),(f!==er||u!==er)&&(v+="skew("+f+", "+u+nr),(g!==1||_!==1)&&(v+="scale("+g+", "+_+nr),M.style[Ye]=v||"translate(0, 0)"},OE=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,M=n.forceCSS,y=parseFloat(o),v=parseFloat(a),A,b,T,C,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=vo,c*=vo,A=Math.cos(l)*d,b=Math.sin(l)*d,T=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(h*=vo,S=Math.tan(c-h),S=Math.sqrt(1+S*S),T*=S,C*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),A*=S,b*=S)),A=je(A),b=je(b),T=je(T),C=je(C)):(A=d,C=f,b=T=0),(y&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(y=Ws(u,"x",o,"px"),v=Ws(u,"y",a,"px")),(g||_||m||p)&&(y=je(y+g-(g*A+_*T)+m),v=je(v+_-(g*b+_*C)+p)),(i||r)&&(S=u.getBBox(),y=je(y+i/100*S.width),v=je(v+r/100*S.height)),S="matrix("+A+","+b+","+T+","+C+","+y+","+v+")",u.setAttribute("transform",S),M&&(u.style[Ye]=S)},FE=function(t,e,n,i,r){var o=360,a=gn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?sr:1),c=l-i,h=i+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*vp)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*vp)%o-~~(c/o)*o)),t._pt=f=new $n(t._pt,e,n,i,c,xE),f.e=h,f.u="deg",t._props.push(n),f},wp=function(t,e){for(var n in e)t[n]=e[n];return t},BE=function(t,e,n){var i=wp({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,d,f,u,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ye]=e,a=Ga(n,1),Gs(n,Ye),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ye],o[Ye]=e,a=Ga(n,1),o[Ye]=c);for(l in us)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=An(c),g=An(h),d=u!==g?Ws(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new $n(t._pt,a,l,d,f-d,Au),t._pt.u=g||0,t._props.push(l));wp(a,i)};Kn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});gc[t>1?"border"+s:s]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(g){return Ji(a,g,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(g,_){return u[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,u,d)}});var zg={name:"css",register:Ru,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,d,f,u,g,_,m,p,M,y,v,A,b,T,C,S;Af||Ru(),this.styles=this.styles||Lg(t),C=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ii[_]&&Sg(_,e,n,i,t,r)))){if(u=typeof h,g=gc[_],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Ba(h)),g)g(this,t,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Fs.lastIndex=0,Fs.test(c)||(m=An(c),p=An(h),p?m!==p&&(c=Ws(t,_,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,_),o.push(_),C.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,r):l[_],gn(c)&&~c.indexOf("random(")&&(c=Ba(c)),An(c+"")||c==="auto"||(c+=hi.units[_]||An(Ji(t,_))||""),(c+"").charAt(1)==="="&&(c=Ji(t,_))):c=Ji(t,_),f=parseFloat(c),M=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),M&&(h=h.substr(2)),d=parseFloat(h),_ in ki&&(_==="autoAlpha"&&(f===1&&Ji(t,"visibility")==="hidden"&&d&&(f=0),C.push("visibility",0,a.visibility),Ds(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ki[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in us,y){if(this.styles.save(_),S=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=li(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var x=t.style.perspective;t.style.perspective=h,h=li(t,"perspective"),x?t.style.perspective=x:Gs(t,"perspective")}d=parseFloat(h)}if(v||(A=t._gsap,A.renderTransform&&!e.parseTransform||Ga(t,e.parseTransform),b=e.smoothOrigin!==!1&&A.smooth,v=this._pt=new $n(this._pt,a,Ye,0,1,A.renderTransform,A,0,-1),v.dep=1),_==="scale")this._pt=new $n(this._pt,A,"scaleY",A.scaleY,(M?go(A.scaleY,M+d):d)-A.scaleY||0,Au),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(Zn,0,a[Zn]),h=IE(h),A.svg?Pu(t,h,0,b,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==A.zOrigin&&Ds(this,A,"zOrigin",A.zOrigin,p),Ds(this,a,_,_c(c),_c(h)));continue}else if(_==="svgOrigin"){Pu(t,h,1,b,0,this);continue}else if(_ in Og){FE(this,A,_,f,M?go(f,M+h):h);continue}else if(_==="smoothOrigin"){Ds(this,A,"smooth",A.smooth,h);continue}else if(_==="force3D"){A[_]=h;continue}else if(_==="transform"){BE(this,h,t);continue}}else _ in a||(_=Bo(_)||_);if(y||(d||d===0)&&(f||f===0)&&!vE.test(h)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),p=An(h)||(_ in hi.units?hi.units[_]:m),m!==p&&(f=Ws(t,_,c,p)),this._pt=new $n(this._pt,y?A:a,_,f,(M?go(f,M+d):d)-f,!y&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?SE:Au),this._pt.u=p||0,y&&S!==h?(this._pt.b=c,this._pt.e=S,this._pt.r=ME):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=yE);else if(_ in a)LE.call(this,t,_,c,M?M+h:h);else if(_ in t)this.add(t,_,c||t[_],M?M+h:h,i,r);else if(_!=="parseTransform"){_f(_,h);continue}y||(_ in a?C.push(_,0,a[_]):typeof t[_]=="function"?C.push(_,2,t[_]()):C.push(_,1,c||t[_])),o.push(_)}}T&&Ag(this)},render:function(t,e){if(e.tween._time||!Cf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ji,aliases:ki,getSetter:function(t,e,n){var i=ki[e];return i&&i.indexOf(",")<0&&(e=i),e in us&&e!==Zn&&(t._gsap.x||Ji(t,"x"))?n&&_p===n?e==="scale"?bE:wE:(_p=n||{})&&(e==="scale"?AE:CE):t.style&&!pf(t.style[e])?TE:~e.indexOf("-")?EE:wf(t,e)},core:{_removeProperty:Gs,_getMatrix:Pf}};jn.utils.checkPrefix=Bo;jn.core.getStyleSaver=Lg;(function(s,t,e,n){var i=Kn(s+","+t+","+e,function(r){us[r]=1});Kn(t,function(r){hi.units[r]="deg",Og[r]=1}),ki[i[13]]=s+","+t,Kn(n,function(r){var o=r.split(":");ki[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){hi.units[s]="px"});jn.registerPlugin(zg);var wn=jn.registerPlugin(zg)||jn;wn.core.Tween;function zE(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function kE(s,t,e){return t&&zE(s.prototype,t),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var xn,Jl,Yn,Ls,Is,xo,kg,rr,yo,Hg,is,Ci,Vg,Gg=function(){return xn||typeof window<"u"&&(xn=window.gsap)&&xn.registerPlugin&&xn},Wg=1,ho=[],me=[],Vi=[],Sa=Date.now,Du=function(t,e){return e},HE=function(){var t=yo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,me),i.push.apply(i,Vi),me=n,Vi=i,Du=function(o,a){return e[o](a)}},Bs=function(t,e){return~Vi.indexOf(t)&&Vi[Vi.indexOf(t)+1][e]},Ta=function(t){return!!~Hg.indexOf(t)},Un=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},In=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Rl="scrollLeft",Pl="scrollTop",Lu=function(){return is&&is.isPressed||me.cache++},vc=function(t,e){var n=function i(r){if(r||r===0){Wg&&Yn.history.scrollRestoration!=="manual"&&(Yn.history.scrollRestoration="manual");var o=is&&is.isPressed;r=i.v=Math.round(r)||(is&&is.iOS?1:0),t(r),i.cacheID=me.cache,o&&Du("ss",r)}else(e||me.cache!==i.cacheID||Du("ref"))&&(i.cacheID=me.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},zn={s:Rl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:vc(function(s){return arguments.length?Yn.scrollTo(s,ln.sc()):Yn.pageXOffset||Ls[Rl]||Is[Rl]||xo[Rl]||0})},ln={s:Pl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:zn,sc:vc(function(s){return arguments.length?Yn.scrollTo(zn.sc(),s):Yn.pageYOffset||Ls[Pl]||Is[Pl]||xo[Pl]||0})},Wn=function(t,e){return(e&&e._ctx&&e._ctx.selector||xn.utils.toArray)(t)[0]||(typeof t=="string"&&xn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},VE=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Xs=function(t,e){var n=e.s,i=e.sc;Ta(t)&&(t=Ls.scrollingElement||Is);var r=me.indexOf(t),o=i===ln.sc?1:2;!~r&&(r=me.push(t)-1),me[r+o]||Un(t,"scroll",Lu);var a=me[r+o],l=a||(me[r+o]=vc(Bs(t,n),!0)||(Ta(t)?i:vc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=xn.getProperty(t,"scrollBehavior")==="smooth"),l},Iu=function(t,e,n){var i=t,r=t,o=Sa(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var m=Sa();_||m-o>l?(r=i,i=g,a=o,o=m):n?i+=g:i=r+(g-r)/(m-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(g){var _=a,m=r,p=Sa();return(g||g===0)&&g!==i&&h(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:h,reset:d,getVelocity:f}},sa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},bp=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Xg=function(){yo=xn.core.globals().ScrollTrigger,yo&&yo.core&&HE()},Yg=function(t){return xn=t||Gg(),!Jl&&xn&&typeof document<"u"&&document.body&&(Yn=window,Ls=document,Is=Ls.documentElement,xo=Ls.body,Hg=[Yn,Ls,Is,xo],xn.utils.clamp,Vg=xn.core.context||function(){},rr="onpointerenter"in xo?"pointer":"mouse",kg=Je.isTouch=Yn.matchMedia&&Yn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Yn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ci=Je.eventTypes=("ontouchstart"in Is?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Is?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Wg=0},500),Jl=1),yo||Xg(),Jl};zn.op=ln;me.cache=0;var Je=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Jl||Yg(xn)||console.warn("Please gsap.registerPlugin(Observer)"),yo||Xg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,M=n.onDrag,y=n.onPress,v=n.onRelease,A=n.onRight,b=n.onLeft,T=n.onUp,C=n.onDown,S=n.onChangeX,x=n.onChangeY,D=n.onChange,I=n.onToggleX,O=n.onToggleY,z=n.onHover,G=n.onHoverEnd,F=n.onMove,W=n.ignoreCheck,H=n.isNormalizer,Z=n.onGestureStart,P=n.onGestureEnd,nt=n.onWheel,bt=n.onEnable,qt=n.onDisable,K=n.onClick,st=n.scrollSpeed,ut=n.capture,ot=n.allowClicks,Rt=n.lockAxis,Lt=n.onLockAxis;this.target=a=Wn(a)||Is,this.vars=n,u&&(u=xn.utils.toArray(u)),i=i||1e-9,r=r||0,g=g||1,st=st||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Yn.getComputedStyle(xo).lineHeight)||22);var Kt,$t,Wt,Ft,U,re,zt,V=this,Tt=0,se=0,Pt=n.passive||!h&&n.passive!==!1,R=Xs(a,zn),E=Xs(a,ln),Y=R(),et=E(),tt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ci[0]==="pointerdown",j=Ta(a),pt=a.ownerDocument||Ls,ft=[0,0,0],mt=[0,0,0],te=0,at=function(){return te=Sa()},ct=function(Ut,ee){return(V.event=Ut)&&u&&VE(Ut.target,u)||ee&&tt&&Ut.pointerType!=="touch"||W&&W(Ut,ee)},It=function(){V._vx.reset(),V._vy.reset(),$t.pause(),d&&d(V)},kt=function(){var Ut=V.deltaX=bp(ft),ee=V.deltaY=bp(mt),vt=Math.abs(Ut)>=i,ne=Math.abs(ee)>=i;D&&(vt||ne)&&D(V,Ut,ee,ft,mt),vt&&(A&&V.deltaX>0&&A(V),b&&V.deltaX<0&&b(V),S&&S(V),I&&V.deltaX<0!=Tt<0&&I(V),Tt=V.deltaX,ft[0]=ft[1]=ft[2]=0),ne&&(C&&V.deltaY>0&&C(V),T&&V.deltaY<0&&T(V),x&&x(V),O&&V.deltaY<0!=se<0&&O(V),se=V.deltaY,mt[0]=mt[1]=mt[2]=0),(Ft||Wt)&&(F&&F(V),Wt&&(m&&Wt===1&&m(V),M&&M(V),Wt=0),Ft=!1),re&&!(re=!1)&&Lt&&Lt(V),U&&(nt(V),U=!1),Kt=0},Et=function(Ut,ee,vt){ft[vt]+=Ut,mt[vt]+=ee,V._vx.update(Ut),V._vy.update(ee),c?Kt||(Kt=requestAnimationFrame(kt)):kt()},ie=function(Ut,ee){Rt&&!zt&&(V.axis=zt=Math.abs(Ut)>Math.abs(ee)?"x":"y",re=!0),zt!=="y"&&(ft[2]+=Ut,V._vx.update(Ut,!0)),zt!=="x"&&(mt[2]+=ee,V._vy.update(ee,!0)),c?Kt||(Kt=requestAnimationFrame(kt)):kt()},Xt=function(Ut){if(!ct(Ut,1)){Ut=sa(Ut,h);var ee=Ut.clientX,vt=Ut.clientY,ne=ee-V.x,Ot=vt-V.y,Yt=V.isDragging;V.x=ee,V.y=vt,(Yt||(ne||Ot)&&(Math.abs(V.startX-ee)>=r||Math.abs(V.startY-vt)>=r))&&(Wt||(Wt=Yt?2:1),Yt||(V.isDragging=!0),ie(ne,Ot))}},fe=V.onPress=function(yt){ct(yt,1)||yt&&yt.button||(V.axis=zt=null,$t.pause(),V.isPressed=!0,yt=sa(yt),Tt=se=0,V.startX=V.x=yt.clientX,V.startY=V.y=yt.clientY,V._vx.reset(),V._vy.reset(),Un(H?a:pt,Ci[1],Xt,Pt,!0),V.deltaX=V.deltaY=0,y&&y(V))},N=V.onRelease=function(yt){if(!ct(yt,1)){In(H?a:pt,Ci[1],Xt,!0);var Ut=!isNaN(V.y-V.startY),ee=V.isDragging,vt=ee&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),ne=sa(yt);!vt&&Ut&&(V._vx.reset(),V._vy.reset(),h&&ot&&xn.delayedCall(.08,function(){if(Sa()-te>300&&!yt.defaultPrevented){if(yt.target.click)yt.target.click();else if(pt.createEvent){var Ot=pt.createEvent("MouseEvents");Ot.initMouseEvent("click",!0,!0,Yn,1,ne.screenX,ne.screenY,ne.clientX,ne.clientY,!1,!1,!1,!1,0,null),yt.target.dispatchEvent(Ot)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,d&&ee&&!H&&$t.restart(!0),Wt&&kt(),p&&ee&&p(V),v&&v(V,vt)}},dt=function(Ut){return Ut.touches&&Ut.touches.length>1&&(V.isGesturing=!0)&&Z(Ut,V.isDragging)},$=function(){return(V.isGesturing=!1)||P(V)},Q=function(Ut){if(!ct(Ut)){var ee=R(),vt=E();Et((ee-Y)*st,(vt-et)*st,1),Y=ee,et=vt,d&&$t.restart(!0)}},lt=function(Ut){if(!ct(Ut)){Ut=sa(Ut,h),nt&&(U=!0);var ee=(Ut.deltaMode===1?l:Ut.deltaMode===2?Yn.innerHeight:1)*g;Et(Ut.deltaX*ee,Ut.deltaY*ee,0),d&&!H&&$t.restart(!0)}},gt=function(Ut){if(!ct(Ut)){var ee=Ut.clientX,vt=Ut.clientY,ne=ee-V.x,Ot=vt-V.y;V.x=ee,V.y=vt,Ft=!0,d&&$t.restart(!0),(ne||Ot)&&ie(ne,Ot)}},jt=function(Ut){V.event=Ut,z(V)},ge=function(Ut){V.event=Ut,G(V)},Be=function(Ut){return ct(Ut)||sa(Ut,h)&&K(V)};$t=V._dc=xn.delayedCall(f||.25,It).pause(),V.deltaX=V.deltaY=0,V._vx=Iu(0,50,!0),V._vy=Iu(0,50,!0),V.scrollX=R,V.scrollY=E,V.isDragging=V.isGesturing=V.isPressed=!1,Vg(this),V.enable=function(yt){return V.isEnabled||(Un(j?pt:a,"scroll",Lu),o.indexOf("scroll")>=0&&Un(j?pt:a,"scroll",Q,Pt,ut),o.indexOf("wheel")>=0&&Un(a,"wheel",lt,Pt,ut),(o.indexOf("touch")>=0&&kg||o.indexOf("pointer")>=0)&&(Un(a,Ci[0],fe,Pt,ut),Un(pt,Ci[2],N),Un(pt,Ci[3],N),ot&&Un(a,"click",at,!0,!0),K&&Un(a,"click",Be),Z&&Un(pt,"gesturestart",dt),P&&Un(pt,"gestureend",$),z&&Un(a,rr+"enter",jt),G&&Un(a,rr+"leave",ge),F&&Un(a,rr+"move",gt)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=Ft=Wt=!1,V._vx.reset(),V._vy.reset(),Y=R(),et=E(),yt&&yt.type&&fe(yt),bt&&bt(V)),V},V.disable=function(){V.isEnabled&&(ho.filter(function(yt){return yt!==V&&Ta(yt.target)}).length||In(j?pt:a,"scroll",Lu),V.isPressed&&(V._vx.reset(),V._vy.reset(),In(H?a:pt,Ci[1],Xt,!0)),In(j?pt:a,"scroll",Q,ut),In(a,"wheel",lt,ut),In(a,Ci[0],fe,ut),In(pt,Ci[2],N),In(pt,Ci[3],N),In(a,"click",at,!0),In(a,"click",Be),In(pt,"gesturestart",dt),In(pt,"gestureend",$),In(a,rr+"enter",jt),In(a,rr+"leave",ge),In(a,rr+"move",gt),V.isEnabled=V.isPressed=V.isDragging=!1,qt&&qt(V))},V.kill=V.revert=function(){V.disable();var yt=ho.indexOf(V);yt>=0&&ho.splice(yt,1),is===V&&(is=0)},ho.push(V),H&&Ta(a)&&(is=V),V.enable(_)},kE(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Je.version="3.15.1";Je.create=function(s){return new Je(s)};Je.register=Yg;Je.getAll=function(){return ho.slice()};Je.getById=function(s){return ho.filter(function(t){return t.vars.id===s})[0]};Gg()&&xn.registerPlugin(Je);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nt,so,pe,be,ri,Te,Df,xc,Wa,Ea,ca,Dl,En,Pc,Uu,Fn,Ap,Cp,ro,qg,Th,Kg,On,Nu,$g,Zg,ws,Ou,Lf,Mo,If,zs,Fu,Eh,Ll=1,bn=Date.now,wh=bn(),Si=0,ha=0,Rp=function(t,e,n){var i=ni(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Pp=function(t,e){return e&&(!ni(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},GE=function s(){return ha&&requestAnimationFrame(s)},Dp=function(){return Pc=1},Lp=function(){return Pc=0},Ui=function(t){return t},ua=function(t){return Math.round(t*1e5)/1e5||0},jg=function(){return typeof window<"u"},Jg=function(){return Nt||jg()&&(Nt=window.gsap)&&Nt.registerPlugin&&Nt},Er=function(t){return!!~Df.indexOf(t)},Qg=function(t){return(t==="Height"?If:pe["inner"+t])||ri["client"+t]||Te["client"+t]},t0=function(t){return Bs(t,"getBoundingClientRect")||(Er(t)?function(){return ic.width=pe.innerWidth,ic.height=If,ic}:function(){return ts(t)})},WE=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Bs(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Qg(r):t["client"+r])||0}},XE=function(t,e){return!e||~Vi.indexOf(t)?t0(t):function(){return ic}},Hi=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Bs(t,n))?o()-t0(t)()[r]:Er(t)?(ri[n]||Te[n])-Qg(i):t[n]-t["offset"+i])},Il=function(t,e){for(var n=0;n<ro.length;n+=3)(!e||~e.indexOf(ro[n+1]))&&t(ro[n],ro[n+1],ro[n+2])},ni=function(t){return typeof t=="string"},Cn=function(t){return typeof t=="function"},fa=function(t){return typeof t=="number"},or=function(t){return typeof t=="object"},ra=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},to=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},eo=Math.abs,e0="left",n0="top",Uf="right",Nf="bottom",_r="width",vr="height",wa="Right",ba="Left",Aa="Top",Ca="Bottom",nn="padding",_i="margin",zo="Width",Of="Height",on="px",vi=function(t){return pe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},YE=function(t){var e=vi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Ip=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ts=function(t,e){var n=e&&vi(t)[Uu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Nt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},yc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},i0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},qE=function(t){return function(e){return Nt.utils.snap(i0(t),e)}},Ff=function(t){var e=Nt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},KE=function(t){return function(e,n){return Ff(i0(t))(e,n.direction)}},Ul=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},pn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},fn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Nl=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Up={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ol={toggleActions:"play",anticipatePin:0},Mc={top:0,left:0,center:.5,bottom:1,right:1},Ql=function(t,e){if(ni(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Mc?Mc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fl=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,g=be.createElement("div"),_=Er(n)||Bs(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?Te:n.tagName==="IFRAME"?n.contentDocument.body:n,M=t.indexOf("start")!==-1,y=M?c:h,v="border-color:"+y+";font-size:"+d+";color:"+y+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===ln?Uf:Nf)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=M,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],tc(g,0,i,M),g},tc=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+zo]=1,r["border"+a+zo]=0,r[n.p]=e+"px",Nt.set(t,r)},de=[],Bu={},Xa,Np=function(){return bn()-Si>34&&(Xa||(Xa=requestAnimationFrame(ls)))},no=function(){(!On||!On.isPressed||On.startX>Te.clientWidth)&&(me.cache++,On?Xa||(Xa=requestAnimationFrame(ls)):ls(),Si||br("scrollStart"),Si=bn())},bh=function(){Zg=pe.innerWidth,$g=pe.innerHeight},da=function(t){me.cache++,(t===!0||!En&&!Kg&&!be.fullscreenElement&&!be.webkitFullscreenElement&&(!Nu||Zg!==pe.innerWidth||Math.abs(pe.innerHeight-$g)>pe.innerHeight*.25))&&xc.restart(!0)},wr={},$E=[],s0=function s(){return fn(ue,"scrollEnd",s)||fr(!0)},br=function(t){return wr[t]&&wr[t].map(function(e){return e()})||$E},ei=[],r0=function(t){for(var e=0;e<ei.length;e+=5)(!t||ei[e+4]&&ei[e+4].query===t)&&(ei[e].style.cssText=ei[e+1],ei[e].getBBox&&ei[e].setAttribute("transform",ei[e+2]||""),ei[e+3].uncache=1)},o0=function(){me.cache++,me.forEach(function(t){return Cn(t)&&(t.rec=t())})},Bf=function(t,e){var n;for(Fn=0;Fn<de.length;Fn++)n=de[Fn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));zs=!0,e&&r0(e),e||br("revert")},a0=function(t,e){me.cache++,(e||!Bn)&&me.forEach(function(n){return Cn(n)&&n.cacheID++&&(n.rec=0)}),ni(t)&&(Lf=t,pe.history.scrollRestoration!==t&&(pe.history.scrollRestoration=t))},Bn,xr=0,Op,ZE=function(){if(Op!==xr){var t=Op=xr;requestAnimationFrame(function(){return t===xr&&fr(!0)})}},l0=function(){Te.appendChild(Mo),If=!On&&Mo.offsetHeight||pe.innerHeight,Te.removeChild(Mo)},Fp=function(t){return Wa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},fr=function(t,e){if(ri=be.documentElement,Te=be.body,Df=[pe,be,ri,Te],Si&&!t&&!zs){pn(ue,"scrollEnd",s0);return}l0(),Bn=ue.isRefreshing=!0,zs||o0();var n=br("refreshInit");qg&&ue.sort(),e||Bf(),me.forEach(function(i){Cn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),de.slice(0).forEach(function(i){return i.refresh()}),zs=!1,de.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Fu=1,Fp(!0),de.forEach(function(i){var r=Hi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Fp(!1),Fu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),me.forEach(function(i){Cn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),a0(Lf,1),xc.pause(),xr++,Bn=2,ls(2),de.forEach(function(i){return Cn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Bn=ue.isRefreshing=!1,br("refresh")},zu=0,ec=1,Ra,ls=function(t){if(t===2||!Bn&&!zs){ue.isUpdating=!0,Ra&&Ra.update(0);var e=de.length,n=bn(),i=n-wh>=50,r=e&&de[0].scroll();if(ec=zu>r?-1:1,Bn||(zu=r),i&&(Si&&!Pc&&n-Si>200&&(Si=0,br("scrollEnd")),ca=wh,wh=n),ec<0){for(Fn=e;Fn-- >0;)de[Fn]&&de[Fn].update(0,i);ec=1}else for(Fn=0;Fn<e;Fn++)de[Fn]&&de[Fn].update(0,i);ue.isUpdating=!1}Xa=0},ku=[e0,n0,Nf,Uf,_i+Ca,_i+wa,_i+Aa,_i+ba,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],nc=ku.concat([_r,vr,"boxSizing","max"+zo,"max"+Of,"position",_i,nn,nn+Aa,nn+wa,nn+Ca,nn+ba]),jE=function(t,e,n){So(n);var i=t._gsap;if(i.spacerIsNative)So(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Ah=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=ku.length,o=e.style,a=t.style,l;r--;)l=ku[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Nf]=a[Uf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[_r]=yc(t,zn)+on,o[vr]=yc(t,ln)+on,o[nn]=a[_i]=a[n0]=a[e0]="0",So(i),a[_r]=a["max"+zo]=n[_r],a[vr]=a["max"+Of]=n[vr],a[nn]=n[nn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},JE=/([A-Z])/g,So=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Nt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(JE,"-$1").toLowerCase())}},Bl=function(t){for(var e=nc.length,n=t.style,i=[],r=0;r<e;r++)i.push(nc[r],n[nc[r]]);return i.t=t,i},QE=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},ic={left:0,top:0},Bp=function(t,e,n,i,r,o,a,l,c,h,d,f,u,g){Cn(t)&&(t=t(l)),ni(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Ql("0"+t.substr(3),n):0));var _=u?u.time():0,m,p,M;if(u&&u.seek(0),isNaN(t)||(t=+t),fa(t))u&&(t=Nt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),a&&tc(a,n,i,!0);else{Cn(e)&&(e=e(l));var y=(t||"0").split(" "),v,A,b,T;M=Wn(e,l)||Te,v=ts(M)||{},(!v||!v.left&&!v.top)&&vi(M).display==="none"&&(T=M.style.display,M.style.display="block",v=ts(M),T?M.style.display=T:M.style.removeProperty("display")),A=Ql(y[0],v[i.d]),b=Ql(y[1]||"0",n),t=v[i.p]-c[i.p]-h+A+r-b,a&&tc(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var C=t+n,S=o._isStart;m="scroll"+i.d2,tc(o,C,i,S&&C>20||!S&&(d?Math.max(Te[m],ri[m]):o.parentNode[m])<=C+1),d&&(c=ts(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+on))}return u&&M&&(m=ts(M),u.seek(f),p=ts(M),u._caScrollDist=m[i.p]-p[i.p],t=t/u._caScrollDist*f),u&&u.seek(_),u?t:Math.round(t)},tw=/(webkit|moz|length|cssText|inset)/i,zp=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===Te){t._stOrig=r.cssText,a=vi(t);for(o in a)!+o&&!tw.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Nt.core.getCache(t).uncache=1,e.appendChild(t)}},c0=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},zl=function(t,e,n){var i={};i[e.p]="+="+n,Nt.set(t,i)},kp=function(t,e){var n=Xs(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,g={};c=c||n();var _=c0(n,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){me.cache++,o.tween&&ls()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=Nt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},pn(t,"wheel",n.wheelHandler),ue.isTouch&&pn(t,"touchmove",n.wheelHandler),r},ue=(function(){function s(e,n){so||s.register(Nt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ou(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ha){this.update=this.refresh=this.kill=Ui;return}n=Ip(ni(n)||fa(n)||n.nodeType?{trigger:n}:n,Ol);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,g=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,p=r.onScrubComplete,M=r.onSnapComplete,y=r.once,v=r.snap,A=r.pinReparent,b=r.pinSpacer,T=r.containerAnimation,C=r.fastScrollEnd,S=r.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?zn:ln,D=!d&&d!==0,I=Wn(n.scroller||pe),O=Nt.core.getCache(I),z=Er(I),G=("pinType"in n?n.pinType:Bs(I,"pinType")||z&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],W=D&&n.toggleActions.split(" "),H="markers"in n?n.markers:Ol.markers,Z=z?0:parseFloat(vi(I)["border"+x.p2+zo])||0,P=this,nt=n.onRefreshInit&&function(){return n.onRefreshInit(P)},bt=WE(I,z,x),qt=XE(I,z),K=0,st=0,ut=0,ot=Xs(I,x),Rt,Lt,Kt,$t,Wt,Ft,U,re,zt,V,Tt,se,Pt,R,E,Y,et,tt,j,pt,ft,mt,te,at,ct,It,kt,Et,ie,Xt,fe,N,dt,$,Q,lt,gt,jt,ge;if(P._startClamp=P._endClamp=!1,P._dir=x,m*=45,P.scroller=I,P.scroll=T?T.time.bind(T):ot,$t=ot(),zs&&ot.rec==null&&(ot.rec=$t),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(qg=1,n.refreshPriority===-9999&&(Ra=P)),O.tweenScroll=O.tweenScroll||{top:kp(I,ln),left:kp(I,zn)},P.tweenTo=Rt=O.tweenScroll[x.p],P.scrubDuration=function(vt){dt=fa(vt)&&vt,dt?N?N.duration(vt):N=Nt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:dt,paused:!0,onComplete:function(){return p&&p(P)}}):(N&&N.progress(1).kill(),N=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),Xt=0,l||(l=i.vars.id)),v&&((!or(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Te.style&&Nt.set(z?[Te,ri]:I,{scrollBehavior:"auto"}),me.forEach(function(vt){return Cn(vt)&&vt.target===(z?be.scrollingElement||ri:I)&&(vt.smooth=!1)}),Kt=Cn(v.snapTo)?v.snapTo:v.snapTo==="labels"?qE(i):v.snapTo==="labelsDirectional"?KE(i):v.directional!==!1?function(vt,ne){return Ff(v.snapTo)(vt,bn()-st<500?0:ne.direction)}:Nt.utils.snap(v.snapTo),$=v.duration||{min:.1,max:2},$=or($)?Ea($.min,$.max):Ea($,$),Q=Nt.delayedCall(v.delay||dt/2||.1,function(){var vt=ot(),ne=bn()-st<500,Ot=Rt.tween;if((ne||Math.abs(P.getVelocity())<10)&&!Ot&&!Pc&&K!==vt){var Yt=(vt-Ft)/R,Ne=i&&!D?i.totalProgress():Yt,le=ne?0:(Ne-fe)/(bn()-ca)*1e3||0,Ce=Nt.utils.clamp(-Yt,1-Yt,eo(le/2)*le/.185),Ze=Yt+(v.inertia===!1?0:Ce),J,it,xt=v,Bt=xt.onStart,Dt=xt.onInterrupt,Jt=xt.onComplete;if(J=Kt(Ze,P),fa(J)||(J=Ze),it=Math.max(0,Math.round(Ft+J*R)),vt<=U&&vt>=Ft&&it!==vt){if(Ot&&!Ot._initted&&Ot.data<=eo(it-vt))return;v.inertia===!1&&(Ce=J-Yt),Rt(it,{duration:$(eo(Math.max(eo(Ze-Ne),eo(J-Ne))*.185/le/.05||0)),ease:v.ease||"power3",data:eo(it-vt),onInterrupt:function(){return Q.restart(!0)&&Dt&&to(P,Dt)},onComplete:function(){P.update(),K=ot(),i&&!D&&(N?N.resetTo("totalProgress",J,i._tTime/i._tDur):i.progress(J)),Xt=fe=i&&!D?i.totalProgress():P.progress,M&&M(P),Jt&&to(P,Jt)}},vt,Ce*R,it-vt-Ce*R),Bt&&to(P,Bt,Rt.tween)}}else P.isActive&&K!==vt&&Q.restart(!0)}).pause()),l&&(Bu[l]=P),f=P.trigger=Wn(f||u!==!0&&u),ge=f&&f._gsap&&f._gsap.stRevert,ge&&(ge=ge(P)),u=u===!0?f:Wn(u),ni(a)&&(a={targets:f,className:a}),u&&(g===!1||g===_i||(g=!g&&u.parentNode&&u.parentNode.style&&vi(u.parentNode).display==="flex"?!1:nn),P.pin=u,Lt=Nt.core.getCache(u),Lt.spacer?E=Lt.pinState:(b&&(b=Wn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Lt.spacerIsNative=!!b,b&&(Lt.spacerState=Bl(b))),Lt.spacer=tt=b||be.createElement("div"),tt.classList.add("pin-spacer"),l&&tt.classList.add("pin-spacer-"+l),Lt.pinState=E=Bl(u)),n.force3D!==!1&&Nt.set(u,{force3D:!0}),P.spacer=tt=Lt.spacer,ie=vi(u),at=ie[g+x.os2],pt=Nt.getProperty(u),ft=Nt.quickSetter(u,x.a,on),Ah(u,tt,ie),et=Bl(u)),H){se=or(H)?Ip(H,Up):Up,V=Fl("scroller-start",l,I,x,se,0),Tt=Fl("scroller-end",l,I,x,se,0,V),j=V["offset"+x.op.d2];var Be=Wn(Bs(I,"content")||I);re=this.markerStart=Fl("start",l,Be,x,se,j,0,T),zt=this.markerEnd=Fl("end",l,Be,x,se,j,0,T),T&&(jt=Nt.quickSetter([re,zt],x.a,on)),!G&&!(Vi.length&&Bs(I,"fixedMarkers")===!0)&&(YE(z?Te:I),Nt.set([V,Tt],{force3D:!0}),It=Nt.quickSetter(V,x.a,on),Et=Nt.quickSetter(Tt,x.a,on))}if(T){var yt=T.vars.onUpdate,Ut=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){P.update(0,0,1),yt&&yt.apply(T,Ut||[])})}if(P.previous=function(){return de[de.indexOf(P)-1]},P.next=function(){return de[de.indexOf(P)+1]},P.revert=function(vt,ne){if(!ne)return P.kill(!0);var Ot=vt!==!1||!P.enabled,Yt=En;Ot!==P.isReverted&&(Ot&&(lt=Math.max(ot(),P.scroll.rec||0),ut=P.progress,gt=i&&i.progress()),re&&[re,zt,V,Tt].forEach(function(Ne){return Ne.style.display=Ot?"none":"block"}),Ot&&(En=P,P.update(Ot)),u&&(!A||!P.isActive)&&(Ot?jE(u,tt,E):Ah(u,tt,vi(u),ct)),Ot||P.update(Ot),En=Yt,P.isReverted=Ot)},P.refresh=function(vt,ne,Ot,Yt){if(!((En||!P.enabled)&&!ne)){if(u&&vt&&Si){pn(s,"scrollEnd",s0);return}!Bn&&nt&&nt(P),En=P,Rt.tween&&!Ot&&(Rt.tween.kill(),Rt.tween=0),N&&N.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(oe){return oe.vars.immediateRender&&oe.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var Ne=bt(),le=qt(),Ce=T?T.duration():Hi(I,x),Ze=R<=.01||!R,J=0,it=Yt||0,xt=or(Ot)?Ot.end:n.end,Bt=n.endTrigger||f,Dt=or(Ot)?Ot.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),Jt=P.pinnedContainer=n.pinnedContainer&&Wn(n.pinnedContainer,P),Oe=f&&Math.max(0,de.indexOf(P))||0,ve=Oe,we,w,k,q,X,B,rt,_t,At,wt,Vt,Qt,Ht;for(H&&or(Ot)&&(Qt=Nt.getProperty(V,x.p),Ht=Nt.getProperty(Tt,x.p));ve-- >0;)B=de[ve],B.end||B.refresh(0,1)||(En=P),rt=B.pin,rt&&(rt===f||rt===u||rt===Jt)&&!B.isReverted&&(wt||(wt=[]),wt.unshift(B),B.revert(!0,!0)),B!==de[ve]&&(Oe--,ve--);for(Cn(Dt)&&(Dt=Dt(P)),Dt=Rp(Dt,"start",P),Ft=Bp(Dt,f,Ne,x,ot(),re,V,P,le,Z,G,Ce,T,P._startClamp&&"_startClamp")||(u?-.001:0),Cn(xt)&&(xt=xt(P)),ni(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(ni(Dt)?Dt.split(" ")[0]:"")+xt:(J=Ql(xt.substr(2),Ne),xt=ni(Dt)?Dt:(T?Nt.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,Ft):Ft)+J,Bt=f)),xt=Rp(xt,"end",P),U=Math.max(Ft,Bp(xt||(Bt?"100% 0":Ce),Bt,Ne,x,ot()+J,zt,Tt,P,le,Z,G,Ce,T,P._endClamp&&"_endClamp"))||-.001,J=0,ve=Oe;ve--;)B=de[ve]||{},rt=B.pin,rt&&B.start-B._pinPush<=Ft&&!T&&B.end>0&&(we=B.end-(P._startClamp?Math.max(0,B.start):B.start),(rt===f&&B.start-B._pinPush<Ft||rt===Jt)&&isNaN(Dt)&&(J+=we*(1-B.progress)),rt===u&&(it+=we));if(Ft+=J,U+=J,P._startClamp&&(P._startClamp+=J),P._endClamp&&!Bn&&(P._endClamp=U||-.001,U=Math.min(U,Hi(I,x))),R=U-Ft||(Ft-=.01)&&.001,Ze&&(ut=Nt.utils.clamp(0,1,Nt.utils.normalize(Ft,U,lt))),P._pinPush=it,re&&J&&(we={},we[x.a]="+="+J,Jt&&(we[x.p]="-="+ot()),Nt.set([re,zt],we)),u&&!(Fu&&P.end>=Hi(I,x)))we=vi(u),q=x===ln,k=ot(),mt=parseFloat(pt(x.a))+it,!Ce&&U>1&&(Vt=(z?be.scrollingElement||ri:I).style,Vt={style:Vt,value:Vt["overflow"+x.a.toUpperCase()]},z&&vi(Te)["overflow"+x.a.toUpperCase()]!=="scroll"&&(Vt.style["overflow"+x.a.toUpperCase()]="scroll")),Ah(u,tt,we),et=Bl(u),w=ts(u,!0),_t=G&&Xs(I,q?zn:ln)(),g?(ct=[g+x.os2,R+it+on],ct.t=tt,ve=g===nn?yc(u,x)+R+it:0,ve&&(ct.push(x.d,ve+on),tt.style.flexBasis!=="auto"&&(tt.style.flexBasis=ve+on)),So(ct),Jt&&de.forEach(function(oe){oe.pin===Jt&&oe.vars.pinSpacing!==!1&&(oe._subPinOffset=!0)}),G&&ot(lt)):(ve=yc(u,x),ve&&tt.style.flexBasis!=="auto"&&(tt.style.flexBasis=ve+on)),G&&(X={top:w.top+(q?k-Ft:_t)+on,left:w.left+(q?_t:k-Ft)+on,boxSizing:"border-box",position:"fixed"},X[_r]=X["max"+zo]=Math.ceil(w.width)+on,X[vr]=X["max"+Of]=Math.ceil(w.height)+on,X[_i]=X[_i+Aa]=X[_i+wa]=X[_i+Ca]=X[_i+ba]="0",X[nn]=we[nn],X[nn+Aa]=we[nn+Aa],X[nn+wa]=we[nn+wa],X[nn+Ca]=we[nn+Ca],X[nn+ba]=we[nn+ba],Y=QE(E,X,A),Bn&&ot(0)),i?(At=i._initted,Th(1),i.render(i.duration(),!0,!0),te=pt(x.a)-mt+R+it,kt=Math.abs(R-te)>1,G&&kt&&Y.splice(Y.length-2,2),i.render(0,!0,!0),At||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Th(0)):te=R,Vt&&(Vt.value?Vt.style["overflow"+x.a.toUpperCase()]=Vt.value:Vt.style.removeProperty("overflow-"+x.a));else if(f&&ot()&&!T)for(w=f.parentNode;w&&w!==Te;)w._pinOffset&&(Ft-=w._pinOffset,U-=w._pinOffset),w=w.parentNode;wt&&wt.forEach(function(oe){return oe.revert(!1,!0)}),P.start=Ft,P.end=U,$t=Wt=Bn?lt:ot(),!T&&!Bn&&!zs&&($t<lt&&ot(lt),P.scroll.rec=0),P.revert(!1,!0),st=bn(),Q&&(K=-1,Q.restart(!0)),En=0,i&&D&&(i._initted||gt)&&i.progress()!==gt&&i.progress(gt||0,!0).render(i.time(),!0,!0),(Ze||ut!==P.progress||T||_||i&&!i._initted)&&(i&&!D&&(i._initted||ut||i.vars.immediateRender!==!1)&&i.totalProgress(T&&Ft<-.001&&!ut?Nt.utils.normalize(Ft,U,0):ut,!0),P.progress=Ze||($t-Ft)/R===ut?0:ut),u&&g&&(tt._pinOffset=Math.round(P.progress*te)),N&&N.invalidate(),isNaN(Qt)||(Qt-=Nt.getProperty(V,x.p),Ht-=Nt.getProperty(Tt,x.p),zl(V,x,Qt),zl(re,x,Qt-(Yt||0)),zl(Tt,x,Ht),zl(zt,x,Ht-(Yt||0))),Ze&&!Bn&&P.update(),h&&!Bn&&!Pt&&(Pt=!0,h(P),Pt=!1)}},P.getVelocity=function(){return(ot()-Wt)/(bn()-ca)*1e3||0},P.endAnimation=function(){ra(P.callbackAnimation),i&&(N?N.progress(1):i.paused()?D||ra(i,P.direction<0,1):ra(i,i.reversed()))},P.labelToScroll=function(vt){return i&&i.labels&&(Ft||P.refresh()||Ft)+i.labels[vt]/i.duration()*R||0},P.getTrailing=function(vt){var ne=de.indexOf(P),Ot=P.direction>0?de.slice(0,ne).reverse():de.slice(ne+1);return(ni(vt)?Ot.filter(function(Yt){return Yt.vars.preventOverlaps===vt}):Ot).filter(function(Yt){return P.direction>0?Yt.end<=Ft:Yt.start>=U})},P.update=function(vt,ne,Ot){if(!(T&&!Ot&&!vt)){var Yt=Bn===!0?lt:P.scroll(),Ne=vt?0:(Yt-Ft)/R,le=Ne<0?0:Ne>1?1:Ne||0,Ce=P.progress,Ze,J,it,xt,Bt,Dt,Jt,Oe;if(ne&&(Wt=$t,$t=T?ot():Yt,v&&(fe=Xt,Xt=i&&!D?i.totalProgress():le)),m&&u&&!En&&!Ll&&Si&&(!le&&Ft<Yt+(Yt-Wt)/(bn()-ca)*m?le=1e-4:le===1&&U>Yt+(Yt-Wt)/(bn()-ca)*m&&(le=.9999)),le!==Ce&&P.enabled){if(Ze=P.isActive=!!le&&le<1,J=!!Ce&&Ce<1,Dt=Ze!==J,Bt=Dt||!!le!=!!Ce,P.direction=le>Ce?1:-1,P.progress=le,Bt&&!En&&(it=le&&!Ce?0:le===1?1:Ce===1?2:3,D&&(xt=!Dt&&W[it+1]!=="none"&&W[it+1]||W[it],Oe=i&&(xt==="complete"||xt==="reset"||xt in i))),S&&(Dt||Oe)&&(Oe||d||!i)&&(Cn(S)?S(P):P.getTrailing(S).forEach(function(k){return k.endAnimation()})),D||(N&&!En&&!Ll?(N._dp._time-N._start!==N._time&&N.render(N._dp._time-N._start),N.resetTo?N.resetTo("totalProgress",le,i._tTime/i._tDur):(N.vars.totalProgress=le,N.invalidate().restart())):i&&i.totalProgress(le,!!(En&&(st||vt)))),u){if(vt&&g&&(tt.style[g+x.os2]=at),!G)ft(ua(mt+te*le));else if(Bt){if(Jt=!vt&&le>Ce&&U+1>Yt&&Yt+1>=Hi(I,x),A)if(!vt&&(Ze||Jt)){var ve=ts(u,!0),we=Yt-Ft;zp(u,Te,ve.top+(x===ln?we:0)+on,ve.left+(x===ln?0:we)+on)}else zp(u,tt);So(Ze||Jt?Y:et),kt&&le<1&&Ze||ft(mt+(le===1&&!Jt?te:0))}}v&&!Rt.tween&&!En&&!Ll&&Q.restart(!0),a&&(Dt||y&&le&&(le<1||!Eh))&&Wa(a.targets).forEach(function(k){return k.classList[Ze||y?"add":"remove"](a.className)}),o&&!D&&!vt&&o(P),Bt&&!En?(D&&(Oe&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),o&&o(P)),(Dt||!Eh)&&(c&&Dt&&to(P,c),F[it]&&to(P,F[it]),y&&(le===1?P.kill(!1,1):F[it]=0),Dt||(it=le===1?1:3,F[it]&&to(P,F[it]))),C&&!Ze&&Math.abs(P.getVelocity())>(fa(C)?C:2500)&&(ra(P.callbackAnimation),N?N.progress(1):ra(i,xt==="reverse"?1:!le,1))):D&&o&&!En&&o(P)}if(Et){var w=T?Yt/T.duration()*(T._caScrollDist||0):Yt;It(w+(V._isFlipped?1:0)),Et(w)}jt&&jt(-Yt/T.duration()*(T._caScrollDist||0))}},P.enable=function(vt,ne){P.enabled||(P.enabled=!0,pn(I,"resize",da),z||pn(I,"scroll",no),nt&&pn(s,"refreshInit",nt),vt!==!1&&(P.progress=ut=0,$t=Wt=K=ot()),ne!==!1&&P.refresh())},P.getTween=function(vt){return vt&&Rt?Rt.tween:N},P.setPositions=function(vt,ne,Ot,Yt){if(T){var Ne=T.scrollTrigger,le=T.duration(),Ce=Ne.end-Ne.start;vt=Ne.start+Ce*vt/le,ne=Ne.start+Ce*ne/le}P.refresh(!1,!1,{start:Pp(vt,Ot&&!!P._startClamp),end:Pp(ne,Ot&&!!P._endClamp)},Yt),P.update()},P.adjustPinSpacing=function(vt){if(ct&&vt){var ne=ct.indexOf(x.d)+1;ct[ne]=parseFloat(ct[ne])+vt+on,ct[1]=parseFloat(ct[1])+vt+on,So(ct)}},P.disable=function(vt,ne){if(vt!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ne||N&&N.pause(),lt=0,Lt&&(Lt.uncache=1),nt&&fn(s,"refreshInit",nt),Q&&(Q.pause(),Rt.tween&&Rt.tween.kill()&&(Rt.tween=0)),!z)){for(var Ot=de.length;Ot--;)if(de[Ot].scroller===I&&de[Ot]!==P)return;fn(I,"resize",da),z||fn(I,"scroll",no)}},P.kill=function(vt,ne){P.disable(vt,ne),N&&!ne&&N.kill(),l&&delete Bu[l];var Ot=de.indexOf(P);Ot>=0&&de.splice(Ot,1),Ot===Fn&&ec>0&&Fn--,Ot=0,de.forEach(function(Yt){return Yt.scroller===P.scroller&&(Ot=1)}),Ot||Bn||zs||(P.scroll.rec=0),i&&(i.scrollTrigger=null,vt&&i.revert({kill:!1}),ne||i.kill()),re&&[re,zt,V,Tt].forEach(function(Yt){return Yt.parentNode&&Yt.parentNode.removeChild(Yt)}),Ra===P&&(Ra=0),u&&(Lt&&(Lt.uncache=1),Ot=0,de.forEach(function(Yt){return Yt.pin===u&&Ot++}),Ot||(Lt.spacer=0)),n.onKill&&n.onKill(P)},de.push(P),P.enable(!1,!1),ge&&ge(P),i&&i.add&&!R){var ee=P.update;P.update=function(){P.update=ee,me.cache++,Ft||U||P.refresh()},Nt.delayedCall(.01,P.update),R=.01,Ft=U=0}else P.refresh();u&&ZE()},s.register=function(n){return so||(Nt=n||Jg(),jg()&&window.document&&s.enable(),so=ha),so},s.defaults=function(n){if(n)for(var i in n)Ol[i]=n[i];return Ol},s.disable=function(n,i){ha=0,de.forEach(function(o){return o[i?"kill":"disable"](n)}),fn(pe,"wheel",no),fn(be,"scroll",no),clearInterval(Dl),fn(be,"touchcancel",Ui),fn(Te,"touchstart",Ui),Ul(fn,be,"pointerdown,touchstart,mousedown",Dp),Ul(fn,be,"pointerup,touchend,mouseup",Lp),xc.kill(),Il(fn);for(var r=0;r<me.length;r+=3)Nl(fn,me[r],me[r+1]),Nl(fn,me[r],me[r+2])},s.enable=function(){if(pe=window,be=document,ri=be.documentElement,Te=be.body,Nt){if(Wa=Nt.utils.toArray,Ea=Nt.utils.clamp,Ou=Nt.core.context||Ui,Th=Nt.core.suppressOverwrites||Ui,Lf=pe.history.scrollRestoration||"auto",zu=pe.pageYOffset||0,Nt.core.globals("ScrollTrigger",s),Te){ha=1,Mo=document.createElement("div"),Mo.style.height="100vh",Mo.style.position="absolute",l0(),GE(),Je.register(Nt),s.isTouch=Je.isTouch,ws=Je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Nu=Je.isTouch===1,pn(pe,"wheel",no),Df=[pe,be,ri,Te],Nt.matchMedia?(s.matchMedia=function(h){var d=Nt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Nt.addEventListener("matchMediaInit",function(){o0(),Bf()}),Nt.addEventListener("matchMediaRevert",function(){return r0()}),Nt.addEventListener("matchMedia",function(){fr(0,1),br("matchMedia")}),Nt.matchMedia().add("(orientation: portrait)",function(){return bh(),bh})):console.warn("Requires GSAP 3.11.0 or later"),bh(),pn(be,"scroll",no);var n=Te.hasAttribute("style"),i=Te.style,r=i.borderTopStyle,o=Nt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=ts(Te),ln.m=Math.round(a.top+ln.sc())||0,zn.m=Math.round(a.left+zn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Te.setAttribute("style",""),Te.removeAttribute("style")),Dl=setInterval(Np,250),Nt.delayedCall(.5,function(){return Ll=0}),pn(be,"touchcancel",Ui),pn(Te,"touchstart",Ui),Ul(pn,be,"pointerdown,touchstart,mousedown",Dp),Ul(pn,be,"pointerup,touchend,mouseup",Lp),Uu=Nt.utils.checkPrefix("transform"),nc.push(Uu),so=bn(),xc=Nt.delayedCall(.2,fr).pause(),ro=[be,"visibilitychange",function(){var h=pe.innerWidth,d=pe.innerHeight;be.hidden?(Ap=h,Cp=d):(Ap!==h||Cp!==d)&&da()},be,"DOMContentLoaded",fr,pe,"load",fr,pe,"resize",da],Il(pn),de.forEach(function(h){return h.enable(0,1)}),l=0;l<me.length;l+=3)Nl(fn,me[l],me[l+1]),Nl(fn,me[l],me[l+2])}else if(be){var c=function h(){s.enable(),be.removeEventListener("DOMContentLoaded",h)};be.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Eh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Dl)||(Dl=i)&&setInterval(Np,i),"ignoreMobileResize"in n&&(Nu=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Il(fn)||Il(pn,n.autoRefreshEvents||"none"),Kg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Wn(n),o=me.indexOf(r),a=Er(r);~o&&me.splice(o,a?6:2),i&&(a?Vi.unshift(pe,i,Te,i,ri,i):Vi.unshift(r,i))},s.clearMatchMedia=function(n){de.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(ni(n)?Wn(n):n).getBoundingClientRect(),a=o[r?_r:vr]*i||0;return r?o.right-a>0&&o.left+a<pe.innerWidth:o.bottom-a>0&&o.top+a<pe.innerHeight},s.positionInViewport=function(n,i,r){ni(n)&&(n=Wn(n));var o=n.getBoundingClientRect(),a=o[r?_r:vr],l=i==null?a/2:i in Mc?Mc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/pe.innerWidth:(o.top+l)/pe.innerHeight},s.killAll=function(n){if(de.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=wr.killAll||[];wr={},i.forEach(function(r){return r()})}},s})();ue.version="3.15.1";ue.saveStyles=function(s){return s?Wa(s).forEach(function(t){if(t&&t.style){var e=ei.indexOf(t);e>=0&&ei.splice(e,5),ei.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Nt.core.getCache(t),Ou())}}):ei};ue.revert=function(s,t){return Bf(!s,t)};ue.create=function(s,t){return new ue(s,t)};ue.refresh=function(s){return s?da(!0):(so||ue.register())&&fr(!0)};ue.update=function(s){return++me.cache&&ls(s===!0?2:0)};ue.clearScrollMemory=a0;ue.maxScroll=function(s,t){return Hi(s,t?zn:ln)};ue.getScrollFunc=function(s,t){return Xs(Wn(s),t?zn:ln)};ue.getById=function(s){return Bu[s]};ue.getAll=function(){return de.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ue.isScrolling=function(){return!!Si};ue.snapDirectional=Ff;ue.addEventListener=function(s,t){var e=wr[s]||(wr[s]=[]);~e.indexOf(t)||e.push(t)};ue.removeEventListener=function(s,t){var e=wr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ue.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var d=[],f=[],u=Nt.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(g){d.length||u.restart(!0),d.push(g.trigger),f.push(g),r<=d.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Cn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Cn(r)&&(r=r(),pn(ue,"refresh",function(){return r=t.batchMax()})),Wa(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ue.create(c))}),e};var Hp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Ch=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Je.isTouch?" pinch-zoom":""):"none",t===ri&&s(Te,e)},kl={auto:1,scroll:1},ew=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Nt.core.getCache(r),a=bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Te&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(kl[(l=vi(r)).overflowY]||kl[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Er(r)&&(kl[(l=vi(r)).overflowY]||kl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},h0=function(t,e,n,i){return Je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&ew,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&pn(be,Je.eventTypes[0],Gp,!1,!0)},onDisable:function(){return fn(be,Je.eventTypes[0],Gp,!0)}})},nw=/(input|label|select|textarea)/i,Vp,Gp=function(t){var e=nw.test(t.target.tagName);(e||Vp)&&(t._gsapAllow=!0,Vp=e)},iw=function(t){or(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=Wn(t.target)||ri,h=Nt.core.globals().ScrollSmoother,d=h&&h.get(),f=ws&&(t.content&&Wn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=Xs(c,ln),g=Xs(c,zn),_=1,m=(Je.isTouch&&pe.visualViewport?pe.visualViewport.scale*pe.visualViewport.width:pe.outerWidth)/pe.innerWidth,p=0,M=Cn(i)?function(){return i(a)}:function(){return i||2.8},y,v,A=h0(c,t.type,!0,r),b=function(){return v=!1},T=Ui,C=Ui,S=function(){l=Hi(c,ln),C=Ea(ws?1:0,l),n&&(T=Ea(0,Hi(c,zn))),y=xr},x=function(){f._gsap.y=ua(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(v){requestAnimationFrame(b);var H=ua(a.deltaY/2),Z=C(u.v-H);if(f&&Z!==u.v+u.offset){u.offset=Z-u.v;var P=ua((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",u.cacheID=me.cache,ls()}return!0}u.offset&&x(),v=!0},I,O,z,G,F=function(){S(),I.isActive()&&I.vars.scrollY>l&&(u()>l?I.progress(1)&&u(l):I.resetTo("scrollY",l))};return f&&Nt.set(f,{y:"+=0"}),t.ignoreCheck=function(W){return ws&&W.type==="touchmove"&&D()||_>1.05&&W.type!=="touchstart"||a.isGesturing||W.touches&&W.touches.length>1},t.onPress=function(){v=!1;var W=_;_=ua((pe.visualViewport&&pe.visualViewport.scale||1)/m),I.pause(),W!==_&&Ch(c,_>1.01?!0:n?!1:"x"),O=g(),z=u(),S(),y=xr},t.onRelease=t.onGestureStart=function(W,H){if(u.offset&&x(),!H)G.restart(!0);else{me.cache++;var Z=M(),P,nt;n&&(P=g(),nt=P+Z*.05*-W.velocityX/.227,Z*=Hp(g,P,nt,Hi(c,zn)),I.vars.scrollX=T(nt)),P=u(),nt=P+Z*.05*-W.velocityY/.227,Z*=Hp(u,P,nt,Hi(c,ln)),I.vars.scrollY=C(nt),I.invalidate().duration(Z).play(.01),(ws&&I.vars.scrollY>=l||P>=l-1)&&Nt.to({},{onUpdate:F,duration:Z})}o&&o(W)},t.onWheel=function(){I._ts&&I.pause(),bn()-p>1e3&&(y=0,p=bn())},t.onChange=function(W,H,Z,P,nt){if(xr!==y&&S(),H&&n&&g(T(P[2]===H?O+(W.startX-W.x):g()+H-P[1])),Z){u.offset&&x();var bt=nt[2]===Z,qt=bt?z+W.startY-W.y:u()+Z-nt[1],K=C(qt);bt&&qt!==K&&(z+=K-qt),u(K)}(Z||H)&&ls()},t.onEnable=function(){Ch(c,n?!1:"x"),ue.addEventListener("refresh",F),pn(pe,"resize",F),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){Ch(c,!0),fn(pe,"resize",F),ue.removeEventListener("refresh",F),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new Je(t),a.iOS=ws,ws&&!u()&&u(1),ws&&Nt.ticker.add(Ui),G=a._dc,I=Nt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:c0(u,u(),function(){return I.pause()})},onUpdate:ls,onComplete:G.vars.onComplete}),a};ue.sort=function(s){if(Cn(s))return de.sort(s);var t=pe.pageYOffset||0;return ue.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+pe.innerHeight}),de.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ue.observe=function(s){return new Je(s)};ue.normalizeScroll=function(s){if(typeof s>"u")return On;if(s===!0&&On)return On.enable();if(s===!1){On&&On.kill(),On=s;return}var t=s instanceof Je?s:iw(s);return On&&On.target===t.target&&On.kill(),Er(t.target)&&(On=t),t};ue.core={_getVelocityProp:Iu,_inputObserver:h0,_scrollers:me,_proxies:Vi,bridge:{ss:function(){Si||br("scrollStart"),Si=bn()},ref:function(){return En}}};Jg()&&Nt.registerPlugin(ue);wn.registerPlugin(ue);wn.defaults({ease:"power3.out",duration:.85});function sw(s){if(s.dataset.motionSplit==="true")return;const t=s.textContent||"",e=t.split(/(\s+)/);s.textContent="",s.setAttribute("aria-label",t.trim()),e.forEach(n=>{if(!n.trim()){s.appendChild(document.createTextNode(n));return}const i=document.createElement("span"),r=document.createElement("span");i.className="motion-word-mask",i.setAttribute("aria-hidden","true"),r.className="motion-word",r.textContent=n,i.appendChild(r),s.appendChild(i)}),s.dataset.motionSplit="true"}class rw{constructor({onScroll:t}={}){this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.onScroll=t||(()=>{}),this.lenis=null,this.reduceMotion?(this._nativeScroll=()=>this.onScroll(),window.addEventListener("scroll",this._nativeScroll,{passive:!0})):(this.lenis=new xT({lerp:.085,smoothWheel:!0,wheelMultiplier:.92,anchors:!1}),this.lenis.on("scroll",()=>{ue.update(),this.onScroll()}),this._tickerCb=e=>{this.lenis&&this.lenis.raf(e*1e3)},wn.ticker.add(this._tickerCb),wn.ticker.lagSmoothing(0)),this._initReveals(),this._initMagnetic(),this._initCursor(),this._initPortraitTilt(),window.addEventListener("load",()=>ue.refresh())}_initReveals(){if(document.querySelectorAll("[data-hero-words]").forEach(n=>sw(n)),this.reduceMotion){wn.set("[data-hero-item], .motion-word",{autoAlpha:1,clearProps:"all"});return}wn.timeline({delay:.15}).fromTo(".sw-hero-eyebrow",{y:18,autoAlpha:0},{y:0,autoAlpha:1,duration:.75,ease:"power3.out"}).fromTo(".sw-hero-title .motion-word",{yPercent:112,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.9,ease:"power4.out",stagger:.045},"-=0.45").fromTo(".sw-hero-lead",{y:18,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,ease:"power3.out"},"-=0.5").fromTo(".sw-hero-actions .btn-action",{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.65,stagger:.08,ease:"power3.out"},"-=0.5"),wn.utils.toArray("[data-image-reveal]").forEach(n=>{const i=n.querySelector("img");i&&wn.fromTo(i,{scale:1.07,opacity:.72},{scale:1,opacity:1,duration:1.05,ease:"power3.out",scrollTrigger:{trigger:n,start:"top 86%",once:!0}})})}_initMagnetic(){this.reduceMotion||window.matchMedia("(pointer: coarse)").matches||document.querySelectorAll("[data-magnetic]").forEach(t=>{const e=Number(t.dataset.magnetic||.16),n=wn.quickTo(t,"x",{duration:.42,ease:"power3.out"}),i=wn.quickTo(t,"y",{duration:.42,ease:"power3.out"});t.addEventListener("pointermove",r=>{const o=t.getBoundingClientRect();n((r.clientX-o.left-o.width/2)*e),i((r.clientY-o.top-o.height/2)*e)}),t.addEventListener("pointerleave",()=>{n(0),i(0)})})}_initCursor(){if(this.reduceMotion||window.matchMedia("(pointer: coarse)").matches)return;const t=document.getElementById("gold-cursor");if(!t)return;const e=wn.quickTo(t,"x",{duration:.28,ease:"power3.out"}),n=wn.quickTo(t,"y",{duration:.28,ease:"power3.out"});window.addEventListener("pointermove",i=>{e(i.clientX),n(i.clientY),t.style.opacity="1"},{passive:!0}),document.addEventListener("pointerleave",()=>{t.style.opacity="0"}),document.querySelectorAll("a, button, input, .gallery-card, .lixi-chip").forEach(i=>{i.addEventListener("pointerenter",()=>t.classList.add("is-active")),i.addEventListener("pointerleave",()=>t.classList.remove("is-active"))})}_initPortraitTilt(){if(this.reduceMotion||window.matchMedia("(pointer: coarse)").matches)return;const t=document.querySelector("[data-tilt-card]");if(!t)return;const e=wn.quickTo(t,"rotateX",{duration:.5,ease:"power3.out"}),n=wn.quickTo(t,"rotateY",{duration:.5,ease:"power3.out"});t.addEventListener("pointermove",i=>{const r=t.getBoundingClientRect(),o=(i.clientX-r.left)/r.width-.5,a=(i.clientY-r.top)/r.height-.5;n(o*7),e(-a*5.5)}),t.addEventListener("pointerleave",()=>{e(0),n(0)})}scrollTo(t,e=!1){this.lenis&&!e?this.lenis.scrollTo(t,{duration:1.15,easing:n=>1-Math.pow(1-n,3.2)}):window.scrollTo({top:t,behavior:e?"auto":"smooth"})}stop(){this.lenis&&this.lenis.stop()}start(){this.lenis&&this.lenis.start()}dispose(){this._tickerCb&&wn.ticker.remove(this._tickerCb),this._nativeScroll&&window.removeEventListener("scroll",this._nativeScroll),this.lenis&&this.lenis.destroy(),ue.getAll().forEach(t=>t.kill())}}function Wp(s){const t=s.trim().replace(",","."),e=t.split(":").map(Number);return e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*60+e[1]:Number(t)||0}function ow(s){const t=s.replace(/\r/g,"").split(`
`),e=[];for(let n=0;n<t.length;n++)if(t[n].includes("-->")){const[i,r]=t[n].split("-->"),o=Wp(i),a=Wp(r.trim().split(" ")[0]),l=[];for(n++;n<t.length&&t[n].trim()!=="";)l.push(t[n].trim()),n++;const c=l.join(" ").replace(/<[^>]+>/g,"");c&&e.push({start:o,end:a,text:c})}return e}class aw{constructor({onStateChange:t,onSubtitle:e,onSpectrum:n}={}){this.onStateChange=t||(()=>{}),this.onSubtitle=e||(()=>{}),this.onSpectrum=n||(()=>{}),this.trackIndex=0,this.bgmEl=new Audio,this.bgmEl.loop=!0,this.bgmEl.crossOrigin="anonymous",this.bgmEl.preload="auto",this.bgmEl.src=Ir[0].src,this.voEl=new Audio,this.voEl.crossOrigin="anonymous",this.voEl.preload="auto",this.voEl.src="./audio/loi-chuc-tet-2027.mp3",this.ctx=null,this.bgmGain=null,this.voGain=null,this.analyser=null,this.freqData=null,this.connected=!1,this.bgmPlaying=!1,this.voPlaying=!1,this.bgmTargetVol=.48,this.bgmDuckVol=.1,this.muted=!1,this.subtitles=b0,this.lastSubtitle="",this.rafId=0,this._loadVtt(),this.voEl.addEventListener("ended",()=>{this.voPlaying=!1,this._duckBgm(!1),this.onSubtitle(""),this.lastSubtitle="",this._emitState()}),this.voEl.addEventListener("pause",()=>{this.voEl.ended||(this.voPlaying=!1,this._duckBgm(!1),this._emitState())}),this.voEl.addEventListener("play",()=>{this.voPlaying=!0,this._duckBgm(!0),this._emitState()}),this.bgmEl.addEventListener("play",()=>{this.bgmPlaying=!0,this._emitState()}),this.bgmEl.addEventListener("pause",()=>{this.bgmPlaying=!1,this._emitState()}),this._tick=this._tick.bind(this)}async _loadVtt(){try{const t=await fetch("./audio/loi-chuc-tet-2027.vtt");if(!t.ok)return;const e=await t.text(),n=ow(e);n.length>0&&(this.subtitles=n)}catch{}}_ensureGraph(){if(this.connected)return;const t=tT();if(t){this.ctx=t;try{const e=t.createMediaElementSource(this.bgmEl),n=t.createMediaElementSource(this.voEl);this.bgmGain=t.createGain(),this.bgmGain.gain.setValueAtTime(this.muted?.001:this.bgmTargetVol,t.currentTime),this.voGain=t.createGain(),this.voGain.gain.setValueAtTime(this.muted?.001:.95,t.currentTime),this.analyser=t.createAnalyser(),this.analyser.fftSize=64,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(this.analyser.frequencyBinCount),e.connect(this.bgmGain),this.bgmGain.connect(this.analyser),n.connect(this.voGain),this.voGain.connect(this.analyser),this.analyser.connect(t.destination),this.connected=!0}catch{this.bgmEl.volume=this.muted?0:this.bgmTargetVol,this.voEl.volume=this.muted?0:.95}}}_duckBgm(t){const e=this.muted?.001:t?this.bgmDuckVol:this.bgmTargetVol;if(this.connected&&this.bgmGain&&this.ctx){const n=this.ctx.currentTime;this.bgmGain.gain.cancelScheduledValues(n),this.bgmGain.gain.setValueAtTime(Math.max(.001,this.bgmGain.gain.value),n),this.bgmGain.gain.exponentialRampToValueAtTime(Math.max(.001,e),n+(t?.45:.9))}else this.bgmEl.volume=this.muted?0:t?this.bgmDuckVol:this.bgmTargetVol}_emitState(){this.onStateChange({bgmPlaying:this.bgmPlaying,voPlaying:this.voPlaying,muted:this.muted,trackIndex:this.trackIndex,track:Ir[this.trackIndex],voProgress:this.voEl.duration?this.voEl.currentTime/this.voEl.duration:0,voTime:this.voEl.currentTime||0,voDuration:this.voEl.duration||0})}_startLoop(){this.rafId||(this.rafId=requestAnimationFrame(this._tick))}_tick(){if(this.voPlaying){const t=this.voEl.currentTime;let e="";for(let n=0;n<this.subtitles.length;n++){const i=this.subtitles[n];if(t>=i.start&&t<=i.end+.35){e=i.text;break}}e!==this.lastSubtitle&&(this.lastSubtitle=e,this.onSubtitle(e)),this._emitState()}if(this.analyser&&this.freqData&&(this.bgmPlaying||this.voPlaying)&&!this.muted){this.analyser.getByteFrequencyData(this.freqData);const t=[];for(let e=0;e<8;e++)t.push(this.freqData[e*2]/255);this.onSpectrum(t)}else!this.bgmPlaying&&!this.voPlaying&&this.onSpectrum([.12,.12,.12,.12,.12,.12,.12,.12]);this.rafId=requestAnimationFrame(this._tick)}async unlockAndPlayAll({withVoice:t=!0}={}){this._ensureGraph(),this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this._startLoop();try{await this.bgmEl.play()}catch{}t&&(this.voEl.currentTime=0,this._duckBgm(!0),setTimeout(()=>{this.voEl.play().catch(()=>{this._duckBgm(!1)})},380)),this._emitState()}async toggleBgm(){this._ensureGraph(),this._startLoop(),this.bgmEl.paused?await this.bgmEl.play().catch(()=>{}):this.bgmEl.pause(),this._emitState()}async switchTrack(t){this._ensureGraph();const e=!this.bgmEl.paused;this.trackIndex=(t%Ir.length+Ir.length)%Ir.length,this.bgmEl.src=Ir[this.trackIndex].src,this.bgmEl.load(),e&&await this.bgmEl.play().catch(()=>{}),this._emitState()}async toggleVoiceOver(){this._ensureGraph(),this._startLoop(),this.voEl.paused?((this.voEl.ended||this.voEl.currentTime>(this.voEl.duration||40)-.5)&&(this.voEl.currentTime=0),this._duckBgm(!0),await this.voEl.play().catch(()=>this._duckBgm(!1))):(this.voEl.pause(),this._duckBgm(!1)),this._emitState()}async replayVoiceOver(){this._ensureGraph(),this._startLoop(),this.voEl.currentTime=0,this._duckBgm(!0),await this.voEl.play().catch(()=>this._duckBgm(!1)),this._emitState()}toggleMute(){if(this.muted=!this.muted,this._ensureGraph(),this.connected&&this.ctx&&this.bgmGain&&this.voGain){const t=this.ctx.currentTime;this.bgmGain.gain.cancelScheduledValues(t),this.voGain.gain.cancelScheduledValues(t),this.bgmGain.gain.setValueAtTime(this.muted?.001:this.voPlaying?this.bgmDuckVol:this.bgmTargetVol,t),this.voGain.gain.setValueAtTime(this.muted?.001:.95,t)}else this.bgmEl.muted=this.muted,this.voEl.muted=this.muted;this._emitState()}dispose(){cancelAnimationFrame(this.rafId),this.rafId=0,this.bgmEl.pause(),this.voEl.pause(),this.bgmEl.src="",this.voEl.src=""}}const Xp=[{name:"Imperial Gold",colors:["#fff3c4","#ffd35c","#ff9b2e"]},{name:"Vermilion Gold",colors:["#ffe2b8","#ff4c3d","#ffcc52"]},{name:"Peach & Jade",colors:["#ffe6f0","#ff7fb0","#54e6be"]},{name:"Rose Amber",colors:["#fff0d8","#ffa1c5","#f5b841"]},{name:"Starlight Jade",colors:["#e8fff8","#68efc7","#ffd66b"]}];function Oi(s,t){const e=s.replace("#",""),n=parseInt(e,16),i=n>>16&255,r=n>>8&255,o=n&255;return`rgba(${i},${r},${o},${t})`}class lw{constructor(t,e,{countEl:n,onOpen:i,onClose:r}={}){this.stageEl=t,this.canvas=e,this.ctx=e.getContext("2d"),this.countEl=n||null,this.onOpen=i||(()=>{}),this.onClose=r||(()=>{}),this.isOpen=!1,this.rafId=0,this.lastTime=0,this.elapsed=0,this.width=1,this.height=1,this.dpr=1,this.burstCount=0,this.stars=[],this.rockets=[],this.particles=[],this.flashes=[],this.autoTimer=0,this._loop=this._loop.bind(this),this._onResize=this._onResize.bind(this),this._onPointerDown=this._onPointerDown.bind(this),this.canvas.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("resize",this._onResize)}_onResize(){this.isOpen&&(this.dpr=Math.min(window.devicePixelRatio||1,2),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.stars=Array.from({length:120},()=>({x:Math.random()*this.width,y:Math.random()*this.height*.76,r:.7+Math.random()*1.7,phase:Math.random()*Math.PI*2,speed:1.2+Math.random()*2.2})))}_onPointerDown(t){if(!this.isOpen)return;const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,i=Math.min(this.height*.68,Math.max(72,t.clientY-e.top));this.launchRocket(n,i)}open(){if(this.isOpen)return;this.isOpen=!0,this.burstCount=0,this.rockets=[],this.particles=[],this.flashes=[],this.autoTimer=1.6,this._updateCounter(),this.stageEl.classList.add("is-open"),this.stageEl.setAttribute("aria-hidden","false"),this._onResize(),this.onOpen(),[.22,.36,.5,.64,.78].forEach((e,n)=>{setTimeout(()=>{if(!this.isOpen)return;const i=this.width*e,r=this.height*(.2+n%2*.1+Math.random()*.08);this.launchRocket(i,r,n)},n*260)}),this.lastTime=0,this.rafId=requestAnimationFrame(this._loop)}close(){this.isOpen&&(this.isOpen=!1,cancelAnimationFrame(this.rafId),this.rafId=0,this.stageEl.classList.remove("is-open"),this.stageEl.setAttribute("aria-hidden","true"),this.onClose())}_updateCounter(){this.countEl&&(this.countEl.textContent=`${this.burstCount} quả pháo hoa`)}launchRocket(t,e,n=null){const i=t+(Math.random()-.5)*90,r=this.height*.84,o=Xp[Math.floor(Math.random()*Xp.length)],a=n!==null?n%5:Math.floor(Math.random()*5);this.rockets.push({x:i,y:r,tx:t,ty:e,vx:(t-i)*1.18,vy:(e-r)*1.18,age:0,duration:.72+Math.random()*.22,palette:o,burstType:a,trail:[]}),km()}launchGrandSalvo(){if(!this.isOpen)return;nT(),[.18,.34,.5,.66,.82].forEach((e,n)=>{setTimeout(()=>{this.isOpen&&this.launchRocket(this.width*e+(Math.random()-.5)*40,this.height*(.18+Math.random()*.19),n)},n*180)})}_spawnBurst(t,e,n,i){this.burstCount+=1,this._updateCounter(),ff(.28+Math.random()*.08),this.flashes.push({x:t,y:e,color:n.colors[1],radius:170+Math.random()*90,alpha:.52});const r=(o,a,l,c,h,d,f,u=!1)=>{this.particles.push({x:t,y:e,vx:o,vy:a,color:l,size:c,life:h,maxLife:h,drag:d,gravity:f,shimmer:u,prevX:t,prevY:e})};if(i===0)for(let a=0;a<110;a++){const l=a/110*Math.PI*2+(Math.random()-.5)*.06,c=140+Math.random()*145;r(Math.cos(l)*c,Math.sin(l)*c,n.colors[a%3],2.2+Math.random()*1.6,1.55+Math.random()*.65,.962,78,!0)}else if(i===1)for(let a=0;a<96;a++){const l=a/96*Math.PI*2,c=95+Math.random()*130,h=a%3===0?"#fff2c2":"#f7bf52";r(Math.cos(l)*c,Math.sin(l)*c-25,h,2+Math.random()*1.4,2.25+Math.random()*.75,.948,128,!0)}else if(i===2){for(let o=0;o<64;o++){const a=o/64*Math.PI*2;r(Math.cos(a)*235,Math.sin(a)*235,"#ff4d42",2.8,1.45+Math.random()*.35,.965,62,!1)}for(let o=0;o<48;o++){const a=o/48*Math.PI*2;r(Math.cos(a)*125,Math.sin(a)*125,"#ffd96e",2.4,1.25+Math.random()*.3,.96,54,!0)}}else if(i===3)for(let a=0;a<105;a++){const l=Math.random()*Math.PI*2,c=60+Math.random()*210,h=a%2===0?"#ff85b3":"#58ebc2";r(Math.cos(l)*c,Math.sin(l)*c,h,2.6+Math.random()*1.6,1.5+Math.random()*.6,.958,72,!0)}else for(let a=0;a<92;a++){const l=a/92*Math.PI*2,c=16*Math.pow(Math.sin(l),3),h=-(13*Math.cos(l)-5*Math.cos(2*l)-2*Math.cos(3*l)-Math.cos(4*l)),d=11.5+Math.random()*1.6;r(c*d,h*d,a%3===0?"#fff0c8":"#ff6b78",2.7,1.75+Math.random()*.4,.962,58,!0)}}_drawPagodaHorizon(t,e){t.save(),t.fillStyle="#090612",t.beginPath(),t.moveTo(0,e);for(let i=0;i<=this.width;i+=60){const r=Math.sin(i*.008)*26+Math.cos(i*.019)*14+34;t.lineTo(i,e-r)}t.lineTo(this.width,e),t.closePath(),t.fill();const n=this.width*.5;t.fillStyle="#0d0710",t.fillRect(n-54,e-46,108,46),t.beginPath(),t.moveTo(n-92,e-44),t.quadraticCurveTo(n,e-82,n+92,e-44),t.closePath(),t.fill(),t.beginPath(),t.moveTo(n-58,e-70),t.quadraticCurveTo(n,e-108,n+58,e-70),t.closePath(),t.fill(),t.fillStyle="#f5ca6e",t.fillRect(n-2,e-118,4,20),t.fillStyle="rgba(255, 198, 92, 0.72)",[-30,0,30].forEach(i=>{t.beginPath(),t.arc(n+i,e-22,4.5,0,Math.PI*2),t.fill()}),t.restore()}_loop(t){if(!this.isOpen)return;const e=this.lastTime?Math.min((t-this.lastTime)/1e3,1/30):1/60;this.lastTime=t,this.elapsed+=e;const n=this.ctx,i=this.width,r=this.height,o=r*.82;this.autoTimer-=e,this.autoTimer<=0&&(this.launchRocket(i*(.16+Math.random()*.68),r*(.15+Math.random()*.34)),this.autoTimer=1.05+Math.random()*.75);const a=n.createLinearGradient(0,0,0,o);a.addColorStop(0,"rgba(6, 5, 18, 0.36)"),a.addColorStop(.65,"rgba(22, 8, 24, 0.34)"),a.addColorStop(1,"rgba(54, 18, 24, 0.36)"),n.fillStyle=a,n.fillRect(0,0,i,o);for(let c=0;c<this.stars.length;c++){const h=this.stars[c],d=.25+.55*(Math.sin(this.elapsed*h.speed+h.phase)*.5+.5);n.fillStyle=`rgba(255, 242, 208, ${d.toFixed(2)})`,n.beginPath(),n.arc(h.x,h.y,h.r,0,Math.PI*2),n.fill()}for(let c=this.flashes.length-1;c>=0;c--){const h=this.flashes[c],d=n.createRadialGradient(h.x,h.y,0,h.x,h.y,h.radius);d.addColorStop(0,Oi(h.color,h.alpha)),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(h.x-h.radius,h.y-h.radius,h.radius*2,h.radius*2),h.alpha-=e*1.1,h.alpha<=0&&this.flashes.splice(c,1)}for(let c=this.rockets.length-1;c>=0;c--){const h=this.rockets[c];h.age+=e;const d=Math.min(1,h.age/h.duration),f=1-Math.pow(1-d,2.2);h.x=h.tx-h.vx*(1-f)*.85,h.y=h.ty-h.vy*(1-f)*.85,h.trail.push({x:h.x,y:h.y}),h.trail.length>9&&h.trail.shift(),n.strokeStyle="rgba(255, 224, 148, 0.78)",n.lineWidth=2,n.beginPath(),h.trail.forEach((u,g)=>{g===0?n.moveTo(u.x,u.y):n.lineTo(u.x,u.y)}),n.stroke(),n.fillStyle="#fff3cf",n.beginPath(),n.arc(h.x,h.y,3,0,Math.PI*2),n.fill(),d>=1&&(this._spawnBurst(h.tx,h.ty,h.palette,h.burstType),this.rockets.splice(c,1))}n.save(),n.globalCompositeOperation="lighter";for(let c=this.particles.length-1;c>=0;c--){const h=this.particles[c];if(h.prevX=h.x,h.prevY=h.y,h.life-=e,h.life<=0){this.particles.splice(c,1);continue}const d=Math.pow(h.drag,e*60);h.vx*=d,h.vy=h.vy*d+h.gravity*e,h.x+=h.vx*e,h.y+=h.vy*e;const f=h.life/h.maxLife,u=h.shimmer&&f<.45?.45+.55*Math.sin(this.elapsed*32+c):1,g=Math.max(0,f*u);n.strokeStyle=Oi(h.color,g*.85),n.lineWidth=h.size*f+.6,n.beginPath(),n.moveTo(h.prevX,h.prevY),n.lineTo(h.x,h.y),n.stroke(),n.fillStyle=Oi("#fff7e0",g*.9),n.beginPath(),n.arc(h.x,h.y,Math.max(.8,h.size*f*.72),0,Math.PI*2),n.fill()}n.restore(),this._drawPagodaHorizon(n,o);const l=n.createLinearGradient(0,o,0,r);l.addColorStop(0,"#190c18"),l.addColorStop(1,"#07040c"),n.fillStyle=l,n.fillRect(0,o,i,r-o),n.save(),n.globalCompositeOperation="lighter";for(let c=0;c<this.particles.length;c+=2){const h=this.particles[c];if(h.y>o)continue;const d=o-h.y,f=o+d*.24;if(f>r)continue;const u=h.x+Math.sin(this.elapsed*4+f*.12)*8,g=h.life/h.maxLife*.24;n.fillStyle=Oi(h.color,g),n.fillRect(u-6,f,12,2.2)}n.restore(),n.fillStyle="rgba(255, 212, 132, 0.18)",n.fillRect(0,o,i,1.5),this.rafId=requestAnimationFrame(this._loop)}dispose(){this.close(),this.canvas.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("resize",this._onResize)}}class cw{constructor(t,e,{quoteEl:n,onOpen:i,onClose:r,onNewWish:o}={}){this.stageEl=t,this.canvas=e,this.ctx=e.getContext("2d"),this.quoteEl=n||null,this.onOpen=i||(()=>{}),this.onClose=r||(()=>{}),this.onNewWish=o||(()=>{}),this.isOpen=!1,this.rafId=0,this.lastTime=0,this.elapsed=0,this.width=1,this.height=1,this.dpr=1,this.companions=[],this.heroLanterns=[],this.ripples=[],this.fireflies=[],this._loop=this._loop.bind(this),this._onResize=this._onResize.bind(this),this._onPointerDown=this._onPointerDown.bind(this),this.canvas.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("resize",this._onResize)}_onResize(){if(!this.isOpen)return;this.dpr=Math.min(window.devicePixelRatio||1,2),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);const t=this.height*.48;this.companions.length||(this.companions=Array.from({length:26},(e,n)=>{const i=Math.random();return{x:Math.random()*this.width,y:t+18+i*(this.height-t-60),depth:i,scale:.32+i*.72,speedX:(6+i*14)*(n%2===0?1:-.65),phase:Math.random()*Math.PI*2,tint:n%3===0?"#ff9fb8":n%3===1?"#ffd670":"#ffad78"}})),this.fireflies.length||(this.fireflies=Array.from({length:42},()=>({x:Math.random()*this.width,y:Math.random()*this.height,r:1+Math.random()*2.2,vy:10+Math.random()*22,phase:Math.random()*Math.PI*2})))}_onPointerDown(t){if(!this.isOpen)return;const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(!(i<this.height*.46)){Hm(),this.ripples.push({x:n,y:i,r:8,maxR:130,alpha:.85,color:"#ffd982"});for(let r=0;r<8;r++)this.fireflies.push({x:n+(Math.random()-.5)*26,y:i,r:1.4+Math.random()*1.8,vy:28+Math.random()*35,phase:Math.random()*Math.PI*2});this.fireflies.length>90&&this.fireflies.splice(0,8)}}open(t=""){const e=t.trim()||"Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 an khang thịnh vượng, vạn sự như ý!";this.isOpen||(this.isOpen=!0,this.stageEl.classList.add("is-open"),this.stageEl.setAttribute("aria-hidden","false"),this._onResize(),this.onOpen(),this.lastTime=0,this.rafId=requestAnimationFrame(this._loop)),this.releaseLantern(e,!1)}releaseLantern(t,e=!0){const n=t.trim()||"Chúc Thầy Hiếu một mùa xuân Đinh Mùi 2027 tràn ngập bình an!";this.quoteEl&&(this.quoteEl.textContent=`“${n}”`,this.quoteEl.classList.remove("is-pulsing"),this.quoteEl.offsetWidth,this.quoteEl.classList.add("is-pulsing"));const i=this.width*(.42+Math.random()*.16),r=this.height*(.64+Math.random()*.08);this.heroLanterns.push({x:i,y:this.height*.34,targetY:r,startY:this.height*.34,age:0,landed:!1,scale:1.45,driftX:(Math.random()-.5)*16,phase:Math.random()*Math.PI*2,tint:"#ffd670"}),iT(),e&&this.onNewWish(n)}close(){this.isOpen&&(this.isOpen=!1,cancelAnimationFrame(this.rafId),this.rafId=0,this.stageEl.classList.remove("is-open"),this.stageEl.setAttribute("aria-hidden","true"),this.onClose())}_drawLotusLantern(t,e,n,i,r,o,a,l=!1){t.save(),t.translate(e,n);const c=t.createRadialGradient(0,14*i,2,0,22*i,52*i);c.addColorStop(0,Oi(r,l?.55:.32)),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.beginPath(),t.ellipse(0,20*i,56*i,18*i,0,0,Math.PI*2),t.fill();const h=(l?92:52)*i,d=t.createRadialGradient(0,-4*i,2,0,-4*i,h);d.addColorStop(0,Oi("#fff3c4",l?.52:.3)),d.addColorStop(.42,Oi(r,l?.34:.16)),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.beginPath(),t.arc(0,-4*i,h,0,Math.PI*2),t.fill(),t.fillStyle="#143326",t.beginPath(),t.ellipse(0,6*i,30*i,9*i,0,0,Math.PI*2),t.fill();for(let u=-3;u<=3;u++)t.save(),t.rotate(u*.28),t.fillStyle=u%2===0?Oi(r,.92):Oi("#ff8da8",.88),t.beginPath(),t.moveTo(0,5*i),t.quadraticCurveTo(-11*i,-12*i,0,-25*i),t.quadraticCurveTo(11*i,-12*i,0,5*i),t.fill(),t.restore();for(let u=-2;u<=2;u++)t.save(),t.rotate(u*.22),t.fillStyle="#ffeab8",t.beginPath(),t.moveTo(0,6*i),t.quadraticCurveTo(-9*i,-6*i,0,-18*i),t.quadraticCurveTo(9*i,-6*i,0,6*i),t.fill(),t.restore();const f=1+Math.sin(o*9+a)*.16;t.fillStyle="#fff9df",t.beginPath(),t.ellipse(0,-10*i,4.5*i*f,9*i*f,0,0,Math.PI*2),t.fill(),t.restore()}_loop(t){if(!this.isOpen)return;const e=this.lastTime?Math.min((t-this.lastTime)/1e3,1/30):1/60;this.lastTime=t,this.elapsed+=e;const n=this.ctx,i=this.width,r=this.height,o=r*.48,a=n.createLinearGradient(0,0,0,o);a.addColorStop(0,"#070a1c"),a.addColorStop(.55,"#1b1636"),a.addColorStop(1,"#3b1d32"),n.fillStyle=a,n.fillRect(0,0,i,o);const l=i*.84,c=r*.19,h=n.createRadialGradient(l,c,18,l,c,175);h.addColorStop(0,"rgba(255, 240, 200, 0.48)"),h.addColorStop(.35,"rgba(255, 206, 146, 0.18)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(l,c,175,0,Math.PI*2),n.fill(),n.fillStyle="#fff3d4",n.beginPath(),n.arc(l,c,44,0,Math.PI*2),n.fill(),n.fillStyle="#120e24",n.beginPath(),n.moveTo(0,o);for(let f=0;f<=i;f+=64){const u=Math.sin(f*.0055+1.2)*34+Math.cos(f*.014)*18+38;n.lineTo(f,o-u)}n.lineTo(i,o),n.closePath(),n.fill();const d=n.createLinearGradient(0,o,0,r);d.addColorStop(0,"#241428"),d.addColorStop(.35,"#120d22"),d.addColorStop(1,"#06050e"),n.fillStyle=d,n.fillRect(0,o,i,r-o);for(let f=o+8;f<r;f+=12){const u=(f-o)/(r-o),g=26+u*90+Math.sin(this.elapsed*2.2+f*.09)*14;n.fillStyle=`rgba(255, 224, 158, ${(.18*(1-u*.65)).toFixed(3)})`,n.fillRect(l-g/2,f,g,3)}for(let f=this.ripples.length-1;f>=0;f--){const u=this.ripples[f];if(u.r+=e*78,u.alpha-=e*.48,u.alpha<=0){this.ripples.splice(f,1);continue}n.strokeStyle=Oi(u.color,u.alpha),n.lineWidth=2,n.beginPath(),n.ellipse(u.x,u.y,u.r,u.r*.28,0,0,Math.PI*2),n.stroke()}this.companions.sort((f,u)=>f.depth-u.depth);for(let f=0;f<this.companions.length;f++){const u=this.companions[f];u.x+=u.speedX*e,u.x>i+70&&(u.x=-70),u.x<-70&&(u.x=i+70);const g=Math.sin(this.elapsed*1.4+u.phase)*3.5;this._drawLotusLantern(n,u.x,u.y+g,u.scale,u.tint,this.elapsed,u.phase,!1)}for(let f=this.heroLanterns.length-1;f>=0;f--){const u=this.heroLanterns[f];if(u.age+=e,u.landed)u.x+=u.driftX*e,u.y=u.targetY+Math.sin(this.elapsed*1.25+u.phase)*5,u.scale=Math.max(.95,1.45-(u.age-.85)*.03);else{const g=Math.min(1,u.age/.85),_=1-Math.pow(1-g,3);u.y=u.startY+(u.targetY-u.startY)*_,g>=1&&(u.landed=!0,this.ripples.push({x:u.x,y:u.y+8,r:12,maxR:190,alpha:.92,color:"#ffdf88"}),this.ripples.push({x:u.x,y:u.y+8,r:2,maxR:140,alpha:.72,color:"#ff9fb8"}))}this._drawLotusLantern(n,u.x,u.y,u.scale,u.tint,this.elapsed,u.phase,!0),this.heroLanterns.length>5&&f===0&&u.age>14&&this.heroLanterns.shift()}for(let f=0;f<this.fireflies.length;f++){const u=this.fireflies[f];u.y-=u.vy*e,u.x+=Math.sin(this.elapsed*1.6+u.phase)*14*e,u.y<-20&&(u.y=r+15,u.x=Math.random()*i);const g=.4+.55*(Math.sin(this.elapsed*3.8+u.phase)*.5+.5);n.fillStyle=`rgba(255, 228, 138, ${g.toFixed(2)})`,n.beginPath(),n.arc(u.x,u.y,u.r,0,Math.PI*2),n.fill()}this.rafId=requestAnimationFrame(this._loop)}dispose(){this.close(),this.canvas.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("resize",this._onResize)}}const u0="tet-2027-thay-hieu-wishes",hw=document.getElementById("viewport"),Rh=document.getElementById("webgl-fallback"),uw=document.getElementById("entry-overlay"),fw=document.getElementById("mood-pills"),dw=document.getElementById("sw-rail"),Yp=document.getElementById("scroll-cue"),pw=document.getElementById("gallery-grid"),mw=document.getElementById("lixi-row"),gw=document.getElementById("wish-form"),qp=document.getElementById("wish-input"),Kp=document.getElementById("wish-list"),Ph=document.getElementById("subtitle-ribbon"),_w=Array.from(document.querySelectorAll("#eq-bars .eq-bar")),vw=document.getElementById("dock-track-title"),Hl=document.getElementById("dock-status-label"),f0=document.getElementById("btn-bgm-toggle"),xw=document.getElementById("btn-track-next"),d0=document.getElementById("btn-vo-toggle"),Hu=document.getElementById("btn-mute-toggle"),p0=document.getElementById("btn-orbit-toggle"),m0=document.getElementById("btn-hd-toggle"),yw=document.getElementById("btn-fireworks-top"),Mw=document.getElementById("btn-lantern-top"),Sw=document.getElementById("stage-fireworks"),Tw=document.getElementById("canvas-fireworks"),Ew=document.getElementById("fw-stage-count"),ww=document.getElementById("stage-lantern"),bw=document.getElementById("canvas-lantern"),Aw=document.getElementById("lantern-stage-quote"),Cw=document.getElementById("lantern-stage-form"),$p=document.getElementById("lantern-stage-input"),To=document.getElementById("lixi-modal-backdrop"),Rw=document.getElementById("lixi-modal-kanji"),Pw=document.getElementById("lixi-modal-title"),Dw=document.getElementById("lixi-modal-couplet"),Lw=document.getElementById("lixi-modal-wish"),Iw=document.getElementById("lixi-modal-lucky"),Eo=document.getElementById("lightbox-backdrop"),Zp=document.getElementById("lightbox-img"),Uw=document.getElementById("lightbox-title"),Nw=document.getElementById("lightbox-caption"),g0={};T0.forEach(s=>{const t=ke[s],e=document.createElement("button");e.type="button",e.className="chip-btn",e.textContent=t.label,e.addEventListener("click",()=>{$e(),Ti?.setManualMood(s),zf(s)}),fw.appendChild(e),g0[s]=e});function zf(s){Object.entries(g0).forEach(([t,e])=>{e.classList.toggle("is-active",t===s)})}zf("twilight");const Ow=jp.map((s,t)=>{const e=document.createElement("button");return e.type="button",e.className="rail-btn"+(t===0?" is-active":""),e.textContent=s.num,e.dataset.label=s.shortTitle,e.setAttribute("aria-label",`Tới chương ${s.num}: ${s.shortTitle}`),e.addEventListener("click",()=>{$e(),Za(t)}),dw.appendChild(e),e});function Fw(s){Ow.forEach((t,e)=>t.classList.toggle("is-active",e===s))}E0.forEach(s=>{const t=document.createElement("button");t.type="button",t.className="gallery-card",t.innerHTML=`
    <figure data-image-reveal>
      <img src="${s.src}" alt="${s.alt}" loading="lazy" />
    </figure>
    <div class="gallery-meta">
      <strong>${s.title}</strong>
      <span>${s.caption}</span>
    </div>
  `,t.addEventListener("click",()=>{$e(),Zp.src=s.src,Zp.alt=s.alt,Uw.textContent=s.title,Nw.textContent=s.caption,Eo.classList.add("is-open")}),pw.appendChild(t)});const Bw=Vu.map((s,t)=>{const e=document.createElement("button");return e.type="button",e.className="lixi-chip",e.innerHTML=`<span class="lixi-kanji">${s.kanji}</span><span class="lixi-sub">${s.title}</span>`,e.addEventListener("click",()=>_0(t)),e.addEventListener("pointerenter",()=>zm()),mw.appendChild(e),e});function _0(s){const t=Vu[s];t&&(eT(),Ti?.markLixiOpened(s),Bw[s]?.classList.add("is-opened"),Rw.textContent=t.kanji,Pw.textContent=t.title,Dw.textContent=`“${t.couplet}”`,Lw.textContent=t.wish,Iw.textContent=`${t.blessing} · ${t.lucky}`,To.classList.add("is-open"))}function zw(){try{const s=localStorage.getItem(u0);if(s){const t=JSON.parse(s);if(Array.isArray(t)&&t.length)return t}}catch{}return w0.slice()}let Ya=zw();function v0(){Kp.innerHTML="",Ya.slice().reverse().slice(0,8).forEach(s=>{const t=document.createElement("span");t.className="wish-pill",t.textContent=s,Kp.appendChild(t)})}v0();const fs=new aw({onStateChange(s){vw.textContent=s.track.title,f0.classList.toggle("is-active",s.bgmPlaying),d0.classList.toggle("is-active",s.voPlaying),Hu.classList.toggle("is-active",s.muted),Hu.textContent=s.muted?"Tắt Tiếng":"Tiếng",s.muted?Hl.textContent="Đã tắt tiếng":s.voPlaying?Hl.textContent=`Đang đọc lời chúc ${Math.floor(s.voTime)}s`:s.bgmPlaying?Hl.textContent="Đang phát nhạc xuân":Hl.textContent="Sẵn sàng",Q1(!s.muted)},onSubtitle(s){s?(Ph.textContent=`“${s}”`,Ph.classList.add("is-visible")):Ph.classList.remove("is-visible")},onSpectrum(s){_w.forEach((t,e)=>{const n=s[e]??.1;t.style.height=`${Math.max(3,Math.round(3+n*14))}px`})}});let Ti=null;try{Ti=new sT(hw,{onLixiClick:s=>_0(s),onLixiHover:s=>{s>=0&&zm()},onMoodAutoChange:s=>zf(s),onContextLost:()=>Rh.classList.remove("hidden")}),Rh.classList.add("hidden")}catch(s){console.warn("WebGL unavailable, using static fallback poster:",s),Rh.classList.remove("hidden")}const kw=Array.from(document.querySelectorAll(".sw-chapter")),Dc=new oT({chapters:kw,onProgress(s){Ti?.setScrollProgress(s),Yp&&(Yp.style.opacity=String(Math.max(0,1-s*12)))},onChapterChange(s){Fw(s)}}),Ys=new rw({onScroll(){Dc.update()}});function x0(s){Ya.push(s);try{localStorage.setItem(u0,JSON.stringify(Ya.slice(-24)))}catch{}v0(),Ti?.releaseWishLantern()}const Ar=new lw(Sw,Tw,{countEl:Ew,onOpen:()=>Ys.stop(),onClose:()=>{es||Ys.start(),Ti?.triggerFireworks(2)}}),Vo=new cw(ww,bw,{quoteEl:Aw,onOpen:()=>Ys.stop(),onClose:()=>{es||Ys.start()},onNewWish:s=>x0(s)});function Za(s){document.body.classList.contains("free-orbit")&&ja(!1);const t=Dc.getChapterCenter(s);Ys.scrollTo(t)}let es=!1;function ja(s){es=!!s,document.body.classList.toggle("free-orbit",es),p0.classList.toggle("is-active",es),Ti?.setMode(es?"orbit":"scroll"),es?Ys.stop():(Ys.start(),Dc.update())}let Vl=!1;function Hw(){Vl=!Vl,m0.classList.toggle("is-active",Vl),Ti?.setHdMode(Vl?"fixed200":"auto")}function y0(s){uw.classList.add("is-dismissed"),s&&($e(),Ti?.triggerFireworks(2),fs.unlockAndPlayAll({withVoice:!0}))}document.getElementById("btn-enter-sound").addEventListener("click",()=>y0(!0));document.getElementById("btn-enter-silent").addEventListener("click",()=>y0(!1));document.getElementById("btn-hero-explore").addEventListener("click",()=>{$e(),Za(1)});document.getElementById("btn-hero-voice").addEventListener("click",()=>{$e(),fs.replayVoiceOver()});document.getElementById("btn-hero-orbit").addEventListener("click",()=>{$e(),ja(!0)});document.getElementById("btn-ch3-voice").addEventListener("click",()=>{$e(),fs.replayVoiceOver()});document.getElementById("btn-ch3-next").addEventListener("click",()=>{$e(),Za(3)});document.getElementById("brand-home").addEventListener("click",s=>{s.preventDefault(),$e(),Ti?.resetAutoMood(),Za(0)});yw.addEventListener("click",()=>{$e(),Ar.open()});Mw.addEventListener("click",()=>{$e(),Vo.open(Ya[Ya.length-1]||"")});document.getElementById("btn-finale-fireworks").addEventListener("click",()=>{$e(),Ar.open()});document.getElementById("btn-fw-salvo").addEventListener("click",()=>{Ar.launchGrandSalvo()});document.getElementById("btn-fw-close").addEventListener("click",()=>{$e(),Ar.close()});document.getElementById("btn-lantern-close").addEventListener("click",()=>{$e(),Vo.close()});Cw.addEventListener("submit",s=>{s.preventDefault();const t=$p.value.trim();t&&(Vo.releaseLantern(t,!0),$p.value="")});p0.addEventListener("click",()=>{$e(),ja(!es)});document.getElementById("btn-orbit-exit").addEventListener("click",()=>{$e(),ja(!1)});m0.addEventListener("click",()=>{$e(),Hw()});f0.addEventListener("click",()=>{$e(),fs.toggleBgm()});xw.addEventListener("click",()=>{$e(),fs.switchTrack(fs.trackIndex+1)});d0.addEventListener("click",()=>{$e(),fs.toggleVoiceOver()});Hu.addEventListener("click",()=>{fs.toggleMute()});gw.addEventListener("submit",s=>{s.preventDefault();const t=qp.value.trim()||"Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 an khang thịnh vượng, vạn sự như ý!";x0(t),qp.value="",Vo.open(t)});document.getElementById("lixi-modal-close").addEventListener("click",()=>{$e(),To.classList.remove("is-open")});To.addEventListener("click",s=>{s.target===To&&To.classList.remove("is-open")});document.getElementById("lightbox-close").addEventListener("click",()=>{Eo.classList.remove("is-open")});Eo.addEventListener("click",s=>{s.target===Eo&&Eo.classList.remove("is-open")});window.addEventListener("keydown",s=>{s.target.tagName==="INPUT"||s.target.tagName==="TEXTAREA"||(s.key==="Escape"?(Ar.close(),Vo.close(),To.classList.remove("is-open"),Eo.classList.remove("is-open")):s.key==="o"||s.key==="O"?ja(!es):s.key==="h"||s.key==="H"?document.body.classList.toggle("hud-hidden"):s.key==="f"||s.key==="F"?Ar.open():(s.key==="r"||s.key==="R")&&(Ti?.resetAutoMood(),Za(0)))});window.addEventListener("beforeunload",()=>{Ar.dispose(),Vo.dispose(),Dc.dispose(),Ys.dispose(),fs.dispose(),Ti?.dispose()});
