
class person{

    // Hide ur attributes
    #child1;
    #child2;


    constructor(name, ch1, ch2){
        this.name = name;;
        this.#child1 = ch1;
        this.#child2 = ch2;
    }


    getChild1(){
        return this.#child1;
    }

    setchild1(changed_name){
        this.#child1 = changed_name
    }
}


let p = new person("Maruf", "Vicky", "Rony");
console.log(p.name);
console.log(p.getChild1());
p.setchild1("Sherikar");
console.log(p.getChild1());