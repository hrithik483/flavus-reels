import base64,sys
F='node_modules/@fontsource/'
b=lambda p: base64.b64encode(open(p,'rb').read()).decode()
s=open('src.html').read()
s=s.replace('__FR500__',b(F+'fraunces/files/fraunces-latin-500-normal.woff2')).replace('__FR600__',b(F+'fraunces/files/fraunces-latin-600-normal.woff2'))
s=s.replace('__HG500__',b(F+'hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2')).replace('__HG600__',b(F+'hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff2'))
s=s.replace('__PACK__',b('/home/claude/flavus-reels/assets/ashwagandha/pack-front-cutout.png')).replace('__LOGO__',b('/home/claude/flavus-reels/assets/logo-transparent.png'))
open('index.html','w').write(s)
