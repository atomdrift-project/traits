var K1=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748];
var K2=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536];
function addBody(addr,body){for(var args=[],arity=0;arity<16&&body.indexOf("$"+arity)!=-1;arity++)args.push("$"+arity);args=args.join(",");var func=`(${args}) => { ${body} };`;TABLE[start]=eval(func)}
if("__start_em_asm"in moduleExports)for(var start=lib.first,stop=lib.last;start<stop;){var text=UTF8ToString(start);addBody(start,text),start=HEAPU8.indexOf(0,start)+1}
