// ينسخ أيقونات نبيه وشاشة البداية إلى مشروع الهاتف بعد إنشائه.
import fs from 'fs';import path from 'path';
const cp=(a,b)=>{fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(a,b)};
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
let n=0;
if(process.argv[2]=='android'){const R='android/app/src/main/res';
 for(const d of['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi'])for(const f of['ic_launcher','ic_launcher_round','ic_launcher_foreground']){cp(`res/${f}-${d}.png`,`${R}/mipmap-${d}/${f}.png`);n++}
 cp('res/stat.png',`${R}/drawable/ic_stat_nabeeh.png`);
 for(const f of walk(R))if(f.endsWith('splash.png')){cp(f.includes('-land')?'res/splash-land.png':'res/splash-port.png',f);n++}
 fs.writeFileSync(`${R}/values/ic_launcher_background.xml`,'<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#3CC9AE</color></resources>\n');
}else{const A='ios/App/App/Assets.xcassets';
 for(const f of walk(A))if(f.endsWith('.png')){cp(f.includes('AppIcon')?'res/icon.png':'res/splash.png',f);n++}}
if(!n)throw new Error('لم تُنسخ أي أيقونة');console.log('icons copied:',n);
