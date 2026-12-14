// The gift closes the story: scatter, sheltering couple, shared sky, first tree.
export function nextSceneState(shape,phase,count){
 if(phase===4)return {shape:0,phase:0,kind:'restart'};
 if(phase===3)return {shape,phase:4,kind:'finale'};
 if(phase===0)return {shape,phase:1,kind:'scatter'};
 if(phase===1)return {shape,phase:shape===count-1?3:2,kind:shape===count-1?'couple':'restore'};
 return {shape:(shape+1)%count,phase:0,kind:'next'};
}
