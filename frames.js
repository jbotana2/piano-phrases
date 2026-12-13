class Frames extends AudioWorkletProcessor {
        constructor(){ super();this.data=new Float32Array(2048);this.n=0 }
        process(inputs){
          const channel=inputs[0]?.[0]
          if(channel)for(const value of channel){
            this.data[this.n++]=value
            if(this.n===this.data.length){this.port.postMessage(this.data);this.n=0}
          }
          return true
        }
      }
      registerProcessor('piano-frames',Frames)
