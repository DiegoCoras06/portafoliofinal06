(() => {
 const canvas=document.querySelector('#lab-canvas'), button=document.querySelector('#lab-rotate');
 document.querySelector('#academic-jump').addEventListener('click',()=>document.querySelector('[data-filter="academico"]').click());
 if(!window.THREE){button.hidden=true;return;}
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});}catch(e){button.hidden=true;return;}
 const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,8);
 const group=new THREE.Group();scene.add(group);
 const colors=[0x72e4ff,0xeab78c,0xb9a3ff];
 const shapes=[new THREE.IcosahedronGeometry(.73,1),new THREE.TorusGeometry(.58,.19,12,40),new THREE.BoxGeometry(1,1,1,2,2,2)];
 shapes.forEach((geo,i)=>{const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:colors[i],wireframe:true,transparent:true,opacity:.85}));const a=i*Math.PI*2/3;mesh.position.set(Math.cos(a)*1.65,Math.sin(a)*1.25,0);group.add(mesh);});
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.46,1),new THREE.MeshBasicMaterial({color:0x72e4ff,wireframe:true}));group.add(core);
 for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05,.012,6,100),new THREE.MeshBasicMaterial({color:colors[i],transparent:true,opacity:.45}));ring.rotation.set(i*.65,.35+i*.5,0);group.add(ring);}
 let target=0,drag=false,last=0,visible=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);}
 new ResizeObserver(size).observe(canvas);new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(canvas);
 button.addEventListener('click',()=>{target+=Math.PI/2;if(reduced){group.rotation.y=target;renderer.render(scene,camera);}});
 canvas.addEventListener('pointerdown',e=>{drag=true;last=e.clientX;canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(drag){target+=(e.clientX-last)*.012;last=e.clientX;if(reduced){group.rotation.y=target;renderer.render(scene,camera);}}});['pointerup','pointercancel','lostpointercapture'].forEach(x=>canvas.addEventListener(x,()=>drag=false));
 function frame(){requestAnimationFrame(frame);if(!visible||document.hidden||reduced)return;if(!drag)target+=.003;group.rotation.y+=(target-group.rotation.y)*.09;group.rotation.x=.18;renderer.render(scene,camera);}size();frame();
})();
