import {cpSync} from 'node:fs'
for(const route of ['join','tree-2026','local-ai-lab']) cpSync('public/'+route,'dist/'+route,{recursive:true})
cpSync('public/assets/mark.svg','dist/assets/mark.svg')
