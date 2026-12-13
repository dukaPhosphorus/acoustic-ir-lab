class PCMRecorder extends AudioWorkletProcessor {
 constructor(){super();this.job=null;this.port.onmessage=e=>{let m=e.data;if(m.type==='record'){this.job={start:m.start,end:m.end,data:new Float32Array(m.end-m.start),covered:0,missing:0};}else if(m.type==='cancel')this.job=null;};}
 process(inputs,outputs){let out=outputs[0];for(let ch of out)ch.fill(0);let j=this.job;if(!j)return true;let block=out[0].length,from=Math.max(j.start,currentFrame),to=Math.min(j.end,currentFrame+block),x=inputs[0]?.[0];if(to>from){let len=to-from;if(x&&x.length>=to-currentFrame){j.data.set(x.subarray(from-currentFrame,to-currentFrame),from-j.start);j.covered+=len;}else j.missing+=len;}if(currentFrame+block>=j.end){this.job=null;this.port.postMessage({type:'done',data:j.data,covered:j.covered,missing:j.data.length-j.covered},[j.data.buffer]);}return true;}
}
registerProcessor('pcm-recorder',PCMRecorder);
