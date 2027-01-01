
let Transaction='';
function CreateClient(){
    // alert("hello");
    document.querySelector(".Client0").style.display="block"
    document.querySelector("#ClientDelete").style.display="none"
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
        document.getElementById("CTerms").value =0;  
        document.getElementById("CReceipt").value ='';  
    }else{
       
        document.querySelector("#ClientDelete").style.display="Block"
    }
    document.querySelector(".Client0").style.display="none"
    document.querySelector(".Client11").style.display="block"
}

function deleteClient(){
    const DelCust = JSON.parse(localStorage.getItem("Invoice"));
    let DelCode = document.getElementById("CCode").value;
    findIndex = DelCust.findIndex((d) => d.Code === DelCode);
    console.log("Delete Customer Record  ",findIndex, DelCode);
    if(findIndex !== -1){
        alert("Customer Had Transaction Record. Delete Not Allowed..");
    }else
        {
            const DelCustomer = JSON.parse(localStorage.getItem("Client"));
            console.log("Customer Record  ",DelCustomer);
            findIndex2 = DelCustomer.findIndex((d) => d.Code === DelCode);
            if(findIndex2 !== -1){
                DelCustomer.splice(findIndex2,1);
                localStorage.setItem("Client",JSON.stringify(DelCustomer));
                document.getElementById("CSearch").value='';
                document.querySelector(".Client11").style.display="none";
                ViewCustomer('');
            }
        }
}



function WarningMessage(){
    document.querySelector(".Warning0").style.display="Block"
}
function NoDelete(){
    document.querySelector(".Warning0").style.display="none"
}
function RemoveLocal(){
    localStorage.removeItem("Invoice");
    localStorage.removeItem("Client");
    localStorage.removeItem("PullOut");
  alert("detele data local Storage...")
  document.querySelector(".Warning0").style.display="none"
}
function ClientBack() {
    document.querySelector(".Client11").style.display="none";
     document.getElementById("CSearch").value='';
}
function ClientBack1() {
    document.querySelector(".CustomerTable1").style.display="none"
    document.getElementById("CSearch").value='';
}

function BeforeSaveClient(){
    let CName = document.getElementById("CName").value;
    if(CName === ''){
        alert("Customer Name is required");
        return false; }  
    let CcontactName = document.getElementById("CcontactName").value;  
    if(CcontactName === ''){
        alert("Contact Name is required");
        return false; }   
    let CAddr = document.getElementById("CAddr").value;
    if(CAddr === ''){
        alert("Address is required");
        return false; }
    let CContact = document.getElementById("CContact").value;
    if(CContact === '' || CContact.length < 11){
        alert("Enter Correct Contact No ");
        return false; }
    let CDeliver = document.getElementById("CDeliver").value;
    if(CDeliver === ''){
        alert("Delivery Address is required");
        return false; }
    if(CTerms === ''){
        alert("Terms is required");
        return false; }
    let CReceipt = document.getElementById("CReceipt").value;
    if(CReceipt === ''){
        alert("Receipt is required");
        return false; }

    return true;    
}

function filesaveObj(){
    const yes = BeforeSaveClient();
    if (yes){
        filesaveObj1();
        }
}

function filesaveObj1(){
    let nCode, client=[];
    document.getElementById("CSearch").value='';
    // console.log(SName);
      document.querySelector(".Client11").style.display="none"
      const user = JSON.parse(localStorage.getItem("Client"));
      // console.log("load user ",user);
      if(user===null){
        //  alert(" not found")
          nCode ='C-0000'
              client=[{"Customer":document.getElementById("CName").value,
              "Name":document.getElementById("CcontactName").value,
              "Code":nCode,
              "Address":document.getElementById("CAddr").value,
              "Contact":document.getElementById("CContact").value,
              "Deliver":document.getElementById("CDeliver").value,
              "Terms":document.getElementById("CTerms").value,
              "Receipt":document.getElementById("CReceipt").value
              }];
              //  client.push(user)
              // console.log("user  ",user)
              // console.log("client  ",client)
              localStorage.setItem("Client",JSON.stringify(client));
       }
      else{
          let LCode = document.getElementById("CCode").value
          //  console.log("length ",user.length);

          user.sort((a,b) => a.Code.localeCompare(b.Code));
        //   console.log("user sort ",user);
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
              user[SearchCode].Receipt = document.getElementById("CReceipt").value;
              localStorage.setItem("Client",JSON.stringify(user));
          }else{
             let xcode ='0000';;
            //  console.log(" data obj ",user);
             let lastId = user.at(-1)?.Code;
            //  console.log("last id ", lastId)
             lastId = Number(lastId.slice(-4))
             xcode = xcode + String(lastId+1);

              client={"Customer":document.getElementById("CName").value,
                  "Name":document.getElementById("CcontactName").value,
                  "Code":'C-'+xcode.slice(-4),
                  "Address":document.getElementById("CAddr").value,
                  "Contact":document.getElementById("CContact").value,
                  "Deliver":document.getElementById("CDeliver").value,
                  "Terms":document.getElementById("CTerms").value,
                  "Receipt": document.getElementById("CReceipt").value};
            //  alert("new customer  ")
             user.push(client);
             localStorage.setItem("Client",JSON.stringify(user));
            //  console.log(" data obj ",user);
          }
      }
  }


   const tinputField = document.getElementById("TransactionSearch");
        tinputField.addEventListener("input", (event) => {
        ViewTransRecord(event.target.value);
  });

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
    if(CustomerUser !== null){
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
                        <td>${data1.Receipt}</td>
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
                               CreateClient1(false)                                    
                            });
                        tableBody2.appendChild(row);     
                    }
        })    
    } else{
        alert("No Customer Record Found");
    }
}

let GetCustomer, GetName,GetCode, GetAddress,GetContact, GetDeliver, GetTerms,GetNote, GetReceipt = ''; 
let GetPrice;
let MyOrder=[];

function ViewTransaction(SO){
     if(SO === 'SO'){
          Transaction="Invoice";
          ViewTransRecord('');
        document.querySelector(".CustomerOrder4").style.display="none";
        document.querySelector(".CustomerOrder4-1").style.display="block";
        document.querySelector(".CustomerOrder2").style.display="flex";
     }else {
        Transaction="PullOut";
        ViewTransRecord('');
        document.querySelector(".CustomerOrder4").style.display="none";
        document.querySelector(".CustomerOrder4-1").style.display="block";        
        document.querySelector(".CustomerOrder2").style.display="flex";
     }          
}


function ViewTransRecord(Slook){ 
    document.querySelector(".TransactionTable1").style.display="block";
    // document.getElementById("ChooseCustomerOrder").style.display="none";
    document.querySelector(".Client0").style.display="none"
    const Trans = JSON.parse(localStorage.getItem(Transaction));
    const tableBody2 = document.querySelector("#TransactionTable3 tbody");
    // document.getElementById("Mynote").value.tempmem[0].Note;
    tableBody2.innerHTML = "";
    if(Trans !== null){
     Trans.sort((b,a) => a.date.localeCompare(b.date) || a.invoice.localeCompare(b.invoice));
    // cMyOrderonsole.log("tempmem  ",  tempmem[0].data.length);
      Trans.forEach((data1, index) => {             
            if(data1.Customer.includes(Slook)){
                        const row = document.createElement("tr");
                        row.dataset.index = index; // Store array index on the row
                        // xdate =new Date(data1[index].date).toLocaleDateString(); 
                        xdate = new Date(data1.date).toLocaleDateString()
                        xamt =con_price(data1.Amount)
                        row.innerHTML = `
                        <tr>
                        <td>${data1.invoice}</td>
                        <td>${xdate}</td>
                        <td>${data1.Customer}</td>
                        <td>${xamt}</td>
                        </tr> `;
                        row.addEventListener("click", function() {
                            
                            MyOrder[0] =Trans[index];
                            MyOrder[0].Note =data1.Note;
                            MyOrder[0].Code = data1.Code
                            // console.log(" tranfer file ", MyOrder)
                            document.getElementById("MyNote").value= data1.Note;
                            document.getElementById("ChoosePickCustomer-1").innerText = toTitleCase(data1.Customer);
                            document.getElementById("CustomerPO-1").innerHTML= Transaction+" : "+data1.invoice;
                            document.getElementById("ChoosePickCustomer").innerText = data1.Customer;
                            document.getElementById("CustomerPO").innerHTML= Transaction+" : "+data1.invoice;
                            document.querySelector(".TransactionTable1").style.display="none";
                            document.querySelector(".CustomerOrderTable1").style.display = "block";
                            document.getElementById("CustomerOrder").style.display="block";
                            document.getElementById("ChooseCustomerOrder").style.display="none";
                            Add = true;
                            // console.log("trans data record ", MyOrder)
                            AddDisplay(Add);
                            viewCustomerOrder('')

                            });
                        tableBody2.appendChild(row);  
                }           
            })
    }
}

function TransBack1(){
     document.querySelector(".TransactionTable1").style.display="none";
}    

function ViewChooseCustomer(Slook){ 
    document.querySelector(".CustomerTable1").style.display="block";
    document.querySelector(".Client0").style.display="none"
    const CustomerUser = JSON.parse(localStorage.getItem("Client"));
    const tableBody2 = document.querySelector("#CustomerTable3 tbody");
    if(CustomerUser !== null){
        CustomerUser.sort((a,b) => a.Customer.localeCompare(b.Customer));
        tableBody2.innerHTML = "";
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
                        <td>${data1.Receipt}</td>
                        `;
                        row.addEventListener("click", function() {
                                // alert("customer  "+ data1.Code  )
                                const btcode = data1.Code;
                                // document.querySelector(".CustomerTable1").style.display="none";
                                document.getElementById("ChoosePickCustomer").innerText = data1.Customer;
                             
                                // console.log("transction ",  Transaction);

                                const DataInvoice = JSON.parse(localStorage.getItem(Transaction));
                                if(DataInvoice === null) {
                                    alert("First Transaction ..."); 
                                    GetInvoice ="000001"; }
                                else {
                                    // console.log("database ",DataInvoice)
                                    const last = DataInvoice.length;
                                    //  console.log("last order ",DataInvoice.at(-2)?.invoice);
                                    // console.log("numer ",last)
                                    GetInvoice =last+1;
                                    // console.log("last lastNumber "+GetInvoice)
                                }
                                document.getElementById("CustomerPO").innerHTML= Transaction+" : "+GetInvoice;
                                GetCustomer = data1.Customer;
                                GetName = data1.Name;
                                // GetCode = data1.Code;
                                // document.getElementById("CCode").value = data1.Code;
                                GetAddress = data1.Address;
                                GetContact = data1.Contact;
                                GetDeliver = data1.Deliver; 
                                GetTerms = data1.Terms; 
                                GetReceipt = data1.Receipt; 
                                GetNote ='';
                                MyOrder=[{
                                    "date": new Date(),
                                    "Customer" : data1.Customer,
                                    "invoice" : Number(GetInvoice),
                                    "Name" : data1.Name,
                                    "Address" : data1.Address,
                                    "Contact" : data1.Contact,
                                    "Deliver" : data1.Deliver, 
                                    "Terms" : data1.Terms,
                                    "Receipt" : data1.Receipt,
                                    "Amount" :0,
                                    "Code":data1.Code,
                                    "ListItem":[]                                    
                                }]
                            // console.log("cutomer ", MyOrder)
                            document.querySelector(".CustomerTable1").style.display="none";   
                            document.getElementById("ChoosePickCustomer-1").innerText = toTitleCase(data1.Customer);
                            document.getElementById("CustomerPO-1").innerHTML= Transaction+" : "+GetInvoice; 
                            document.querySelector(".CustomerOrder4").style.display = "none";    
                            document.querySelector(".CustomerOrder4-1").style.display = "block";   
                            document.querySelector(".CustomerOrder2").style.display = "flex";                          
                            });
                        tableBody2.appendChild(row);     
                    }
              })
        }else{
            alert("No Customer Transaction Record Found Add Customer First");
        }
    }
    
    function InvoiceExit(){
        Add = false;
        AddDisplay(Add);
        Transaction='';
        MyOrder=[];
        document.querySelector(".CustomerOrderTable1").style.display = "none";
        document.getElementById("ChoosePickCustomer").innerText='Customer'
        document.getElementById("CustomerOrder").style.display="none"
        document.getElementById("ChooseCustomerOrder").style.display="flex";
        document.querySelector(".ListCategory").style.display = "none";
        document.querySelector(".ListBrand").style.display = "none";
        document.querySelector(".ListMonth").style.display = "none";
        document.querySelector(".image").style.display = "none";
    }


function ChooseCustomerName(){

       
         ViewChooseCustomer('');
        // console.log(" Client "+ ` ${GetCustomer} ${GetName} ${GetAddress} ${GetContact} ${GetDeliver} ${GetTerms}`)
        Add = true;
        document.getElementById("MyNote").value='';
        AddDisplay(Add);
        // document.querySelector(".CustomerOrder4").style.display = "none";
    }

function viewCustomerOrder(){
    if(MyOrder.length === 0){
        alert("No Items Record") 
    }
    else {     /// condition get
        document.querySelector(".CustomerOrderTable1").style.display = "block";
        const tableBody2 = document.querySelector("#CustomerOrderTable3 tbody");
          document.getElementById("TableOrderCaption2").innerText =con_price(MyOrder[0].Amount)
          MyOrder[0].Note = document.getElementById("MyNote").value;
        tableBody2.innerHTML = "";
        // console.log("Data Note ",  MyOrder[0].Note);
        MyOrder[0].ListItem.forEach((data1, index) => {             
                    // console.log("total  ",data1.ListItem.length)
                        const row = document.createElement("tr");
                        row.dataset.index = index; // Store array index on the row
                        row.innerHTML = `
                        <tr>
                            <td>${data1.Partno}</td>
                            <td>${data1.Desrip}</td>
                            <td>${con_price(data1.Price)}</td>
                            <td>${data1.Qty}</td>
                            <td>${data1.Disc1}</td>
                            <td>${data1.Disc2}</td>
                            <td>${con_price(data1.Amt)}</td>
                        </tr>
                        `;
                            row.addEventListener("click", function() {
                                // console.log("index " ,index)
                                
                            document.getElementById('Dis-part').innerText =data1.Partno; 
                            document.getElementById('Myidx').value = index; 
                            document.getElementById('EditQty').value = data1.Qty;
                            document.getElementById('EditPrice').value= data1.Price;
                            document.getElementById('Editdisc1').value=data1.Disc1;
                            document.getElementById('Editdisc2').value=data1.Disc2;
                            document.getElementById('EditNetPrice').value = data1.NetPrice;
                            document.getElementById('EditAmt').value = data1.Amt;
                            // document.querySelector(".CustomerOrder2").style.display = "block";
                            document.querySelector(".CustomerOrderTable1").style.display = "none";
                            document.getElementById("QtyEdit").style.display="block";                                   
                            });
                        tableBody2.appendChild(row);     
                    // }
              }) 
    } // end else              
}  //end viewCustomerOrder  

function SaveEditOrder(){   
    const idx = document.getElementById('Myidx').value;
    let xprice = document.getElementById('EditPrice').value;
    let xqty = document.getElementById('EditQty').value
    let xdisc1 = document.getElementById('Editdisc1').value;
    let xdisc2 = document.getElementById('Editdisc2').value;
    let xEditNetPrice = document.getElementById('EditNetPrice').value;
    let xEditAmt = document.getElementById('EditAmt').value;

    MyOrder[0].ListItem[idx].Price= Number(xprice);
    MyOrder[0].ListItem[idx].Qty= Number(xqty);
    MyOrder[0].ListItem[idx].Disc1 = Number(xdisc1);
    MyOrder[0].ListItem[idx].Disc2 = Number(xdisc2);
    MyOrder[0].ListItem[idx].NetPrice= Number(xEditNetPrice);
    MyOrder[0].ListItem[idx].Amt= Number(xEditAmt);
    MyOrder[0].Amount = MyOrder[0].ListItem.reduce((sum, item) => sum + item.Amt, 0);
    document.getElementById("QtyEdit").style.display="none";
    viewCustomerOrder();
    console.log(" Save Data data Edit ",MyOrder)
}

function DeleteEditOrder(){
    const idx = document.getElementById('Myidx').value;
    MyOrder[0].ListItem.splice(idx,1);
    MyOrder[0].Amount = MyOrder[0].ListItem.reduce((sum, item) => sum + item.Amt, 0);
    document.getElementById("QtyEdit").style.display="none";
    viewCustomerOrder();
}
function EditQtyBack(){    
    document.getElementById("QtyEdit").style.display="none";
    viewCustomerOrder();
}
function ExitCustomerOrder(){
    document.querySelector(".CustomerOrderTable1").style.display = "none";
}

function Order(SO){
    if(SO === 'SO'){
        Transaction="Invoice";
        AddDisplayCustomer(true)
        document.getElementById("ChooseCustomerOrder").style.display="none";
        document.querySelector(".CustomerOrder4").style.display="block";
        document.querySelector(".CustomerOrder4-1").style.display="none";
        document.querySelector(".CustomerOrder2").style.display="none";
    }else{
        Transaction="PullOut";
        AddDisplayCustomer(true)
        document.getElementById("ChooseCustomerOrder").style.display="none";
        document.querySelector(".CustomerOrder4").style.display="block";
        document.querySelector(".CustomerOrder4-1").style.display="none";
        document.querySelector(".CustomerOrder2").style.display="none";
    }
}

function EditOrder(){
    document.getElementById("QtyAdd").style.display="block";
}

function AddMyOrder(check){

    let OrderPrice = document.getElementById('GetPrice').value
    let OrderBrand = document.getElementById('p0').innerText;
    let OrderPartno = document.getElementById('p1').innerText;
    let OrderDesrip = document.getElementById('p3').innerText;
    let OrderCategory = document.getElementById('p4').innerText;

    let OrderQty = document.getElementById('GetQty').value;
    let OrderDisc1 = document.getElementById('Getdisc1').value;
    let OrderDisc2 = document.getElementById('Getdisc2').value;
    let OrderNetPrice = document.getElementById('GetNetPrice').value;
    let OrderAmt = document.getElementById('GetAmt').value;
    let SNote = document.getElementById('MyNote').value;
   
    OrderBrand = OrderBrand.trim();
    OrderBrand = OrderBrand.split(" ").slice(2).join(" ");

    OrderPartno = OrderPartno.trim();
    OrderPartno = OrderPartno.split(" ").slice(3).join(" ");

    OrderDesrip = OrderDesrip.trim();
    OrderDesrip = OrderDesrip.split(" ").slice(2).join(" ");

    OrderCategory = OrderCategory.trim();
    OrderCategory = OrderCategory.split(" ").slice(2).join(" ");
    // MyOrder[0].Note=SNote;
   xListItem={
        "Brand":OrderBrand,
        "Partno":OrderPartno,
        "Desrip":OrderDesrip,
        "Category":OrderCategory,
        "Price":Number(OrderPrice),
        "Qty":Number(OrderQty), "Disc1":Number(OrderDisc1),
        "Disc2":Number(OrderDisc2),"NetPrice": Number(OrderNetPrice),
        "Amt":Number(OrderAmt)
    }

     MyOrder[0].ListItem.push(xListItem);
     const Sumtotal = MyOrder[0].ListItem.reduce((sum, item) => sum + item.Amt, 0);
     MyOrder[0].Amount = Sumtotal;
    //  MyOrder[0].Note = document.getElementById("MyNote").value
    //  console.log("sum   ",Sumtotal)
    //  console.log("Data total order ", MyOrder)
    document.getElementById("TableOrderCaption2").innerText =con_price(Sumtotal)
    document.getElementById("QtyAdd").style.display="none";
    document.getElementById('customAlert').style.display = 'none';
    viewCustomerOrder();
}   

function saveCustomerOrder(ch){
    const vcust = document.getElementById("ChoosePickCustomer").innerText;
    // console.log(" Save databaste  ",MyOrder)
    if(MyOrder.length===0)
        alert (" no record")
    // console.log("databaste item list  ",MyOrder[0])
    if(vcust !=='Customer' && MyOrder.length !== 0 && MyOrder[0].ListItem.length !==0 ){
       
        const InvoiceData = JSON.parse(localStorage.getItem(Transaction));
            if(InvoiceData === null) {
                  if(ch===1)
                        alert("transaction first invoice Save..")
                        
                    localStorage.setItem(Transaction,JSON.stringify(MyOrder));
            }else {
                const userid = InvoiceData.findIndex(u => u.invoice === MyOrder[0].invoice)                
                if(userid !== -1){
                    InvoiceData.splice(userid,1);
                    InvoiceData.push(MyOrder[0])
                    if(ch===1)
                        alert("Transaction Save.. Edited Record")
                    // console.log("SAve master ", InvoiceData)
                    localStorage.setItem(Transaction,JSON.stringify(InvoiceData));
                }else {
                    InvoiceData.push(MyOrder[0])
                    if(ch===1)
                        alert("Transaction Save.. New Record")
                    // console.log("SAve master ", InvoiceData)
                    localStorage.setItem(Transaction,JSON.stringify(InvoiceData));
                }
                
            }      
    } else
        alert ("Customer & Item Not Entered. No Save..")
}

function PrintCustomerOrder(){
    // console.log("SAve master ", MyOrder)
    if(MyOrder[0].ListItem.length!==0){
        document.querySelector(".CustomerOrderTable1").style.display = "none";
        document.getElementById("PrintArea").style.display="block";
        if(Transaction === 'Invoice'){
            document.getElementById("PntTransactionHead").innerText =  MyOrder[0].Receipt;
        }else{
            document.getElementById("PntTransactionHead").innerText = "Pull Out";            
        }
        // document.getElementById("PntTransactionHead").innerText = MyOrder[0].Receipt;
        document.getElementById("PntTransaction").innerText = "No.  "+  MyOrder[0].invoice;
        document.getElementById("PAddress").innerText= "Address : "+ toTitleCase(MyOrder[0].Address);
        document.getElementById("PDate").innerText= "Date : "+ new Date(MyOrder[0].date).toDateString();
        document.getElementById("PDeliver").innerText= "Deliver To : "+ toTitleCase(MyOrder[0].Deliver)
        document.getElementById("PTerms").innerText= "Terms : "+ MyOrder[0].Terms +" Days"
        document.getElementById("PCustomer").innerText= "Customer : "+ toTitleCase(MyOrder[0].Customer)
        document.getElementById("PSalesman").innerText= "SalesMan : " +toTitleCase(SalesMan);
        document.getElementById("PName").innerText= "Contact Name : " + toTitleCase(MyOrder[0].Name);
        document.getElementById("PContact").innerText= "Contact No# : " +MyOrder[0].Contact;
        printorder()
    }else
        alert("No Record to Print")
}

function  printorder(){
    const tableBodyx = document.querySelector('#Print-table-body');
    tablerow = ''; 
           tablerow +=` <div class="HeadOne">
                        <div class="Ddet" style="width:25vw;">Partno</div>
                        <div class="Ddet" style="width:15vw;">Brand</div>
                        <div class="Ddet" style="width:12vw;text-align:right;Font-weight:800;">Price</div>
                        <div class="Ddet" style="width:5vw;text-align:center;Font-weight:800;">Qty</div>
                        <div class="Ddet" style="width:4vw;text-align:center;Font-weight:800;">Disc1</div>
                        <div class="Ddet" style="width:12vw; text-align:right;Font-weight:800;">Amount</div>
                    </div>`     
    MyOrder[0].ListItem.forEach(row => {
        let xprice = row.Price.toFixed(2);
        let xamt = row.Amt.toFixed(2);
        let xdisc1 = Number(row.Disc1);
        let xdisc2 = Number(row.Disc2);
        let xdisc='0';
        switch (xdisc1 + xdisc2 !== 0) {
            case xdisc1 === 0 && xdisc2 !== 0:
                xdisc = String(xdisc2);
                break;
            case xdisc1 !== 0 && xdisc2 === 0:
                xdisc = String(xdisc1);
                 break;
            case xdisc1 !== 0 && xdisc2 !== 0:
                xdisc = String(Number(xdisc1) +"/" + Number(xdisc2)); 
                 break;                                                          
            }
          tablerow += `
            <div class="Header">
                <div class="HeadOne">
                    <div class="Ddet" style="width:25vw;">${row.Partno}</div>
                    <div class="Ddet" style="width:15vw;">${row.Brand}</div>
                    <div class="Ddet" style="width:12vw;text-align:right;Font-weight:800;">${con_price(Number(xprice))}</div>
                    <div class="Ddet" style="width:5vw;text-align:center;Font-weight:800;">${row.Qty}</div>
                    <div class="Ddet" style="width:4vw;text-align:center;Font-weight:800;">${xdisc}</div>
                    <div class="Ddet" style="width:12vw;text-align:right;Font-weight:800;">${con_price(Number(xamt))}</div>
                </div>  
                <div >
                    <div class="PBdesc">${row.Desrip}</div>
                </div>                
            </div>
        `;
      tableBodyx.innerHTML = tablerow;
    });
        tablerow +=`<div class="Ddet" style="padding-right:1.5vw; text-align:right; background-color:white;;Font-weight:800;"> Total Amount :  ${con_price(MyOrder[0].Amount)} </div>`
        tableBodyx.innerHTML = tablerow;
     if(MyOrder[0].Note.length !== 0){   
        tablerow +=` <div style="background-color:white;margin:0;border:1px solid white; font-size: clamp(8px, .8em + 1vw, 1.5rem);"> Note : ${MyOrder[0].Note} </div>`;
        tableBodyx.innerHTML = tablerow;
        // alert("merun")
    }
    // if(MyOrder[0].ListItem.length <= 5){
         tablerow += `<div id="Space"> </div><div style="background-color:white; border:1px solid white; text-align:Center; font-size:  clamp(8px, .8em + 1vw, 1.5rem);""><br>***** Nothing Follow *****</div>
            <div id="Space"> </div> <div id="Space"> Thank You</div>`
        tableBodyx.innerHTML = tablerow;
    // }



    // const elements = document.querySelectorAll('#PrintArea2');
    // const lastElement = elements[elements.length - 1]; 
    // if (lastElement) {
    //     const rect = lastElement.getBoundingClientRect();
    //     const dvhInPixels = window.innerHeight;
    //     const topInDvh = (rect.top / dvhInPixels) * 100;
    //     const bottomInDvh = (rect.bottom / dvhInPixels) * 100;
    //     const totalInDvh = (dvhInPixels / dvhInPixels) * 100;
    //     if( bottomInDvh > 95)
    //         alert("Make another Transaction Screen is Full.")
    // } 
    saveCustomerOrder(0);
    // saveimage();
}
    
 function saveimage(){  
   const element = document.getElementById('PrintArea2');

    html2canvas(element).then((canvas) => {
      // Convert the canvas to a PNG data URL
      const imageURL = canvas.toDataURL('image/jpg');

      // Create a temporary link to trigger the download
      const link = document.createElement('a');
      link.href = imageURL;
      link.download = Transaction+MyOrder[0].invoice+'.jpg';
      link.click();
    });
  };


function SavePhotoItem(){  
    let OrderPartno = document.getElementById('p1').innerText;
    OrderPartno = OrderPartno.split(" ").slice(3).join(" ");
    // console.log("part no", OrderPartno )

   const element = document.querySelector('.alert-box');
        html2canvas(element, {
            useCORS: true, // Required to render external Google Drive images
            allowTaint: false
        }).then((canvas) => {
            const link = document.createElement("a");
            link.download = "saved-element.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
        }).catch((error) => {
            console.error("Failed to capture image:", error);
        });


  };

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
}

function PrintAreaBack(){
    document.getElementById("PrintArea").style.display="none";
      document.querySelector(".CustomerOrderTable1").style.display = "block";

}

  const input = document.getElementById("MyNote");

  input.addEventListener("input", () => {
    const val = input.value;
    if (!val) return;
    const titleCased = val.replace(/(^|\s)[a-z]/g, (ch) => ch.toUpperCase()); // "Hello World"
    input.value = val.charAt(0).toUpperCase() + val.slice(1);
    document.getElementById("MyNote").value=titleCased;
    MyOrder[0].Note=titleCased;
    // console.log("Note ",titleCased)
  });

  function MessageBack(){
        document.querySelector(".Message0").style.display ="none";
  }
 function name(params) {
   
 } 
 function TransBack(){
    document.querySelector(".PrevRecord0").style.display ="none";
  }

function PrevPrice(){
    let MyPreviousPrice=[];
    let partno = document.getElementById('Dis-part1').innerText;  
    // console.log("Previous Price",partno +' <===', MyPreviousPrice )
    const PrevRecord = JSON.parse(localStorage.getItem(Transaction));
    // console.log("prev record  " , PrevRecord)
     PrevRecord.forEach((customer,idx1)=> {
        if(customer.Code === MyOrder[0].Code){
            PrevRecord[idx1].ListItem.forEach((xpart, idx2) =>{
                console.log("Record List items ",idx2)
                console.log(" search "+ xpart.Partno + '  pick,'+ partno)
                if(xpart.Partno === partno){ 
                    MyPreviousPrice.push({
                            Date:PrevRecord[idx1].date,
                            TransRec:PrevRecord[idx1].invoice,
                            Price :xpart.Price,
                            disc1 : xpart.Disc1,
                            disc2 : xpart.Disc2})
                }
            })
        }       
    });
    console.log(" OLD PRECORD ",MyPreviousPrice)
    if(MyPreviousPrice.length===0){
        document.querySelector(".Message0").style.display ="block";
        document.querySelector("#MessageText").innerText="No Previos price"
    }else{
// ************************       
    document.querySelector("#PreviosTxtRecord").innerText="Previous Price"  
    document.querySelector(".PrevRecord0").style.display="block";
    // document.querySelector(".Client0").style.display="none"
    // const CustomerUser = JSON.parse(localStorage.getItem("Client"));
    const tableBody2 = document.querySelector("#PrevRecordTable3 tbody");
    MyPreviousPrice.sort((b,a) => a.Date.localeCompare(b.Date));
    tableBody2.innerHTML = "";
    // console.log("tempmem  ",  tempmem[0].data.length);
      MyPreviousPrice.forEach((data1, index) => {             
            // if(data1.Customer.toUpperCase().includes(Slook)){
                        const row = document.createElement("tr");
                        row.dataset.index = index; // Store array index on the row
                        const ddate = new Date(data1.Date).toLocaleDateString();
                        row.innerHTML = `
                        <tr>
                        <td>${ddate}</td>
                        <td>${data1.TransRec}</td>
                        <td>${con_price(data1.Price)}</td>
                        <td>${data1.disc1}</td>
                        <td>${data1.disc2}</td>
                        `;
                        row.addEventListener("click", function() {
                            // alert('cloc');
                                document.getElementById('GetPrice').value =data1.Price;
                                document.getElementById('Getdisc1').value= data1.disc1;
                                document.getElementById('Getdisc2').value= data1.disc2;
                                const Qty = document.getElementById('GetQty').value;
                                const nprice1 = (data1.Price -(data1.Price * (data1.disc1/100)));
                                const nprice2  = (nprice1 - (nprice1 * (data1.disc2/100)));
                                const tamt = (nprice2 * Qty)  ;

                                document.getElementById('GetNetPrice').value = nprice2.toFixed(2);;
                                document.getElementById('GetAmt').value = tamt.toFixed(2);
                                document.querySelector(".PrevRecord0").style.display="none";                 
                            });
                        tableBody2.appendChild(row);     
                    // }
              })   


// ************************
    }
}