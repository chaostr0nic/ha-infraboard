const context=typeof document==='undefined'?null:document.createElement('canvas').getContext('2d');

export function textWidth(text:string,size:number,bold=false){
  if(!context)return Math.ceil(text.length*size*(bold ? .62 : .59));
  context.font=`${bold?'bold ':''}${size}px Arial`;
  return Math.ceil(context.measureText(text).width);
}

export function textLines(text:string,width:number,size:number,bold=false){
  if(textWidth(text,size,bold)<=width)return [text];
  const lines:string[]=[];
  let part='';
  for(const char of text){
    if(part&&textWidth(part+char,size,bold)>width){
      lines.push(part);
      part='';
    }
    part+=char;
  }
  lines.push(part);
  return lines;
}
