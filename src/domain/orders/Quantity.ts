export class Quantity {
    constructor(private readonly _value:number){
        if(_value<=0) throw new Error("Quantity must be > 0");
    }

    get value(){return this._value};
}