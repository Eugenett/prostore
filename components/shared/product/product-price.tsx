const ProductPrice = ({value} : {value: number; className?: string}) => {
    const stringValue = value.toFixed(2);
    const [int, float] = stringValue.split('.');
    
    return ( <p className="text-2xl">
        <span className="text-xs align-super">$</span>
        {int}
        <span className="text-xs align-super">{float}</span>
    </p>);
}
 
export default ProductPrice;