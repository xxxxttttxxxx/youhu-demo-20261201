var e=1e5;function t(e){let t=e[0]?.length??0;if(!t||e.some(e=>!Array.isArray(e)||e.length!==t||e.some(e=>typeof e!=`string`)))throw Error(`粘贴内容须为完整矩形，各行列数须一致；本次未写入`)}function n(n){if(typeof n!=`string`)throw Error(`剪贴板内容格式无效；本次未写入`);if(n.length>e)throw Error(`粘贴内容过多，请只复制当前表格需要的单元格；本次未写入`);let r=n.replace(/\r\n?/g,`
`),i=[],a=[],o=``,s=`start`,c=!1,l=()=>{a.push(o),o=``,s=`start`};for(let e=0;e<r.length;e++){let t=r[e];if(c=!1,s===`quoted`){t===`"`?r[e+1]===`"`?(o+=`"`,e++):s=`closed`:o+=t;continue}if(t===`	`||t===`
`){l(),t===`
`&&(i.push(a),a=[],c=!0);continue}if(s===`closed`)throw Error(`剪贴板引号格式无效，结束引号后须为单元格或行分隔符；本次未写入`);s===`start`&&t===`"`?s=`quoted`:(o+=t,s=`plain`)}if(s===`quoted`)throw Error(`剪贴板存在未闭合的引号；本次未写入`);return c||(l(),i.push(a)),t(i),i}function r(e){if(!Array.isArray(e))throw Error(`复制内容格式无效`);return e.length?(t(e),e.map(e=>e.map(e=>{let t=e.replace(/\r\n?/g,`
`);return/[\t\n"]/.test(t)?`"`+t.replace(/"/g,`""`)+`"`:t}).join(`	`)).join(`\r
`)+`\r
`):``}export{n,r as t};