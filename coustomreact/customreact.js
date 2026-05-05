function customRender(reactElement,container){
    const domElement = document.createElement(reactElement.type)
    domElement,innerHtml = reactElement.Children
}
import { Children } from "react";

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    Children: 'click me to visit google'
}
const mainContainer = document.querySelector('#root')
customRender(reactElement,mainContainer)