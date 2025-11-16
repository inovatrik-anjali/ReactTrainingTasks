
function Label({
    text,
    htmlfor,
    className}){
    return(
        <label htmlfor={htmlfor} className={className}>
            {text}
       </label>

    );
}
export default Label;