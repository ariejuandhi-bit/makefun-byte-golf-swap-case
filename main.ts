let f=require('fs'),n=f.readdirSync('/input')[0],b=f.readFileSync('/input/'+n);b.forEach((c,i)=>b[i]=c^((c>64&c<91)|(c>96&c<123)?32:0));f.writeFileSync('/output/'+n.slice(0,-3)+'.out',b)
