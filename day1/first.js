//create element through js

// const header1 = document.createElement('h1');
// header1.innerHTML = "Hello Coder Army"
// header1.style.backgroundColor = "pink"
// header1.style.fontSize = "30px";
// header1.style.color = "white";


// const header2 = document.createElement('h2');
// header2.innerHTML = "Kaise ho app sab log"
// header2.style.backgroundColor = "blue"
// header2.style.fontSize = "25px";
// header2.style.color = "white";

// const root = document.getElementById('root')
// root.appendChild(header1)
// root.appendChild(header2)






// styles = {fontSize:"30px", backgroundColor:"pink" , color:"white"}
const react = {
    createelement:function(tag,styles,children){
        const element = document.createElement(tag)

        if(typeof children === "object"){
            for(let val of children)
            element.append(val)
        }

        else
        element.innerHTML = children

        for(let key in styles){
            element.style[key] = styles[key]
        }


        return element;
    }
}



const li1 = react.createelement('li',{},"HTML")
const li2 = react.createelement('li',{},"CSS")
const li3 = react.createelement('li',{},"JS")

const header1 = react.createelement('h1',{fontSize:"30px", backgroundColor:"pink" , color:"white"},"hello coder army")
const header2 = react.createelement('h2',{fontSize:"25px", backgroundColor:"blue" , color:"white"},"kaise ho ap sab log")
const ul = react.createelement('ul',{fontSize:"30px", backgroundColor:"pink" , color:"white"},[li1,li2,li3])


const reactdom = {
    render : function(element,root){
        root.append(element);
    }
}
reactdom.render(header1,document.getElementById('root'))
reactdom.render(header2,document.getElementById('root'))
reactdom.render(ul,document.getElementById('root'))

// const root = document.getElementById('root');
// root.appendChild(header1)
// root.appendChild(header2)





