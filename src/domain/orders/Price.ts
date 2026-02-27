export class Price {
    constructor(private readonly _value : number){
        if(_value<0) throw new Error("Price cant be negative");
    }

    get value(){return this._value};

    add(other:Price){
        return new Price(this._value + other._value);
    }

}