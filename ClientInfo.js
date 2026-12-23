function CreateClient(){
    // alert("hello");
    document.querySelector(".Client0").style.display="block"
    // document.querySelector(".Client").style.display="block"
}
function CreateClient1(no){
    // alert("hello");
    if(no){
        document.getElementById("CCode").value='';
        document.getElementById("CName").value ='';
        document.getElementById("CcontactName").value ='';  
        document.getElementById("CAddr").value =''; 
        document.getElementById("CContact").value =''; 
        document.getElementById("CDeliver").value =''; 
        document.getElementById("CTerms").value ='';  
    }
    document.querySelector(".Client0").style.display="none"
    document.querySelector(".Client11").style.display="block"
    
    // ViewCustomer()
}

function ClientBack() {
    document.querySelector(".Client11").style.display="none";
}
function ClientBack1() {
    document.querySelector(".CustomerTable1").style.display="none"
    // alert("click")
}

function filesaveObj(){
    let nCode, client=[];
    // let SName= document.getElementById("CName").value;
    // console.log(SName);
      document.querySelector(".Client11").style.display="none"
      const user = JSON.parse(localStorage.getItem("Client"));
      // console.log("load user ",user);
      if(user===null){
         alert(" not found")
          nCode ='C-0001'
              client=[{"Customer":document.getElementById("CName").value,
              "Name":document.getElementById("CcontactName").value,
              "Code":nCode,
              "Address":document.getElementById("CAddr").value,
              "Contact":document.getElementById("CContact").value,
              "Deliver":document.getElementById("CDeliver").value,
              "Terms":document.getElementById("CTerms").value
              }];
              //  client.push(user)
              // console.log("user  ",user)
              // console.log("client  ",client)
              localStorage.setItem("Client",JSON.stringify(client));
       }
      else{
          let LCode = document.getElementById("CCode").value
          //  console.log("length ",user.length);
           const SearchCode = user.findIndex((d) => d.Code === LCode)
          //  console.log("Search ",SearchCode, LCode);
          //  found items
          if(SearchCode !== -1){ 
              // let xcode ='0000'+String(user.length);
              user[SearchCode].Customer = document.getElementById("CName").value;
              user[SearchCode].Name = document.getElementById("CcontactName").value;
              user[SearchCode].Code = document.getElementById("CCode").value;
              user[SearchCode].Address = document.getElementById("CAddr").value;
              user[SearchCode].Contact = document.getElementById("CContact").value;
              user[SearchCode].Deliver = document.getElementById("CDeliver").value;
              user[SearchCode].Terms = document.getElementById("CTerms").value;
              
              // user.push(client)
               localStorage.setItem("Client",JSON.stringify(user));
              // console.log(" edited ",user);
              //  console.log(" data obj ",user);
              //  console.log(" data string ",JSON.stringify(user))
          }else{
             let xcode ='0000'+String(user.length);
              // tCode='C-'+xcode.slice(-3);
              // client[0].Customer = document.getElementById("CName").value;
              // client[0].Name = document.getElementById("CcontactName").value;
              // client[0].Code = 'C-'+xcode.slice(-3);
              // client[0].Address = document.getElementById("CAddr").value;
              // client[0].Contact = document.getElementById("CContact").value;
              // client[0].Deliver = document.getElementById("CDeliver").value;
              // client[0].Terms = document.getElementById("CTerms").value;            
              client={"Customer":document.getElementById("CName").value,
                  "Name":document.getElementById("CcontactName").value,
                  "Code":'C-'+xcode.slice(-3),
                  "Address":document.getElementById("CAddr").value,
                  "Contact":document.getElementById("CContact").value,
                  "Deliver":document.getElementById("CDeliver").value,
                  "Terms":document.getElementById("CTerms").value};
            //  alert("new customer  ")
             user.push(client);
             localStorage.setItem("Client",JSON.stringify(user));
            //  console.log(" data obj ",user);
          }
      }
  }

  const inputField = document.getElementById("CSearch");
  inputField.addEventListener("input", (event) => {
      // display.textContent = event.target.value;
      // console.log(" input  ", event.target.value)
      ViewCustomer(event.target.value)
  });

   function ViewCustomer(Slook){ 
    document.querySelector(".CustomerTable1").style.display="block";
    document.querySelector(".Client0").style.display="none"
    const CustomerUser = JSON.parse(localStorage.getItem("Client"));
    const tableBody2 = document.querySelector("#CustomerTable3 tbody");
    CustomerUser.sort((a,b) => a.Customer.localeCompare(b.Customer));
    tableBody2.innerHTML = "";
    // console.log("tempmem  ",  tempmem[0].data.length);
      CustomerUser.forEach((data1, index) => {             
            if(data1.Customer.toUpperCase().includes(Slook)){
                        const row = document.createElement("tr");
                        row.dataset.index = index; // Store array index on the row
                        row.innerHTML = `
                        <tr>
                        <td>${index}</td>
                        <td>${data1.Code}</td>
                        <td>${data1.Customer}</td>
                        <td>${data1.Name}</td>
                        `;
                        row.addEventListener("click", function() {
                                // alert("customer  "+ data1.Code  )
                                const btcode = data1.Code;
                                document.querySelector(".CustomerTable1").style.display="none";
                                document.getElementById("CName").value = data1.Customer;
                                document.getElementById("CcontactName").value = data1.Name;
                                document.getElementById("CCode").value = data1.Code;
                                document.getElementById("CAddr").value = data1.Address;
                                document.getElementById("CContact").value = data1.Contact;
                                document.getElementById("CDeliver").value = data1.Deliver; 
                                document.getElementById("CTerms").value = data1.Terms; 
                               CreateClient1()                                    
                            });
                        tableBody2.appendChild(row);     
                    }
              })
        
    } 



