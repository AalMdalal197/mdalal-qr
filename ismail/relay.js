/* Relay — إشارة الخدعة عبر 3 سيرفرات MQTT مجانية بلا حساب (إذا واحد وقع، التاني بيوصّل) */
(function(){
  const BROKERS=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081/mqtt'];
  const BASE='ftouni-magic-7c3e9a51b2/';
  const clients=[];const subs={};const seen=new Set();let ready=null;
  function load(){if(ready)return ready;ready=new Promise((res,rej)=>{if(window.mqtt)return res();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';s.onload=()=>res();s.onerror=()=>{const t=document.createElement('script');t.src='https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';t.onload=()=>res();t.onerror=rej;document.head.appendChild(t)};document.head.appendChild(s)});return ready}
  async function connect(){await load();if(clients.length)return;
    BROKERS.forEach(url=>{try{const c=mqtt.connect(url,{clientId:'ft_'+Math.random().toString(36).slice(2,10),clean:true,connectTimeout:8000,reconnectPeriod:2000,keepalive:30});
      c.on('connect',()=>{Object.keys(subs).forEach(t=>c.subscribe(BASE+t,{qos:0}))});
      c.on('message',(topic,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(e){return}if(!m.mid||seen.has(m.mid))return;seen.add(m.mid);const t=topic.slice(BASE.length);(subs[t]||[]).forEach(f=>{try{f(m)}catch(e){}})});
      clients.push(c)}catch(e){}})}
  function on(topic,fn){(subs[topic]=subs[topic]||[]).push(fn);clients.forEach(c=>{if(c.connected)c.subscribe(BASE+topic,{qos:0})})}
  /* بيرجع true إذا ولا سيرفر واحد أكّد الاستلام */
  async function send(topic,obj,timeout){await connect();obj=Object.assign({mid:Math.random().toString(36).slice(2)+Date.now()},obj);const payload=JSON.stringify(obj);
    return new Promise(res=>{let done=false,left=clients.length;const fin=v=>{if(!done&&(v||--left<=0)){done=true;res(!!v)}};
      const tm=setTimeout(()=>{if(!done){done=true;res(false)}},timeout||6000);
      clients.forEach(c=>{const go=()=>c.publish(BASE+topic,payload,{qos:1},err=>{if(!err){clearTimeout(tm);fin(true)}else fin(false)});
        if(c.connected)go();else c.once('connect',go)})})}
  function status(){return clients.map(c=>c.connected)}
  window.Relay={connect,on,send,status};
})();
