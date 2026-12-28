import os
h=open('_src/head_body.html').read(); s=open('_src/script.js').read()
page=h+'<script>\n'+s+'\n</script>\n</body>\n</html>\n'
def out(path,P,R): open(path,'w').write(page.replace('{{P}}',P).replace('{{R}}',R))
out('nueva/index.html','','../')
out('index.html','nueva/','')
