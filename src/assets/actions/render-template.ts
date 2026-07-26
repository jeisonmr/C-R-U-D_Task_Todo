
export const renderTemplate = (elementID:string, html:string):void =>{
    const elementRender = document.querySelector(`${elementID}`);
    if (!elementID) {
        throw new Error(`Template with id ${elementID} not found`);
    }
    elementRender.innerHTML = html;

    console.log('renderTemplate');
    
}
