class TestCase{
    #status = "not run";
    static #count = 0;



    constructor (name){
        this.name = name;
        TestCase.#count++;

    }

    run(pass){
        this.#status = pass ? "PASSED" : "FAILED";

    }

    getStatus(){
        return this.#status;
    }
    setStatus(v){
        throw new Error("Status is read only - call run()");
    }

    static getCount(){
        return TestCase.#count;
    }
}


let tc = new TestCase("Login Test");
tc.run(true);
console.log(tc.getStatus());
new TestCase("Login Test");
new TestCase("Login Test");
new TestCase("Login Test");
new TestCase("Login Test");
console.log(TestCase.getCount()); // This will throw an error because #count is private
