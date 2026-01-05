const element = React.createElement('h1',{id:"first",className:"kittu" , style:{backgroundColor:"blue", fontSize:"50px"}},"hello dear")

const element2 = React.createElement('h1',{id:"second",className:"kittu" , style:{backgroundColor:"black", fontSize:"50px" , color:"white"}},"Maja aya mujhe")

const element3 = React.createElement('div',{}, [element,element2])

// ReactDOM.render(element,document.getElementById('root'))

const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(element)
// root.render(element2);
root.render(element3)

// CDN -- content delivery network