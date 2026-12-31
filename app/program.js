// Hareket basamakları: [ad, set, alt, üst]. s:true = saniye
const H={
hs:{ad:"Handstand",s:true,dk:90,b:[["Duvara karşı (göğüs duvarda) tutuş",5,10,30],["Duvardan ayak ayırma denemeleri",5,5,15],["Serbest handstand",6,3,20]]},
pl:{ad:"Planche",s:true,dk:120,b:[["Planche lean",4,10,30],["Tuck planche",5,4,12],["İleri tuck planche",5,4,10],["Straddle planche",5,3,8]]},
mu:{ad:"Barfiks → muscle-up",dk:150,n:"Sadece sağlam bir barda. Bar yoksa masa altı çekiş yap.",b:[["Negatif barfiks (3-5 sn iniş)",4,2,5],["Barfiks",4,3,8],["Yüksek barfiks",5,1,5],["Muscle-up negatifi",4,1,3]]},
pu:{ad:"Şınav",dk:120,b:[["Şınav",3,6,15],["Ayaklar yüksekte şınav",3,6,15],["Pseudo planche şınavı",3,4,12]]},
pk:{ad:"Omuz itişi",dk:120,b:[["Pike push-up",3,5,12],["Ayaklar yüksekte pike push-up",3,5,10],["Duvarda handstand push-up negatifi",3,2,6]]},
dp:{ad:"Sandalye dips",dk:120,n:"Sandalye kaymasın. Omuz ağrırsa daha az in.",b:[["Dizler bükülü sandalye dips",3,6,15],["Bacaklar düz sandalye dips",3,6,15]]},
row:{ad:"Masa altı çekiş",dk:120,n:"Masanın devrilmediğinden emin ol.",b:[["Australian pull-up, dizler bükülü",4,6,12],["Australian pull-up, bacaklar düz",4,6,12],["Ayaklar yüksekte Australian pull-up",4,5,10]]},
sq:{ad:"Squat",dk:120,b:[["Squat",3,10,20],["Bulgar split squat (her bacak)",3,6,12],["Destekli pistol squat",3,3,8]]},
lg:{ad:"Arka bacak / kalça",dk:90,b:[["Kalça köprüsü",3,10,20],["Tek bacak kalça köprüsü",3,8,15],["Nordic curl negatifi",3,3,8]]},
co:{ad:"Karın",s:true,dk:60,b:[["Plank",3,30,60],["Hollow hold",3,15,40],["L-sit (sandalyede)",4,5,20]]}
};
const GUN={1:["hs","pl","pu","row","sq","co"],3:["hs","mu","pk","row","lg","co"],5:["hs","pl","dp","mu","sq","lg"]};
const BASLA={pl:1,mu:2,row:1};
