let note=[];

const text=document.querySelector("#text");
const tit=document.querySelector("#tit");
const seabutton=document.querySelector("#sea");

const add=document.querySelector("#ad");
const dis=document.querySelector("#dis");
const search=document.querySelector("#search");
const empty=document.querySelector("#no");

function rendernote(){
  dis.innerHTML="";
  if(note.length==0){
    empty.style.display="block";
  }
  else{
    empty.style.display="none";
  }
  note.forEach((element,index)=>{
    //div to hold rest
    const div=document.createElement('div');
    div.className = "note";
    //writing
    //const st3=note[ar];
    const write=document.createElement("span");
    write.textContent=element.tex;

    //delete
    const del=document.createElement('button');
    del.textContent="Delete";
    del.addEventListener(("click"),function(e){
      note.splice(index,1);
      rendernote();

    })

    div.appendChild(write);
    write.appendChild(del);

    dis.appendChild(div);
    


  });
  
}
//adding
add.addEventListener(('click'),function(e){
  if(text.value!="" || tit.value!=""){

    const st1=tit.value;
    const st2=text.value;
    const ar={
      title:st1,
      tex:st2
    };
    note.push(ar);
    console.log(note);
    rendernote();
    tit.value="";
    text.value="";


  }


  

})


//search 
seabutton.addEventListener(('click'),function(e){
  st3=search.value.toLowerCase();
  dis.innerHTML="";
  note.forEach((element,index)=>{
    if(element.title.toLowerCase().includes(st3) || element.tex.toLowerCase().includes(st3)){
      const div=document.createElement("div");
      const write=document.createElement("span");
      write.textContent=element.tex;

      const del=document.createElement("button");
      del.textContent="delete";
      del.style.marginLeft="10px";
      del.addEventListener(("click"),function(e){
        note.splice(index,1);
        rendernote();
      })


      div.appendChild(write);
      div.appendChild(del);
      
      dis.appendChild(div);

      


    }else{
      empty.textContent="no notes here";

    }
  })
})
