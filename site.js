// Change the name or links here once; every page updates.
const SITE={name:'Karuna Foundation',tag:'Be the voice they don’t have',insta:'https://www.instagram.com/karuna4change/',
form:'https://docs.google.com/forms/d/e/1FAIpQLSefn5jKkRhtAWhhZWW4dZeTgOF52RRuA-s94RR9rDnSupamPg/viewform'};
const P=[['index.html','Home'],['members.html','Our team'],['faq.html','Questions']],cur=location.pathname.split('/').pop()||'index.html';
document.title=document.title+' | '+SITE.name;
document.body.insertAdjacentHTML('afterbegin',`<header><nav><a class="logo" href="index.html">${SITE.name}</a>${P.map(p=>`<a href="${p[0]}" class="${p[0]==cur?'on':''}">${p[1]}</a>`).join('')}<a class="btn" href="${SITE.form}" target="_blank" rel="noopener">Join us</a></nav></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">${SITE.name}, a teen-led animal welfare initiative in Pune. <a href="${SITE.insta}" target="_blank" rel="noopener">Instagram @karuna4change</a> · <a href="admin.html">Owner login</a></div></footer>`);
