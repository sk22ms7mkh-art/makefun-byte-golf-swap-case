import{readFileSync as r,writeSync as w}from"fs";let b=r(0);for(let i=0;i<b.length;i++){let c=b[i];if(c>64&&c<91||c>96&&c<123)b[i]=c^32}w(1,b)
