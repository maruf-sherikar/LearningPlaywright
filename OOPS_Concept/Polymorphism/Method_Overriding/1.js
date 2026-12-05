class BaseTest{
    setup(){
        console.log("Base: Open Browser");
    }

}
    

class APITest extends BaseTest{
    setup(){
        console.log("APITest: open Browser");
    }
}


let test = new APITest(); 
let test1 = new BaseTest(); 
test.setup(); // It will call whose object is created
test1.setup();



